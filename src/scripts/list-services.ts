
import { db } from "@/lib/db"
import { coachProfiles } from "@/db/schema"
import { eq } from "drizzle-orm"

async function main() {
    const slug = "test-coach"
    const profile = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.slug, slug),
        with: {
            services: true
        }
    })

    if (!profile) {
        console.log("Profile not found")
        return
    }

    profile.services.forEach(s => {
        console.log("SERVICE_ID:" + s.id)
    })
}

main()
