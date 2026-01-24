
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { bookings, coachProfiles } from "@/db/schema"
import { eq, and, gte, asc } from "drizzle-orm"
import { UpcomingAppointments } from "@/components/client/UpcomingAppointments"
import Link from "next/link"

export default async function ClientDashboard() {
    const session = await auth()

    if (!session?.user?.id) return null

    // Fetch upcoming bookings for this client
    const upcomingBookings = await db.query.bookings.findMany({
        where: and(
            eq(bookings.clientId, session.user.id),
            // Show all future bookings regardless of status (CONFIRMED/PENDING/CANCELLED) to keep history visible or just filtered
            // For now showing CONFIRMED and PENDING in future
            gte(bookings.startTime, new Date())
        ),
        orderBy: [asc(bookings.startTime)],
        with: {
            service: true,
            coach: {
                with: { user: true }
            } // We need to fetch the coach's user to get the name
        }
    }) as any[] // simplify typing for now

    return (
        <div className="space-y-8">
            <div className="md:flex md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-7 text-charcoal sm:truncate sm:text-3xl sm:tracking-tight">
                        Your Sessions
                    </h2>
                </div>
                <div className="mt-4 flex md:ml-4 md:mt-0">
                    <Link
                        href="/client/request"
                        className="ml-3 inline-flex items-center rounded-md bg-emerald-custom px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
                    >
                        Request New Appointment
                    </Link>
                </div>
            </div>

            <section>
                <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Upcoming Appointments</h3>
                <UpcomingAppointments bookings={upcomingBookings} />
            </section>

            <section className="bg-gray-50 rounded-lg p-8 text-center border border-gray-100 border-dashed">
                <h3 className="text-md font-semibold text-gray-900">Find new coaches or services</h3>
                <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 mt-2">
                    Coming Soon
                </span>
            </section>
        </div>
    )
}
