import { Metadata } from 'next'
import Link from 'next/link'
import { PLANS } from '@/lib/stripe/client'

export const metadata: Metadata = { title: 'Pricing' }

export default function PricingPage() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h1>
          <p className="text-lg text-gray-500">Start free. Upgrade when you're ready.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <h2 className="text-lg font-semibold text-gray-900">{PLANS.free.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{PLANS.free.description}</p>
            <div className="mt-6 mb-8">
              <span className="text-4xl font-bold text-gray-900">$0</span>
              <span className="text-gray-500 ml-1">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              {PLANS.free.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="block w-full rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Get started
            </Link>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border-2 border-brand-600 bg-white p-8 relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900">{PLANS.pro.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{PLANS.pro.description}</p>
            <div className="mt-6 mb-8">
              <span className="text-4xl font-bold text-gray-900">${PLANS.pro.monthlyPrice}</span>
              <span className="text-gray-500 ml-1">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              {PLANS.pro.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckIcon className="text-brand-600" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/signup?plan=pro"
              className="block w-full rounded-lg bg-brand-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
            >
              Start free trial
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function CheckIcon({ className = 'text-gray-400' }: { className?: string }) {
  return (
    <svg className={`h-4 w-4 shrink-0 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}
