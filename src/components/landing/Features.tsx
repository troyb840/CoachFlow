import { Calendar, CreditCard, Users, LayoutDashboard } from "lucide-react"

const features = [
    {
        name: 'Online booking for 1:1 sessions',
        description: 'Clients can book directly into your calendar. No more back-and-forth emails.',
        icon: Calendar,
    },
    {
        name: 'Secure payments via Stripe',
        description: 'Accept credit card payments instantly when a client books a session.',
        icon: CreditCard,
    },
    {
        name: 'Custom intake forms',
        description: 'Gather requirements, goals, and background info before the session starts.',
        icon: Users, // Closest match for intake/forms
    },
    {
        name: 'Upcoming sessions dashboard',
        description: 'See your entire schedule at a glance and manage client details easily.',
        icon: LayoutDashboard,
    },
]

export function Features() {
    return (
        <div id="features" className="bg-off-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-emerald-custom">Everything you need</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                        Run your coaching sessions like a pro
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-gray">
                        Focus on your clients, not the admin work. CoachFlow handles the logistics so you can deliver value.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                        {features.map((feature) => (
                            <div key={feature.name} className="relative pl-16 group hover:bg-white p-4 rounded-2xl transition-colors">
                                <dt className="text-base font-semibold leading-7 text-charcoal">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-custom/10 group-hover:bg-emerald-custom transition-colors">
                                        <feature.icon className="h-6 w-6 text-emerald-custom group-hover:text-white transition-colors" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-gray pl-4 lg:pl-0">
                                    {feature.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}
