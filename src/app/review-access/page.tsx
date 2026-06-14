import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import {
  createReviewAccessToken,
  getReviewAccessPassword,
  REVIEW_ACCESS_COOKIE,
  REVIEW_ACCESS_MAX_AGE,
} from '@/lib/reviewAccess'
import './ReviewAccess.css'

type ReviewAccessPageProps = {
  searchParams?: Promise<{
    error?: string
    returnTo?: string
  }>
}

function getSafeReturnTo(returnTo: FormDataEntryValue | string | undefined) {
  if (typeof returnTo !== 'string' || !returnTo.startsWith('/')) {
    return '/'
  }

  if (returnTo.startsWith('//') || returnTo.startsWith('/review-access')) {
    return '/'
  }

  return returnTo
}

async function unlockReviewAccess(formData: FormData) {
  'use server'

  const submittedPassword = formData.get('password')
  const returnTo = getSafeReturnTo(formData.get('returnTo') ?? undefined)
  const reviewPassword = getReviewAccessPassword()

  if (submittedPassword !== reviewPassword) {
    redirect(`/review-access?error=1&returnTo=${encodeURIComponent(returnTo)}`)
  }

  const cookieStore = await cookies()

  cookieStore.set({
    name: REVIEW_ACCESS_COOKIE,
    value: await createReviewAccessToken(reviewPassword),
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: REVIEW_ACCESS_MAX_AGE,
  })

  redirect(returnTo)
}

export default async function ReviewAccessPage({ searchParams }: ReviewAccessPageProps) {
  const params = await searchParams
  const returnTo = getSafeReturnTo(params?.returnTo)
  const hasError = params?.error === '1'

  return (
    <main className="review-access-page">
      <section className="review-access-card" aria-labelledby="review-access-title">
        <img
          src="/icons/logo.png"
          alt="Chicas y Cafecito logo"
          className="review-access-logo"
        />

        <p className="review-access-eyebrow">Private Preview</p>

        <h1 id="review-access-title">Chicas y Cafecito</h1>

        <p className="review-access-copy">
          This site is currently open to approved business reviewers.
          Enter the review password to continue.
        </p>

        <form action={unlockReviewAccess} className="review-access-form">
          <input type="hidden" name="returnTo" value={returnTo} />

          <label htmlFor="review-password">Review password</label>

          <input
            id="review-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-invalid={hasError}
          />

          {hasError && (
            <p className="review-access-error" role="alert">
              That password did not match. Please try again.
            </p>
          )}

          <button type="submit">Enter Site</button>
        </form>
      </section>
    </main>
  )
}
