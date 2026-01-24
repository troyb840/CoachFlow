'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday, parseISO } from 'date-fns'

type Booking = {
    id: string
    startTime: Date
    endTime: Date
    client: { name: string, phone?: string | null, location?: string | null }
    service: { name: string, locationType?: string | null }
    status: 'PENDING' | 'CONFIRMED' | 'CANCELLED'
}

export function CoachCalendar({ bookings }: { bookings: Booking[] }) {
    const [currentMonth, setCurrentMonth] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(new Date())

    const daysInMonth = eachDayOfInterval({
        start: startOfMonth(currentMonth),
        end: endOfMonth(currentMonth),
    })

    const bookingsForSelectedDate = bookings.filter(booking =>
        isSameDay(booking.startTime, selectedDate)
    )

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1))
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1))

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Calendar Grid */}
            <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                        {format(currentMonth, 'MMMM yyyy')}
                    </h3>
                    <div className="flex space-x-2">
                        <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full">
                            <ChevronLeft className="h-5 w-5 text-gray-600" />
                        </button>
                        <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full">
                            <ChevronRight className="h-5 w-5 text-gray-600" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-2">
                    <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                </div>

                <div className="grid grid-cols-7 gap-1">
                    {/* Padding for start of month - simplified for demo, ideally correct offset */}
                    {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
                        <div key={`padding-${i}`} className="h-10 sm:h-14"></div>
                    ))}

                    {daysInMonth.map((day) => {
                        const dayBookings = bookings.filter(b => isSameDay(b.startTime, day))
                        const hasBookings = dayBookings.length > 0
                        const isSelected = isSameDay(day, selectedDate)

                        return (
                            <button
                                key={day.toISOString()}
                                onClick={() => setSelectedDate(day)}
                                className={`
                                    relative flex flex-col items-center justify-center h-10 sm:h-14 rounded-lg text-sm font-medium transition-colors
                                    ${!isSameMonth(day, currentMonth) ? 'text-gray-300' : 'text-gray-900'}
                                    ${isSelected ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'hover:bg-gray-50'}
                                    ${isToday(day) && !isSelected ? 'text-emerald-600 font-bold border border-emerald-200' : ''}
                                `}
                            >
                                <time dateTime={format(day, 'yyyy-MM-dd')}>{format(day, 'd')}</time>
                                {hasBookings && (
                                    <span className={`mt-1 h-1.5 w-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-emerald-500'}`} />
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Day Schedule */}
            <div className="lg:w-80 bg-gray-50 rounded-xl p-6 h-fit border border-gray-100">
                <h4 className="text-base font-semibold text-gray-900 mb-4">
                    Schedule for {format(selectedDate, 'MMM d, yyyy')}
                </h4>

                {bookingsForSelectedDate.length === 0 ? (
                    <p className="text-sm text-gray-500 py-4 text-center">No bookings for this day.</p>
                ) : (
                    <ul className="space-y-3">
                        {bookingsForSelectedDate.map(booking => (
                            <li key={booking.id} className="bg-white p-3 rounded-md shadow-sm border border-gray-200">
                                <div className="flex justify-between items-start">
                                    <div className="font-medium text-sm text-gray-900">
                                        {format(booking.startTime, 'h:mm a')}
                                    </div>
                                    <span className={`
                                        inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset
                                        ${booking.status === 'CONFIRMED' ? 'bg-green-50 text-green-700 ring-green-600/20' :
                                            booking.status === 'PENDING' ? 'bg-yellow-50 text-yellow-800 ring-yellow-600/20' :
                                                'bg-red-50 text-red-700 ring-red-600/20'}
                                    `}>
                                        {booking.status}
                                    </span>
                                </div>
                                <div className="mt-1 text-sm text-gray-700 font-medium">
                                    {booking.client.name}
                                </div>
                                <div className="text-xs text-gray-500 mb-2">
                                    {booking.service.name}
                                </div>
                                <div className="border-t border-gray-100 pt-2 space-y-1">
                                    {booking.client.phone && <div className="text-xs text-gray-500">📞 {booking.client.phone}</div>}
                                    {booking.client.location && <div className="text-xs text-gray-500">📍 {booking.client.location}</div>}
                                    <div className="text-xs text-emerald-600 font-medium uppercase tracking-wide text-[10px]">
                                        {booking.service.locationType || 'ONLINE'}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}
