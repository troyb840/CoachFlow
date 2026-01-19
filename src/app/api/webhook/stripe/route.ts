import { prisma } from "@/lib/prisma"
import { stripe } from "@/lib/stripe"
import { sendEmail } from "@/lib/email"
import { headers } from "next/headers"
import { NextResponse } from "next/server"
import Stripe from "stripe"

export async function POST(req: Request) {
    const body = await req.text()
    const signature = (await headers()).get("Stripe-Signature") as string

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 })
    }

    const session = event.data.object as Stripe.Checkout.Session

    if (event.type === "checkout.session.completed") {
        const bookingId = session.metadata?.bookingId

        if (bookingId) {
            await prisma.booking.update({
                where: { id: bookingId },
                data: {
                    status: "CONFIRMED",
                    stripePaymentIntentId: session.payment_intent as string,
                },
            })

            const booking = await prisma.booking.findUnique({
                where: { id: bookingId },
                include: { client: true, service: true, coach: { include: { user: true } } }
            })

            if (booking && booking.coach.user.email) {
                const { client, service, coach } = booking
                const dateStr = booking.startTime.toLocaleString()

                // Email to Client
                await sendEmail({
                    to: client.email,
                    subject: `Booking Confirmed: ${service.name} with ${coach.user.name}`,
                    html: `<p>Hi ${client.name},</p><p>Your session is confirmed for ${dateStr}.</p>`
                })

                // Email to Coach
                await sendEmail({
                    to: coach.user.email,
                    subject: `New Booking: ${client.name}`,
                    html: `<p>You have a new booking for ${service.name} on ${dateStr}.</p>`
                })
            }
        }
    }

    return new NextResponse(null, { status: 200 })
}
