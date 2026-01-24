'use client'

import { useActionState, useEffect } from 'react'
import { upsertProfile } from '@/app/actions/profile'
import { toast } from 'react-hot-toast'

export function SettingsForm({ initialData }: { initialData: any }) {
    const [state, action, isPending] = useActionState(upsertProfile, null)

    useEffect(() => {
        if (state?.success) toast.success("Settings saved")
        if (state?.error) toast.error("Failed to save settings")
    }, [state])

    return (
        <form action={action} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700">Handle (Slug)</label>
                <div className="mt-1 flex rounded-md shadow-sm">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                        coachflow.com/c/
                    </span>
                    <input
                        type="text"
                        name="slug"
                        defaultValue={initialData?.slug || ''}
                        required
                        pattern="[a-z0-9-]+"
                        className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Bio</label>
                <textarea
                    name="bio"
                    defaultValue={initialData?.bio || ''}
                    rows={4}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                    type="text"
                    name="phone"
                    defaultValue={initialData?.phone || ''}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                />
                <p className="mt-1 text-xs text-gray-500">Used for client communication, not public unless you choose.</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input
                    type="text"
                    name="location"
                    defaultValue={initialData?.location || ''}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                    placeholder="e.g. New York, NY or Remote"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Timezone</label>
                <select
                    name="timezone"
                    defaultValue={initialData?.timezone || 'UTC'}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                >
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">Eastern Time (US & Canada)</option>
                    <option value="America/Los_Angeles">Pacific Time (US & Canada)</option>
                    <option value="Europe/London">London</option>
                    {/* Add more as needed */}
                </select>
            </div>

            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={isPending}
                    className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50"
                >
                    {isPending ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </form>
    )
}
