import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    role?: string;
    menus?: { name: string; path: string; icon: string }[];
    permissions?: Record<string, string[]>;
    accessToken?: string;
    accessTokenExpires?: number; // UNIX timestamp
  }

  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      role?: string;
      menus?: { name: string; path: string; icon: string }[];
      permissions?: Record<string, string[]>;
    };
    accessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    menus?: { name: string; path: string; icon: string }[];
    permissions?: Record<string, string[]>;
    accessToken?: string;
    accessTokenExpires?: number; // UNIX timestamp
  }
}
