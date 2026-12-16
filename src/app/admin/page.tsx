"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";

interface OverviewData {
  session: { name: string; email: string; role: string };
  stats: { inquiryCount: number; blogCount: number; projectCount: number };
  recentInquiries: Array<{
    id: number;
    name: string;
    email: string;
    serviceInterest: string | null;
    status: string;
    createdAt: string;
  }>;
  recentLogs: Array<{
    id: number;
    userName: string;
    action: string;
    resource: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<OverviewData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json?.success) setData(json);
        else if (json) setError(json.error || "Could not load dashboard.");
      })
      .catch(() => setError("Failed to connect to admin API."));
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#219EBC] bg-blue-50 px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Signed RBAC Session</span>
          </span>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            SK Softech Admin Dashboard
          </h1>
          {data?.session && (
            <p className="text-sm text-slate-600 mt-1">
              Signed in as {data.session.name} ({data.session.role})
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="min-h-[44px] px-5 py-2.5 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-800 text-sm font-semibold inline-flex items-center gap-2 self-start cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {!data ? (
        <p className="text-slate-500 text-sm">Loading Neon PostgreSQL dashboard...</p>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <p className="text-xs font-semibold uppercase text-slate-500">Total Enquiries</p>
              <p className="font-display text-4xl font-bold text-[#219EBC] mt-2">
                {data.stats.inquiryCount}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <p className="text-xs font-semibold uppercase text-slate-500">Published / Draft Blogs</p>
              <p className="font-display text-4xl font-bold text-[#219EBC] mt-2">
                {data.stats.blogCount}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <p className="text-xs font-semibold uppercase text-slate-500">CMS Projects</p>
              <p className="font-display text-4xl font-bold text-[#219EBC] mt-2">
                {data.stats.projectCount}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 font-display font-bold text-lg text-slate-900">
              Recent Website Enquiries
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Service</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.recentInquiries.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-6 text-center text-slate-500">
                        No enquiries yet.
                      </td>
                    </tr>
                  ) : (
                    data.recentInquiries.map((inq) => (
                      <tr key={inq.id}>
                        <td className="px-6 py-3.5 font-medium text-slate-900">{inq.name}</td>
                        <td className="px-6 py-3.5 text-slate-600">{inq.email}</td>
                        <td className="px-6 py-3.5 text-slate-600">{inq.serviceInterest || "—"}</td>
                        <td className="px-6 py-3.5">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                            {inq.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
