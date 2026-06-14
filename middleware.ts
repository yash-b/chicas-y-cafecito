import { NextResponse, type NextRequest } from 'next/server'
import {
  createReviewAccessToken,
  getReviewAccessPassword,
  REVIEW_ACCESS_COOKIE,
} from './src/lib/reviewAccess'

const PUBLIC_PATH_PREFIXES = [
  '/_next',
  '/favicon.ico',
  '/favicon-32x32.png',
  '/icons',
  '/images',
]

function isPublicPath(pathname: string) {
  return (
    pathname === '/review-access' ||
    pathname.startsWith('/api') ||
    PUBLIC_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    /\.[^/]+$/.test(pathname)
  )
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (isPublicPath(pathname)) {
    return NextResponse.next()
  }

  const accessCookie = request.cookies.get(REVIEW_ACCESS_COOKIE)?.value
  const expectedToken = await createReviewAccessToken(getReviewAccessPassword())

  if (accessCookie === expectedToken) {
    return NextResponse.next()
  }

  const reviewAccessUrl = request.nextUrl.clone()
  reviewAccessUrl.pathname = '/review-access'
  reviewAccessUrl.searchParams.set('returnTo', `${pathname}${search}`)

  return NextResponse.redirect(reviewAccessUrl)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
