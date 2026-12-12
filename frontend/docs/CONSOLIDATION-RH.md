# Consolidation RH — 05.10
## B — Harmonisation graphique
Couche CSS commune, chargée après les styles existants et limitée au workspace RH. Tokens du design system, cartes, champs, boutons, tableaux, actions, badges, messages, dossier et adaptation mobile. Aucun changement de logique métier ni de données. Vérifier visuellement chaque écran et les dialogues, y compris les tables larges. Compilation et rendu non vérifiés.
## D — Volumes validés (à générer ultérieurement)
- 1100 enseignants fictifs
- 21 établissements
- 90 départements
- 900 mouvements historiques distincts des positions initiales
- 100 situations administratives
- 60 départs prévus dans les 10 ans
- 20 enseignants avec prolongations
Préserver les données déjà saisies; pas de données personnelles réelles. Ces volumes sont des cibles de recette, non des données actuellement générées.

## C — Cohérence métier (premier lot)
Services communs rules.ts : dates strictes, ancienneté, échéance administrative et estimation, effectif présumé actif, complétude. Une estimation ne retire pas un enseignant de l'effectif. Date administrative passée ou égale à la référence exclue de l'effectif présumé, sans certifier le départ. Projection exclut les échéances estimées déjà passées. Cockpits, observatoire, annuaire, dossier et qualité partagent les fonctions pertinentes. Préselection carrière corrigée; périodes invalides signalées. Pas de modification des données ni des grilles. Les helpers statutaires historiques, le journal des mouvements, les habilitations et le statut de départ effectif restent à consolider. Compilation et tests non exécutés.
