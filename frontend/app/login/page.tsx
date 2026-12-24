"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ProSignInAnimation } from "@/components/ui/pro-sign-in-animation";
import { getSession, login } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [nomUtilisateur, setNomUtilisateur] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getSession().then((session) => {
      if (session?.estAuthentifie) {
        router.replace("/admin");
      }
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await login(nomUtilisateur.trim(), motDePasse);
      window.dispatchEvent(new Event("pawcare:auth-changed"));
      router.push("/admin");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Identifiants invalides."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProSignInAnimation
      nomUtilisateur={nomUtilisateur}
      onNomUtilisateurChange={setNomUtilisateur}
      motDePasse={motDePasse}
      onMotDePasseChange={setMotDePasse}
      onSubmit={handleSubmit}
      submitting={submitting}
      error={error}
    />
  );
}
