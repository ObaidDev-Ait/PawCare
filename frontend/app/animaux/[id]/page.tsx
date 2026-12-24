"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getFallbackPhoto } from "@/components/AnimalCard";
import DemandeForm from "@/components/DemandeForm";
import { getAnimal } from "@/lib/api";
import type { Animal } from "@/lib/types";

export default function AnimalDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const isValidId = Number.isInteger(id) && id > 0;

  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(isValidId);
  const [error, setError] = useState<string | null>(
    isValidId ? null : "Identifiant d'animal invalide."
  );
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!isValidId) return;

    let active = true;
    getAnimal(id)
      .then((data) => {
        if (active) {
          setAnimal(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Animal introuvable."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, isValidId]);

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="h-96 animate-pulse rounded-2xl border border-stone-200 bg-white" />
      </main>
    );
  }

  if (error || !animal) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-stone-900">
            {error ?? "Animal introuvable"}
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            La fiche demandée n&apos;existe pas ou n&apos;est plus accessible.
          </p>
          <Link
            href="/animaux"
            className="mt-6 inline-block rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Retour au catalogue
          </Link>
        </div>
      </main>
    );
  }

  const isDisponible = animal.statut === "Disponible";
  const photoSrc =
    !imgError && animal.photo && animal.photo.trim().length > 0
      ? animal.photo
      : getFallbackPhoto(animal.espece);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/animaux"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
      >
        ← Retour au catalogue
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10] bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoSrc}
                alt={animal.nom}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute right-4 top-4 rounded-full px-3.5 py-1 text-xs font-bold shadow-sm ${
                  isDisponible
                    ? "bg-emerald-600 text-white"
                    : "bg-stone-800 text-white"
                }`}
              >
                {isDisponible ? "Disponible" : "Adopté"}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-3xl font-extrabold text-stone-900">
                  {animal.nom}
                </h1>
                <span className="text-sm font-semibold text-teal-700">
                  {animal.espece} · {animal.race}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-stone-50 p-3 border border-stone-100">
                  <div className="text-xs text-stone-500">Espèce</div>
                  <div className="mt-0.5 text-sm font-bold text-stone-900">
                    {animal.espece}
                  </div>
                </div>
                <div className="rounded-xl bg-stone-50 p-3 border border-stone-100">
                  <div className="text-xs text-stone-500">Race</div>
                  <div className="mt-0.5 text-sm font-bold text-stone-900">
                    {animal.race}
                  </div>
                </div>
                <div className="rounded-xl bg-stone-50 p-3 border border-stone-100">
                  <div className="text-xs text-stone-500">Âge</div>
                  <div className="mt-0.5 text-sm font-bold text-stone-900">
                    {animal.age} {animal.age > 1 ? "ans" : "an"}
                  </div>
                </div>
                <div className="rounded-xl bg-stone-50 p-3 border border-stone-100">
                  <div className="text-xs text-stone-500">Sexe</div>
                  <div className="mt-0.5 text-sm font-bold text-stone-900">
                    {animal.sexe}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-base font-bold text-stone-900">
                  À propos de {animal.nom}
                </h2>
                <p className="mt-2 leading-relaxed text-stone-600 whitespace-pre-line">
                  {animal.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <DemandeForm
              animalId={animal.id}
              animalNom={animal.nom}
              disabled={!isDisponible}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
