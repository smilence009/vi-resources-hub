import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        // TODO: 实现密码验证逻辑
        // 这里应该查询数据库验证用户
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user) {
          throw new Error("No user found with this email");
        }

        // 临时跳过密码验证（开发用）
        // 生产环境需要实现真正的密码哈希验证
        return {
          id: user.id,
          email: user.email,
          name: user.name,
        };
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
    signOut: "/auth/logout",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};

// 权限检查函数
export async function checkUserPermission(
  userId: string,
  resourceId: string
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) return false;

  // 管理员拥有所有权限
  if (user.role === "ADMIN") return true;

  // 检查资源可见性
  const resource = await prisma.resource.findUnique({
    where: { id: resourceId },
  });

  if (!resource) return false;

  if (resource.visibility === "PUBLIC") return true;
  if (resource.visibility === "INTERNAL" && user.role === "EMPLOYEE")
    return true;
  if (resource.visibility === "RESTRICTED") {
    // TODO: 实现权限申请逻辑
    return true;
  }

  return false;
}
