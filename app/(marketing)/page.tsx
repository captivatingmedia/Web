import Link from 'next/link'
import { PLANS } from '@/lib/stripe/client'

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm text-brand-700 mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Now in public beta
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-gray-900 mb-6">
            Ship your SaaS{' '}
            <span className="text-brand-600">in days, not months</span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-gray-500 mb-10">
            Everything you need to launch: auth, billing, emails, and analytics —
            all wired up and ready to go.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="rounded-lg bg-brand-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-700 transition-colors"
            >
              Get started for free
            </Link>
            <Link
              href="/pricing"
              className="rounded-lg border border-gray-300 px-8 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold text-gray-900 mb-16">
            Everything included
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to launch?
          </h2>
          <p className="text-brand-100 mb-8 text-lg">
            Start free — no credit card required.
          </p>
          <Link
            href="/signup"
            className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
          >
            Create your account
          </Link>
        </div>
      </section>
    </>
  )
}

const FEATURES = [
  {
    icon: '🔐',
    title: 'Authentication',
    description: 'Email/password and OAuth sign-in via Supabase Auth, with protected routes out of the box.',
  },
  {
    icon: '💳',
    title: 'Stripe Billing',
    description: 'Subscription management, webhook handling, and a customer portal — all connected.',
  },
  {
    icon: '📧',
    title: 'Transactional Email',
    description: 'Welcome and subscription emails sent via Resend with React email templates.',
  },
  {
    icon: '📊',
    title: 'Analytics',
    description: 'Page views and custom events tracked automatically with PostHog.',
  },
  {
    icon: '🗄️',
    title: 'Postgres Database',
    description: 'Type-safe Supabase database with row-level security policies pre-configured.',
  },
  {
    icon: '⚡',
    title: 'Next.js 15 + TypeScript',
    description: 'App Router, Server Components, and full TypeScript — modern and fast.',
  },
]
