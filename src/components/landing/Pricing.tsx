import Link from "next/link"
import { Check } from "lucide-react"

const includedFeatures = [
    'Unlimited bookings',
    'Unlimited clients',
    'Automated emails',
    'Client intake forms',
    'Stripe integration',
    'Calendar sync',
]

export function Pricing() {
    return (
        <div id="pricing" className="bg-off-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl sm:text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">Simple pricing for solo coaches</h2>
                    <p className="mt-6 text-lg leading-8 text-slate-gray">
                        One simple plan. Everything you need to manage your coaching business.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-gray-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none">
                    <div className="p-8 sm:p-10 lg:flex-auto">
                        <h3 className="text-2xl font-bold tracking-tight text-charcoal">Complete Coaching</h3>
                        <p className="mt-6 text-base leading-7 text-slate-gray">
                            All the tools you need to book clients, take payments, and prepare for sessions. No hidden fees.
                        </p>
                        <div className="mt-10 flex items-center gap-x-4">
                            <h4 className="flex-none text-sm font-semibold leading-6 text-emerald-custom">What’s included</h4>
                            <div className="h-px flex-auto bg-gray-100" />
                        </div>
                        <ul role="list" className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6 text-slate-gray sm:grid-cols-2 sm:gap-6">
                            {includedFeatures.map((feature) => (
                                <li key={feature} className="flex gap-x-3">
                                    <Check className="h-6 w-5 flex-none text-emerald-custom" aria-hidden="true" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
                        <div className="rounded-2xl bg-gray-50 py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-16">
                            <div className="mx-auto max-w-xs px-8">
                                <p className="text-base font-semibold text-slate-gray">Monthly Membership</p>
                                <p className="mt-6 flex items-baseline justify-center gap-x-2">
                                    <span className="text-5xl font-bold tracking-tight text-charcoal">$19</span>
                                    <span className="text-sm font-semibold leading-6 tracking-wide text-slate-gray">USD</span>
                                </p>
                                <Link
                                    href="/sign-up"
                                    className="mt-10 block w-full rounded-md bg-emerald-custom px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
                                >
                                    Join the beta
                                </Link>
                                <p className="mt-6 text-xs leading-5 text-slate-gray">
                                    No credit card required for trial <br /> Cancel anytime
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
