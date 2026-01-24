import Link from "next/link"

export function FinalCTA() {
    return (
        <div className="bg-white">
            <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                        Ready to simplify your coaching operations?
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-gray">
                        Let clients book, pay, and prepare in one clean flow. Join other coaches who are delivering a professional experience.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link
                            href="/sign-up"
                            className="rounded-full bg-emerald-custom px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all"
                        >
                            Get started
                        </Link>
                        <Link href="#features" className="text-sm font-semibold leading-6 text-charcoal hover:text-emerald-custom transition-colors">
                            Learn more <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
