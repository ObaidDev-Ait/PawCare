"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AnimalForm from "@/components/AnimalForm";
import { getFallbackPhoto } from "@/components/AnimalCard";
import {
  ApiError,
  createAnimal,
  deleteAnimal,
  getAnimals,
  getSession,
  updateAnimal,
} from "@/lib/api";
import type { Animal, AnimalInput } from "@/lib/types";

export default function AdminAnimauxPage() {
  const router = useRouter();
  const [animaux, setAnimaux] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Animal | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const session = await getSession();
        if (!active) return;
        if (!session?.estAuthentifie) {
          router.replace("/login");
          return;
        }
        const data = await getAnimals();
        if (!active) return;
        setAnimaux(data);
        setError(null);
      } catch (err) {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/login");
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger les animaux."
        );
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [router]);

  const handleSave = async (data: AnimalInput) => {
    setSubmitting(true);
    setFeedback(null);
    setError(null);
    try {
      if (editing) {
        const updated = await updateAnimal(editing.id, data);
        setAnimaux((prev) =>
          prev.map((a) => (a.id === updated.id ? updated : a))
        );
        setFeedback(`La fiche de ${updated.nom} a été mise à jour.`);
      } else {
        const created = await createAnimal(data);
        setAnimaux((prev) => [created, ...prev]);
        setFeedback(`${created.nom} a été ajouté au catalogue.`);
      }
      setShowForm(false);
      setEditing(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/login");
        return;
      }
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (animal: Animal) => {
    if (
      !window.confirm(
        `Confirmer la suppression de ${animal.nom} ? Cette action est irréversible.`
      )
    ) {
      return;
    }

    setError(null);
    setFeedback(null);

    try {
      await deleteAnimal(animal.id);
      setAnimaux((prev) => prev.filter((a) => a.id !== animal.id));
      setFeedback(`${animal.nom} a été supprimé.`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/login");
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de supprimer cet animal."
      );
    }
  };

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
    setError(null);
    setFeedback(null);
  };

  const openEdit = (animal: Animal) => {
    setEditing(animal);
    setShowForm(true);
    setError(null);
    setFeedback(null);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
            Gestion des animaux
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Ajoutez, modifiez ou supprimez les pensionnaires du refuge.
          </p>
        </div>

        <button
          type="button"
          onClick={() => (showForm ? setShowForm(false) : openCreate())}
          className="self-start sm:self-auto rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 transition-colors cursor-pointer"
        >
          {showForm ? "Fermer le formulaire" : "+ Ajouter un animal"}
        </button>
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

      {showForm && (
        <section className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-stone-900">
            {editing ? `Modifier ${editing.nom}` : "Nouvel animal"}
          </h2>
          <AnimalForm
            key={editing?.id ?? "new"}
            initialAnimal={editing}
            onSubmit={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
            submitting={submitting}
          />
        </section>
      )}

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl border border-stone-200 bg-white" />
      ) : animaux.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-600">
          Aucun animal enregistré dans la base.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-stone-200 text-left text-sm">
              <thead className="bg-stone-50 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-5 py-3.5">Animal</th>
                  <th className="px-5 py-3.5">Espèce / Race</th>
                  <th className="px-5 py-3.5">Âge / Sexe</th>
                  <th className="px-5 py-3.5">Statut</th>
                  <th className="px-5 py-3.5">Demandes</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {animaux.map((animal) => {
                  const isDisponible = animal.statut === "Disponible";
                  const photoSrc =
                    animal.photo && animal.photo.trim().length > 0
                      ? animal.photo
                      : getFallbackPhoto(animal.espece);
                  return (
                    <tr key={animal.id} className="hover:bg-stone-50/70">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photoSrc}
                            alt={animal.nom}
                            className="h-10 w-10 rounded-xl object-cover bg-stone-100 border border-stone-200"
                          />
                          <div>
                            <Link
                              href={`/animaux/${animal.id}`}
                              className="font-bold text-stone-900 hover:text-teal-700"
                            >
                              {animal.nom}
                            </Link>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-stone-700">
                        <div className="font-medium">{animal.espece}</div>
                        <div className="text-xs text-stone-500">{animal.race}</div>
                      </td>
                      <td className="px-5 py-4 text-stone-700">
                        {animal.age} {animal.age > 1 ? "ans" : "an"} · {animal.sexe}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isDisponible
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-stone-200 text-stone-700"
                          }`}
                        >
                          {isDisponible ? "Disponible" : "Adopté"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-stone-600">
                        {animal.nbDemandes} total
                        {animal.nbDemandesEnAttente > 0 && (
                          <span className="ml-1.5 text-xs font-semibold text-amber-700">
                            ({animal.nbDemandesEnAttente} en attente)
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEdit(animal)}
                          className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                        >
                          Modifier
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(animal)}
                          disabled={animal.nbDemandes > 0}
                          title={
                            animal.nbDemandes > 0
                              ? "Suppression impossible : cet animal possède des demandes"
                              : "Supprimer cet animal"
                          }
                          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}
