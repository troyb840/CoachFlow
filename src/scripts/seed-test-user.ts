
import { db } from "@/lib/db"
import { users, coachProfiles, services } from "@/db/schema"
import { eq } from "drizzle-orm"
import bcrypt from "bcryptjs"

async function main() {
    console.log("Seeding test user...")
    const email = "test@example.com"
    const password = "password123"

    try {
        const existingUser = await db.query.users.findFirst({
            where: eq(users.email, email)
        })

        let userId = existingUser?.id

        if (!existingUser) {
            const hashedPassword = await bcrypt.hash(password, 10)
            const [newUser] = await db.insert(users).values({
                name: "Test User",
                email,
                hashedPassword,
                emailVerified: new Date(),
            }).returning()
            userId = newUser.id
            console.log("Test user created successfully.")
        } else {
            console.log("Test user already exists.")
        }

        // Check for Coach Profile
        const existingProfile = await db.query.coachProfiles.findFirst({
            where: eq(coachProfiles.slug, "test-coach")
        })

        if (!existingProfile && userId) {
            const [profile] = await db.insert(coachProfiles).values({
                userId: userId,
                slug: "test-coach",
                bio: "This is a test coach profile.",
                timezone: "UTC",
            }).returning()
            console.log("Coach profile created.")

            // Create Service
            await db.insert(services).values({
                coachId: profile.id,
                name: "Test Session",
                description: "A 30-minute test session.",
                durationMinutes: 30,
                priceCents: 5000,
                currency: "USD",
                isActive: true,
            })
            console.log("Service created.")
        } else {
            console.log("Coach profile already exists.")
        }

    } catch (err) {
        console.error("Error seeding user:", err)
    }
}

main()
