'use server'

import { db } from "@/lib/db"
import { services, bookings, clients, intakeResponses, coachProfiles } from "@/db/schema"
import { eq, and, or, lt, gt } from "drizzle-orm"
import { stripe } from "@/lib/stripe"
import { headers } from "next/headers"
import { z } from "zod"

const bookingSchema = z.object({
    serviceId: z.string(),
    startTime: z.string().datetime(), // ISO string from frontend
    clientName: z.string().min(1),
    clientEmail: z.string().email(),
    clientPhone: z.string().optional(),
    clientLocation: z.string().optional(),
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
        clientLocation: formData.get("clientLocation"),
        answers: JSON.parse(formData.get("answers") as string || '{}'),
    })

    if (!validated.success) {
        return { error: validated.error.flatten().fieldErrors }
    }

    const { serviceId, startTime, clientName, clientEmail, clientPhone, clientLocation, answers } = validated.data

    try {
        const service = await db.query.services.findFirst({
            where: eq(services.id, serviceId),
            with: { coach: true }
        })

        if (!service) return { error: "Service not found" }

        // Ensure coach exists (for type safety mostly, since logic implies it exists)
        if (!service.coach) return { error: "Coach not found" }

        // Calculate end time
        const start = new Date(startTime)
        const end = new Date(start.getTime() + service.durationMinutes * 60000)

        // Check availability (basic check: overlap with existing CONFIRMED bookings)
        // Real app needs to check AvailabilityRules too, but frontend usually filters that.
        const conflict = await db.query.bookings.findFirst({
            where: and(
                eq(bookings.coachId, service.coachId),
                eq(bookings.status, "CONFIRMED"),
                or(
                    and(lt(bookings.startTime, end), gt(bookings.endTime, start))
                )
            )
        })

        if (conflict) {
            return { error: "Time slot no longer available" }
        }

        // Upsert Client (simple logic: match by email for this coach)
        let client = await db.query.clients.findFirst({
            where: and(
                eq(clients.coachId, service.coachId),
                eq(clients.email, clientEmail)
            )
        })

        if (!client) {
            const [newClient] = await db.insert(clients).values({
                coachId: service.coachId,
                name: clientName,
                email: clientEmail,
                phone: clientPhone,
                location: clientLocation,
            }).returning()
            client = newClient
        } else {
            if (clientPhone || clientLocation) {
                await db.update(clients).set({
                    phone: clientPhone || client.phone,
                    location: clientLocation || client.location
                }).where(eq(clients.id, client.id))
            }
        }

        // Create PENDING Booking
        const [booking] = await db.insert(bookings).values({
            coachId: service.coachId,
            serviceId: service.id,
            clientId: client.id,
            startTime: start,
            endTime: end,
            status: "PENDING",
        }).returning()

        // Create Intake Response
        if (booking) {
            await db.insert(intakeResponses).values({
                bookingId: booking.id,
                answers: JSON.stringify(answers)
            })
        }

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
