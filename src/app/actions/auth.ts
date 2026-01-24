'use server'

import { db } from "@/lib/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { signIn } from "@/auth"
import { AuthError } from "next-auth"

const signUpSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["coach", "client"]).default("coach"),
})

export async function registerAction(prevState: any, formData: FormData) {
    const validatedFields = signUpSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
        role: formData.get("role"),
    })

    if (!validatedFields.success) {
        return { error: validatedFields.error.flatten().fieldErrors }
    }

    const { name, email, password, role } = validatedFields.data
    const hashedPassword = await bcrypt.hash(password, 10)

    try {
        if (role === 'client') {
            const { clients } = await import("@/db/schema")

            // Check existing client
            const existingClient = await db.select().from(clients).where(eq(clients.email, email)).limit(1)

            if (existingClient.length > 0) {
                return { error: "Email already in use" }
            }

            await db.insert(clients).values({
                name,
                email,
                hashedPassword,
                // coachId is nullable now
            })
        } else {
            // Validate against Users (Coach)
            const existingUser = await db.query.users.findFirst({
                where: eq(users.email, email),
            })

            if (existingUser) {
                return { error: "Email already in use" }
            }

            await db.insert(users).values({
                name,
                email,
                hashedPassword,
            })
        }

        // Return success but maybe redirect to the correct login page?
        // Let's just return success and let the client component handle the text
        return { success: true }
    } catch (err) {
        console.error(err)
        return { error: "Something went wrong" }
    }
}

export async function loginAction(prevState: any, formData: FormData) {
    const portal = formData.get("portal") as string || "coach"
    const redirectTo = portal === "client" ? "/client/dashboard" : "/dashboard"

    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            portal,
            redirectTo,
        })
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { error: "Invalid credentials." }
                default:
                    return { error: "Something went wrong." }
            }
        }
        throw error
    }
}

export async function googleLogin() {
    await signIn("google", { redirectTo: "/dashboard" })
}
