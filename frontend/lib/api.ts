import type {
  Animal,
  AnimalInput,
  CreateDemandeInput,
  DemandeAdoption,
  Stats,
  StatutAnimal,
  StatutDemande,
  UserSession,
} from "./types";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function extractErrorMessage(response: Response): Promise<string> {
  try {
    const data = await response.json();
    if (typeof data?.message === "string" && data.message.trim().length > 0) {
      return data.message;
    }
    if (data?.errors && typeof data.errors === "object") {
      const firstMessages = Object.values(data.errors)
        .flat()
        .filter((v): v is string => typeof v === "string");
      if (firstMessages.length > 0) {
        return firstMessages.join(" ");
      }
    }
    if (typeof data?.title === "string") {
      return data.title;
    }
  } catch {
    // Non-JSON response body
  }

  if (response.status === 401) {
    return "Authentification requise. Veuillez vous connecter.";
  }
  if (response.status === 404) {
    return "Ressource introuvable.";
  }
  if (response.status === 409) {
    return "Action impossible selon les règles métier.";
  }
  return `Erreur serveur (${response.status}).`;
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new ApiError(response.status, message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export function getAnimals(params?: {
  statut?: StatutAnimal | "";
  espece?: string;
  q?: string;
}): Promise<Animal[]> {
  const search = new URLSearchParams();
  if (params?.statut) search.set("statut", params.statut);
  if (params?.espece) search.set("espece", params.espece);
  if (params?.q) search.set("q", params.q);
  const query = search.toString();
  return request<Animal[]>(`/api/animals${query ? `?${query}` : ""}`);
}

export function getAnimal(id: number): Promise<Animal> {
  return request<Animal>(`/api/animals/${id}`);
}

export function createAnimal(input: AnimalInput): Promise<Animal> {
  return request<Animal>("/api/animals", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateAnimal(id: number, input: AnimalInput): Promise<Animal> {
  return request<Animal>(`/api/animals/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteAnimal(id: number): Promise<void> {
  return request<void>(`/api/animals/${id}`, {
    method: "DELETE",
  });
}

export function createAdoption(input: CreateDemandeInput): Promise<DemandeAdoption> {
  return request<DemandeAdoption>("/api/adoptions", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function getAdoptions(statut?: StatutDemande | ""): Promise<DemandeAdoption[]> {
  const query = statut ? `?statut=${encodeURIComponent(statut)}` : "";
  return request<DemandeAdoption[]>(`/api/adoptions${query}`);
}

export function acceptAdoption(id: number): Promise<{ message: string }> {
  return request<{ message: string }>(`/api/adoptions/${id}/accepter`, {
    method: "POST",
  });
}

export function refuseAdoption(id: number): Promise<{ message: string }> {
  return request<{ message: string }>(`/api/adoptions/${id}/refuser`, {
    method: "POST",
  });
}

export function login(nomUtilisateur: string, motDePasse: string): Promise<UserSession> {
  return request<UserSession>("/api/account/login", {
    method: "POST",
    body: JSON.stringify({ nomUtilisateur, motDePasse }),
  });
}

export async function logout(): Promise<void> {
  await request<{ message: string }>("/api/account/logout", {
    method: "POST",
  });
}

export async function getSession(): Promise<UserSession | null> {
  try {
    return await request<UserSession>("/api/account/me");
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      return null;
    }
    return null;
  }
}

export function getStats(): Promise<Stats> {
  return request<Stats>("/api/stats");
}
