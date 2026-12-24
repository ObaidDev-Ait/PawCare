"use client";

import { useState } from "react";
import type { Animal, AnimalInput } from "@/lib/types";

interface AnimalFormProps {
  initialAnimal?: Animal | null;
  onSubmit: (data: AnimalInput) => Promise<void>;
  onCancel?: () => void;
  submitting?: boolean;
}

const PHOTO_PRESETS = [
  { label: "Illustration automatique selon l'espèce", value: "" },
  { label: "Chien — Golden", value: "/animals/chien-golden.svg" },
  { label: "Chien — Berger", value: "/animals/chien-berger.svg" },
  { label: "Chien — Beagle", value: "/animals/chien-beagle.svg" },
  { label: "Chat — Tigré", value: "/animals/chat-tigre.svg" },
  { label: "Chat — Siamois", value: "/animals/chat-siamois.svg" },
  { label: "Chat — Maine Coon", value: "/animals/chat-mainecoon.svg" },
];

export default function AnimalForm({
  initialAnimal,
  onSubmit,
  onCancel,
  submitting = false,
}: AnimalFormProps) {
  const [nom, setNom] = useState(initialAnimal?.nom ?? "");
  const [espece, setEspece] = useState(initialAnimal?.espece ?? "Chien");
  const [race, setRace] = useState(initialAnimal?.race ?? "");
  const [age, setAge] = useState<number>(initialAnimal?.age ?? 2);
  const [sexe, setSexe] = useState(initialAnimal?.sexe ?? "Mâle");
  const [photo, setPhoto] = useState(initialAnimal?.photo ?? "");
  const [description, setDescription] = useState(
    initialAnimal?.description ?? ""
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nom.trim() || !espece.trim() || !race.trim() || description.trim().length < 10) {
      setError("Veuillez remplir tous les champs obligatoires (description d'au moins 10 caractères).");
      return;
    }

    try {
      await onSubmit({
        nom: nom.trim(),
        espece: espece.trim(),
        race: race.trim(),
        age: Number(age),
        sexe: sexe.trim(),
        description: description.trim(),
        photo: photo.trim() ? photo.trim() : null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible d'enregistrer l'animal.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Nom *
          </label>
          <input
            type="text"
            required
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Ex : Max"
            className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Espèce *
          </label>
          <select
            value={espece}
            onChange={(e) => setEspece(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          >
            <option value="Chien">Chien</option>
            <option value="Chat">Chat</option>
            <option value="Lapin">Lapin</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Race *
          </label>
          <input
            type="text"
            required
            value={race}
            onChange={(e) => setRace(e.target.value)}
            placeholder="Ex : Labrador"
            className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">
              Âge (ans) *
            </label>
            <input
              type="number"
              min={0}
              max={40}
              required
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">
              Sexe *
            </label>
            <select
              value={sexe}
              onChange={(e) => setSexe(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            >
              <option value="Mâle">Mâle</option>
              <option value="Femelle">Femelle</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Illustration prédéfinie (facultatif)
          </label>
          <select
            value={PHOTO_PRESETS.some((p) => p.value === photo) ? photo : ""}
            onChange={(e) => setPhoto(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          >
            {PHOTO_PRESETS.map((preset) => (
              <option key={preset.label} value={preset.value}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">
            Ou URL de photo personnalisée
          </label>
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            placeholder="https://... ou /animals/chien-golden.svg"
            className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-stone-700 mb-1">
          Description &amp; caractère *
        </label>
        <textarea
          required
          rows={3}
          minLength={10}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Décrivez son caractère, ses habitudes, ses ententes..."
          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
        />
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            Annuler
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting
            ? "Enregistrement..."
            : initialAnimal
            ? "Mettre à jour"
            : "Ajouter l'animal"}
        </button>
      </div>
    </form>
  );
}
