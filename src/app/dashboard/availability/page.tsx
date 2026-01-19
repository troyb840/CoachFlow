import { auth } from "@/auth"
import { getAvailability } from "@/app/actions/availability"
import { AvailabilityScheduler } from "@/components/dashboard/availability-scheduler"

export default async function AvailabilityPage() {
    const rules = await getAvailability()

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold font-semibold text-gray-900">Availability</h1>
                <p className="mt-2 text-sm text-gray-700">
                    Set your recurring weekly availability.
                </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <AvailabilityScheduler initialRules={rules} />
            </div>
        </div>
    )
}
