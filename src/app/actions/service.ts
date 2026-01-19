'use server'

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const serviceSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    durationMinutes: z.coerce.number().min(5),
    priceCents: z.coerce.number().min(0),
})

export async function createService(formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
    if (!coach) return { error: "Coach profile not found" }

    const validated = serviceSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        durationMinutes: formData.get("durationMinutes"),
        priceCents: formData.get("priceCents"),
    })

    if (!validated.success) return { error: validated.error.flatten().fieldErrors }

    try {
        await prisma.service.create({
            data: {
                coachId: coach.id,
                ...validated.data,
            },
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

    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
    if (!coach) return { error: "Coach profile not found" }

    const validated = serviceSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        durationMinutes: formData.get("durationMinutes"),
        priceCents: formData.get("priceCents"),
    })

    if (!validated.success) return { error: validated.error.flatten().fieldErrors }

    try {
        // Verify ownership
        const service = await prisma.service.findUnique({ where: { id } })
        if (!service || service.coachId !== coach.id) return { error: "Service not found or unauthorized" }

        await prisma.service.update({
            where: { id },
            data: validated.data,
        })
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

    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
    if (!coach) return { error: "Coach profile not found" }

    try {
        const service = await prisma.service.findUnique({ where: { id } })
        if (!service || service.coachId !== coach.id) return { error: "Unauthorized" }

        await prisma.service.delete({ where: { id } })
        revalidatePath("/dashboard/services")
        return { success: true }
    } catch (error) {
        return { error: "Failed to delete" }
    }
}

export async function getServices() {
    const session = await auth()
    if (!session?.user?.id) return []
    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
    if (!coach) return []
    return prisma.service.findMany({ where: { coachId: coach.id }, orderBy: { createdAt: 'desc' } })
}
