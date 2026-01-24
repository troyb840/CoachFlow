import { db } from "@/lib/db"
import { coachProfiles, services } from "@/db/schema"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Clock, ArrowRight } from "lucide-react"

export default async function CoachPublicPage({ params }: { params: Promise<{ slug: string }> }) {
    // Await params correctly for Next.js 15+
    const { slug } = await params

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.slug, slug),
        with: {
            user: { columns: { name: true, image: true } },
            services: { where: eq(services.isActive, true) }
        }
    })

    if (!coach) notFound()

    return (
        <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
            <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                <div className="text-center mb-8">
                    {/* Avatar would go here */}
                    <div className="h-20 w-20 rounded-full bg-emerald-100 mx-auto flex items-center justify-center text-emerald-700 text-2xl font-bold mb-4">
                        {coach.user.name?.[0] || 'C'}
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">{coach.user.name}</h1>
                    {coach.bio && <p className="mt-2 text-gray-600 max-w-2xl mx-auto">{coach.bio}</p>}
                </div>

                <div className="border-t border-gray-200 pt-8">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Select a Service</h2>
                    <div className="grid gap-4 sm:grid-cols-1">
                        {coach.services.map(service => (
                            <Link
                                key={service.id}
                                href={`/c/${slug}/${service.id}`}
                                className="group relative flex items-center justify-between space-x-3 rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm focus-within:ring-2 focus-within:ring-emerald-500 focus-within:ring-offset-2 hover:border-emerald-400 hover:shadow-md transition-all"
                            >
                                <div className="min-w-0 flex-1">
                                    <div className="focus:outline-none">
                                        <span className="absolute inset-0" aria-hidden="true" />
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-gray-900">{service.name}</p>
                                            <p className="text-sm font-medium text-gray-900">${(service.priceCents / 100).toFixed(2)}</p>
                                        </div>
                                        <div className="flex items-center mt-1 text-sm text-gray-500 gap-4">
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {service.durationMinutes} mins
                                            </span>
                                            {service.description && (
                                                <span className="truncate max-w-[200px]">{service.description}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-emerald-500" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
