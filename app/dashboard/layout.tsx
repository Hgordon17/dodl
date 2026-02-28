import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-muted p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-6">DODL</h2>

        <nav className="flex flex-col gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start">
              Dashboard
            </Button>
          </Link>

          <Link href="/dashboard/users">
            <Button variant="ghost" className="w-full justify-start">
              Registration Form
            </Button>
          </Link>

          <Link href="/dashboard/settings">
            <Button variant="ghost" className="w-full justify-start">
              Students Records
            </Button>
          </Link>

          <Link href="/dashboard/reports">
            <Button variant="ghost" className="w-full justify-start">
              Reports
            </Button>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
