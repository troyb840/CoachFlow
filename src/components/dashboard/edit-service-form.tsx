'use client'

import { useActionState, useEffect } from 'react'
import { updateService } from '@/app/actions/service'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export function EditServiceForm({ service }: { service: any }) {
    const updateAction = updateService.bind(null, service.id)
    const [state, action, isPending] = useActionState(updateAction, null)
    const router = useRouter()

    useEffect(() => {
        if (state?.success) {
            toast.success("Service updated!")
            router.push('/dashboard/services')
        } else if (state?.error) {
            toast.error("Failed to update service")
        }
    }, [state, router])

    return (
        <form action={action} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Service Name</label>
                <input
                    type="text"
                    name="name"
                    defaultValue={service.name}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                    name="description"
                    defaultValue={service.description || ''}
                    rows={2}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Location Type</label>
                    <select
                        name="locationType"
                        defaultValue={service.locationType || "ONLINE"}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                    >
                        <option value="ONLINE">Online</option>
                        <option value="IN_PERSON">In Person</option>
                        <option value="HYBRID">Hybrid</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Location Details (Optional)</label>
                    <input
                        type="text"
                        name="locationDetails"
                        defaultValue={service.locationDetails || ''}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                        placeholder="Zoom link or Address"
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Minutes</label>
                    <input
                        type="number"
                        name="durationMinutes"
                        defaultValue={service.durationMinutes}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Price (USD)</label>
                    <input
                        type="number"
                        name="priceDollars"
                        defaultValue={(service.priceCents / 100).toFixed(2)}
                        min="0"
                        step="0.01"
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2"
                        placeholder="0.00"
                    />
                </div>
            </div>
            <div className="flex gap-4">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50"
                >
                    {isPending ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </form>
    )
}
