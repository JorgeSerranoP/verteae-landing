import { next } from '@vercel/functions';

export const config = {
  matcher: ['/', '/((?!_next|_vercel|api|.*\\..*).*)'],
};

export default async function middleware(request: Request): Promise<Response> {
  const accept = request.headers.get('accept') ?? '';
  if (!accept.includes('text/markdown')) {
    return next();
  }

  const url = new URL(request.url);
  const { pathname } = url;
  const mdPath = pathname.endsWith('/') ? `${pathname}index.md` : `${pathname}/index.md`;
  const mdResponse = await fetch(new URL(mdPath, url));

  if (!mdResponse.ok) {
    return next();
  }

  const body = await mdResponse.text();
  const tokens = Math.max(1, Math.ceil(body.length / 4));

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'x-markdown-tokens': String(tokens),
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
