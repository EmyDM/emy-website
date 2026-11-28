import { NextRequest, NextResponse } from 'next/server';
import { languagePath } from './lib/site-languages';

export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-emy-language', languagePath(request.nextUrl.pathname).language.code);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ['/((?!api|_next|images|fonts|publications|share).*)'] };
