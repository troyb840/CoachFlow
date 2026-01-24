import Link from "next/link"

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-off-white border-t border-silver">
            <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
                <div className="flex justify-center space-x-6 md:order-2">
                    <Link href="#" className="text-slate-gray hover:text-charcoal text-sm">
                        Privacy
                    </Link>
                    <Link href="#" className="text-slate-gray hover:text-charcoal text-sm">
                        Terms
                    </Link>
                    <Link href="#" className="text-slate-gray hover:text-charcoal text-sm">
                        Contact
                    </Link>
                </div>
                <div className="mt-8 md:order-1 md:mt-0">
                    <p className="text-center text-xs leading-5 text-slate-gray">
                        &copy; {currentYear} CoachFlow. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
