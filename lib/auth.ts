import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
// If your Prisma file is located elsewhere, you can change the path
// import { PrismaClient } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { DEMO_READ_ONLY_MESSAGE, isDemoEmail } from "@/lib/demo";

// Auth endpoints a demo user must never use (they could lock the demo
// account out for the next visitor).
const DEMO_BLOCKED_PATHS = [
  "/change-password",
  "/change-email",
  "/update-user",
  "/delete-user",
  "/set-password",
  "/revoke-sessions",
  "/revoke-other-sessions",
];

// const prisma = new PrismaClient();
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    // Public sign-up is OFF. Otherwise anybody could create an account and
    // get full admin access. Only scripts/create-demo-user.ts turns it on
    // (ALLOW_SIGNUP=true) for a moment to create accounts.
    disableSignUp: process.env.ALLOW_SIGNUP !== "true",
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (!DEMO_BLOCKED_PATHS.includes(ctx.path)) return;

      const session = await getSessionFromCtx(ctx);
      if (session && isDemoEmail(session.user.email)) {
        throw new APIError("FORBIDDEN", { message: DEMO_READ_ONLY_MESSAGE });
      }
    }),
  },

  trustedOrigins: ["http://localhost:3000"],
});
