import { NextRequest, NextResponse } from "next/server";

const protectedPaths = [
  "/dashboard",
  "/carteira",
  "/jogar",
  "/salas",
  "/sala",
  "/torneios",
  "/ranking",
  "/treino",
];
const authPaths = ["/login", "/cadastro"];

export function middleware(req: NextRequest) {
  const token = req.cookies.get("arena_session")?.value;
  const { pathname } = req.nextUrl;

  const isProtected = protectedPaths.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
  const isAuthPage = authPaths.some((p) => pathname === p);

  if (isProtected && !token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && token) {
    const url = req.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/carteira/:path*",
    "/jogar/:path*",
    "/salas/:path*",
    "/sala/:path*",
    "/torneios/:path*",
    "/ranking/:path*",
    "/treino",
    "/login",
    "/cadastro",
  ],
};
