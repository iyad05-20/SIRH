# 06.1 — Audit d'interopérabilité SIRH / Promotion-UCA

Sources figées : SIRH 037c61c1cb8b959558a61b0b988fc350069a613e ; Promotion 3fa3c8f2943babb05b3b49633e471daea7b41325. Promotion consulté en lecture seule. Contrat proposé, pas d'API déployée.

## Responsabilités
RH : identité administrative, établissements, départements, affectations, positions, historiques et versions de grilles. Promotion : règles de promotion, campagnes, tableau annuel, invitations, commissions, évaluations, conflits d'intérêts, PV, résultats. Identité Google et habilitations ERP ne remplacent pas les grants de campagne. Aucune promotion ne modifie directement la carrière sans acte administratif validé.

## Correspondances
Person -> ProfessorRecord : id -> id (nécessite une table de correspondance, pas une égalité présumée), nom -> fullName, etab -> establishmentCode, departement -> department, cadre -> currentCadre, grade -> currentGrade. Champs communs : fullNameAr, som, cin, specialty, currentRang, gradeEffectiveDate, rangEffectiveDate, careerHistory, retirementDate. Ne transmettre que les champs nécessaires et autorisés ; CIN, SOM, naissance, données de santé et historique complet exclus par défaut. Ne pas remplir les champs obligatoires absents avec des valeurs inventées. registeredInAnnualBoard, invitationSent, invitationSentAt restent locaux à Promotion.

## Divergences
- EstablishmentCode est une union de sept codes dans Promotion ; le RH génère 21 établissements dont 14 fictifs. Prévoir identifiants stables et catalogue dynamique, pas de migration automatique.
- IdentityUser.googleSubject et CampaignRoleGrant dans Promotion ; DemoUser dans RH sans lien stable personne/Google. Lier sur serveur issuer+subject, avec rapprochement administratif contrôlé, pas sur nom/email seul.
- identityPolicyService accepte uca.ac.ma et uca.ma ; politique institutionnelle commune à confirmer avant activation.
- CadreCode, GradeCode, RangNumber et CareerEvent compatibles en structure ; comparer contenu et date des grilles, versionner et figer les références de campagne.
- Ancienneté : RH mois calendaires, Promotion années/mois/jours et ajout d'années JS ; tests de dates limites, pas de modification réglementaire implicite.
- Les deux projets sont indépendants. Ne pas importer directement les composants ou fichiers de données de Promotion dans RH.

## Contrat API cible (proposition à valider)
GET /api/v1/establishments
GET /api/v1/teachers?establishmentId=...&cursor=...
GET /api/v1/teachers/{id}/promotion-snapshot?referenceDate=...
GET /api/v1/statutory-grids/{versionId}
POST /api/v1/promotion-results (dépôt d'une proposition, jamais modification directe de carrière)
GET /api/v1/promotion-results/{id} (statut de traitement)
Contrôle serveur de l'identité, du périmètre et des permissions sur chaque appel ; pagination ; erreurs explicites ; instantané de campagne immuable ; référence de version ; idempotence des transmissions et journal d'audit. Pas de secrets ni données réelles dans GitHub. Résultat transmis : identifiant RH, campagne, décision, référence PV, position proposée, date proposée, version de grille et règle. Validation RH séparée de l'acte officiel. Les dates historiques doivent être reconstituées ou déclarées indisponibles.

## Lots
06.2 contrat de données versionné et adaptateurs testés sur fixtures fictives ; 06.3 API RH et persistance serveur ; 06.4 identité et SSO ; 06.5 lecture RH dans Promotion avec accord préalable ; 06.6 retour des résultats et validation RH ; 06.7 recette inter-applications. Prérequis : recette RH, politique des domaines, référentiel officiel, validation réglementaire et protection des données. Aucun changement de code applicatif dans ce lot.
