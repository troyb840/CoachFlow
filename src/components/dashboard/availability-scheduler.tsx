'use client'

import { useState, useTransition } from 'react'
import { updateAvailability } from '@/app/actions/availability'
import { toast } from 'react-hot-toast'

interface Rule {
    dayOfWeek: number
    startTimeMinutes: number
    endTimeMinutes: number
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function minutesToTime(m: number) {
    const h = Math.floor(m / 60)
    const min = m % 60
    return `${h.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`
}

function timeToMinutes(t: string) {
    const [h, m] = t.split(':').map(Number)
    return h * 60 + m
}

export function AvailabilityScheduler({ initialRules }: { initialRules: any[] }) {
    // Flatten rules into a simpler map for UI: day -> {start, end, enabled}
    // This simple UI assumes 1 slot per day for MVP simplicity
    const [schedule, setSchedule] = useState(() => {
        return DAYS.map((day, idx) => {
            const rule = initialRules.find(r => r.dayOfWeek === idx)
            return {
                dayOfWeek: idx,
                enabled: !!rule,
                start: rule ? minutesToTime(rule.startTimeMinutes) : "09:00",
                end: rule ? minutesToTime(rule.endTimeMinutes) : "17:00"
            }
        })
    })

    const [isPending, startTransition] = useTransition()

    const handleSave = () => {
        const rulesToSave = schedule
            .filter(d => d.enabled)
            .map(d => ({
                dayOfWeek: d.dayOfWeek,
                startTimeMinutes: timeToMinutes(d.start),
                endTimeMinutes: timeToMinutes(d.end)
            }))

        startTransition(async () => {
            const res = await updateAvailability(rulesToSave)
            if (res.success) {
                toast.success("Availability updated")
            } else {
                toast.error(res.error || "Failed to save")
            }
        })
    }

    const handleChange = (idx: number, field: string, value: any) => {
        const newSchedule = [...schedule]
        newSchedule[idx] = { ...newSchedule[idx], [field]: value }
        setSchedule(newSchedule)
    }

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                {schedule.map((day, idx) => (
                    <div key={idx} className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0">
                        <div className="w-32 flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={day.enabled}
                                onChange={(e) => handleChange(idx, 'enabled', e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-600"
                            />
                            <span className={day.enabled ? 'font-medium text-gray-900' : 'text-gray-400'}>{DAYS[idx]}</span>
                        </div>

                        {day.enabled ? (
                            <div className="flex items-center gap-2">
                                <input
                                    type="time"
                                    value={day.start}
                                    onChange={(e) => handleChange(idx, 'start', e.target.value)}
                                    className="block rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 px-2"
                                />
                                <span className="text-gray-500">-</span>
                                <input
                                    type="time"
                                    value={day.end}
                                    onChange={(e) => handleChange(idx, 'end', e.target.value)}
                                    className="block rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 px-2"
                                />
                            </div>
                        ) : (
                            <div className="text-sm text-gray-400 italic">Unavailable</div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-end pt-4">
                <button
                    onClick={handleSave}
                    disabled={isPending}
                    className="rounded-md bg-emerald-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-50"
                >
                    {isPending ? 'Saving Changes...' : 'Save Availability'}
                </button>
            </div>
        </div>
    )
}
