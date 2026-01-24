import NextAuth from "next-auth"
import { DrizzleAdapter } from "@auth/drizzle-adapter"
import { db } from "@/lib/db"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { authConfig } from "./auth.config"
import { eq } from "drizzle-orm"
import { users } from "@/db/schema"

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    adapter: DrizzleAdapter(db),
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            allowDangerousEmailAccountLinking: true,
        }),
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
                portal: { label: "Portal", type: "text" }, // 'coach' or 'client'
            },
            authorize: async (credentials) => {
                const parsedCredentials = z
                    .object({
                        email: z.string().email(),
                        password: z.string().min(1), // Allow simpler passwords for now or match registration
                        portal: z.enum(["coach", "client"]).default("coach"),
                    })
                    .safeParse(credentials)

                if (parsedCredentials.success) {
                    const { email, password, portal } = parsedCredentials.data

                    if (portal === "client") {
                        // Client Auth
                        const { clients } = await import("@/db/schema")
                        const [client] = await db.select().from(clients).where(eq(clients.email, email)).limit(1)

                        if (!client || !client.hashedPassword) return null

                        const passwordsMatch = await bcrypt.compare(password, client.hashedPassword)

                        if (passwordsMatch) {
                            return {
                                id: client.id,
                                name: client.name,
                                email: client.email,
                                role: "CLIENT",
                            }
                        }
                    } else {
                        // Coach/User Auth
                        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1)

                        if (!user || !user.hashedPassword) return null

                        const passwordsMatch = await bcrypt.compare(password, user.hashedPassword)

                        if (passwordsMatch) {
                            return {
                                id: user.id,
                                name: user.name,
                                email: user.email,
                                image: user.image,
                                role: "COACH",
                            }
                        }
                    }
                }

                return null
            },
        }),
    ],
    // Drizzle Adapter fix for SQLite handling of dates if needed, but usually works
})
