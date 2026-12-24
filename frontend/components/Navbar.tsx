"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSession, logout } from "@/lib/api";
import type { UserSession } from "@/lib/types";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<UserSession | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;

    const refreshSession = async () => {
      const current = await getSession();
      if (active) setSession(current);
    };

    refreshSession();

    const handleAuthChanged = () => {
      refreshSession();
    };

    window.addEventListener("pawcare:auth-changed", handleAuthChanged);
    return () => {
      active = false;
      window.removeEventListener("pawcare:auth-changed", handleAuthChanged);
    };
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    setSession(null);
    window.dispatchEvent(new Event("pawcare:auth-changed"));
    setMenuOpen(false);
    router.push("/");
  };

  const navLinkClass = (href: string, exact = false) => {
    const isActive = exact ? pathname === href : pathname.startsWith(href);
    return `px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${
      isActive
        ? "bg-[#f8cc2e] text-[#121212]"
        : "text-[#121212] hover:bg-[#f8cc2e]/70"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[#121212]/15 bg-[#e6e6e2]/92 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex flex-col -rotate-3 group"
        >
          <span className="m-display text-2xl sm:text-3xl tracking-tight text-[#121212]">
            PawCare
          </span>
          <svg
            viewBox="0 0 120 10"
            preserveAspectRatio="none"
            className="h-2 w-full -mt-0.5 fill-none stroke-[#f25c1f] stroke-[3]"
            aria-hidden="true"
          >
            <path d="M3 6c18-4 30 3 48 0s34-4 66 1" strokeLinecap="round" />
          </svg>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <Link href="/" className={navLinkClass("/", true)}>
            Accueil
          </Link>
          <Link href="/animaux" className={navLinkClass("/animaux")}>
            Catalogue
          </Link>
          {session?.estAuthentifie ? (
            <>
              <span className="mx-1 h-5 w-px bg-[#121212]/20" aria-hidden="true" />
              <Link href="/admin" className={navLinkClass("/admin", true)}>
                Tableau de bord
              </Link>
              <Link href="/admin/animaux" className={navLinkClass("/admin/animaux")}>
                Gérer les animaux
              </Link>
              <Link href="/admin/demandes" className={navLinkClass("/admin/demandes")}>
                Demandes
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="ml-2 rounded-full border-[1.5px] border-[#121212] px-4 py-2 text-sm font-semibold text-[#121212] hover:bg-[#f8cc2e] transition-colors cursor-pointer"
              >
                Déconnexion ({session.nomUtilisateur})
              </button>
            </>
          ) : (
            <Link href="/login" className="m-btn ml-2 min-h-[42px]!">
              Connexion Admin →
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-[#121212] bg-white text-[#121212] hover:bg-[#f8cc2e]"
          aria-label="Ouvrir le menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t-[1.5px] border-[#121212] bg-[#2b48e0] text-white px-5 py-6 flex flex-col gap-3">
          <Link href="/" onClick={() => setMenuOpen(false)} className="m-display text-3xl">
            Accueil
          </Link>
          <Link href="/animaux" onClick={() => setMenuOpen(false)} className="m-display text-3xl">
            Catalogue
          </Link>
          {session?.estAuthentifie ? (
            <>
              <Link href="/admin" onClick={() => setMenuOpen(false)} className="m-display text-3xl">
                Tableau de bord
              </Link>
              <Link href="/admin/animaux" onClick={() => setMenuOpen(false)} className="m-display text-3xl">
                Gérer les animaux
              </Link>
              <Link href="/admin/demandes" onClick={() => setMenuOpen(false)} className="m-display text-3xl">
                Demandes
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 rounded-full bg-[#f8cc2e] px-5 py-3 text-left text-sm font-bold text-[#121212]"
              >
                Déconnexion ({session.nomUtilisateur})
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-[#f8cc2e] px-5 py-3 text-center text-sm font-bold text-[#121212]"
            >
              Connexion Admin
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
