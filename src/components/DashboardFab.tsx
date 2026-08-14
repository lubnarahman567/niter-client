"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function DashboardFab() {
  const pathname = usePathname();
  const { user } = useAuthStore();


  if (!user || pathname === "/dashboard") return null;

  return (
    <Link
      href="/dashboard"
      title="Go to Dashboard"
      className="fixed bottom-6 right-6 z-50 bg-brand-green text-brand-teal-deep p-4 rounded-full shadow-lg hover:bg-brand-green-dark transition-all duration-200 hover:scale-105"
    >
      <LayoutDashboard size={24} />
    </Link>
  );
}