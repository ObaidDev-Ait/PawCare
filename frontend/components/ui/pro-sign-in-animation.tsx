"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, PawPrint, User } from "lucide-react";

const ringSizes = [300, 372, 452, 542, 644, 758, 884, 1000];

interface ProSignInAnimationProps {
  nomUtilisateur: string;
  onNomUtilisateurChange: (value: string) => void;
  motDePasse: string;
  onMotDePasseChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  submitting?: boolean;
  error?: string | null;
}

export const ProSignInAnimation = ({
  nomUtilisateur,
  onNomUtilisateurChange,
  motDePasse,
  onMotDePasseChange,
  onSubmit,
  submitting = false,
  error = null,
}: ProSignInAnimationProps) => {
  const portalRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const portal = portalRef.current;
    if (!portal) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let frame = 0;
    let px = 0;
    let py = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const animate = () => {
      px += (targetX - px) * 0.05;
      py += (targetY - py) * 0.05;

      portal.style.setProperty("--tx", `${px * -14}px`);
      portal.style.setProperty("--ty", `${py * -10}px`);

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={portalRef}
      className={`floo-signin ${hovering ? "is-hovering" : ""}`}
    >
      {/* Background portal */}
      <div className="glow" />

      <svg className="rings" viewBox="0 0 2000 2000" aria-hidden="true">
        <defs>
          <linearGradient
            id="floo-arc-gradient"
            gradientUnits="userSpaceOnUse"
            x1="300"
            y1="300"
            x2="1700"
            y2="1700"
          >
            <stop stopColor="#02EEFF" />
            <stop offset=".55" stopColor="#7FA0FF" />
            <stop offset="1" stopColor="#4B64BF" />
          </linearGradient>
        </defs>

        <circle className="wave" cx="1000" cy="1000" r="300" />
        <circle className="wave wave-b" cx="1000" cy="1000" r="300" />

        {ringSizes.map((radius, index) => {
          const length = 9 + (index % 3) * 5;

          return (
            <React.Fragment key={radius}>
              <circle className="base" cx="1000" cy="1000" r={radius} />
              <circle
                className={`arc ${index % 2 ? "reverse" : ""}`}
                cx="1000"
                cy="1000"
                r={radius}
                pathLength={100}
                strokeDasharray={`${length} ${100 - length}`}
                style={
                  {
                    "--duration": `${38 + index * 12}s`,
                    animationDelay: `${-index * 7.3}s`,
                  } as React.CSSProperties
                }
              />
            </React.Fragment>
          );
        })}
      </svg>

      {/* Sign-in card */}
      <main className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#0e1018]/85 p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col items-center text-center">
          <div className="rise grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg">
            <PawPrint className="h-6 w-6" />
          </div>

          <h1 className="rise mt-4 text-2xl font-bold tracking-tight text-white">
            Connexion Responsable
          </h1>
          <p className="rise mt-1 text-sm text-zinc-400">
            Accédez au tableau de bord et à la gestion des adoptions.
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <label className="rise flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20">
            <User className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              type="text"
              required
              autoComplete="username"
              value={nomUtilisateur}
              onChange={(e) => onNomUtilisateurChange(e.target.value)}
              placeholder="Nom d'utilisateur"
              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
          </label>

          <label className="rise flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20">
            <Lock className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={motDePasse}
              onChange={(e) => onMotDePasseChange(e.target.value)}
              placeholder="Mot de passe"
              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </label>

          <button
            type="submit"
            disabled={submitting}
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            className="rise mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg hover:from-cyan-300 hover:to-blue-400 disabled:opacity-60 transition-all cursor-pointer"
          >
            <span>{submitting ? "Connexion..." : "Se connecter"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </main>
    </div>
  );
};

export default ProSignInAnimation;
