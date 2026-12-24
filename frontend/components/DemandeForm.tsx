"use client";

import { useState } from "react";
import { createAdoption } from "@/lib/api";
import type { DemandeAdoption } from "@/lib/types";

interface DemandeFormProps {
  animalId: number;
  animalNom: string;
  disabled?: boolean;
}

export default function DemandeForm({
  animalId,
  animalNom,
  disabled = false,
}: DemandeFormProps) {
  const [nomAdoptant, setNomAdoptant] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<DemandeAdoption | null>(null);

  if (disabled) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h3 className="text-lg font-bold text-amber-900">
          {animalNom} a déjà trouvé sa famille
        </h3>
        <p className="mt-1 text-sm text-amber-800">
          Cet animal a déjà été adopté et n&apos;accepte plus de nouvelles demandes.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <div className="flex items-center gap-2 text-emerald-800">
          <svg className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-bold">Demande envoyée avec succès !</h3>
        </div>
        <p className="mt-2 text-sm text-emerald-900">
          Merci <strong>{submitted.nomAdoptant}</strong>. Votre demande d&apos;adoption pour{" "}
          <strong>{animalNom}</strong> est actuellement{" "}
          <span className="inline-flex rounded-full bg-emerald-200/70 px-2.5 py-0.5 text-xs font-semibold">
            En attente
          </span>
          . Un responsable du refuge examinera votre dossier prochainement.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-4 text-sm font-semibold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
        >
          Soumettre une autre demande
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const created = await createAdoption({
        animalId,
        nomAdoptant: nomAdoptant.trim(),
        email: email.trim(),
        telephone: telephone.trim(),
      });
      setSubmitted(created);
      setNomAdoptant("");
      setEmail("");
      setTelephone("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer votre demande d'adoption."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-4"
    >
      <div>
        <h3 className="text-lg font-bold text-stone-900">
          Demander à adopter {animalNom}
        </h3>
        <p className="text-sm text-stone-500">
          Remplissez ce formulaire pour transmettre votre candidature au refuge.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-stone-700 mb-1">
          Nom complet *
        </label>
        <input
          type="text"
          required
          minLength={2}
          value={nomAdoptant}
          onChange={(e) => setNomAdoptant(e.target.value)}
          placeholder="Ex : Marie Dupont"
          className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="marie@exemple.com"
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Téléphone *
          </label>
          <input
            type="tel"
            required
            minLength={6}
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="06 12 34 56 78"
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? "Envoi en cours..." : `Envoyer ma demande pour ${animalNom}`}
      </button>
    </form>
  );
}
