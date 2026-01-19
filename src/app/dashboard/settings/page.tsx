import { auth } from "@/auth"
import { getCoachProfile } from "@/app/actions/profile"
import { SettingsForm } from "@/components/dashboard/settings-form"

export default async function SettingsPage() {
    const profile = await getCoachProfile()

    return (
        <div className="p-8 max-w-2xl">
            <h1 className="text-2xl font-bold font-semibold text-gray-900 mb-8">Settings</h1>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-6">Profile Details</h2>
                <SettingsForm initialData={profile} />
            </div>
        </div>
    )
}
