
import { LoginForm } from "@/components/auth/login-form"

export default function ClientLoginPage() {
    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                    Sign in to the Client Portal
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <LoginForm portal="client" />
                <p className="mt-10 text-center text-sm text-gray-500">
                    Are you a Coach?{" "}
                    <a href="/login/coach" className="font-semibold leading-6 text-emerald-custom hover:text-emerald-500">
                        Sign in here
                    </a>
                </p>
            </div>
        </div>
    )
}
