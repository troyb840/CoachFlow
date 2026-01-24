
import { LoginForm } from "@/components/auth/login-form"

export default function CoachLoginPage() {
    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                    Sign in to your Coach Dashboard
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <LoginForm portal="coach" />
                <p className="mt-10 text-center text-sm text-gray-500">
                    For Clients:{" "}
                    <a href="/login/client" className="font-semibold leading-6 text-emerald-custom hover:text-emerald-500">
                        Sign in here
                    </a>
                </p>
            </div>
        </div>
    )
}
