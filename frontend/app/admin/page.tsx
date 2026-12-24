"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardWithCollapsibleSidebar } from "@/components/ui/dashboard-with-collapsible-sidebar";
import { ApiError, getAdoptions, getStats } from "@/lib/api";
import type { DemandeAdoption, Stats } from "@/lib/types";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [pending, setPending] = useState<DemandeAdoption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    Promise.all([getStats(), getAdoptions("EnAttente")])
      .then(([statsData, pendingData]) => {
        if (!active) return;
        setStats(statsData);
        setPending(pendingData.slice(0, 5));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/login");
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger le tableau de bord."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl border border-stone-200 bg-white"
            />
          ))}
        </div>
      </main>
    );
  }

  if (error || !stats) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error ?? "Erreur lors du chargement des statistiques."}
        </div>
      </main>
    );
  }

  return <DashboardWithCollapsibleSidebar stats={stats} pending={pending} />;
}
