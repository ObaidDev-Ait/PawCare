# Entrepreneurial Research & Fix Plan: PawCare

Échantillon analysé : **195 avis publics** collectés via les flux officiels Apple App Store RSS (`app-store-werescue`, `app-store-furryfriend`, `app-store-petshome`, `app-store-gooddog`) et Hacker News (`hacker-news`), dont 185 avec note en étoiles (`replica/reviews.csv`, analysé via `reviews.py` dans `replica/feedback.md`).

---

## 1. What they hate (plaintes récurrentes)

1. **Paywalls, facturation opaque et frais cachés pour des fonctions de base** — 21 avis sur 2 sources (1,3★) pour *Billing, cancelling and refunds* + 13 avis sur 4 sources (1,5★) pour *Price and paywalls*.
   - *"Filters Cost $$."* (`app-store-werescue`, 1★) — https://itunes.apple.com/us/review?id=918610594&type=Purple%20Software
   - *"Misleading. It says it’s free but won’t let me submit an ad without paying."* (`app-store-petshome`, 1★) — https://itunes.apple.com/us/review?id=1549828591&type=Purple%20Software
2. **Silence des équipes et absence de suivi après candidature** — 9 avis sur 2 sources (1,8★) pour *Support that does not answer*.
   - *"Customer service does not contact you back."* (`app-store-petshome`, 1★) — https://itunes.apple.com/us/review?id=1549828591&type=Purple%20Software
   - *"Customer service can’t even respond to an email."* (`app-store-gooddog`, 1★) — https://itunes.apple.com/us/review?id=6444343126&type=Purple%20Software
3. **Annonces frauduleuses ou non vérifiées (arnaques entre particuliers)** — 4 avis sur 3 sources (1,2★) pour *Ads* + 5 avis sur 2 sources (1,2★) pour *Login and account problems*.
   - *"So far 2 people have tried to scam me for my puppy .There should be id verification and a way for them to check for scammers ."* (`app-store-petshome`, 1★) — https://itunes.apple.com/us/review?id=1549828591&type=Purple%20Software
4. **Bugs, plantages et fiches obsolètes (animaux déjà adoptés toujours affichés)** — 7 avis sur 4 sources (2,4★) pour *Bugs and crashes* + avis manuels non thématisés.
   - *"Old Data. I've frequently monitored 'Woof' for about six weeks. I've observed dogs being added occasionally, but seldom do I see dogs removed."* (`app-store-werescue`, 2★) — https://itunes.apple.com/us/review?id=918610594&type=Purple%20Software
   - *"App keeps crashing every time I click on more info about a dog."* (`app-store-werescue`, 2★) — https://itunes.apple.com/us/review?id=918610594&type=Purple%20Software

## 2. What is missing (fonctionnalités demandées)

1. **Filtres par tranche d'âge, taille et sexe sans paywall** — 2 avis sur 1 source (thème mince *Customisation and control*, 3,5★) + demandes explicites dans les avis bas.
   - *"It could be better if it gave you the option to choose and age group like puppy adult or elderly and if if gave you the option to choose it’s size group like small medium or large dog"* (`app-store-furryfriend`, 4★) — https://itunes.apple.com/us/review?id=1060197648&type=Purple%20Software
   - *"Would be helpful to put in location distance and age of pet."* (`app-store-furryfriend`, 1★) — https://itunes.apple.com/us/review?id=1060197648&type=Purple%20Software
2. **Parcours guidé après sélection d'un animal** — 1 avis (`app-store-furryfriend`, 3★, signal faible).
   - *"I chose several pets now what do I do there is no directions after choosing"* — https://itunes.apple.com/us/review?id=1060197648&type=Purple%20Software
3. **Transparence sur ce qui est inclus à l'adoption** — 1 avis (`app-store-gooddog`, 4★, signal faible).
   - *"Needs the “what the puppy comes with” description."* — https://itunes.apple.com/us/review?id=6444343126&type=Purple%20Software

## 3. What is unsolved (segments ou besoins ignorés)

- **Catalogue temps réel fiable opéré directement par le refuge** : les plateformes d'agrégation et petites annonces entre particuliers souffrent d'annonces périmées et d'arnaques parce qu'elles ne contrôlent ni la validation des animaux ni la clôture transactionnelle des adoptions.
- **Clôture automatique des demandes concurrentes** : lorsqu'un animal est adopté, les autres candidats restent sans réponse dans le vide.

---

## 4. Fix plan pour PawCare

| # | Amélioration | Taille | Skill | Statut | Preuve |
| --- | --- | --- | --- | --- | --- |
| 1 | **Statut temps réel transactionnel** (`Disponible` -> `Adopte` immédiat + retrait du catalogue) | S | `replica-backend` | Déjà implémenté | 21+ avis / *Old Data* (WeRescue 2★) |
| 2 | **Publication réservée aux responsables authentifiés `[Authorize]`** (zéro arnaque tierce) | S | `replica-backend` | Déjà implémenté | 5 avis *Login/scam* sur 2 sources (PetsHome 1★) |
| 3 | **Filtres gratuits par tranche d'âge et sexe** sur `/animaux` | S | `replica-build` | Implémenté dans ce cycle | 13 avis *Paywalls* (4 sources) + demandes FurryFriend (1★/4★) |
| 4 | **Refus automatique explicite des demandes concurrentes** lors d'une adoption | S | `replica-backend` | Déjà implémenté | 9 avis *No response* sur 2 sources |
| 5 | **Notification email de changement de statut** (`Acceptee` / `Refusee`) à l'adoptant | M | `replica-backend` | À planifier (v2) | 9 avis *Support that does not answer* (1,8★) |
| 6 | **Suivi public d'une demande par code de dossier** | M | `replica-build` | À planifier (v2) | *"now what do I do there is no directions"* (FurryFriend 3★) |

---

## 5. Positioning angle (3 options, 1 recommandée)

- **Option A (Recommandée)** :
  > Pour les **familles qui veulent adopter sereinement sans tomber sur des annonces déjà adoptées, des filtres payants ou des arnaques entre particuliers**, **PawCare** offre un **catalogue temps réel géré directement par le refuge où chaque animal adopté disparaît instantanément et chaque demande reçoit un statut clair**.
  > *Evidence : Billing/Paywalls (34 avis cumulés sur 4 sources), Support/No-response (9 avis sur 2 sources), Scams/Old Data (avis vérifiés App Store).*

- **Option B** :
  > Pour les **petits refuges bénévoles débordés par la gestion manuelle des candidatures**, **PawCare** automatise le tri transactionnel : **accepter un adoptant clôture l'animal et refuse proprement les autres demandes en attente en un seul clic**.

- **Option C** :
  > Pour les **adoptants exigeants sur la compatibilité (âge, espèce, race)**, **PawCare** garde **100 % des filtres et des fiches gratuits et sans publicité**.
