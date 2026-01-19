import Link from "next/link"
import { auth } from "@/auth"
import { ArrowRight, CheckCircle, Smartphone, Calendar, CreditCard } from "lucide-react"

export default async function LandingPage() {
  const session = await auth()

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 text-2xl font-bold text-emerald-600">
              CoachFlow
            </a>
          </div>
          <div className="flex flex-1 justify-end">
            {session ? (
              <Link href="/dashboard" className="text-sm font-semibold leading-6 text-gray-900">
                Dashboard <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : (
              <div className="space-x-4">
                <Link href="/sign-in" className="text-sm font-semibold leading-6 text-gray-900">
                  Log in
                </Link>
                <Link href="/sign-up" className="rounded-md bg-emerald-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </nav>
      </header>

      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Run your coaching sessions like a pro.
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Bookings, payments, and client intake in one clean flow. Stop juggling emails and start coaching.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/sign-up"
                className="rounded-md bg-emerald-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                Get started
              </Link>
              <a href="#features" className="text-sm font-semibold leading-6 text-gray-900">
                Learn more <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-emerald-600">Everything you need</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              No more technical headaches
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  Smart Scheduling
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Set your availability once. We handle the time zones and calendar slots so you never get double-booked.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                  Seamless Payments
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Integrated with Stripe. Collect payment the moment a client books a session.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  Client Intake
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Ask the right questions before the call. All answers are waiting for you in your dashboard.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                  Mobile Friendly
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Looks great on phones, tablets, and desktops. Your clients can book from anywhere.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

    </div>
  )
}
