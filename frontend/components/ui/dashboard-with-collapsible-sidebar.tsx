"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  PawPrint,
  Monitor,
  ClipboardList,
  CheckCircle2,
  Clock,
  HeartHandshake,
  ChevronDown,
  ChevronsRight,
  Moon,
  Sun,
  TrendingUp,
  Bell,
  LogOut,
  User,
  type LucideIcon,
} from "lucide-react";
import { logout } from "@/lib/api";
import type { DemandeAdoption, Stats } from "@/lib/types";

interface DashboardWithCollapsibleSidebarProps {
  stats: Stats;
  pending: DemandeAdoption[];
}

export const DashboardWithCollapsibleSidebar = ({
  stats,
  pending,
}: DashboardWithCollapsibleSidebarProps) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className={`flex min-h-screen w-full ${isDark ? "dark" : ""}`}>
      <div className="flex w-full bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <Sidebar pendingCount={stats.demandesEnAttente} />
        <DashboardContent
          isDark={isDark}
          setIsDark={setIsDark}
          stats={stats}
          pending={pending}
        />
      </div>
    </div>
  );
};

interface SidebarProps {
  pendingCount: number;
}

const Sidebar = ({ pendingCount }: SidebarProps) => {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    window.dispatchEvent(new Event("pawcare:auth-changed"));
    router.push("/login");
  };

  return (
    <nav
      className={`sticky top-0 h-screen shrink-0 border-r transition-all duration-300 ease-in-out ${
        open ? "w-64" : "w-16"
      } border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-2 shadow-sm flex flex-col justify-between`}
    >
      <div>
        <TitleSection open={open} />

        <div className="space-y-1 mb-8">
          <NavOption
            Icon={Home}
            title="Tableau de bord"
            href="/admin"
            active={pathname === "/admin"}
            open={open}
          />
          <NavOption
            Icon={PawPrint}
            title="Animaux"
            href="/admin/animaux"
            active={pathname.startsWith("/admin/animaux")}
            open={open}
          />
          <NavOption
            Icon={ClipboardList}
            title="Demandes"
            href="/admin/demandes"
            active={pathname.startsWith("/admin/demandes")}
            open={open}
            notifs={pendingCount > 0 ? pendingCount : undefined}
          />
          <NavOption
            Icon={Monitor}
            title="Voir le site"
            href="/animaux"
            active={false}
            open={open}
          />
        </div>

        {open && (
          <div className="border-t border-gray-200 dark:border-gray-800 pt-4 space-y-1">
            <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Compte
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="relative flex h-11 w-full items-center rounded-md text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-700 dark:hover:text-red-400 transition-all duration-200 cursor-pointer"
            >
              <div className="grid h-full w-12 place-content-center">
                <LogOut className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">Déconnexion</span>
            </button>
          </div>
        )}
      </div>

      <ToggleClose open={open} setOpen={setOpen} />
    </nav>
  );
};

interface NavOptionProps {
  Icon: LucideIcon;
  title: string;
  href: string;
  active: boolean;
  open: boolean;
  notifs?: number;
}

const NavOption = ({
  Icon,
  title,
  href,
  active,
  open,
  notifs,
}: NavOptionProps) => {
  return (
    <Link
      href={href}
      className={`relative flex h-11 w-full items-center rounded-md transition-all duration-200 ${
        active
          ? "bg-teal-50 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 shadow-sm border-l-2 border-teal-600"
          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200"
      }`}
    >
      <div className="grid h-full w-12 place-content-center shrink-0">
        <Icon className="h-4 w-4" />
      </div>

      {open && (
        <span className="text-sm font-medium truncate">{title}</span>
      )}

      {notifs !== undefined && open && (
        <span className="absolute right-3 flex h-5 min-w-5 px-1.5 items-center justify-center rounded-full bg-teal-700 text-xs text-white font-medium">
          {notifs}
        </span>
      )}
    </Link>
  );
};

const TitleSection = ({ open }: { open: boolean }) => {
  return (
    <div className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
      <div className="flex items-center justify-between rounded-md p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
        <div className="flex items-center gap-3">
          <div className="grid size-10 shrink-0 place-content-center rounded-lg bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-sm">
            <PawPrint className="h-5 w-5" />
          </div>
          {open && (
            <div>
              <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">
                PawCare Admin
              </span>
              <span className="block text-xs text-gray-500 dark:text-gray-400">
                Gestion du refuge
              </span>
            </div>
          )}
        </div>
        {open && (
          <ChevronDown className="h-4 w-4 text-gray-400 dark:text-gray-500" />
        )}
      </div>
    </div>
  );
};

const ToggleClose = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className="w-full border-t border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
    >
      <div className="flex items-center p-2">
        <div className="grid size-10 place-content-center">
          <ChevronsRight
            className={`h-4 w-4 transition-transform duration-300 text-gray-500 dark:text-gray-400 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
        {open && (
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
            Réduire
          </span>
        )}
      </div>
    </button>
  );
};

interface DashboardContentProps {
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
  stats: Stats;
  pending: DemandeAdoption[];
}

const DashboardContent = ({
  isDark,
  setIsDark,
  stats,
  pending,
}: DashboardContentProps) => {
  const adoptionRate =
    stats.totalAnimaux > 0
      ? Math.round((stats.animauxAdoptes / stats.totalAnimaux) * 100)
      : 0;
  const pendingRate =
    stats.totalDemandes > 0
      ? Math.round((stats.demandesEnAttente / stats.totalDemandes) * 100)
      : 0;
  const acceptedRate =
    stats.totalDemandes > 0
      ? Math.round((stats.demandesAcceptees / stats.totalDemandes) * 100)
      : 0;

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950 p-6 overflow-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Tableau de bord
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Vue d&apos;ensemble du refuge et des demandes d&apos;adoption
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/demandes"
            className="relative p-2.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            aria-label="Demandes en attente"
          >
            <Bell className="h-5 w-5" />
            {stats.demandesEnAttente > 0 && (
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-amber-500 rounded-full" />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label="Changer le thème"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <Link
            href="/admin/animaux"
            className="flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
          >
            <User className="h-4 w-4" />
            <span>Gérer les animaux</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
              <PawPrint className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            </div>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">
            Animaux enregistrés
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {stats.totalAnimaux}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Catalogue complet du refuge
          </p>
        </div>

        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">
            Disponibles
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {stats.animauxDisponibles}
          </p>
          <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">
            Visibles dans le catalogue
          </p>
        </div>

        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <HeartHandshake className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">
            Adoptés
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {stats.animauxAdoptes}
          </p>
          <p className="text-sm text-indigo-600 dark:text-indigo-400 mt-1">
            Taux d&apos;adoption : {adoptionRate}%
          </p>
        </div>

        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
              <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <TrendingUp className="h-4 w-4 text-amber-500" />
          </div>
          <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">
            Demandes en attente
          </h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {stats.demandesEnAttente}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {stats.demandesAcceptees} acceptée(s) · {stats.demandesRefusees}{" "}
            refusée(s)
          </p>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Requests */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Dernières demandes en attente
              </h3>
              <Link
                href="/admin/demandes"
                className="text-sm text-teal-700 dark:text-teal-400 hover:underline font-medium"
              >
                Tout voir →
              </Link>
            </div>

            {pending.length === 0 ? (
              <div className="rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-6 text-center text-sm text-gray-500">
                Aucune demande d&apos;adoption en attente pour le moment.
              </div>
            ) : (
              <div className="space-y-3">
                {pending.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 shrink-0">
                        <ClipboardList className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                          {d.nomAdoptant} → {d.animalNom}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {d.email} · {d.telephone} ·{" "}
                          {new Date(d.dateDemande).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/admin/demandes"
                      className="shrink-0 rounded-lg bg-gray-100 dark:bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                      Examiner
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Indicateurs clés
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Taux d&apos;adoption
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {adoptionRate}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-teal-600 h-2 rounded-full"
                    style={{ width: `${adoptionRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Demandes en attente
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {pendingRate}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{ width: `${pendingRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Demandes acceptées
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {acceptedRate}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: `${acceptedRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Accès rapides
            </h3>
            <div className="space-y-2">
              <Link
                href="/admin/animaux"
                className="flex items-center justify-between py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-teal-700 dark:hover:text-teal-400"
              >
                <span>Ajouter ou modifier un animal</span>
                <span>→</span>
              </Link>
              <Link
                href="/admin/demandes"
                className="flex items-center justify-between py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-teal-700 dark:hover:text-teal-400"
              >
                <span>Traiter les candidatures</span>
                <span>→</span>
              </Link>
              <Link
                href="/animaux"
                className="flex items-center justify-between py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-teal-700 dark:hover:text-teal-400"
              >
                <span>Consulter le catalogue public</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardWithCollapsibleSidebar;
