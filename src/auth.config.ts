import type { NextAuthConfig } from "next-auth"

export const authConfig = {
    pages: {
        signIn: '/sign-in',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            // @ts-ignore
            const role = auth?.user?.role as string | undefined

            const isClientDashboard = nextUrl.pathname.startsWith('/client')
            const isCoachDashboard = nextUrl.pathname.startsWith('/dashboard')

            if (isClientDashboard) {
                if (isLoggedIn && role === 'CLIENT') return true
                return false // Redirect unauthenticated or wrong role
            }

            if (isCoachDashboard) {
                if (isLoggedIn && role === 'COACH') return true
                return false // Redirect unauthenticated or wrong role
            }

            // Redirect authenticated users away from auth pages to their respective dashboards
            const isAuthPage = nextUrl.pathname.startsWith('/sign-in') ||
                nextUrl.pathname.startsWith('/sign-up') ||
                nextUrl.pathname.startsWith('/login')

            if (isAuthPage && isLoggedIn) {
                if (role === 'CLIENT') {
                    return Response.redirect(new URL('/client/dashboard', nextUrl))
                } else {
                    return Response.redirect(new URL('/dashboard', nextUrl))
                }
            }

            return true
        },
        async session({ session, token }) {
            if (token?.sub && session.user) {
                session.user.id = token.sub;
                // @ts-ignore
                session.user.role = token.role;
            }
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.sub = user.id
                // @ts-ignore
                token.role = user.role || "COACH"
            }
            return token
        }
    },
    providers: [], // Providers added in auth.ts
    session: {
        strategy: "jwt",
    },
} satisfies NextAuthConfig
