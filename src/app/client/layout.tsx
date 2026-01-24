
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { SignOutButton } from "@/components/auth/sign-out-button"

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
    const session = await auth()

    // @ts-ignore
    if (!session?.user || session.user.role !== 'CLIENT') {
        redirect("/login/client")
    }

    return (
        <div className="min-h-screen bg-off-white">
            <nav className="bg-white border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex flex-shrink-0 items-center">
                                <Link href="/client/dashboard" className="text-xl font-bold text-emerald-custom">
                                    CoachFlow <span className="text-xs text-gray-400 font-normal">Client Portal</span>
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500 hidden sm:block">
                                {session.user.name}
                            </span>
                            <SignOutButton />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
