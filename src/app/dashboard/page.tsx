import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function DashboardPage() {
    const session = await auth()
    if (!session?.user?.id) redirect("/sign-in")

    const coach = await prisma.coachProfile.findUnique({
        where: { userId: session.user.id }
    })

    // Redirect to Onboarding if no profile
    if (!coach) {
        redirect("/dashboard/onboarding")
    }

    // Fetch upcoming bookings
    const bookings = await prisma.booking.findMany({
        where: {
            coachId: coach.id,
            startTime: { gte: new Date() }, // Future bookings only
            status: "CONFIRMED"
        },
        orderBy: { startTime: 'asc' },
        include: { service: true, client: true }
    })

    return (
        <div className="p-8">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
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

            <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Bookings</h2>
                {bookings.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg border border-gray-200 border-dashed">
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">No bookings yet</h3>
                        <p className="mt-1 text-sm text-gray-500">Share your profile link to get started.</p>
                    </div>
                ) : (
                    <div className="overflow-hidden bg-white shadow sm:rounded-md">
                        <ul role="list" className="divide-y divide-gray-200">
                            {bookings.map((booking) => (
                                <li key={booking.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                                    <div className="flex items-center justify-between">
                                        <div className="truncate">
                                            <div className="flex text-sm">
                                                <p className="font-medium text-indigo-600 truncate">{booking.service.name}</p>
                                                <p className="ml-1 flex-shrink-0 font-normal text-gray-500">
                                                    with {booking.client.name}
                                                </p>
                                            </div>
                                            <div className="mt-2 flex">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    {booking.startTime.toLocaleString()}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>
        </div>
    )
}
