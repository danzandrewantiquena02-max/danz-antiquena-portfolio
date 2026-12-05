import React from "react";
import { redirect } from "next/navigation";
import { getAdminCredentials, getAdminSession } from "@/lib/auth";
import { getPortfolioData, isSupabaseConfigured } from "@/lib/store";
import { AdminDashboardClient } from "@/components/admin/admin-dashboard-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const data = await getPortfolioData();
  const { usingDefaults } = getAdminCredentials();

  return (
    <AdminDashboardClient
      initialData={data}
      adminEmail={session.email}
      supabaseEnabled={isSupabaseConfigured()}
      usingDefaultCredentials={usingDefaults}
    />
  );
}

