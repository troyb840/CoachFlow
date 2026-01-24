'use server'

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { coachProfiles } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const profileSchema = z.object({
    slug: z.string().min(3).regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with dashes"),
    bio: z.string().optional(),
    avatarUrl: z.string().optional(),
    timezone: z.string().default("UTC"),
    phone: z.string().optional(),
    location: z.string().optional(),
})

export async function upsertProfile(prevState: any, formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const validated = profileSchema.safeParse({
        slug: formData.get("slug"),
        bio: formData.get("bio") || undefined,
        avatarUrl: formData.get("avatarUrl") || undefined,
        timezone: formData.get("timezone") || undefined,
        phone: formData.get("phone") || undefined,
        location: formData.get("location") || undefined,
    })

    if (!validated.success) return { error: validated.error.flatten().fieldErrors }

    const userId = session.user.id
    const { slug, bio, avatarUrl, timezone, phone, location } = validated.data

    try {
        // Check slug uniqueness (if changing)
        const existing = await db.query.coachProfiles.findFirst({
            where: eq(coachProfiles.slug, slug)
        })

        if (existing && existing.userId !== userId) {
            return { error: "Slug already taken" }
        }

        await db.insert(coachProfiles).values({
            userId,
            slug,
            bio,
            timezone,
            avatarUrl,
            phone,
            location,
        }).onConflictDoUpdate({
            target: coachProfiles.userId,
            set: { slug, bio, timezone, avatarUrl, phone, location }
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
    return db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })
}
