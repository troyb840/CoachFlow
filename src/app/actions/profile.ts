'use server'

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const profileSchema = z.object({
    slug: z.string().min(3).regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with dashes"),
    bio: z.string().optional(),
    avatarUrl: z.string().optional(),
    timezone: z.string().default("UTC"),
})

export async function upsertProfile(formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const validated = profileSchema.safeParse({
        slug: formData.get("slug"),
        bio: formData.get("bio"),
        avatarUrl: formData.get("avatarUrl"), // Optional, handling uploads separately usually
        timezone: formData.get("timezone"),
    })

    if (!validated.success) return { error: validated.error.flatten().fieldErrors }

    const userId = session.user.id
    const { slug, bio, avatarUrl, timezone } = validated.data

    try {
        // Check slug uniqueness (if changing)
        const existing = await prisma.coachProfile.findUnique({ where: { slug } })
        if (existing && existing.userId !== userId) {
            return { error: "Slug already taken" }
        }

        await prisma.coachProfile.upsert({
            where: { userId },
            create: {
                userId,
                slug,
                bio,
                timezone,
                avatarUrl, // If we had file upload, we'd store URL here
            },
            update: {
                slug,
                bio,
                timezone,
                avatarUrl,
            },
        })

        revalidatePath("/dashboard")
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: "Failed to update profile" }
    }
}

export async function getCoachProfile() {
    const session = await auth()
    if (!session?.user?.id) return null
    return prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
}
