import { NextResponse, type NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const isAuthPage = req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/invite')
  const hasSession = req.cookies.get('sb-access-token') || req.cookies.get('sb:token')

  if (!hasSession && !isAuthPage) {
    const url = req.nextUrl.clone(); url.pathname = '/login'; return NextResponse.redirect(url)
  }
  if (hasSession && req.nextUrl.pathname.startsWith('/login')) {
    const url = req.nextUrl.clone(); url.pathname = '/'; return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = { matcher: ['/((?!_next|favicon|logo|.*\.(?:svg|png|jpg|jpeg|gif|webp)).*)'] }