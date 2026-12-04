import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { DEMO_READ_ONLY_MESSAGE, isDemoEmail } from "@/lib/demo";

export const getSession = async () => {
  return auth.api.getSession({
    headers: await headers(),
  });
};

// Call this as the FIRST line of every server action that changes data.
// - not logged in        -> rejected
// - demo (recruiter) user -> rejected with a friendly "read-only" message
// - real admin           -> allowed
export async function requireAdminWrite() {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized. Please log in.");
  }

  if (isDemoEmail(session.user.email)) {
    throw new Error(DEMO_READ_ONLY_MESSAGE);
  }

  return session;
}
