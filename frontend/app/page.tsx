

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AnimalCard from "@/components/AnimalCard";
import { getAnimals } from "@/lib/api";
import type { Animal } from "@/lib/types";

export default function HomePage() {
  const [featured, setFeatured] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnimals({ statut: "Disponible" })
      .then((list) => setFeatured(list.slice(0, 3)))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="overflow-x-clip">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="m-display text-5xl sm:text-7xl text-[#121212] -rotate-2 origin-left">
              Offrez une seconde chance
            </h1>
            <p className="m-script text-xl sm:text-2xl text-[#f25c1f] -rotate-2">
              zéro robot, que des refuges
            </p>
            <p className="max-w-xl text-lg leading-relaxed text-[#4a4a46]">
              PawCare met en relation nos animaux recueillis avec des familles
              bienveillantes. Consultez le catalogue en temps réel, déposez une
              demande d&apos;adoption en quelques clics et suivez la validation
              par nos responsables.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/animaux" className="m-btn">
                <span>Voir les animaux disponibles</span>
                <span>→</span>
              </Link>
              <Link href="/login" className="m-btn-2">
                <span>Espace responsable</span>
              </Link>
            </div>
          </div>

          {/* 3-step marker cards */}
          <div className="lg:col-span-5 grid gap-4">
            {[
              {
                num: "1",
                bg: "bg-[#f8cc2e] text-[#121212]",
                title: "Explorez le catalogue",
                desc: "Parcourez les fiches détaillées des chiens et chats disponibles.",
                rot: "-rotate-1",
              },
              {
                num: "2",
                bg: "bg-[#f25c1f] text-[#121212]",
                title: "Déposez votre demande",
                desc: "Renseignez vos coordonnées directement sur la fiche de l'animal.",
                rot: "rotate-1",
              },
              {
                num: "3",
                bg: "bg-[#2b48e0] text-white",
                title: "Validation transparente",
                desc: "Un responsable valide l'adoption et met à jour le statut en direct.",
                rot: "-rotate-1",
              },
            ].map((step) => (
              <div
                key={step.num}
                className={`flex items-start gap-4 rounded-2xl bg-white p-5 border-[1.5px] border-[#121212] ${step.rot}`}
              >
                <span
                  className={`m-display grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg ${step.bg}`}
                >
                  {step.num}
                </span>
                <div>
                  <h2 className="text-base font-bold text-[#121212]">
                    {step.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#4a4a46]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Animals */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="m-display text-4xl sm:text-5xl text-[#121212] -rotate-2 origin-left">
              À l&apos;adoption
            </h2>
            <svg
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="mt-2 h-3 w-48 fill-none stroke-[#f25c1f] stroke-[4]"
              aria-hidden="true"
            >
              <path d="M3 9c40-6 70 3 110-1s60-5 84 0" strokeLinecap="round" />
            </svg>
          </div>
          <Link href="/animaux" className="m-btn-2">
            Tout le catalogue →
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl bg-white/70 border-[1.5px] border-[#121212]/20"
              />
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-3">
            {featured.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} />
            ))}
          </div>
        ) : (
          <div className="m-tape p-8 text-center text-[#4a4a46]">
            Aucun animal disponible pour le moment.
          </div>
        )}
      </section>

      {/* Cobalt FAQ / CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 rounded-3xl bg-[#2b48e0] p-8 sm:p-10 text-white -rotate-2">
            <h2 className="m-display text-3xl sm:text-4xl">
              Prêt à adopter ?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/90">
              Tous nos filtres (espèce, âge, sexe) sont 100 % gratuits et les
              fiches sont mises à jour en temps réel par le refuge.
            </p>
            <div className="mt-6">
              <Link
                href="/animaux"
                className="inline-flex items-center gap-2 rounded-full bg-[#f8cc2e] px-6 py-3 text-sm font-bold text-[#121212] hover:bg-white transition-colors"
              >
                Explorer le catalogue →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-3">
            {[
              {
                q: "Comment déposer une demande d'adoption ?",
                a: "Ouvrez la fiche de l'animal qui vous plaît et remplissez le formulaire avec votre nom, email et téléphone.",
              },
              {
                q: "Les fiches sont-elles vraiment à jour ?",
                a: "Oui. Dès qu'un responsable accepte une demande, l'animal passe automatiquement au statut « Adopté » et quitte le catalogue disponible.",
              },
              {
                q: "Que se passe-t-il si plusieurs personnes postulent ?",
                a: "Lorsqu'une candidature est retenue, les autres demandes en attente pour cet animal sont automatiquement refusées.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="rounded-2xl bg-white border-[1.5px] border-[#121212] px-5 py-4"
              >
                <summary className="cursor-pointer font-bold text-[#121212] list-none flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-[1.5px] border-[#121212] bg-[#f8cc2e] text-sm font-bold">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-[#4a4a46]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
