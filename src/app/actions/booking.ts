'use server'

import { prisma } from "@/lib/prisma"
import { stripe } from "@/lib/stripe"
import { headers } from "next/headers"
import { z } from "zod"

const bookingSchema = z.object({
    serviceId: z.string(),
    startTime: z.string().datetime(), // ISO string from frontend
    clientName: z.string().min(1),
    clientEmail: z.string().email(),
    clientPhone: z.string().optional(),
    answers: z.unknown(), // JSON answers
})

export async function createBookingSession(formData: FormData) {
    // Validate input
    const validated = bookingSchema.safeParse({
        serviceId: formData.get("serviceId"),
        startTime: formData.get("startTime"),
        clientName: formData.get("clientName"),
        clientEmail: formData.get("clientEmail"),
        clientPhone: formData.get("clientPhone"),
        answers: JSON.parse(formData.get("answers") as string || '{}'),
    })

    if (!validated.success) {
        return { error: validated.error.flatten().fieldErrors }
    }

    const { serviceId, startTime, clientName, clientEmail, clientPhone, answers } = validated.data

    try {
        const service = await prisma.service.findUnique({
            where: { id: serviceId },
            include: { coach: true }
        })

        if (!service) return { error: "Service not found" }

        // Calculate end time
        const start = new Date(startTime)
        const end = new Date(start.getTime() + service.durationMinutes * 60000)

        // Check availability (basic check: overlap with existing CONFIRMED bookings)
        // Real app needs to check AvailabilityRules too, but frontend usually filters that.
        const conflict = await prisma.booking.findFirst({
            where: {
                coachId: service.coachId,
                status: "CONFIRMED",
                OR: [
                    { startTime: { lt: end }, endTime: { gt: start } }
                ]
            }
        })

        if (conflict) {
            return { error: "Time slot no longer available" }
        }

        // Upsert Client (simple logic: match by email for this coach)
        let client = await prisma.client.findFirst({
            where: { coachId: service.coachId, email: clientEmail }
        })

        if (!client) {
            client = await prisma.client.create({
                data: {
                    coachId: service.coachId,
                    name: clientName,
                    email: clientEmail,
                    phone: clientPhone
                }
            })
        }

        // Create PENDING Booking
        const booking = await prisma.booking.create({
            data: {
                coachId: service.coachId,
                serviceId: service.id,
                clientId: client.id,
                startTime: start,
                endTime: end,
                status: "PENDING",
                intakeResponse: {
                    create: {
                        answers: JSON.stringify(answers)
                    }
                }
            }
        })

        // Create Stripe Session
        const origin = (await headers()).get('origin') || process.env.NEXTAUTH_URL
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: service.currency.toLowerCase(),
                        product_data: {
                            name: `${service.name} with ${service.coach.slug}`, // using slug as name proxy if coach name undefined
                            description: service.description || undefined,
                        },
                        unit_amount: service.priceCents,
                    },
                    quantity: 1,
                },
            ],
            metadata: {
                bookingId: booking.id,
                serviceId: service.id,
            },
            success_url: `${origin}/c/${service.coach.slug}/book/success?bookingId=${booking.id}`,
            cancel_url: `${origin}/c/${service.coach.slug}`, // todo: better cancel return
        })

        if (!session.url) throw new Error("Stripe session failed")

        return { url: session.url }

    } catch (error) {
        console.error(error)
        return { error: "Something went wrong" }
    }
}
