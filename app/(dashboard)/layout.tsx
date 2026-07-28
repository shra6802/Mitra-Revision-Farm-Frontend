"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

import { useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import { getAuthToken } from "@/lib/api";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    if (!getAuthToken()) {
      router.push("/login");
    }
  }, [router]);
  return (
    <div
      className="flex h-screen overflow-hidden font-sans"
      style={{
        background:
          "linear-gradient(135deg, #eef2ff 0%, #faf5ff 40%, #fff1f2 100%)",
      }}
    >
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Suspense fallback={<div className="h-16 bg-white border-b flex items-center px-6 text-sm text-gray-500 select-none">Loading header...</div>}>
          <Header />
        </Suspense>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
