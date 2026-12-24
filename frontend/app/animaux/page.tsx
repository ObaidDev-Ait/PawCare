"use client";

import { useEffect, useMemo, useState } from "react";
import AnimalCard from "@/components/AnimalCard";
import { getAnimals } from "@/lib/api";
import type { Animal } from "@/lib/types";

const ESPECES = ["Tous", "Chien", "Chat", "Lapin"];
const AGE_GROUPS = [
  { label: "Tous les âges", value: "all" },
  { label: "Junior (≤ 1 an)", value: "junior" },
  { label: "Adulte (2–4 ans)", value: "adulte" },
  { label: "Senior (5+ ans)", value: "senior" },
];
const SEXES = ["Tous", "Mâle", "Femelle"];

export default function CataloguePage() {
  const [animaux, setAnimaux] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [especeFilter, setEspeceFilter] = useState("Tous");
  const [ageFilter, setAgeFilter] = useState("all");
  const [sexeFilter, setSexeFilter] = useState("Tous");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    getAnimals({ statut: "Disponible" })
      .then((data) => {
        if (active) {
          setAnimaux(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Impossible de charger le catalogue."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return animaux.filter((a) => {
      const matchEspece =
        especeFilter === "Tous" ||
        a.espece.toLowerCase() === especeFilter.toLowerCase();
      const matchAge =
        ageFilter === "all" ||
        (ageFilter === "junior" && a.age <= 1) ||
        (ageFilter === "adulte" && a.age >= 2 && a.age <= 4) ||
        (ageFilter === "senior" && a.age >= 5);
      const matchSexe =
        sexeFilter === "Tous" ||
        a.sexe.toLowerCase() === sexeFilter.toLowerCase();
      const matchQuery =
        !q ||
        a.nom.toLowerCase().includes(q) ||
        a.race.toLowerCase().includes(q) ||
        a.espece.toLowerCase().includes(q);
      return matchEspece && matchAge && matchSexe && matchQuery;
    });
  }, [animaux, especeFilter, ageFilter, sexeFilter, search]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
            Catalogue des animaux disponibles
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Tous ces compagnons attendent une famille aimante et responsable.
          </p>
        </div>

        <div className="text-sm font-medium text-stone-500">
          {!loading && `${filtered.length} animal${filtered.length > 1 ? "ux" : ""} affiché${filtered.length > 1 ? "s" : ""}`}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {ESPECES.map((espece) => {
            const active = especeFilter === espece;
            return (
              <button
                key={espece}
                type="button"
                onClick={() => setEspeceFilter(espece)}
                className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-teal-700 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {espece}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filtrer par tranche d'âge"
            value={ageFilter}
            onChange={(e) => setAgeFilter(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-700 focus:border-teal-600 focus:bg-white focus:outline-none"
          >
            {AGE_GROUPS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrer par sexe"
            value={sexeFilter}
            onChange={(e) => setSexeFilter(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-700 focus:border-teal-600 focus:bg-white focus:outline-none"
          >
            {SEXES.map((s) => (
              <option key={s} value={s}>
                {s === "Tous" ? "Tous sexes" : s}
              </option>
            ))}
          </select>

          <div className="relative w-full sm:w-64">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par nom ou race..."
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-80 animate-pulse rounded-2xl border border-stone-200 bg-white"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <h2 className="text-lg font-bold text-stone-900">
            Aucun animal trouvé
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Essayez de modifier vos filtres ou revenez consulter le catalogue plus tard.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </main>
  );
}
