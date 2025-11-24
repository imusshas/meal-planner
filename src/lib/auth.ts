import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/src/lib/prisma";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { emailValidator, passwordValidator } from "@/src/lib/zod-validators";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        input: false,
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (
        context.path === "/sign-up/email" ||
        context.path === "/sign-in/email" ||
        context.path === "/reset-password" ||
        context.path === "/change-password"
      ) {
        const email = context.body?.email;
        if (email) {
          const { error } = emailValidator.safeParse(email);
          if (error) {
            throw new APIError("BAD_REQUEST", { message: "Invalid email" });
          }
        }
        const password = context.body?.password || context.body?.newPassword;
        if (password) {
          const { error } = passwordValidator.safeParse(password);
          if (error) {
            throw new APIError("BAD_REQUEST", { message: "Invalid password" });
          }
        }
      }
    }),
  },
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
