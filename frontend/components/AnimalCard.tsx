"use client";

import Link from "next/link";
import { useState } from "react";
import type { Animal } from "@/lib/types";

export function getFallbackPhoto(espece: string): string {
  const normalized = espece.toLowerCase();
  if (normalized.includes("chat")) {
    return "/animals/milo-tigre.jpg";
  }
  return "/animals/bella-golden.jpg";
}

export default function AnimalCard({ animal }: { animal: Animal }) {
  const [imgError, setImgError] = useState(false);
  const src =
    !imgError && animal.photo && animal.photo.trim().length > 0
      ? animal.photo
      : getFallbackPhoto(animal.espece);

  const isDisponible = animal.statut === "Disponible";

  return (
    <Link
      href={`/animaux/${animal.id}`}
      className="group relative flex flex-col transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="m-sticker relative aspect-[10/8] w-full transition-transform duration-300 group-hover:rotate-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${animal.nom} - ${animal.espece}`}
          onError={() => setImgError(true)}
          className="m-sticker-inner h-full w-full object-cover"
        />
        <span
          className={`absolute right-4 top-4 rounded-full border-[1.5px] border-[#121212] px-3 py-1 text-xs font-bold uppercase tracking-wider ${
            isDisponible
              ? "bg-[#f8cc2e] text-[#121212]"
              : "bg-[#121212] text-white"
          }`}
        >
          {isDisponible ? "Disponible" : "Adopté"}
        </span>
      </div>

      <div className="m-tape -mt-5 ml-3 mr-3 relative z-10 -rotate-1 group-hover:rotate-0 transition-transform">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="m-display text-2xl text-[#121212]">{animal.nom}</h2>
          <span className="text-xs font-semibold uppercase tracking-wide text-[#f25c1f]">
            {animal.espece}
          </span>
        </div>
        <p className="mt-0.5 text-sm font-medium text-[#4a4a46]">
          {animal.race} · {animal.age} {animal.age > 1 ? "ans" : "an"} · {animal.sexe}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-[#121212]">
          {animal.description}
        </p>
        <div className="mt-2 text-xs font-bold uppercase tracking-wider text-[#2b48e0] group-hover:underline">
          Voir la fiche →
        </div>
      </div>
    </Link>
  );
}
