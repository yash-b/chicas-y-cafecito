export const REVIEW_ACCESS_COOKIE = 'cyc_review_access'
export const REVIEW_ACCESS_MAX_AGE = 60 * 60 * 24 * 7

const REVIEW_ACCESS_TOKEN_SALT = 'chicas-y-cafecito-review-access'

export function getReviewAccessPassword() {
  return process.env.REVIEW_ACCESS_PASSWORD ?? 'CyC-LoGger2023'
}

export async function createReviewAccessToken(password: string) {
  const data = new TextEncoder().encode(`${password}:${REVIEW_ACCESS_TOKEN_SALT}`)
  const digest = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}
