'use client'

import { useActionState, useEffect, useRef } from 'react'
import { createService } from '@/app/actions/service'
import { toast } from 'react-hot-toast'

export function CreateServiceForm() {
    const [state, action, isPending] = useActionState(createService, null)
    const formRef = useRef<HTMLFormElement>(null)

    useEffect(() => {
        if (state?.success) {
            toast.success("Service created!")
            formRef.current?.reset()
        } else if (state?.error) {
            toast.error("Failed to create service")
        }
    }, [state])

    return (
        <form ref={formRef} action={action} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Service Name</label>
                <input type="text" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" placeholder="e.g. Discovery Call" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea name="description" rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Location Type</label>
                    <select name="locationType" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2">
                        <option value="ONLINE">Online</option>
                        <option value="IN_PERSON">In Person</option>
                        <option value="HYBRID">Hybrid</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Location Details (Optional)</label>
                    <input type="text" name="locationDetails" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" placeholder="Zoom link or Address" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Minutes</label>
                    <input type="number" name="durationMinutes" defaultValue={30} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Price (USD)</label>
                    <input type="number" name="priceDollars" defaultValue={0.00} min="0" step="0.01" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" placeholder="0.00" />
                </div>
            </div>
            <button type="submit" disabled={isPending} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50">
                {isPending ? 'Saving...' : 'Create Service'}
            </button>
        </form>
    )
}
