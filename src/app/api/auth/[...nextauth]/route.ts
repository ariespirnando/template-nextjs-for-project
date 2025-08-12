import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 🚀 nanti ganti dengan fetch ke Spring Boot API
        // const res = await fetch("http://localhost:8080/auth/login", {...})
        // const data = await res.json();

        // Mock JWT dari Spring Boot
        if (
          credentials?.username === "admin" &&
          credentials?.password === "123"
        ) {
          return {
            id: "1",
            name: "Admin User",
            email: "admin@example.com",
            role: "admin",
            menus: [
              { name: "Dashboard", path: "/dashboard", icon: "home" },
              { name: "Users", path: "/users", icon: "users" },
            ],
            permissions: {
              users: ["CREATE", "READ", "UPDATE", "DELETE"],
              products: ["READ"],
            },
            accessToken: "MOCK_JWT_FROM_SPRINGBOOT",
            accessTokenExpires: Date.now() + 60 * 60 * 1000, // 1 jam
          };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/auth/sign-in",
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // fallback 1 jam
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.menus = user.menus;
        token.permissions = user.permissions;
        token.accessToken = user.accessToken;
        token.accessTokenExpires = user.accessTokenExpires;
      }

      // Auto logout kalau JWT expired
      if (token.accessTokenExpires && Date.now() > token.accessTokenExpires) {
        return {};
      }

      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      session.user.menus = token.menus;
      session.user.permissions = token.permissions;
      session.accessToken = token.accessToken;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
