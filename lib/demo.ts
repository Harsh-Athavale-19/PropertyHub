// Demo mode helpers.
//
// The portfolio site has a public "Admin Demo" login (read-only).
// A demo visitor can browse every dashboard page, but every write
// (create / update / delete / upload) is rejected on the SERVER.
//
// The demo account is identified by its email. It is public on purpose.

export const DEMO_EMAIL = (
  process.env.NEXT_PUBLIC_DEMO_EMAIL || "demo@propertyhub.com"
).toLowerCase();

export const DEMO_READ_ONLY_MESSAGE =
  "Demo mode: this dashboard is read-only. Changes are disabled for demo visitors.";

export function isDemoEmail(email?: string | null): boolean {
  return !!email && email.toLowerCase() === DEMO_EMAIL;
}
