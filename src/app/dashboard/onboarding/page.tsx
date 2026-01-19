'use client'

import { useActionState, useState } from 'react'
import { upsertProfile } from '@/app/actions/profile'
import { createService } from '@/app/actions/service'
import { updateAvailability } from '@/app/actions/availability'
import { useRouter } from 'next/navigation'

// A simple 3-step wizard
export default function OnboardingPage() {
    const [step, setStep] = useState(1)
    const router = useRouter()

    // Step 1: Profile
    const [profileState, profileAction, profilePending] = useActionState(upsertProfile, null)

    // Step 2: Service
    const [serviceState, serviceAction, servicePending] = useActionState(createService, null)

    // Step 3: Availability (Basic M-F 9-5 for default)
    const handleAvailabilityDefault = async () => {
        // Hardcoded default for v1 onboarding ease
        const defaultRules = [1, 2, 3, 4, 5].map(day => ({
            dayOfWeek: day,
            startTimeMinutes: 540, // 9 AM
            endTimeMinutes: 1020 // 5 PM
        }))
        await updateAvailability(defaultRules)
        router.push('/dashboard')
    }

    // Advance steps on success
    if (step === 1 && profileState?.success) setStep(2)
    if (step === 2 && serviceState?.success) setStep(3)

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-lg space-y-8 bg-white p-10 rounded-xl shadow-lg">
                <div>
                    <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
                        {step === 1 && "Set up your profile"}
                        {step === 2 && "Create your first service"}
                        {step === 3 && "Set your availability"}
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Step {step} of 3
                    </p>
                </div>

                {/* Step 1: Profile Form */}
                {step === 1 && (
                    <form action={profileAction} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Unique Username (Slug)</label>
                            <div className="mt-1 flex rounded-md shadow-sm">
                                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                                    coachflow.com/c/
                                </span>
                                <input type="text" name="slug" required pattern="[a-z0-9-]+" className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm" placeholder="yourname" />
                            </div>
                            {profileState?.error && <p className="text-red-500 text-xs mt-1">{JSON.stringify(profileState.error)}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Bio</label>
                            <textarea name="bio" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" placeholder="I help people..." />
                        </div>
                        <div>
                            <button type="submit" disabled={profilePending} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50">
                                {profilePending ? 'Saving...' : 'Next'}
                            </button>
                        </div>
                    </form>
                )}

                {/* Step 2: Service Form */}
                {step === 2 && (
                    <form action={serviceAction} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Service Name</label>
                            <input type="text" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" placeholder="1:1 Coaching" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Duration (min)</label>
                                <input type="number" name="durationMinutes" defaultValue={60} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Price (Cents)</label>
                                <input type="number" name="priceCents" defaultValue={10000} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                                <p className="text-xs text-gray-500 mt-1">10000 = $100.00</p>
                            </div>
                        </div>
                        <div>
                            <button type="submit" disabled={servicePending} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50">
                                {servicePending ? 'Creating...' : 'Next'}
                            </button>
                        </div>
                    </form>
                )}

                {/* Step 3: Availability & Finish */}
                {step === 3 && (
                    <div className="space-y-6 text-center">
                        <p className="text-gray-600">
                            Almost done! For now, we'll set your availability to <strong>Mon-Fri, 9am - 5pm</strong>.
                            You can customize this in detail later from your dashboard.
                        </p>
                        <button onClick={handleAvailabilityDefault} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500">
                            Finish Setup & Go to Dashboard
                        </button>
                    </div>
                )}

            </div>
        </div>
    )
}
