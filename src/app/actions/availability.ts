'use server'

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { availabilityRules, coachProfiles } from "@/db/schema"
import { eq, asc } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const availabilityRuleSchema = z.object({
    dayOfWeek: z.number().min(0).max(6),
    startTimeMinutes: z.number().min(0).max(1440),
    endTimeMinutes: z.number().min(0).max(1440),
})
const availabilitySchema = z.array(availabilityRuleSchema)

export async function updateAvailability(rules: z.infer<typeof availabilitySchema>) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })
    if (!coach) return { error: "Coach profile not found" }

    const validated = availabilitySchema.safeParse(rules)
    if (!validated.success) return { error: "Invalid data" }

    try {
        db.transaction((tx) => {
            tx.delete(availabilityRules).where(eq(availabilityRules.coachId, coach.id)).run()

            if (validated.data.length > 0) {
                tx.insert(availabilityRules).values(
                    validated.data.map(r => ({ ...r, coachId: coach.id }))
                ).run()
            }
        })

        revalidatePath("/dashboard/availability")
        return { success: true }
    } catch (error) {
        console.error(error)
        return { error: `Failed to update availability: ${(error as Error).message}` }
    }
}

export async function getAvailability() {
    const session = await auth()
    if (!session?.user?.id) return []

    const coach = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.userId, session.user.id)
    })

    if (!coach) return []
    return db.query.availabilityRules.findMany({
        where: eq(availabilityRules.coachId, coach.id),
        orderBy: [asc(availabilityRules.dayOfWeek)]
    })
}
