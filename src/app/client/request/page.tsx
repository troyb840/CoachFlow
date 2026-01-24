
import { db } from "@/lib/db"
import { coachProfiles } from "@/db/schema"
import { desc } from "drizzle-orm"
import Link from "next/link"

export default async function RequestAppointment() {
    // Fetch coaches
    const coaches = await db.query.coachProfiles.findMany({
        with: { user: true, services: true },
        limit: 20
    })

    return (
        <div className="space-y-8">
            <div className="md:flex md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-7 text-charcoal sm:truncate sm:text-3xl sm:tracking-tight">
                        Request Appointment
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">Choose a coach and service to get started.</p>
                </div>
            </div>

            <ul role="list" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {coaches.map((coach) => (
                    <li key={coach.id} className="col-span-1 divide-y divide-gray-200 rounded-lg bg-white shadow">
                        <div className="flex w-full items-center justify-between space-x-6 p-6">
                            <div className="flex-1 truncate">
                                <div className="flex items-center space-x-3">
                                    <h3 className="truncate text-sm font-medium text-gray-900">{coach.user.name}</h3>
                                </div>
                                <p className="mt-1 truncate text-xs text-gray-500">{coach.bio || "No bio available"}</p>
                            </div>
                            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-lg">
                                {coach.user.name?.[0]?.toUpperCase()}
                            </div>
                        </div>
                        <div>
                            <div className="-mt-px flex divide-x divide-gray-200">
                                <div className="flex w-0 flex-1">
                                    <div className="p-4 w-full">
                                        <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Services</h4>
                                        <ul className="space-y-2">
                                            {coach.services.length > 0 ? coach.services.map(service => (
                                                <li key={service.id}>
                                                    <Link
                                                        href={`/c/${coach.slug}/${service.id}`}
                                                        className="block text-sm text-emerald-600 hover:text-emerald-500 hover:underline truncate"
                                                    >
                                                        {service.name} ({service.durationMinutes} min)
                                                    </Link>
                                                </li>
                                            )) : (
                                                <li className="text-xs text-gray-400">No services listed</li>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
