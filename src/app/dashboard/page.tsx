import { auth } from "@/auth"
import { db } from "@/lib/db"
import { coachProfiles, bookings } from "@/db/schema"
import { eq, desc } from "drizzle-orm"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ServicesPanel } from "@/components/dashboard/ServicesPanel"
import { CoachCalendar } from "@/components/dashboard/CoachCalendar"

export default async function DashboardPage() {
    const session = await auth()
    if (!session?.user?.id) redirect("/sign-in")

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })

    // Redirect to Onboarding if no profile
    if (!coach) {
        redirect("/dashboard/onboarding")
    }

    // Fetch bookings for the calendar (fetching all for now, can optimize to range later)
    // We cast the status to match the literal type expected by the component
    const allBookings = await db.query.bookings.findMany({
        where: eq(bookings.coachId, coach.id),
        orderBy: [desc(bookings.startTime)],
        with: { service: true, client: true }
    }) as any[]

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-8 flex justify-between items-center border-b border-gray-200 pb-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Coach Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {session.user.name}</p>
                </div>
                <div>
                    <Link
                        href={`/c/${coach.slug}`}
                        target="_blank"
                        className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                    >
                        View Public Page
                    </Link>
                </div>
            </header>

            <div className="flex flex-col xl:flex-row gap-8">
                {/* Left Column: Services & Future Widgets */}
                <div className="xl:w-1/3 space-y-8">
                    <section>
                        <ServicesPanel coachId={coach.id} />
                    </section>
                </div>

                {/* Right Column: Calendar */}
                <div className="xl:w-2/3">
                    <section className="bg-white shadow sm:rounded-lg p-6">
                        <div className="mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">Schedule</h2>
                            <p className="text-sm text-gray-500">Manage your upcoming sessions</p>
                        </div>
                        <CoachCalendar bookings={allBookings} />
                    </section>
                </div>
            </div>
        </div>
    )
}
