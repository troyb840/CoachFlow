
const audiences = [
    "Life Coaches",
    "Business Coaches",
    "Fitness Coaches",
    "Career Coaches",
    "Mindset Coaches",
    "Consultants",
    "Mentors",
    "Tutors"
]

export function WhoItsFor() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                        Built for modern coaches
                    </h2>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        {audiences.map((item) => (
                            <span
                                key={item}
                                className="inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 hover:bg-emerald-100 transition-colors cursor-default"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
