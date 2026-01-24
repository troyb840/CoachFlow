import { Share2, ClipboardList, Zap } from "lucide-react"

const steps = [
    {
        name: 'Share your booking link',
        description: 'Send clients your personal link. They pick a time slot that works for them and pay instantly to confirm.',
        icon: Share2,
    },
    {
        name: 'Capture intake automatically',
        description: 'Ask the right questions upfront. Get briefed on your client’s needs before the call even starts.',
        icon: ClipboardList,
    },
    {
        name: 'Deliver with confidence',
        description: 'Show up prepared. Every session is booked, paid, and organized in your dashboard.',
        icon: Zap,
    },
]

export function HowItWorks() {
    return (
        <div className="bg-white py-24 sm:py-32 border-t border-gray-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-emerald-custom">How CoachFlow Works</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                        Simplify your workflow in 3 steps
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {steps.map((feature) => (
                            <div key={feature.name} className="flex flex-col items-center text-center">
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">
                                    <feature.icon className="h-8 w-8 text-emerald-custom" aria-hidden="true" />
                                </div>
                                <dt className="text-xl font-semibold leading-7 text-charcoal">
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-gray">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}
