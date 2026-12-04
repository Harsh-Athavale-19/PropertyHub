// Route: "/signup"
// Public sign-up is disabled (see lib/auth.ts -> disableSignUp), otherwise any
// visitor could create an account and edit the data. Send people to /login.
import { redirect } from "next/navigation";
import AuthLayout from "@/components/auth/AuthLayout";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  if (process.env.ALLOW_SIGNUP !== "true") {
    redirect("/login");
  }

  return (
    <AuthLayout>
      <SignupForm />
    </AuthLayout>
  );
}
