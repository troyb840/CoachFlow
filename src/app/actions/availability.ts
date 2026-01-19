'use server'

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

// Input: Array of { dayOfWeek, startTimeMinutes, endTimeMinutes }
// Since we are likely submitting a JSON body or complex form structure, 
// we might handle this differently. For now, let's assume we receive a JSON string or manage individual rules.
// Use Case: "Coach defines their recurring weekly availability". Usually a matrix.
// Let's implement an action that *replaces* availability for the coach.

const availabilityRuleSchema = z.object({
    dayOfWeek: z.number().min(0).max(6),
    startTimeMinutes: z.number().min(0).max(1440),
    endTimeMinutes: z.number().min(0).max(1440),
})
const availabilitySchema = z.array(availabilityRuleSchema)

export async function updateAvailability(rules: z.infer<typeof availabilitySchema>) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Not authenticated" }

    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
    if (!coach) return { error: "Coach profile not found" }

    const validated = availabilitySchema.safeParse(rules)
    if (!validated.success) return { error: "Invalid data" }

    try {
        // Transaction: Delete existing, create new
        await prisma.$transaction([
            prisma.availabilityRule.deleteMany({ where: { coachId: coach.id } }),
            prisma.availabilityRule.createMany({
                data: validated.data.map(r => ({ ...r, coachId: coach.id }))
            })
        ])

        revalidatePath("/dashboard/availability")
        return { success: true }
    } catch (error) {
        return { error: "Failed to update availability" }
    }
}

export async function getAvailability() {
    const session = await auth()
    if (!session?.user?.id) return []
    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } })
    if (!coach) return []
    return prisma.availabilityRule.findMany({ where: { coachId: coach.id }, orderBy: { dayOfWeek: 'asc' } })
}
