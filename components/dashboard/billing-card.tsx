'use client'

import { useState } from 'react'
import type { Profile } from '@/lib/supabase/database.types'
import { PLANS } from '@/lib/stripe/client'

interface Props {
  profile: Profile | null
  isPro: boolean
}

export function BillingCard({ profile, isPro }: Props) {
  const [loading, setLoading] = useState(false)

  async function handleUpgrade() {
    setLoading(true)
    const res = await fetch('/api/stripe/checkout', { method: 'POST' })
    const { url } = await res.json()
    window.location.href = url
  }

  async function handleManage() {
    setLoading(true)
    const res = await fetch('/api/stripe/portal', { method: 'POST' })
    const { url } = await res.json()
    window.location.href = url
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-4">Billing</h2>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">
            You&apos;re on the <strong>{isPro ? 'Pro' : 'Free'}</strong> plan.
          </p>
          {isPro ? (
            <p className="text-xs text-gray-400 mt-0.5">
              ${PLANS.pro.monthlyPrice}/month · manage or cancel anytime
            </p>
          ) : (
            <p className="text-xs text-gray-400 mt-0.5">
              Upgrade to Pro for ${PLANS.pro.monthlyPrice}/month
            </p>
          )}
        </div>

        {isPro ? (
          <button
            onClick={handleManage}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60 transition-colors"
          >
            {loading ? 'Loading…' : 'Manage billing'}
          </button>
        ) : (
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors"
          >
            {loading ? 'Loading…' : 'Upgrade to Pro'}
          </button>
        )}
      </div>
    </div>
  )
}
