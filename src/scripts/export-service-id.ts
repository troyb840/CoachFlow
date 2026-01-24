
import { db } from "@/lib/db"
import { coachProfiles } from "@/db/schema"
import { eq } from "drizzle-orm"
import fs from "fs"

async function main() {
    const slug = "test-coach"
    const profile = await db.query.coachProfiles.findFirst({
        where: eq(coachProfiles.slug, slug),
        with: {
            services: true
        }
    })

    if (profile && profile.services.length > 0) {
        fs.writeFileSync("service_id.json", JSON.stringify({ id: profile.services[0].id }))
    }
}

main()
