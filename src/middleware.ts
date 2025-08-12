import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Contoh: cek role di JWT
    // const role = req.nextauth?.token?.role;
    // if (role !== "admin") {
    //   return NextResponse.redirect(new URL("/unauthorized", req.url));
    // }
  },
  {
    pages: {
      signIn: "/auth/sign-in",  
    },
    callbacks: {
      authorized: ({ token }) => !!token,  
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/users/:path*",
    "/products/:path*",
    "/api/protected/:path*",
    "/api/auth/:path*"  
  ], 
};
