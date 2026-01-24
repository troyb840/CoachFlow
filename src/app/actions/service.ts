'use server'

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { services, coachProfiles } from "@/db/schema"
import { eq, desc } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const serviceSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    durationMinutes: z.coerce.number().min(5),
    priceCents: z.coerce.number().min(0),
    locationType: z.string().default("ONLINE"),
    locationDetails: z.string().optional(),
})

export async function createService(prevState: any, formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })
    if (!coach) return { error: "Coach profile not found" }

    const priceDollars = parseFloat(formData.get("priceDollars") as string) || 0
    const priceCents = Math.round(priceDollars * 100)

    const validated = serviceSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        durationMinutes: formData.get("durationMinutes"),
        priceCents: priceCents,
        locationType: formData.get("locationType") || "ONLINE",
        locationDetails: formData.get("locationDetails") || undefined,
    })

    if (!validated.success) return { error: validated.error.flatten().fieldErrors }

    try {
        await db.insert(services).values({
            coachId: coach.id,
            ...validated.data,
            isActive: true
        })
        revalidatePath("/dashboard/services")
        return { success: true }
    } catch (error) {
        return { error: "Failed to create service" }
    }
}

export async function updateService(id: string, prevState: any, formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })
    if (!coach) return { error: "Coach profile not found" }

    const priceDollars = parseFloat(formData.get("priceDollars") as string) || 0
    const priceCents = Math.round(priceDollars * 100)

    const validated = serviceSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        durationMinutes: formData.get("durationMinutes"),
        priceCents: priceCents,
        locationType: formData.get("locationType") || "ONLINE",
        locationDetails: formData.get("locationDetails") || undefined,
    })

    if (!validated.success) return { error: validated.error.flatten().fieldErrors }

    try {
        // Verify ownership and existence
        const service = await db.query.services.findFirst({
            where: eq(services.id, id)
        })

        if (!service || service.coachId !== coach.id) return { error: "Service not found or unauthorized" }

        await db.update(services).set(validated.data).where(eq(services.id, id))

        revalidatePath("/dashboard/services")
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: "Failed to update service" }
    }
}

export async function deleteService(id: string) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })
    if (!coach) return { error: "Coach profile not found" }

    try {
        const service = await db.query.services.findFirst({
            where: eq(services.id, id)
        })
        if (!service || service.coachId !== coach.id) return { error: "Unauthorized" }

        await db.delete(services).where(eq(services.id, id))
        revalidatePath("/dashboard/services")
        return { success: true }
    } catch (error) {
        return { error: "Failed to delete" }
    }
}

export async function getServices() {
    const session = await auth()
    if (!session?.user?.id) return []
    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })
    if (!coach) return []
    return db.query.services.findMany({
        where: eq(services.coachId, coach.id),
        orderBy: [desc(services.createdAt)]
    })
}
