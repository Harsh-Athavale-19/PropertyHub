import "./dashboard.css";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import Sidebar from "@/components/dashboard/Sidebar";
import DemoBanner from "@/components/dashboard/DemoBanner";
import { isDemoEmail } from "@/lib/demo";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="dashboard-layout">
      <Sidebar user={session.user} />
      <main className="dashboard-main">
        {isDemoEmail(session.user.email) && <DemoBanner />}
        {children}
      </main>
    </div>
  );
}