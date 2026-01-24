import { db } from "@/lib/db"
import { bookings } from "@/db/schema"
import { eq } from "drizzle-orm"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { notFound } from "next/navigation"

export const dynamic = 'force-dynamic'

export default async function BookingSuccessPage({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ bookingId: string }>;
}) {
    const { slug } = await params
    const { bookingId } = await searchParams

    if (!bookingId) notFound()

    const booking = await db.query.bookings.findFirst({
        where: eq(bookings.id, bookingId),
        with: { service: true, coach: true }
    })

    // Basic security check: ensure booking belongs to the coach in the URL
    if (!booking || booking.coach.slug !== slug) notFound()

    return (
        <div className="bg-white py-16 px-4 shadow sm:rounded-lg sm:px-10 max-w-lg mx-auto text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-500 mb-8">
                You are all set for your session with {booking.coach.slug}. A confirmation email has been sent to you.
            </p>

            <div className="bg-gray-50 rounded-lg p-6 text-left mb-8">
                <h3 className="font-semibold text-gray-900 mb-2">{booking.service.name}</h3>
                <p className="text-gray-600">{booking.startTime.toLocaleString()}</p>
            </div>

            <Link
                href={`/c/${slug}`}
                className="text-emerald-600 font-medium hover:text-emerald-500"
            >
                &larr; Return to Profile
            </Link>
        </div>
    )
}
