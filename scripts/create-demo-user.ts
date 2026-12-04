// scripts/create-demo-user.ts
// Creates (or checks) the public READ-ONLY demo account used by the
// "View Admin Dashboard Demo" button.
//
// Usage:   npx tsx scripts/create-demo-user.ts
// Needs in .env: DATABASE_URL, BETTER_AUTH_SECRET,
//                NEXT_PUBLIC_DEMO_EMAIL, NEXT_PUBLIC_DEMO_PASSWORD
import { config } from "dotenv";
config({ path: ".env" });

// Public sign-up is disabled in lib/auth.ts. Allow it only inside this script.
process.env.ALLOW_SIGNUP = "true";

async function main() {
  const email = process.env.NEXT_PUBLIC_DEMO_EMAIL;
  const password = process.env.NEXT_PUBLIC_DEMO_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Set NEXT_PUBLIC_DEMO_EMAIL and NEXT_PUBLIC_DEMO_PASSWORD in .env first.",
    );
  }

  // Imported AFTER env is loaded
  const { auth } = await import("../lib/auth");
  const { default: prisma } = await import("../lib/prisma");

  const existing = await prisma.user.findFirst({ where: { email } });
  if (existing) {
    console.log(`Demo user already exists: ${email}`);
    return;
  }

  await auth.api.signUpEmail({
    body: { name: "Demo Visitor", email, password },
  });

  console.log(`Demo user created: ${email}`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
