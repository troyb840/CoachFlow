import Link from "next/link"
import { SignOutButton } from "@/components/auth/sign-out-button" // Need to create this
import { User, Calendar, Settings, Clock, LayoutDashboard } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="p-6">
                    <h1 className="text-xl font-bold tracking-tight text-emerald-700 flex items-center gap-2">
                        <LayoutDashboard className="w-6 h-6" />
                        CoachFlow
                    </h1>
                </div>
                <nav className="flex-1 px-4 space-y-1">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 group">
                        <Calendar className="w-5 h-5 text-gray-400 group-hover:text-gray-500" />
                        Bookings
                    </Link>
                    <Link href="/dashboard/services" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 group">
                        <User className="w-5 h-5 text-gray-400 group-hover:text-gray-500" />
                        Services
                    </Link>
                    <Link href="/dashboard/availability" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 group">
                        <Clock className="w-5 h-5 text-gray-400 group-hover:text-gray-500" />
                        Availability
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 group">
                        <Settings className="w-5 h-5 text-gray-400 group-hover:text-gray-500" />
                        Settings
                    </Link>
                </nav>
                <div className="p-4 border-t border-gray-200">
                    {/* Placeholder for Sign Out */}
                    <SignOutButton />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>
        </div>
    )
}
