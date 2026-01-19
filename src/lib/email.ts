import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export const sendEmail = async ({ to, subject, html }: { to: string, subject: string, html: string }) => {
    if (!process.env.RESEND_API_KEY) {
        console.log("Mock Email Sent:", { to, subject })
        return
    }

    try {
        await resend.emails.send({
            from: 'CoachFlow <onboarding@resend.dev>', // Use verified domain in prod
            to,
            subject,
            html,
        })
    } catch (error) {
        console.error("Email failed:", error)
    }
}
