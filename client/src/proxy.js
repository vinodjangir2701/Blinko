
import { NextResponse } from "next/server";

export function proxy(request) {

  const token = request.cookies.get("jwtCookie")?.value;
  const pathname = request.nextUrl.pathname;
  // Protected Routes
  const protectedRoutes = [ "/account", "/cart", "/checkout", "/wishlist",];
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));


  // User is not logged in
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }


  // User already logged in
  if (pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/account", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/account/:path*",
    "/cart/:path*",
    "/checkout/:path*",
    "/wishlist/:path*",
    "/login",
   
  ],
};
