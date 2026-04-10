import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <Link href="/" className="mb-8 text-xl font-bold text-gray-900">
        SaaS Starter
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
