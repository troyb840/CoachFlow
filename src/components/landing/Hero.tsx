import Link from "next/link"
import Image from "next/image"

export function Hero() {
    return (
        <div className="relative isolate pt-14">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                <Image
                    src="/hero-coach.jpg"
                    alt="Coach talking to a client"
                    fill
                    className="object-cover object-center"
                    priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-neutral-900/40 via-neutral-900/20 to-transparent mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:gap-x-10 lg:px-8 lg:py-40">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-auto">
                    <div className="flex">
                        <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-200 ring-1 ring-white/20 hover:ring-white/40">
                            CoachFlow
                        </div>
                    </div>
                    <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl text-balance">
                        Run your coaching sessions like a pro.
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-200 text-pretty">
                        Bookings, payments, and intake in one clean flow. Stop juggling emails and start coaching.
                    </p>
                    <div className="mt-10 flex items-center gap-x-6">
                        <Link
                            href="/sign-up"
                            className="rounded-full bg-emerald-custom px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all"
                        >
                            Get started
                        </Link>
                        <Link href="#demo" className="text-sm font-semibold leading-6 text-white hover:text-gray-200">
                            Book a demo <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

                {/* Optional Right Mockup */}
                <div className="mt-16 sm:mt-24 lg:mt-0 lg:flex-shrink-0 lg:flex-grow">
                    {/* Simple glassmorphism card */}
                    <div className="mx-auto w-[22rem] max-w-full drop-shadow-2xl lg:mr-0 lg:ml-auto">
                        <div className="rounded-2xl bg-white/95 p-6 ring-1 ring-gray-900/10 backdrop-blur-sm">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                                        JD
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-gray-900">Jane Doe</div>
                                        <div className="text-xs text-gray-500">Business Strategy Session</div>
                                    </div>
                                </div>
                                <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                                    Confirmed
                                </span>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Date</span>
                                    <span className="font-medium text-gray-900">Fri, Oct 24</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Time</span>
                                    <span className="font-medium text-gray-900">10:00 AM - 11:00 AM</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Payment</span>
                                    <span className="font-medium text-emerald-600">$150.00 Paid</span>
                                </div>
                            </div>
                            <div className="mt-6">
                                <button className="w-full rounded-md bg-gray-50 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 border border-gray-200">
                                    View Session Details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
