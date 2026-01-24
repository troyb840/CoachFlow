
import { format } from "date-fns"

type Booking = {
    id: string
    startTime: Date
    endTime: Date
    status: string
    coach: {
        user: { name: string | null }
    }
    service: {
        name: string
        durationMinutes: number
        locationType?: string | null
        locationDetails?: string | null
    }
}

export function UpcomingAppointments({ bookings }: { bookings: Booking[] }) {
    if (bookings.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-lg border border-gray-200 border-dashed">
                <h3 className="mt-2 text-sm font-semibold text-gray-900">You don't have any upcoming sessions yet.</h3>
                <p className="mt-1 text-sm text-gray-500">Request an appointment to get started.</p>
            </div>
        )
    }

    return (
        <div className="overflow-hidden bg-white shadow sm:rounded-md">
            <ul role="list" className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                    <li key={booking.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full">
                                <div className="truncate">
                                    <div className="flex text-sm">
                                        <p className="font-medium text-emerald-600 truncate">{booking.service.name}</p>
                                        <p className="ml-1 flex-shrink-0 font-normal text-gray-500">
                                            with {booking.coach.user.name ?? 'Unknown Coach'}
                                        </p>
                                    </div>
                                    <div className="mt-2 text-sm text-gray-500 space-y-1 sm:space-y-0 sm:flex sm:gap-4">
                                        <div className="flex items-center">
                                            {format(booking.startTime, "MMM d, yyyy 'at' h:mm a")}
                                        </div>
                                        <div className="hidden sm:block">&middot;</div>
                                        <div>{booking.service.durationMinutes} mins</div>
                                        {(booking.service.locationDetails || booking.service.locationType) && (
                                            <>
                                                <div className="hidden sm:block">&middot;</div>
                                                <div className="flex items-center gap-1">
                                                    📍 {booking.service.locationDetails || (booking.service.locationType === 'ONLINE' ? 'Online' : booking.service.locationType?.replace('_', ' '))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div className="mt-2 sm:mt-0 flex-shrink-0">
                                    <span className={`
                                        inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                                        ${booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'}
                                    `}>
                                        {booking.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
