# Brand Guide & Rebrand Kit

> **Note projet vs lancement commercial** : Le cahier des charges académique nomme l'application **PawCare**. Nos vérifications du `2026-12-18` montrent toutefois que des applications et domaines *PawCare* / *PawsCare* existent déjà dans l'écosystème animalier (`pawcare-ai.com`, `pawcare.com.tr`, Google Play *PawsCare*). Le kit ci-dessous prépare donc un nom commercial distinctif (**NidClair** recommandé) prêt à être activé avant un déploiement public (`/replica-launch`), tout en conservant `PawCare` pour la soutenance académique tant que vous ne demandez pas le basculement complet.

---

## 1. Positionnement (issu de `replica/fixes.md`)

> Pour les **familles qui veulent adopter sereinement sans tomber sur des annonces déjà adoptées, des filtres payants ou des arnaques entre particuliers**, notre plateforme offre un **catalogue temps réel géré directement par le refuge où chaque animal adopté disparaît instantanément et chaque demande reçoit un statut clair**.

---

## 2. Sélection du nom (20 candidats -> 5 retenus)

### 20 candidats générés par style
- **Descriptifs** : `RefugeDirect`, `AdoptionClaire`, `RefugeOuvert`, `CompagnonSûr`
- **Composés** : `NidClair`, `FoyerVif`, `VraiFoyer`, `LoyalFoyer`
- **Inventés** : `Adoptio`, `Kivo`, `Patéo`, `Félino`
- **Métaphores** : `Bercail`, `HavrePattes`, `TribuPattes`, `ToitDoux`
- **Verbes / Actions** : `Accueille`, `AdopteVrai`, `Veille`, `Rallie`

### 5 finalistes filtrés (distincts des marques existantes, courts, mémorisables)
1. **NidClair** *(recommandé)* — évoque immédiatement le foyer (*Nid*) et la transparence temps réel (*Clair*, zéro annonce fantôme, zéro frais caché).
2. **FoyerVif** — met en avant l'état temps réel (*Vif*) des fiches animales et la chaleur du foyer.
3. **VraiFoyer** — répond directement aux arnaques et faux profils relevés dans les avis concurrents.
4. **LoyalFoyer** — ton chaleureux, orienté engagement et adoption responsable.
5. **RefugeDirect** — descriptif, souligne le lien direct refuge-adoptant sans intermédiaire payant.

### Tableau des vérifications (exécutées le `2026-12-18` ou marquées « À exécuter »)

> Règle `replica-brand` : aucune disponibilité légale n'est présumée sans vérification effective.

| Nom | Registre US (USPTO) | Registre EU (EUIPO) | Registre Canada (ISED) | WIPO Global | Domaine (`.com` / `.fr`) | App Store (`itunes.apple.com`, 2026-12-18) | GitHub handle (`2026-12-18`) | Web (`search_web`, 2026-12-18) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **NidClair** | À exécuter (`tmsearch.uspto.gov`, cl. 9 & 42) | À exécuter (`euipo.europa.eu`) | À exécuter (`ised-isde.canada.ca`) | À exécuter | À exécuter (`whois`) | Aucun match exact (`total=4`, `exact=[]`) | `404` (libre sur GitHub) | 0 plateforme d'adoption trouvée |
| **FoyerVif** | À exécuter | À exécuter | À exécuter | À exécuter | À exécuter | Aucun match exact (`total=4`, `exact=[]`) | `404` | 0 plateforme d'adoption trouvée |
| **VraiFoyer** | À exécuter | À exécuter | À exécuter | À exécuter | À exécuter | 0 résultat (`total=0`) | `404` | 0 plateforme d'adoption trouvée |
| **LoyalFoyer** | À exécuter | À exécuter | À exécuter | À exécuter | À exécuter | Aucun match exact (`total=5`, `exact=[]`) | `404` | 0 plateforme d'adoption trouvée |
| **RefugeDirect** | À exécuter | À exécuter | À exécuter | À exécuter | À exécuter | Aucun match exact (`total=5`, `exact=[]`) | `404` | À exécuter |

*(Ces vérifications constituent un pré-filtrage technique, pas un avis juridique ; déposer la marque ou consulter un conseil en PI avant un lancement commercial.)*

---

## 3. Palette de marque (différente des concurrents)

Les plateformes concurrentes analysées utilisent principalement le violet (`#6504b5`, Petfinder) ou le bleu (`#0070c9` / `#1d4ed8`, Adopt-a-Pet / Good Dog). Notre palette adopte une famille **Émeraude / Sarcelle profond (`#0f766e`)** associée à un fond pierre chaud (`#fafaf9`) et un accent ambre (`#b45309`).

- `bg`: `#fafaf9` · `surface`: `#ffffff` · `surface-muted`: `#f5f5f4`
- `text`: `#1c1917` · `text-muted`: `#57534e`
- `accent`: `#0f766e` · `accent-hover`: `#115e59` · `on-accent`: `#ffffff`
- `success`: `#047857` · `warning`: `#b45309` · `danger`: `#b91c1c`
- Vérifié par `contrast.py` : **14 paires testées, 0 échec AA** (`17.49:1` texte principal, `5.47:1` blanc sur accent).

---

## 4. Brief Logo (pour **NidClair** / **PawCare**)

- **Concept en une ligne** : Un abri géométrique épuré (toit doux ou courbe de nid) fusionné avec une empreinte minimaliste ouverte vers l'avant, symbolisant un foyer transparent et fiable.
- **Type de marque** : Symbole simple + logotype typographique (`Plus Jakarta Sans` Bold, espacement serré).
- **Lisibilité** : Doit rester parfaitement reconnaissable en **16×16 px** (favicon) et en **1024×1024 px** (icône app sans transparence pour iOS).
- **Livrables attendus** :
  - `logo.svg` (monochrome + couleur)
  - `icon-1024.png` (1024×1024 fond uni `#0f766e`, symbole blanc)
  - Jeu de favicons (`favicon.ico`, `16x16`, `32x32`, `apple-touch-icon.png`)
  - Image sociale OpenGraph `1200×630`
- **Règle d'originalité** : Aucune ressemblance avec les logos de Petfinder (silhouette chien/chat dans bulle violette), Adopt-a-Pet (cœur bleu/orange) ou WeRescue.

---

## 5. Voix de marque (Brand Voice)

### Trois piliers
1. **Chaleureux, jamais mièvre** — On parle avec empathie des animaux sans tomber dans le mélodrame ou la culpabilisation.
2. **Direct, jamais brusque** — Les statuts et règles (« Adopté », « En attente », « Refusée ») sont annoncés clairement et respectueusement.
3. **Transparent, jamais vendeur** — Aucun jargon marketing, aucune fausse urgence, aucune promesse cachée.

### Cinq paires Do / Don't
- **Do** : « Bella est disponible à l'adoption — réponse directe du refuge. » · **Don't** : « Dépêchez-vous, Bella risque de partir vite ! »
- **Do** : « Cet animal a déjà trouvé sa famille et n'accepte plus de demande. » · **Don't** : « Indisponible (erreur 409). »
- **Do** : « Tous nos filtres (âge, espèce, sexe) sont 100 % gratuits. » · **Don't** : « Débloquez les filtres avancés avec Premium. »
- **Do** : « Votre demande est en attente d'examen par un responsable. » · **Don't** : « Formulaire envoyé. » (sans indication de suite)
- **Do** : « Suppression impossible : cet animal possède des demandes d'adoption. » · **Don't** : « Échec de contrainte FK_Demandes_Animaux. »

### 10 chaînes clés réécrites dans cette voix
1. **Titre Hero** : « Offrez une seconde chance à un compagnon abandonné »
2. **CTA principal** : « Voir les animaux disponibles »
3. **Catalogue vide** : « Aucun animal ne correspond à ces critères pour le moment. »
4. **Bouton demande** : « Envoyer ma demande pour {animal} »
5. **Confirmation demande** : « Demande enregistrée : un responsable du refuge examinera votre dossier prochainement. »
6. **Animal déjà adopté** : « {animal} a déjà trouvé sa famille et n'accepte plus de nouvelles demandes. »
7. **Erreur authentification** : « Nom d'utilisateur ou mot de passe incorrect. »
8. **Tableau de bord vide** : « Aucune demande d'adoption en attente pour le moment. »
9. **Confirmation acceptation admin** : « Demande acceptée. L'animal est désormais adopté et les autres demandes en attente ont été refusées. »
10. **Blocage suppression** : « Impossible de supprimer cet animal car il possède des demandes d'adoption. »

---

## 6. Vérification du codebase (`sweep.py`)

Exécuté avec [brand.json](./brand.json) (`avoid`, `domains`, `colors` des plateformes analysées) : `0` occurrence résiduelle trouvée dans le code applicatif.
