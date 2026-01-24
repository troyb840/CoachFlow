import Link from "next/link"

export function Header() {
    return (
        <header className="absolute inset-x-0 top-0 z-50">
            <nav className="flex items-center justify-between p-6 lg:px-8 max-w-7xl mx-auto" aria-label="Global">
                <div className="flex lg:flex-1">
                    <Link href="/" className="-m-1.5 p-1.5 text-2xl font-bold text-emerald-custom">
                        CoachFlow
                    </Link>
                </div>

                {/* Mobile menu button could go here, for now simple desktop nav */}

                <div className="hidden lg:flex lg:gap-x-12">
                    <Link href="#features" className="text-sm font-semibold leading-6 text-charcoal hover:text-emerald-custom transition-colors">
                        Features
                    </Link>
                    <Link href="#pricing" className="text-sm font-semibold leading-6 text-charcoal hover:text-emerald-custom transition-colors">
                        Pricing
                    </Link>
                </div>

                <div className="flex flex-1 justify-end gap-x-4 items-center">
                    <Link href="/sign-in" className="hidden lg:block text-sm font-semibold leading-6 text-charcoal hover:text-emerald-custom transition-colors">
                        Log in
                    </Link>
                    <Link
                        href="/sign-up"
                        className="rounded-full bg-emerald-custom px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                        Get started
                    </Link>
                </div>
            </nav>
        </header>
    )
}
