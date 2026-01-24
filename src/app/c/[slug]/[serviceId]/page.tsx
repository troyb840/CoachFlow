import { db } from "@/lib/db"
import { services, bookings } from "@/db/schema"
import { eq, and, gte, lte } from "drizzle-orm"
import { notFound } from "next/navigation"
import { BookingScheduler } from "@/components/booking/booking-scheduler"

export default async function ServiceBookingPage({ params }: { params: Promise<{ slug: string, serviceId: string }> }) {
    const { slug, serviceId } = await params

    const service = await db.query.services.findFirst({
        where: eq(services.id, serviceId),
        with: {
            coach: {
                with: { availability: true, user: true }
            }
        }
    })

    if (!service || service.coach.slug !== slug) notFound()

    // Fetch busy slots for the next X days (e.g. 30)
    // For MVP, we'll fetch confirmed bookings for this coach
    const now = new Date()
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(now.getDate() + 30)

    const busySlots = await db.query.bookings.findMany({
        where: and(
            eq(bookings.coachId, service.coachId),
            eq(bookings.status, "CONFIRMED"),
            gte(bookings.startTime, now),
            lte(bookings.startTime, thirtyDaysFromNow)
        ),
        columns: { startTime: true, endTime: true }
    })

    // Serialize dates for client component
    const busy = busySlots.map((s: { startTime: Date; endTime: Date }) => ({ start: s.startTime.toISOString(), end: s.endTime.toISOString() }))

    return (
        <div className="sm:mx-auto sm:w-full sm:max-w-4xl">
            <BookingScheduler
                service={service}
                coach={service.coach}
                busySlots={busy}
            />
        </div>
    )
}
