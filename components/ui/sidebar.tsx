"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-2">
      <Link href="/dashboard">
        <Button
          variant={pathname === "/dashboard" ? "secondary" : "ghost"}
          className="w-full justify-start"
        >
          Dashboard
        </Button>
      </Link>

      <Link href="/dashboard/registration-form">
        <Button
          variant={
            pathname === "/dashboard/registration-form" ? "secondary" : "ghost"
          }
          className="w-full justify-start"
        >
          Registration Form
        </Button>
      </Link>
    </div>
  );
}
