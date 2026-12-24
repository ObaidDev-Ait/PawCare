"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  acceptAdoption,
  ApiError,
  getAdoptions,
  refuseAdoption,
} from "@/lib/api";
import type { DemandeAdoption, StatutDemande } from "@/lib/types";

const FILTERS: { label: string; value: StatutDemande | "" }[] = [
  { label: "Toutes", value: "" },
  { label: "En attente", value: "EnAttente" },
  { label: "Acceptées", value: "Acceptee" },
  { label: "Refusées", value: "Refusee" },
];

function statutBadge(statut: StatutDemande) {
  switch (statut) {
    case "EnAttente":
      return (
        <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
          En attente
        </span>
      );
    case "Acceptee":
      return (
        <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
          Acceptée
        </span>
      );
    case "Refusee":
      return (
        <span className="inline-flex rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
          Refusée
        </span>
      );
  }
}

export default function AdminDemandesPage() {
  const router = useRouter();
  const [demandes, setDemandes] = useState<DemandeAdoption[]>([]);
  const [filter, setFilter] = useState<StatutDemande | "">("");
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadDemandes = useCallback(async () => {
    try {
      const data = await getAdoptions();
      setDemandes(data);
      setError(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/login");
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les demandes d'adoption."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let active = true;
    getAdoptions()
      .then((data) => {
        if (!active) return;
        setDemandes(data);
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
            : "Impossible de charger les demandes d'adoption."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  const filtered = useMemo(() => {
    if (!filter) return demandes;
    return demandes.filter((d) => d.statut === filter);
  }, [demandes, filter]);

  const handleAccept = async (demande: DemandeAdoption) => {
    setProcessingId(demande.id);
    setError(null);
    setFeedback(null);
    try {
      const res = await acceptAdoption(demande.id);
      setFeedback(res.message);
      await loadDemandes();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/login");
        return;
      }
      setError(
        err instanceof Error ? err.message : "Impossible d'accepter la demande."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleRefuse = async (demande: DemandeAdoption) => {
    setProcessingId(demande.id);
    setError(null);
    setFeedback(null);
    try {
      const res = await refuseAdoption(demande.id);
      setFeedback(res.message);
      await loadDemandes();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/login");
        return;
      }
      setError(
        err instanceof Error ? err.message : "Impossible de refuser la demande."
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
            Demandes d&apos;adoption
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Accepter une demande passe l&apos;animal en « Adopté » et refuse automatiquement les autres demandes en attente pour cet animal.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => setFilter(f.value)}
                className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-teal-700 text-white"
                    : "bg-white border border-stone-200 text-stone-700 hover:bg-stone-100"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {feedback}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl border border-stone-200 bg-white" />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-600">
          Aucune demande dans cette catégorie.
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((demande) => {
            const isPending = demande.statut === "EnAttente";
            const isBusy = processingId === demande.id;

            return (
              <article
                key={demande.id}
                className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {statutBadge(demande.statut)}
                    <span className="text-xs text-stone-500">
                      Reçue le{" "}
                      {new Date(demande.dateDemande).toLocaleDateString("fr-FR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-stone-900">
                    {demande.nomAdoptant}{" "}
                    <span className="font-normal text-stone-500">→</span>{" "}
                    <Link
                      href={`/animaux/${demande.animalId}`}
                      className="text-teal-700 hover:underline"
                    >
                      {demande.animalNom}
                    </Link>{" "}
                    <span className="text-sm font-medium text-stone-500">
                      ({demande.animalEspece} · {demande.animalRace})
                    </span>
                  </h2>

                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-600">
                    <span>Email : {demande.email}</span>
                    <span>Téléphone : {demande.telephone}</span>
                  </div>
                </div>

                {isPending && (
                  <div className="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleAccept(demande)}
                      className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {isBusy ? "Traitement..." : "Accepter"}
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleRefuse(demande)}
                      className="rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      Refuser
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
