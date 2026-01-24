'use client'

import { useActionState } from 'react'
import { registerAction } from '@/app/actions/auth'
import Link from 'next/link'

export default function SignUpPage() {
    const [state, action, isPending] = useActionState(registerAction, null)

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 bg-white p-8 shadow rounded-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
                        Create your account
                    </h2>
                </div>
                <form action={action} className="mt-8 space-y-6">
                    <div className="-space-y-px rounded-md shadow-sm">
                        <div className="mb-4">
                            <label htmlFor="name" className="sr-only">
                                Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="relative block w-full rounded-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 px-3"
                                placeholder="Full Name"
                            />
                            {state?.error && typeof state.error === 'object' && state.error.name && (
                                <p className="text-red-500 text-xs mt-1">{state.error.name[0]}</p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">I am a:</label>
                            <div className="flex gap-4">
                                <label className="flex items-center">
                                    <input type="radio" name="role" value="coach" defaultChecked className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300" />
                                    <span className="ml-2 text-sm text-gray-900">Coach</span>
                                </label>
                                <label className="flex items-center">
                                    <input type="radio" name="role" value="client" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300" />
                                    <span className="ml-2 text-sm text-gray-900">Client</span>
                                </label>
                            </div>
                        </div>

                        <div className="mb-4">
                            <label htmlFor="email-address" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="relative block w-full rounded-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 px-3"
                                placeholder="Email address"
                            />
                            {state?.error && typeof state.error === 'object' && state.error.email && (
                                <p className="text-red-500 text-xs mt-1">{state.error.email[0]}</p>
                            )}
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="sr-only">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="relative block w-full rounded-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 px-3"
                                placeholder="Password"
                            />
                            {state?.error && typeof state.error === 'object' && state.error.password && (
                                <p className="text-red-500 text-xs mt-1">{state.error.password[0]}</p>
                            )}
                        </div>
                    </div>

                    {state?.error && typeof state.error === 'string' && (
                        <div className="text-red-500 text-sm text-center">{state.error}</div>
                    )}

                    {state?.success && (
                        <div className="text-green-500 text-sm text-center">
                            Account created! <Link href="/login/coach" className="underline">Coach Login</Link> or <Link href="/login/client" className="underline">Client Login</Link>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="group relative flex w-full justify-center rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-50"
                        >
                            {isPending ? 'Creating account...' : 'Sign up'}
                        </button>
                    </div>
                    <div className="text-sm text-center">
                        <Link href="/sign-in" className="font-medium text-emerald-600 hover:text-emerald-500">
                            Already have an account? Sign in
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
