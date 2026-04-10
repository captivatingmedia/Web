'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import type { Profile } from '@/lib/supabase/database.types'
import { createClient } from '@/lib/supabase/client'

interface Props {
  user: User
  profile: Profile | null
}

export function DashboardNav({ user, profile }: Props) {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/dashboard" className="text-lg font-bold text-gray-900">
          SaaS Starter
        </Link>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {profile?.full_name ?? user.email}
          </span>
          <button
            onClick={handleSignOut}
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  )
}
