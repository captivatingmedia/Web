import { resend, FROM_EMAIL } from './client'

export async function sendWelcomeEmail({
  email,
  name,
}: {
  email: string
  name: string
}) {
  await resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: 'Welcome to Pro!',
    html: `
      <p>Hey ${name},</p>
      <p>Thanks for upgrading to Pro! You now have access to all Pro features.</p>
      <p>If you have any questions, just reply to this email.</p>
      <p>— The SaaS Starter team</p>
    `,
  })
}

export async function sendSignupEmail({
  email,
  name,
}: {
  email: string
  name: string
}) {
  await resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: 'Welcome to SaaS Starter',
    html: `
      <p>Hey ${name},</p>
      <p>Welcome! Your account is ready. <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Go to your dashboard</a>.</p>
      <p>— The SaaS Starter team</p>
    `,
  })
}
