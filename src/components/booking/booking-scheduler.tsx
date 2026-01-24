'use client'

import { useState, useTransition } from 'react'
import { format, addDays, isSameDay, startOfDay, parseISO } from 'date-fns'
import { createBookingSession } from '@/app/actions/booking'
import { ArrowLeft, Calendar as CalendarIcon, Clock, Check, MapPin } from 'lucide-react'
import { toast } from 'react-hot-toast'

interface BookingSchedulerProps {
    service: any
    coach: any
    busySlots: { start: string, end: string }[]
}

export function BookingScheduler({ service, coach, busySlots }: BookingSchedulerProps) {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null)
    const [selectedTime, setSelectedTime] = useState<string | null>(null) // ISO string
    const [step, setStep] = useState(1) // 1=Time, 2=Intake
    const [isPending, startTransition] = useTransition()

    // Generate next 14 days
    const days = Array.from({ length: 14 }).map((_, i) => addDays(new Date(), i))

    // Helper to get slots for a date
    const getSlotsForDate = (date: Date) => {
        const dayOfWeek = date.getDay() // 0-6
        const rule = coach.availability.find((r: any) => r.dayOfWeek === dayOfWeek)

        if (!rule) return []

        const slots = []
        let currentMinutes = rule.startTimeMinutes
        const endMinutes = rule.endTimeMinutes

        const dateStart = startOfDay(date)

        while (currentMinutes + service.durationMinutes <= endMinutes) {
            // Construct slot start Date
            const slotDate = new Date(dateStart.getTime() + currentMinutes * 60000)
            const slotEnd = new Date(slotDate.getTime() + service.durationMinutes * 60000)

            // Skip past times if today
            if (slotDate < new Date()) {
                currentMinutes += service.durationMinutes // or step? strict duration steps
                continue
            }

            // Check collision
            const isBusy = busySlots.some(busy => {
                const busyStart = parseISO(busy.start)
                const busyEnd = parseISO(busy.end)
                return (slotDate < busyEnd && slotEnd > busyStart)
            })

            if (!isBusy) {
                slots.push(slotDate)
            }

            currentMinutes += service.durationMinutes
        }

        return slots
    }

    const availableSlots = selectedDate ? getSlotsForDate(selectedDate) : []

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!selectedTime) return

        const formData = new FormData(e.currentTarget)
        formData.append("serviceId", service.id)
        formData.append("startTime", selectedTime)

        // Answers
        const answers = {
            notes: formData.get("notes")
        }
        formData.append("answers", JSON.stringify(answers))

        startTransition(async () => {
            const res = await createBookingSession(formData)
            if (res.error) {
                toast.error("Something went wrong")
            } else if (res.url) {
                window.location.href = res.url
            }
        })
    }

    return (
        <div className="bg-white shadow sm:rounded-lg overflow-hidden flex flex-col md:flex-row h-full min-h-[600px]">
            {/* Left Panel: Summary */}
            <div className="md:w-1/3 bg-gray-50 p-6 border-r border-gray-200">
                <button
                    onClick={() => step === 2 ? setStep(1) : window.history.back()}
                    className="mb-6 flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back
                </button>

                <div className="text-center md:text-left">
                    <div className="h-16 w-16 rounded-full bg-emerald-100 mx-auto md:mx-0 flex items-center justify-center text-emerald-700 text-xl font-bold mb-4">
                        {coach.user.name?.[0] || 'C'}
                    </div>
                    <h2 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Coach</h2>
                    <p className="text-lg font-bold text-gray-900 mb-6">{coach.user.name}</p>

                    <h2 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Service</h2>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                    <div className="flex items-center text-gray-600 gap-4 mb-4 flex-wrap">
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {service.durationMinutes} min</span>
                        <span className="font-semibold">${(service.priceCents / 100).toFixed(2)}</span>
                        <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {service.locationType === 'ONLINE' ? 'Online' : service.locationType === 'IN_PERSON' ? 'In Person' : 'Hybrid'}
                        </span>
                    </div>
                    {service.locationDetails && (
                        <p className="text-sm text-gray-500 mb-4">
                            <span className="font-medium text-gray-900">Where:</span> {service.locationDetails}
                        </p>
                    )}
                    {service.description && <p className="text-sm text-gray-500">{service.description}</p>}
                </div>

                {selectedTime && (
                    <div className="mt-8 p-4 bg-emerald-50 rounded-md border border-emerald-100">
                        <div className="flex items-start gap-3">
                            <CalendarIcon className="w-5 h-5 text-emerald-600 mt-0.5" />
                            <div>
                                <p className="text-sm font-semibold text-emerald-900">
                                    {format(parseISO(selectedTime), 'EEEE, MMMM d')}
                                </p>
                                <p className="text-sm text-emerald-700">
                                    {format(parseISO(selectedTime), 'h:mm a')}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Panel: Picker or Form */}
            <div className="md:w-2/3 p-6 md:p-10 overflow-y-auto">
                {step === 1 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Select a Date & Time</h3>

                        {/* Day Picker (Horizontal) */}
                        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 custom-scrollbar">
                            {days.map((day) => {
                                const isSelected = selectedDate && isSameDay(day, selectedDate)
                                return (
                                    <button
                                        key={day.toISOString()}
                                        onClick={() => { setSelectedDate(day); setSelectedTime(null) }}
                                        className={`flex-shrink-0 w-16 h-20 rounded-lg border flex flex-col items-center justify-center transition-all ${isSelected ? 'border-emerald-600 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600' : 'border-gray-200 text-gray-700 hover:border-emerald-300'}`}
                                    >
                                        <span className="text-xs font-medium uppercase">{format(day, 'EEE')}</span>
                                        <span className="text-xl font-bold">{format(day, 'd')}</span>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Slots Grid */}
                        {selectedDate ? (
                            <div className="grid grid-cols-3 gap-3">
                                {availableSlots.length > 0 ? availableSlots.map(slot => (
                                    <button
                                        key={slot.toISOString()}
                                        onClick={() => {
                                            setSelectedTime(slot.toISOString())
                                            setStep(2)
                                        }}
                                        className="py-3 px-4 rounded-md border border-emerald-200 text-emerald-700 font-semibold hover:bg-emerald-600 hover:text-white transition-all text-sm"
                                    >
                                        {format(slot, 'h:mm a')}
                                    </button>
                                )) : (
                                    <div className="col-span-3 text-center py-10 text-gray-500">
                                        No available slots on this day.
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-10 text-gray-500">
                                Select a date to view availability.
                            </div>
                        )}
                    </div>
                )}

                {step === 2 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-md mx-auto">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Enter Details</h3>
                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input type="text" name="clientName" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input type="email" name="clientEmail" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone (Optional)</label>
                                <input type="tel" name="clientPhone" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Location (City/Region)</label>
                                <input type="text" name="clientLocation" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">What would you like to focus on?</label>
                                <textarea name="notes" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-2" />
                            </div>

                            <button type="submit" disabled={isPending} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 mt-6">
                                {isPending ? 'Processing...' : 'Confirm & Pay'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    )
}
