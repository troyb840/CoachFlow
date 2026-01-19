import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { BookingScheduler } from "@/components/booking/booking-scheduler"

export default async function ServiceBookingPage({ params }: { params: Promise<{ slug: string, serviceId: string }> }) {
    const { slug, serviceId } = await params

    const service = await prisma.service.findUnique({
        where: { id: serviceId },
        include: { coach: { include: { availability: true } } }
    })

    if (!service || service.coach.slug !== slug) notFound()

    // Fetch busy slots for the next X days (e.g. 30)
    // For MVP, we'll fetch confirmed bookings for this coach
    const now = new Date()
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(now.getDate() + 30)

    const busySlots = await prisma.booking.findMany({
        where: {
            coachId: service.coachId,
            status: "CONFIRMED",
            startTime: { gte: now, lte: thirtyDaysFromNow }
        },
        select: { startTime: true, endTime: true }
    })

    // Serialize dates for client component
    const busy = busySlots.map(s => ({ start: s.startTime.toISOString(), end: s.endTime.toISOString() }))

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
