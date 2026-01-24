
import Link from "next/link"
import { db } from "@/lib/db"
import { services } from "@/db/schema"
import { eq } from "drizzle-orm"

async function getServices(coachId: string) {
    return await db.query.services.findMany({
        where: eq(services.coachId, coachId),
    })
}

export async function ServicesPanel({ coachId }: { coachId: string }) {
    const serviceList = await getServices(coachId)

    return (
        <div className="bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                <h3 className="text-base font-semibold leading-6 text-gray-900">Your Services</h3>
                <Link
                    href="/dashboard/services"
                    className="rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                >
                    Manage
                </Link>
            </div>
            <div className="border-t border-gray-200">
                <ul role="list" className="divide-y divide-gray-200">
                    {serviceList.length === 0 ? (
                        <li className="px-4 py-4 text-sm text-gray-500">No services created yet.</li>
                    ) : (
                        serviceList.map((service) => (
                            <li key={service.id} className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <div className="truncate">
                                        <p className="truncate text-sm font-medium text-emerald-600">{service.name}</p>
                                        <p className="mt-1 truncate text-xs text-gray-500">{service.durationMinutes} mins</p>
                                    </div>
                                    <div className="ml-2 flex-shrink-0 flex flex-col items-end">
                                        <p className="inline-flex rounded-full bg-green-50 px-2 text-xs font-semibold leading-5 text-green-800">
                                            ${(service.priceCents / 100).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    )
}
