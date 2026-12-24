# Components: PawCare

## Navbar
  variants  visiteur, administrateur, menu mobile
  states    default, lien actif (bg teal-50 / text teal-800), authentifié, menu mobile ouvert
  tokens    surface, border, accent, text, text-muted
  a11y      <header>, <nav>, bouton menu avec aria-label, icône décorative aria-hidden
  used on   S01, S02, S03, S04, S05, S06, S07

## AnimalCard
  variants  disponible (badge emerald), adopté (badge stone)
  states    default, hover (translate-y -2px + border-teal-300), fallback SVG si image absente/cassée
  tokens    surface, border, radius-lg (16px), shadow-card, success, text, text-muted
  a11y      carte cliquable via <Link>, alt descriptif sur l'image
  used on   S01, S02

## AnimalForm
  variants  création (nouvel animal), édition (prérempli via key={editing?.id})
  states    default, submitting (bouton désactivé), erreur validation/API
  tokens    surface, border, accent, on-accent, danger, radius-md
  a11y      labels explicites, attributs required/min/max/minLength, focus-visible ring
  used on   S06

## DemandeForm
  variants  disponible (formulaire actif), adopté (encart bloqué)
  states    default, submitting, submitted (confirmation EnAttente), erreur 400/409
  tokens    surface, border, accent, on-accent, success, warning, danger, radius-lg
  a11y      types email/tel natifs, validation HTML5 + erreurs serveur affichées
  used on   S03

## Badge Statut
  variants  Disponible, Adopte, EnAttente, Acceptee, Refusee
  states    statique
  tokens    success, warning, danger, surface-muted, radius-pill
  used on   S01, S02, S03, S06, S07
