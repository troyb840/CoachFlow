import { auth } from "@/auth"
import { db } from "@/lib/db"
import { services } from "@/db/schema"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import { EditServiceForm } from "@/components/dashboard/edit-service-form"

async function getService(id: string, userId: string) {
    const service = await db.query.services.findFirst({
        where: eq(services.id, id),
        with: {
            coach: true
        }
    })

    if (!service || service.coach.userId !== userId) return null
    return service
}

export default async function EditServicePage({ params }: { params: Promise<{ serviceId: string }> }) {
    const session = await auth()
    if (!session?.user?.id) return notFound()

    const { serviceId } = await params
    const service = await getService(serviceId, session.user.id)

    if (!service) return notFound()

    return (
        <div className="p-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold font-semibold text-gray-900 mb-8">Edit Service</h1>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <EditServiceForm service={service} />
                </div>
            </div>
        </div>
    )
}
