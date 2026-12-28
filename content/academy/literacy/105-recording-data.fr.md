@course dl-105-fr
language: fr
translates: dl-105
academy: literacy
code: DL 105 FR
level: 2
levelname: Niveau 2 · Compétences en données de santé
title: Bien enregistrer les données de santé
difficulty: Beginner
version: Indépendant du logiciel ; les formulaires sont des exemples simplifiés, vérifiés en décembre 2026
reviewed: Décembre 2026
tags: registres, formulaires, saisie, qualité des données, hors ligne, rapport, panne
professions: chw, nurse, midwife, clinical_officer, pharmacist, lab_tech, data_officer, public_health, physician, other
summary: De la fiche papier au formulaire numérique sans erreur : la bonne personne, le bon champ, la bonne date, et des données auxquelles les autres peuvent se fier.
description: De bons soins ont besoin de bonnes données, et les bonnes données naissent au lit du patient, à la porte d’une maison et au guichet. Dans ce cours, vous apprenez pourquoi on enregistre des données, comment trouver la bonne personne et éviter les doublons, comment remplir chaque type de champ, ce que veut dire un avertissement, comment travailler sans réseau, comment compter pour le rapport mensuel et comment contrôler votre propre travail. Vous apprenez aussi que faire quand le système est en panne et que les patients attendent.
audience: Toute personne qui écrit dans un registre, remplit un formulaire sur un téléphone ou prépare le rapport mensuel.
prereq: Vous savez utiliser un téléphone ou une tablette, par exemple après DL 101; Vous connaissez les registres de votre service
icon: 📝

@intro
Ibrahim a neuf mois et pèse 7,4 kilogrammes. Un agent de santé fatigué tape 74. Le formulaire l’accepte, car personne n’a fixé de limite, et la courbe de croissance d’Ibrahim monte comme une fusée. La collègue suivante regarde la courbe, pense que l’enfant est beaucoup trop lourd, et ne remarque pas qu’il perd du poids depuis deux mois.

Une petite virgule oubliée : c’est ainsi que commencent la plupart des erreurs dans les données de santé. Elles n’arrivent pas parce que les gens sont négligents. Elles arrivent parce que la salle est pleine, que la lumière est mauvaise, et que personne ne leur a montré les astuces qui évitent les erreurs. Ce cours montre ces astuces. Vous travaillez avec une mère inventée, des enfants inventés et un formulaire d’exercice. À la fin, vous pourrez dire de vos données ce que tout bon artisan dit de son travail : « Je l’ai vérifié. »

@outcomes
- Expliquer qui utilise les données que vous enregistrez, et pour quoi
- Remplir complètement un registre et un formulaire, et marquer ce qui n’est pas connu
- Chercher avant d’enregistrer, et éviter les doublons
- Utiliser le bon champ, la bonne date, la bonne unité et le bon code
- Distinguer un avertissement d’une erreur, et corriger une faute sans la cacher
- Travailler sans réseau, et s’assurer que tout a été envoyé
- Compter pour un rapport, vérifier le total et trouver vos propres erreurs
- Continuer à soigner et à enregistrer quand le système est en panne

@competencies
- Enregistre des données complètes et exactes au moment et au lieu des soins
- Enregistre chaque personne une seule fois
- Corrige les erreurs ouvertement et de façon traçable
- Remet des rapports qui concordent avec le registre

@module Pourquoi et quoi enregistrer
Avant la première lettre, il y a trois questions : à quoi sert la donnée, où va-t-elle, et qui est cette personne ?

@lesson Pourquoi enregistrer, et où vont les données | 30 | Utilité des données; Circuit des données; Qualité des données
obj:
- Citer quatre utilisateurs de vos données
- Décrire le chemin d’un nombre, du patient jusqu’au ministère
- Expliquer les quatre signes de bonnes données

### Quatre personnes ont besoin de vos données
**Le patient.** L’infirmière suivante lit ce que vous avez écrit, et décide d’une dose ou d’une référence.
**Vous et votre équipe.** Vous voyez qui n’est pas revenu, combien de vaccins il vous faut vendredi, et si votre travail a un effet.
**Le district.** Il répartit les médicaments, le personnel et l’argent, et il remarque une épidémie.
**Le pays.** Il prévoit des centres de santé, commande des vaccins et rend compte à la population.

Si un nombre manque, quelqu’un décide sans lui. Un centre de santé qui ne fait pas de rapport n’est pas « sans paludisme ». Il est invisible.

### Le chemin d’un nombre
::diagram flow | D’un seul enfant au plan du pays
L’enfant est vacciné > Registre ou formulaire > Pointage en fin de journée > Rapport mensuel > District dans DHIS2 > Plan et approvisionnement du pays > Les vaccins arrivent
* Registre ou formulaire: Ici naît la donnée. Une erreur à cet endroit fait tout le voyage.
* Rapport mensuel: La somme de toutes les saisies du mois.
* District dans DHIS2: Ici se rassemblent les nombres de toutes les structures.
* Les vaccins arrivent: Le nombre que vous avez écrit décide du nombre de doses que vous recevez.
::

Si votre service utilise un formulaire numérique, le programme fait souvent lui-même le pointage et la somme. Votre saisie voyage alors encore plus vite, et l’erreur aussi.

### Quatre signes de bonnes données
| Signe | Question | Mauvais exemple |
|---|---|---|
| **Complètes** | Chaque personne est-elle là, et chaque champ de la visite ? | La colonne « Poids » est vide le lundi |
| **Exactes** | Est-ce que cela dit ce qui était vraiment ? | 74 kg au lieu de 7,4 kg |
| **À temps** | A-t-on écrit pendant la visite ou juste après ? | Le vendredi, de mémoire, pour toute la semaine |
| **Cohérentes** | Est-ce que cela va avec le reste ? | Un homme dans le registre prénatal ; Penta 3 avant Penta 1 |

Le meilleur moment pour écrire est **pendant la visite**, avec le patient devant vous. Après une heure, vous n’en retenez que la moitié, et le soir presque seulement ce qui était inhabituel.

### Ne jamais inventer
Un champ vide est un petit problème. Une valeur inventée est un grand problème, car personne ne voit qu’elle est inventée. Si vous n’avez pas mesuré, écrivez « non fait ». Si vous ne savez pas, écrivez « inconnu ». C’est honnête, et c’est une bonne donnée.

::video x-dataflow

::steps Suivez un de vos nombres
1. Prenez le dernier rapport mensuel et choisissez un nombre, par exemple les premières consultations prénatales.
2. Cherchez la page du registre à partir de laquelle il a été compté.
3. Comptez de nouveau. Est-ce le même ?
4. Demandez à la personne qui envoie le rapport où il va.
5. Demandez au district quelle décision a été prise avec lui.
6. Racontez à votre équipe, à la prochaine réunion, ce que vous avez découvert.
::

::example 60 doses pour 90 enfants
En septembre, le poste de santé de Bira a oublié de déclarer une journée de sortie avec 30 enfants vaccinés. Le rapport disait 60 au lieu de 90. Pour la séance suivante, le district a envoyé 60 doses plus une réserve de six. Vingt-quatre mères sont rentrées sans vaccin, certaines après deux heures de marche. Personne n’a été désagréable, et personne n’a été paresseux. Il manquait une page.
::

::exercise Quel signe manque ?
(a) Le registre du samedi a été écrit le lundi. (b) Un enfant a reçu Penta 3, et Penta 1 n’est noté nulle part. (c) Dans 12 lignes sur 40, l’âge manque. (d) La température est de 389 degrés.
::answer
(a) À temps. (b) Cohérentes ; la première dose a peut-être été donnée ailleurs : regardez la carte. (c) Complètes. (d) Exactes : probablement 38,9.
::

::check
? Vous n’avez pas mesuré la tension, car l’appareil était cassé. Qu’écrivez-vous ?
* « Non fait », avec la raison s’il y a de la place
- 120/80, car c’est normal
- Rien du tout
> Un champ vide pose une question, et une valeur inventée cache le problème.

? Qui utilise vos données en premier ?
* Le prochain agent de santé qui soigne le patient
- Seulement le ministère
- Seulement l’ordinateur
> De bonnes données, ce sont d’abord de bons soins.
::

::summary
- Vos données servent au patient, à votre équipe, au district et au pays.
- Une erreur au début fait tout le voyage.
- De bonnes données sont complètes, exactes, à temps et cohérentes.
- Écrivez « non fait » ou « inconnu », et n’inventez jamais.
::

::read who-rhis, path-dl

@lesson Registres, feuilles de pointage et formulaires numériques | 30 | Outils de données; Registres; Formulaires numériques
obj:
- Choisir le bon outil selon le but
- Remplir une ligne du registre sans trou
- Comparer honnêtement le papier et le numérique

### Trois outils
| Outil | Ce qu’il contient | Utile pour |
|---|---|---|
| **Registre** | Une ligne par personne ou par visite | Les soins, le suivi, le comptage |
| **Feuille de pointage** | Un trait par événement | Compter vite un jour chargé |
| **Rapport mensuel** | Seulement des totaux | Le district et le pays |

Une feuille de pointage seule ne suffit pas. Elle dit que 38 enfants ont été vaccinés, mais pas lesquels. Si vous n’avez qu’elle, vous ne pouvez pas rendre visite à l’enfant qui manque.

### Une bonne ligne dans le registre
- Une ligne par visite, dans l’ordre, sans ligne vide
- Lire chaque fois le titre de la colonne. « Âge en mois » n’est pas « âge en années »
- Des lettres que les autres peuvent lire, des chiffres qu’on ne confond pas : 1 et 7, 4 et 9
- Un tiret ou « NF » (non fait) là où rien n’a été fait. Une case vide peut vouloir dire beaucoup de choses
- Seulement les codes imprimés dans le registre, aucune abréviation personnelle
- **Corriger ouvertement :** un trait sur la valeur fausse, la bonne à côté, la date et les initiales. Pas de correcteur blanc, pas de grattage

### Ce qu’un formulaire numérique fait mieux
Un formulaire sur le téléphone peut dire : « Cette date est dans le futur. » Il ne montre une question que si elle est utile. Il additionne tout seul et rappelle une visite. Mais il a besoin d’une batterie, de lumière, d’entraînement, et de quelqu’un qui aide quand quelque chose ne marche pas.

Dans beaucoup d’endroits, les deux existent un certain temps : le papier **et** le téléphone. C’est un double travail, et il faut une règle claire : lequel est l’original ? Demandez à votre superviseur. Ensuite, saisissez toujours de l’original vers la copie, et jamais de mémoire dans les deux.

::diagram layers | De la personne au total
Pays: Totaux de tous les districts
District: Totaux de toutes les structures dans DHIS2
Structure: Rapport mensuel avec des totaux
Service: Registre ou application de santé, une saisie par visite
Personne: Carte dans la main de la mère
* Service: La source. Tous les totaux au-dessus viennent d’ici.
* Personne: La carte appartient à la famille. Écrivez d’abord dessus, car elle voyage avec l’enfant.
::

### La carte de la famille
La carte de vaccination ou le carnet de santé maternelle appartient à la famille. Il voyage avec elle, même vers une structure sans ordinateur. Écrivez donc sur la carte **et** dans le registre. Une mère avec une carte complète peut être aidée partout.

::steps Écrire une ligne complète
1. Lisez d’abord la carte du patient.
2. Écrivez la date du jour et le numéro d’ordre.
3. Demandez le nom et faites-le épeler, ou copiez-le de la carte.
4. Remplissez chaque colonne de gauche à droite.
5. Écrivez un tiret ou « NF » là où rien n’a été fait.
6. Posez une règle sous la ligne et vérifiez : aucun trou, aucune colonne décalée.
7. Écrivez la date de la prochaine visite sur la carte et dites-la à voix haute.
::

::example Une colonne trop à droite
Un matin chargé, une infirmière saute une case vide à la ligne 14. À partir de là, tout est décalé d’une colonne vers la droite. Les poids sont sous « Taille », et les vaccins contre la rougeole sont sous « Fièvre jaune ». Une stagiaire avec une règle le découvre à midi. Elles corrigent 11 lignes, avec un trait sur les valeurs fausses, la date et les initiales. Le soir, tout aurait été bien plus difficile.
::

::exercise Papier, pointage ou formulaire ?
Quel outil vous faut-il ? (a) Vous voulez savoir quels enfants ont manqué la deuxième dose. (b) Vous comptez les personnes d’une campagne de masse avec 600 vaccinations par jour. (c) Le district veut savoir combien d’accouchements vous avez eus. (d) Un enfant déménage dans une autre ville.
::answer
(a) Un registre ou une application avec une ligne par enfant. (b) Une feuille de pointage, avec une marque sur la carte. (c) Le rapport mensuel. (d) La carte de la famille ; avec une application commune, aussi le dossier.
::

::check
? Vous remarquez un âge faux dans le registre. Comment le corrigez-vous ?
* Un trait dessus, la bonne valeur à côté, la date et les initiales
- Avec du correcteur blanc, pour que ce soit propre
- Vous arrachez la page
> Chacun doit pouvoir voir ce qui a été changé, quand et par qui.

? Pourquoi une feuille de pointage seule ne suffit-elle pas pour suivre les enfants ?
* Elle ne dit pas quel enfant manque
- Elle a trop de colonnes
- Elle a besoin d’électricité
> Le suivi a besoin de noms, ou d’un numéro pour chaque enfant.
::

::summary
- Registre : une ligne par visite. Pointage : un trait par événement. Rapport : seulement des totaux.
- Pas de case vide ; mettez un tiret ou « NF ».
- Corrigez ouvertement, avec la date et les initiales.
- Un seul outil est l’original ; la carte appartient à la famille.
::

::read who-rhis, path-dl, digital-principles

@lesson La bonne personne : chercher d’abord, expliquer ensuite | 35 | Identification du patient; Doublons; Communication
obj:
- Trouver une personne avec quelques lettres et une deuxième question
- Reconnaître et éviter les doublons
- Expliquer aux clients pourquoi vous écrivez

### Deux dossiers pour un enfant
Quand un enfant est enregistré deux fois, la moitié des vaccins est dans un dossier et l’autre moitié dans l’autre. Le programme envoie des rappels pour des doses données depuis longtemps, et l’enfant compte deux fois dans le rapport. Les doublons sont un des problèmes les plus fréquents des registres électroniques. Il faut quelques secondes pour les éviter, et des heures pour les réparer.

### Chercher d’abord, toujours
1. **Demandez la carte ou le numéro.** Un numéro ou un code à scanner est le chemin le plus sûr.
2. **Cherchez avec peu de lettres.** « Mam » trouve Mamadou, Mamadu et Mamoudou. Si vous tapez tout le nom, une seule lettre différente suffit pour ne rien trouver.
3. **Comparez une deuxième chose :** date de naissance, nom de la mère, village, numéro de téléphone. Deux choses qui concordent, c’est le minimum.
4. **Posez des questions ouvertes.** « Quelle est votre date de naissance ? » et non « Êtes-vous né le 3 mai ? » Une personne fatiguée ou timide dit oui à tout.
5. **Alors seulement, enregistrez une nouvelle personne.**

Si vous trouvez deux dossiers de la même personne, n’en supprimez aucun. Signalez-le à la personne qui a le droit de fusionner des dossiers.

### Les noms
Un nom peut s’écrire de plusieurs façons. Mettez-vous d’accord en équipe : d’abord le nom de famille ou d’abord le prénom ? Avec ou sans deuxième prénom ? Copiez l’orthographe de la pièce d’identité ou de la carte de vaccination. Pour un nouveau-né sans prénom, écrivez « Bébé de Sira Kamara », et ajoutez le prénom plus tard **dans le même dossier**.

### L’âge
Si une personne ne connaît pas sa date de naissance, aidez-la avec des événements : « Était-ce avant ou après la grande inondation ? Au temps de la récolte des mangues ? » Choisissez l’option « estimé » dans le formulaire. Une estimation honnête vaut mieux que le 1er janvier pour tout le monde.

### Expliquez ce que vous faites
Les gens vous voient regarder un écran et taper. Pour certains, c’est étrange, et ils ont peur pour leurs secrets. Dites avec vos mots : **ce que** vous écrivez, **pourquoi** cela les aide, **qui** peut le lire, et qu’ils peuvent **poser des questions et dire non**. Regardez d’abord la personne, et l’écran ensuite. Tournez l’écran pour que la personne puisse le voir, mais pas les voisins.

::steps Trouver ou enregistrer une personne
1. Saluez la personne, regardez-la et dites ce que vous allez faire.
2. Demandez la carte, et scannez ou tapez le numéro.
3. Pas de numéro ? Cherchez avec trois lettres du nom et le village.
4. Comparez la date de naissance et le nom de la mère avec une question ouverte.
5. Trouvée : ouvrez le dossier et vérifiez le téléphone et l’adresse.
6. Pas trouvée : cherchez encore une fois avec une autre orthographe. Puis enregistrez.
7. Lisez les données à voix haute et demandez : « Est-ce juste ? »
::

::lab dl-mother-asks

::example Trois Mamadou
Le mardi, une mère amène Mamadou Diallo. La recherche « Diallo » montre trois enfants : nés le 3 mai, le 5 mai et le 3 mars. L’agent de santé demande : « Quand est-il né, et comment vous appelez-vous ? » La mère dit : « La semaine de la fête, et je suis Kadiatou. » Le dossier du 5 mai a pour mère Kadiatou. Un coup d’œil à la carte le confirme. Sans la deuxième question, le vaccin contre la rougeole serait maintenant dans le dossier d’un autre enfant.
::

::exercise La même personne ou non ?
(a) Fatou Camara, 12 juin 2025, mère Aissata, Mandi ; et Fatoumata Camara, 12 juin 2025, mère Aissata, Mandi. (b) Ali Traoré, 1er janvier 2024, mère Mariam, Kora ; et Ali Traoré, 1er janvier 2024, mère Safiatou, Lako. (c) Que faites-vous des deux dossiers de (a) ?
::answer
(a) Très probablement le même enfant : la date de naissance, la mère et le village concordent, et Fatou est la forme courte de Fatoumata. (b) Probablement deux enfants : une autre mère et un autre village. Le 1er janvier est souvent une date estimée. (c) Comparer avec la carte, utiliser le dossier le plus rempli, et signaler le doublon à la personne qui a le droit de fusionner. Ne rien supprimer.
::

::check
? Vous cherchez « Mamadou Souleymane Bah » et ne trouvez rien. Que faites-vous ensuite ?
* Vous cherchez de nouveau avec moins de lettres, par exemple « Mam » et le village
- Vous l’enregistrez tout de suite
- Vous tapez le même nom en majuscules
> Plus vous tapez de lettres, plus il y a de chances pour une autre orthographe.

? Quelle question est meilleure pour vérifier une personne ?
* « Quelle est votre date de naissance ? »
- « Vous êtes né le 3 mai, n’est-ce pas ? »
- « Êtes-vous le même que la dernière fois ? »
> On ne peut pas répondre à une question ouverte par un « oui » fatigué.
::

::summary
- Chercher avec peu de lettres, comparer une deuxième chose, puis enregistrer.
- Les questions ouvertes évitent les erreurs.
- Marquez les âges estimés comme estimés.
- Dites ce que vous écrivez, pourquoi, et qui peut le lire.
::

::read who-rhis, digital-principles, path-dl

@quiz
? Pourquoi un centre de santé qui ne fait pas de rapport n’apparaît-il pas au district comme « zéro cas » ?
* Un rapport manquant veut dire « inconnu » et non « aucun »
- Le district estime toujours le nombre
- Zéro cas est interdit
- L’ordinateur ajoute le nombre du mois dernier
> Zéro est une valeur comptée. Un rapport manquant est un trou.

? Associez le signe de bonnes données à un exemple.
Complètes == Aucune colonne de la visite n’est vide
Exactes == Le poids sur le papier est celui de la balance
À temps == La ligne a été écrite pendant la visite
Cohérentes == La date de la troisième dose est après la première
> Ces quatre signes vous aident à contrôler votre propre travail.

? Un bébé n’a pas encore de prénom. Comment l’enregistrez-vous ?
* « Bébé de » avec le nom de la mère, et plus tard vous ajoutez le prénom dans le même dossier
- Pas du tout
- Avec un prénom inventé
- Maintenant sans nom, et après le baptême comme nouvel enfant
> Un second dossier séparerait les premiers vaccins des suivants.

? Vous trouvez deux dossiers de la même femme. Que faut-il faire ?
* Le signaler à la personne qui a le droit de fusionner des dossiers
- Supprimer le plus ancien
- Supprimer le plus court
- Utiliser les deux tour à tour
> Supprimer peut détruire des vaccins, des résultats et des dates.

? Quels trois points font partie d’une bonne explication à un client ?
* Ce que vous écrivez
* Pourquoi cela aide
* Qui peut le lire
- Comment marche le serveur
- Combien a coûté la tablette
> Trois phrases courtes dans la langue du client suffisent.

? Où écrivez-vous d’abord une vaccination, s’il y a une carte et un registre ?
* Sur les deux, directement pendant la visite, et la carte rentre avec la mère
- Seulement dans le registre
- Seulement sur la carte
- Sur une feuille volante pour le soir
> La carte voyage avec l’enfant, et le registre reste chez vous.

@module Saisir des données exactes
Maintenant, vous tapez. Quelques règles pour les champs, les avertissements et l’envoi évitent la plupart des erreurs.

@lesson Champs, dates, unités et codes | 35 | Saisie de données; Unités; Dates; Validation
obj:
- Utiliser le bon type de champ
- Éviter les erreurs typiques de dates et d’unités
- Distinguer zéro, vide et « inconnu »

### Chaque champ a son langage
| Type de champ | Vous | Erreur typique |
|---|---|---|
| **Texte** | Écrivez un nom ou une remarque | Le nom et le village dans le même champ |
| **Nombre** | Écrivez seulement des chiffres | « 7,4 kg » au lieu de 7,4 |
| **Date** | Choisissez dans le calendrier | Jour et mois inversés |
| **Un seul choix** (bouton rond ○) | Choisissez exactement une réponse | Prendre la première, car elle est en haut |
| **Plusieurs choix** (case carrée □) | Cochez tout ce qui est vrai | S’arrêter après la première coche |
| **Oui / Non / Inconnu** | Choisissez honnêtement | « Non », alors que personne n’a demandé |

Une étoile * ou un signe rouge veut dire que ce champ est obligatoire. N’écrivez pas « xx » ou « 0 » pour pouvoir continuer. Si la réponse n’est pas connue, choisissez « inconnu ».

### Les dates
04/05/2026 : est-ce le 4 mai ou le 5 avril ? Cela dépend du pays. Utilisez donc le calendrier du formulaire, ou écrivez le mois en lettres : 4 mai 2026. On confond souvent trois dates :

- la date **de la visite**, c’est-à-dire le jour où cela s’est passé ;
- la date **de la saisie**, c’est-à-dire le jour où vous tapez ;
- la date **de naissance**.

Si vous saisissez des fiches papier le soir, la date de la visite est bien le jour de la visite.

### Unités et virgules
Un nombre sans unité n’a pas de sens. Lisez l’unité écrite à côté du champ :

- poids en **kg** ou en **g** ? 3 200 g font 3,2 kg
- taille en **cm** ou en **m** ? 71 cm font 0,71 m
- âge en **mois** ou en **années** ?
- hémoglobine en **g/dL** ou en **g/L** ? 11,2 g/dL font 112 g/L

En français, une **virgule** sépare les décimales, et en anglais c’est un **point**. Le formulaire n’accepte souvent qu’un des deux. Regardez encore une fois le nombre après l’avoir tapé : est-ce 7,4 ou 74 ?

### Zéro, vide, inconnu
Ce sont trois choses différentes. **0** veut dire : j’ai compté ou mesuré, et il n’y avait rien. **Vide** veut dire : personne n’a rien écrit. **Inconnu** veut dire : j’ai demandé, et il n’y a pas de réponse. Celui qui écrit 0 pour « pas compté » transforme un centre sans rapport en un centre sans paludisme.

::video v-lit-form

::steps Saisir une fiche sans erreur
1. Posez la fiche à côté de l’écran, avec la lumière de côté.
2. Ouvrez le bon dossier. Comparez le nom et la date de naissance.
3. Lisez la question jusqu’au bout, aussi le petit texte avec l’unité.
4. Tapez la valeur.
5. Regardez : fiche, écran, fiche. Est-ce que cela concorde ?
6. Passez au champ suivant. Ne sautez pas.
7. Avant d’enregistrer : lisez le résumé et comparez la date de la visite.
::

::lab dl-form-sim

::example 180 ou 18,0 ?
Un formulaire demande le poids en kilogrammes. Une stagiaire lit « 18,0 » sur la balance et tape 180, car la touche de la virgule n’a pas marché. Le formulaire affiche un avertissement jaune : « Un poids de 180 kg est inhabituel à 5 ans. » Elle regarde la balance, rit et corrige. Un autre collègue avait toujours touché « Continuer » devant ces avertissements. Dans son fichier, quatre enfants pesaient autant qu’une vache.
::

::exercise Trouvez les erreurs
Une fiche dit : Awa, née le 12 février 2026, visite le 14 octobre 2026, poids 7,1 kg, taille 68 cm, fièvre : non. Le formulaire dit : Awa, née le 2 décembre 2026, visite le 15 octobre 2026, poids 71, taille 0,68, fièvre : inconnu. Trouvez cinq différences.
::answer
1. Date de naissance : jour et mois ont été inversés (12/02 est devenu 02/12). 2. Date de la visite : le jour de la saisie au lieu du jour de la visite. 3. Poids : 71 au lieu de 7,1. 4. Taille : des mètres au lieu de centimètres. 5. Fièvre : « non » est connu, donc « inconnu » est faux.
::

::check
? Le formulaire demande « Nombre de tests du paludisme aujourd’hui ». La salle de test était fermée, et personne n’a été testé. Que saisissez-vous ?
* 0, car vous savez qu’il n’y en a pas eu
- Rien
- Le nombre d’hier
> Zéro est une vraie valeur quand vous le savez. Si vous ne connaissez pas le nombre, laissez vide ou choisissez « inconnu ».

? Un nouveau-né pèse 2 950 g. Le champ dit « kg ». Que tapez-vous ?
* 2,95
- 2950
- 29,5
> 1 000 g font 1 kg.
::

::summary
- Lisez la question, le type de champ et l’unité.
- Choisissez les dates dans le calendrier ; la date de la visite n’est pas la date de la saisie.
- Regardez encore une fois la virgule après chaque nombre.
- Zéro, vide et « inconnu » sont trois réponses différentes.
::

::read who-rhis, path-dl, dhis2-android

@lesson Avertissements, erreurs et corrections | 30 | Validation; Correction; Historique
obj:
- Distinguer un avertissement d’une erreur
- Réagir à un avertissement en regardant, et non en le fermant
- Corriger ouvertement une saisie enregistrée

### Deux sortes de messages
Une **erreur** vous arrête : « La date de naissance est dans le futur. » Le formulaire ne vous laisse pas continuer, car cela ne peut jamais être vrai. Un **avertissement** vous interroge : « Le poids est inhabituel pour cet âge. Est-ce juste ? » Cela peut être vrai, et c’est vous qui décidez.

Ceux qui voient vingt avertissements par jour finissent par les fermer sans lire. C’est dangereux, car le seul avertissement important disparaît avec les autres. Prenez trois secondes pour chacun, et toujours de la même façon : **regarder le patient, regarder la source, regarder l’unité.**

| Avertissement | Raison possible | Ce que vous faites |
|---|---|---|
| Le poids est très bas pour l’âge | Faute de frappe, date de naissance fausse, ou enfant très malade | Peser de nouveau, vérifier l’âge. Si c’est vrai : agir maintenant |
| La prochaine visite est avant aujourd’hui | Mauvaise année | Corriger la date |
| Le vaccin a été donné plus tôt que permis | La date d’une ancienne dose est fausse, ou c’était vraiment trop tôt | Regarder la carte, demander au superviseur |
| Ce numéro est déjà utilisé | Doublon ou mauvais numéro | Chercher la personne |

**Un avertissement qui est vrai est un message médical.** Un enfant qui pèse vraiment 5,1 kg à dix mois n’a pas besoin d’un nombre corrigé. Il a besoin d’aide aujourd’hui.

### Corriger une saisie enregistrée
Des erreurs arrivent à tout le monde. Ce qui compte, c’est de les corriger au grand jour :

1. **Corrigez à la source.** Si le registre est faux, corrigez d’abord là, puis dans l’application.
2. **Ne supprimez pas le dossier**, changez la valeur. Le programme garde qui a changé quoi et quand. C’est bien, et cela vous protège.
3. **Écrivez une courte raison** s’il y a un champ pour cela : « Faute de frappe, 74 au lieu de 7,4, comparé avec la carte ».
4. **La valeur fausse a-t-elle déjà eu un effet ?** Une dose, une référence, un rapport ? Alors informez tout de suite votre superviseur.
5. **Le rapport est-il déjà clos ?** Demandez au district comment on le modifie. Ne « rattrapez » pas le nombre le mois suivant.

::diagram flow | Un avertissement jaune apparaît
Avertissement > Regarder le patient, la source et l’unité
Regarder le patient, la source et l’unité > Faute de frappe, la corriger
Regarder le patient, la source et l’unité > La valeur est vraie
La valeur est vraie > Danger pour le patient ?
Danger pour le patient ? > Agir maintenant, puis enregistrer: oui
Danger pour le patient ? > Confirmer et ajouter une remarque: non
::

::steps Réagir à un avertissement
1. Lisez-le jusqu’au bout, à voix haute si vous voulez.
2. Regardez le patient : est-ce possible ?
3. Regardez la balance, la carte ou le registre.
4. Regardez l’unité et la virgule.
5. Mesurez de nouveau si vous n’êtes pas sûr.
6. Corrigez, ou confirmez et écrivez une remarque.
7. Si la valeur est dangereuse pour le patient, agissez avant de continuer à taper.
::

::example L’avertissement avait raison
Le formulaire dit : « PB 108 mm : malnutrition aiguë sévère. Référer. » L’agente de santé est sûre de s’être trompée, car la fillette porte des vêtements épais et paraît ronde. Elle mesure de nouveau : 109 mm. Elle relève la manche et voit le bras maigre, et aussi des pieds gonflés. Quarante minutes plus tard, l’enfant est en route vers le centre de santé. Le formulaire avait mieux regardé que l’œil.
::

::exercise Erreur, avertissement ou juste ?
Que ferait un bon formulaire avec ces valeurs ? (a) Date de naissance : 31 février 2026. (b) Âge d’une femme enceinte : 47 ans. (c) Température : 36,8 °C. (d) Sexe : masculin, et « nombre de consultations prénatales : 2 ».
::answer
(a) Erreur : ce jour n’existe pas. (b) Avertissement : rare mais possible, regardez de nouveau. (c) Rien, la valeur est normale. (d) Erreur, ou la question ne devrait pas apparaître du tout.
::

::check
? Un avertissement dit que le poids est inhabituel. Vous avez vérifié deux fois, et c’est vrai. Que faites-vous ?
* Confirmer, écrire une remarque, et agir selon ce que cela veut dire pour l’enfant
- Changer le nombre jusqu’à ce que l’avertissement disparaisse
- Supprimer le dossier
> Les données doivent décrire l’enfant, et non plaire au formulaire.

? En novembre, vous trouvez une erreur dans le rapport de septembre. Que faut-il faire ?
* Informer le district et corriger septembre de la façon prévue
- Retirer la différence en novembre
- Ne rien dire, car c’était il y a longtemps
> Si vous compensez, deux mois sont faux.
::

::summary
- Une erreur vous arrête, un avertissement vous interroge.
- Regardez le patient, la source et l’unité, et touchez seulement ensuite.
- Un avertissement qui est vrai demande d’agir.
- Corrigez ouvertement, à la source, avec une raison.
::

::read who-dqa, path-dl, dhis2-use

@lesson Travailler sans réseau et envoyer plus tard | 30 | Travail hors ligne; Synchronisation; Perte de données
obj:
- Expliquer la différence entre « enregistré » et « envoyé »
- Utiliser les signes des fiches en attente
- Éviter la perte de données sur l’appareil

### Enregistré n’est pas envoyé
La plupart des applications de santé marchent sans réseau. Les données sont d’abord dans la mémoire du téléphone. Quand il y a du réseau, l’application les envoie au serveur. Cela s’appelle la **synchronisation**, ou « synchro ». Jusque-là, la fiche n’existe qu’une seule fois au monde : dans votre main.

| État | Sens | Danger |
|---|---|---|
| **Enregistré** | Sur ce téléphone | Perdu si le téléphone est perdu, cassé ou réinitialisé |
| **En attente** | Dans la file, pas encore envoyé | Le même danger |
| **Envoyé** ✔ | Sur le serveur | En sécurité, d’autres peuvent le voir |
| **Erreur** ! | Le serveur l’a refusé | Quelqu’un doit regarder |

Chaque application montre ces états avec d’autres signes, souvent un nuage, une flèche ou un nombre comme « 12 non envoyés ». Cherchez aujourd’hui ce signe dans votre propre application.

### Avant, pendant, après
**Avant la sortie :** synchronisez tant que vous avez du réseau, pour que les listes et les formulaires les plus récents soient sur le téléphone. Chargez-le. Vérifiez la date.
**Pendant la journée :** enregistrez chaque fiche complètement. Ne gardez pas de formulaires à moitié remplis. Utilisez le mode avion là où il n’y a pas de réseau.
**Le soir :** allez dans un endroit avec du réseau, ouvrez l’application, touchez « Synchroniser » et attendez qu’elle dise que tout est envoyé. Laissez l’application ouverte et l’écran allumé.

### Quand le serveur dit non
Une erreur n’est pas une donnée perdue. Ouvrez la fiche et lisez le message. Souvent, un champ manque, ou la personne existe déjà. Corrigez et envoyez de nouveau. Si vous ne comprenez pas le message, prenez une photo sans le nom du patient et demandez à l’assistance. **Ne supprimez pas la fiche, et ne la tapez pas une deuxième fois.**

### Ce qui détruit des données non envoyées
Désinstaller l’application, « Effacer les données », réinitialiser le téléphone et, dans certaines applications, se déconnecter. Donc, avant chaque mise à jour, chaque réparation et chaque changement d’appareil : **regardez d’abord le nombre de fiches non envoyées. Il doit être zéro.**

::video x-offline

::steps L’habitude du soir
1. Allez dans un endroit avec un bon réseau ou du Wi-Fi.
2. Désactivez le mode avion.
3. Ouvrez l’application de santé et regardez le nombre de fiches en attente.
4. Touchez **Synchroniser**, et laissez l’application ouverte.
5. Attendez le message que tout est envoyé. Le nombre est-il zéro ?
6. Ouvrez les fiches avec une erreur, corrigez-les et envoyez-les de nouveau.
7. Comparez : combien de personnes avez-vous vues aujourd’hui, et combien de fiches y a-t-il ?
::

::example Onze jours dans une poche
Un agent de santé communautaire visite pendant onze jours des villages sans réseau. Le douzième jour, le téléphone tombe dans la rivière. 146 visites sont perdues. Depuis, l’équipe a une règle : un soir sur deux, quelqu’un monte sur la colline où il y a du réseau, avec tous les téléphones du groupe. Cela prend une heure, et c’est une belle promenade.
::

::exercise Que faites-vous ?
(a) L’application dit « Envoyés : 9, en attente : 3, erreur : 1 ». (b) Demain, le district échange votre tablette contre une neuve. (c) Après la synchronisation, le nombre reste à 3, bien que le réseau soit bon.
::answer
(a) Attendre que les trois soient envoyées, puis ouvrir la fiche en erreur et lire le message. (b) Synchroniser aujourd’hui, vérifier que le nombre est zéro, et seulement ensuite rendre la tablette. (c) Redémarrer l’application et essayer encore une fois. Si cela n’aide pas, appeler l’assistance et lui dire le nombre et le message. Ne pas effacer les données.
::

::check
? L’application montre un nuage avec une flèche et « 7 ». Que veut-elle probablement dire ?
* Sept fiches attendent d’être envoyées
- Sept patients sont morts
- Il reste sept pour cent de batterie
> Apprenez le signe de votre propre application, car chacune le dessine autrement.

? Quand peut-on réinitialiser la tablette ?
* Quand toutes les fiches sont envoyées et que l’assistance est d’accord
- Quand elle est lente
- Chaque vendredi
> Une réinitialisation efface tout ce qui n’est que sur cet appareil.
::

::summary
- « Enregistré » est sur le téléphone, « envoyé » est sur le serveur.
- Synchronisez avant la sortie et chaque soir.
- Un message d’erreur est une question, pas une perte.
- Avant une réinitialisation, une mise à jour ou un nouvel appareil : zéro fiche en attente.
::

::read dhis2-android, path-dl, android-help

@quiz
? Le formulaire demande « Âge (mois) ». L’enfant a deux ans et trois mois. Que saisissez-vous ?
# 27 | 27 mois | vingt-sept | vingt sept
> 2 × 12 + 3 = 27.

? Quelle date est la plus importante pour le prochain vaccin ?
* Le jour où le dernier vaccin a été donné
- Le jour où la fiche a été tapée dans le téléphone
- L’anniversaire de la mère
- Le jour où le rapport est envoyé
> Si vous saisissez d’anciennes fiches, choisissez la date de la visite et non aujourd’hui.

? Associez le message à son sens.
Erreur == Cela ne peut pas être vrai ; le formulaire s’arrête
Avertissement == C’est inhabituel ; regardez de nouveau
En attente == La fiche n’est pas encore sur le serveur
Envoyé == La fiche est en sécurité sur le serveur
> Ces mots changent d’une application à l’autre, mais les idées sont les mêmes.

? Un bouton rond et une case carrée : quelle est la différence ?
* Rond : une seule réponse. Carré : plusieurs réponses possibles
- Rond : oui. Carré : non
- Rond : pour les femmes. Carré : pour les hommes
- Il n’y a pas de différence
> La forme vous dit combien de réponses le formulaire attend.

? Vous avez tapé 380 au lieu de 38,0 pour la température, et la fiche est enregistrée. Que faites-vous ?
* Ouvrir la fiche, corriger la valeur et écrire la raison
- Supprimer toute la visite et la saisir de nouveau
- La laisser, car tout le monde comprendra
- Corriger seulement le papier
> Le programme garde la modification, et cela vous protège.

? Pourquoi envoyer vos données chaque soir, même s’il n’y a que trois fiches ?
* Tant qu’elles ne sont que sur le téléphone, une perte ou une panne les détruit
- Le serveur est vide la nuit
- Le téléphone devient plus léger
- Sinon l’application oublie le mot de passe
> Trois fiches, ce sont trois personnes.

@module Compter, contrôler et continuer
Vous faites un rapport à partir de fiches, vous trouvez vos propres erreurs, et vous continuez à travailler quand la technique s’arrête.

@lesson Compter et faire le rapport | 30 | Rapport; Totaux; Définitions
obj:
- Compter des événements avec un pointage, sans en oublier ni en doubler
- Utiliser des définitions, par exemple « nouveau cas »
- Vérifier un total de deux façons

### D’abord la définition, ensuite le compte
« Combien de cas de paludisme avons-nous eus ? » paraît simple. Comptez-vous tous ceux qui ont de la fièvre, ou seulement ceux qui ont un test positif ? Un enfant venu deux fois pour la même maladie compte-t-il une ou deux fois ? Le formulaire du rapport ou son guide vous le dit. Lisez la définition avant de compter, et écrivez-la à côté de la colonne. Si chacun compte autre chose, le total ne veut rien dire.

| Mot | Sens habituel (regardez dans votre propre guide) |
|---|---|
| **Nouveau cas** | Une nouvelle maladie, ou la même maladie après guérison |
| **Visite de suivi** | Le même épisode de maladie, vu de nouveau |
| **CPN 1** | La première consultation prénatale de cette grossesse, où qu’elle ait eu lieu |
| **Paludisme confirmé** | Test positif, et pas seulement de la fièvre |

### Le pointage
Faites un trait pour chaque événement ; chaque cinquième trait barre les quatre précédents : les groupes de cinq se comptent facilement. Travaillez à deux si vous pouvez : l’un lit à voix haute, l’autre fait les traits. Mettez une petite marque à la ligne déjà comptée, pour savoir où reprendre après une interruption. Comptez chaque service séparément.

### Deux chemins vers le même total
Un tableau avec des lignes et des colonnes se contrôle tout seul. Additionnez les lignes, et additionnez les colonnes. Les deux chemins doivent donner le même total.

| | Moins de 5 ans | 5 ans et plus | Total |
|---|---|---|---|
| Femmes | 23 | 31 | **54** |
| Hommes | 19 | 23 | **42** |
| **Total** | **42** | **54** | **96** |

54 + 42 = 96, et 42 + 54 = 96. Si les deux totaux sont différents, il y a une erreur, et vous la trouvez aujourd’hui et non au bureau du district.

### Envoyer à temps
Chaque rapport a un jour où il doit arriver, souvent le cinq ou le dix du mois suivant. Un rapport complet qui arrive trop tard n’aide pas la réunion. Un rapport à temps avec un trou vaut mieux, si vous écrivez une remarque : « La sortie du 28 octobre manque, elle suit le 7 novembre. »

Les systèmes numériques comptent pour vous. Ils comptent ce qu’ils contiennent : les formulaires oubliés et les doublons sont donc mal comptés, eux aussi. Le contrôle reste votre travail.

::steps Préparer le rapport mensuel
1. Choisissez une heure calme le premier jour de travail du mois.
2. Lisez les définitions au dos du formulaire.
3. Tirez un trait dans le registre sous la dernière ligne du mois.
4. Comptez à deux, un service après l’autre, avec un pointage.
5. Additionnez les lignes et les colonnes.
6. Comparez avec le mois dernier : quelque chose est-il plus du double ou moins de la moitié ? Cherchez pourquoi.
7. Faites vérifier trois nombres dans le registre par une deuxième personne.
8. Signez, gardez une copie et envoyez à temps.
::

::example 96 ou 118 ?
Au premier compte, Kora a 118 cas de paludisme. L’infirmière responsable compare : le mois dernier, il y en avait 48. Elle regarde le registre. La stagiaire a compté 22 personnes qui avaient de la fièvre et un test **négatif**, car la colonne s’appelle « Test du paludisme fait ». Après la lecture de la définition, le nombre est 96. C’est encore deux fois plus qu’en septembre, et c’est vrai. Sans ce contrôle, le district aurait posé la mauvaise question.
::

::exercise Compter et vérifier
Un registre montre pour une semaine : lundi 6 filles et 4 garçons, mardi 3 et 5, mercredi 7 et 7, jeudi 2 et 4, vendredi 5 et 3. Calculez les totaux des jours, des filles, des garçons, et vérifiez de deux façons.
::answer
Jours : 10, 8, 14, 6, 8 = 46. Filles : 6 + 3 + 7 + 2 + 5 = 23. Garçons : 4 + 5 + 7 + 4 + 3 = 23. 23 + 23 = 46. Les deux chemins concordent.
::

::check
? Une femme vient pour sa première consultation prénatale chez vous. Elle a déjà eu une consultation dans un autre centre de santé pendant cette grossesse. Est-ce une CPN 1 ?
* Non, selon la définition habituelle c’est une consultation suivante
- Oui, car elle est nouvelle pour nous
- Cela n’a pas d’importance
> Regardez son carnet. Si elle compte comme première aux deux endroits, une grossesse en devient deux.

? La somme des lignes est 214 et la somme des colonnes est 211. Que faites-vous ?
* Chercher l’erreur avant d’envoyer le rapport
- Écrire la valeur moyenne
- Écrire la plus grande
> Les deux sommes doivent être égales. La différence de 3 montre qu’un nombre a été mal additionné ou mal copié.
::

::summary
- Lisez d’abord la définition, puis comptez.
- Pointez par groupes de cinq, à deux, avec une marque à la dernière ligne.
- Les lignes et les colonnes doivent donner le même total.
- Comparez avec le mois dernier avant d’envoyer, et envoyez à temps.
::

::read who-rhis, dhis2-use, path-dl

@lesson Contrôler vos propres données | 30 | Qualité des données; Autocontrôle; Préférence de chiffres
obj:
- Contrôler une page du registre en cinq minutes
- Reconnaître les signes typiques de données devinées
- Comparer le registre et le rapport

### Cinq minutes par semaine
N’attendez pas le superviseur. Prenez une fois par semaine une page du registre, ou vingt fiches dans l’application, et posez cinq questions :

1. **Trous :** combien de cases sont vides sans tiret ?
2. **Impossible :** y a-t-il quelque chose qui ne peut pas être, par exemple une visite dans le futur ?
3. **Inhabituel :** le poids le plus haut et le plus bas, le plus âgé et le plus jeune : sont-ils vrais ?
4. **Ordre :** la première dose est-elle avant la deuxième ?
5. **Double :** le même nom apparaît-il deux fois le même jour ?

Écrivez le nombre d’erreurs sur une petite feuille. Une ligne qui descend de semaine en semaine rend une équipe fière.

### À quoi ressemblent des nombres devinés
Ceux qui devinent aiment les nombres ronds. Si vous mesurez honnêtement, le dernier chiffre d’une tension ou d’un poids peut être n’importe lequel de 0 à 9, et chaque chiffre revient à peu près aussi souvent. Dans cet exemple, plus de la moitié des valeurs se terminent par 0 :

::diagram bar | Dernier chiffre de 100 mesures de tension dans un registre (exemple inventé)
x: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
Nombre de valeurs: 58 | 2 | 7 | 2 | 6 | 13 | 5 | 1 | 5 | 1
line Attendu: 10
highlight: 0
format: fr
::

Cela ne veut pas dire que quelqu’un ment. Souvent, l’appareil est difficile à lire, ou l’on a appris à arrondir. Mais 140 est une limite dans beaucoup de guides : celui qui arrondit 142 à 140, ou 138 à 140, change le traitement d’une personne. D’autres signes méritent un regard : le même poids pour dix enfants de suite, exactement 100 % de présence, ou toutes les visites le même jour du mois.

### Le registre et le rapport
Une fois par trimestre, comparez un nombre : comptez-le de nouveau dans le registre et regardez le rapport. Si vous comptez 41 et que le rapport dit 41, vous pouvez être fier. S’il dit 53, cherchez la raison ensemble : une autre définition, une page comptée deux fois, un rapport fait de mémoire. La question est toujours **« Que s’est-il passé ? »** et jamais « Qui était-ce ? ».

### Ce qui aide contre les erreurs
Une bonne lumière, une table, une règle, une balance facile à lire, assez de temps, et quelqu’un qui félicite le travail exact. Beaucoup d’erreurs sont des erreurs du lieu de travail. Si la même erreur arrive trois fois, changez le lieu de travail et non la personne.

::steps Contrôler vingt fiches
1. Choisissez vingt fiches au hasard, par exemple une sur cinq de la semaine.
2. Comptez les champs vides.
3. Cherchez la valeur la plus haute et la plus basse du poids et de l’âge.
4. Comparez cinq fiches avec la carte papier ou le registre.
5. Notez : nombre de fiches, trous, valeurs fausses.
6. Corrigez ouvertement ce que vous pouvez corriger.
7. Cherchez l’erreur la plus fréquente, et décidez en équipe d’un seul changement.
::

::example La balance dans le coin sombre
À Lako, presque tous les enfants pèsent « 8,0 » ou « 9,0 » kilogrammes. La superviseuse ne demande pas qui devine. Elle se place elle-même devant la balance : elle est dans un coin sombre, et l’on ne peut pas lire les petits traits. On la déplace près de la fenêtre et l’on repeint les traits. Le mois suivant, les poids sont 8,3, 7,9, 9,4 … et l’on trouve deux enfants qui grandissent mal, et qui étaient à « 8,0 » depuis des mois.
::

::exercise Qu’est-ce qui vous frappe ?
Dix tensions d’une matinée : 120/80, 130/80, 120/80, 140/90, 120/80, 120/80, 130/80, 120/80, 150/90, 120/80. Que remarquez-vous, et que feriez-vous ?
::answer
Toutes se terminent par 0, et six sur dix sont exactement 120/80. Elles ont probablement été arrondies ou devinées. Regardez l’appareil, mesurez trois personnes avec le collègue, et expliquez pourquoi 138 et 142 ne sont pas la même chose. Dites-le aimablement et sans accuser.
::

::check
? Dans un registre, 60 % des poids se terminent par « ,0 ». Quelle est la raison la plus probable ?
* Les valeurs ont été arrondies ou devinées, ou la balance est difficile à lire
- Les enfants pèsent tous des kilogrammes entiers
- L’ordinateur a un virus
> Avec des mesures honnêtes, environ 10 % se termineraient par ,0.

? La même erreur arrive à trois personnes différentes en un mois. Que changez-vous d’abord ?
* Le lieu de travail ou le formulaire
- Les personnes
- Rien
> Une erreur que tout le monde fait a une cause commune.
::

::summary
- Contrôlez chaque semaine une page ou vingt fiches avec cinq questions.
- Trop de nombres ronds font penser à des valeurs devinées.
- Comparez le registre et le rapport une fois par trimestre.
- Demandez « Que s’est-il passé ? » et améliorez le lieu de travail.
::

::read who-dqa, who-dqa-2, path-dl

@lesson Quand le système est en panne | 30 | Panne; Papier de secours; Reprise
obj:
- Continuer à travailler dans les cinq minutes quand le système s’arrête
- Noter sur papier tout ce dont le système aura besoin
- Saisir ensuite les fiches papier sans en doubler ni en perdre

### Cela arrivera
Pas de réseau, pas d’électricité, une tablette cassée, une mise à jour ratée : tout système numérique s’arrête un jour. Les patients, eux, ne s’arrêtent pas. **Les soins passent toujours en premier.** Une bonne équipe connaît son plan avant d’en avoir besoin.

### Le dossier de panne
Mettez un dossier à un endroit que tout le monde connaît. Il contient :

- 50 formulaires papier vides **avec les mêmes champs** que l’application
- les listes les plus importantes, par exemple les rendez-vous du jour, imprimées chaque matin là où les coupures sont fréquentes
- les doses et les limites que l’application calcule d’habitude
- le numéro de l’assistance
- deux stylos, et une feuille pour l’heure de la panne

### Cinq minutes, puis le papier
1. **Cherchez les causes simples** pendant quelques minutes : batterie, réseau, date, autres appareils.
2. **Décidez :** si cela ne marche pas après cinq minutes, travaillez sur papier. Ne laissez pas 40 personnes attendre un serveur.
3. **Informez** l’équipe et l’assistance.
4. **Écrivez tout** ce que l’application demande : identité, date et **heure** de la visite, valeurs avec unités, numéro de lot, vos initiales.
5. **Faites attention :** sans l’application, il n’y a pas d’avertissement automatique. Vérifiez doses, allergies et dates de vos propres yeux.

### Après
Quand le système revient, envoyez d’abord les fiches qui étaient déjà sur l’appareil. Saisissez ensuite les formulaires papier, le même jour si possible :

- avec la **vraie date de la visite**, et non celle d’aujourd’hui
- après une recherche, car certaines personnes sont peut-être déjà enregistrées
- avec une marque sur chaque formulaire papier : « saisi, date, initiales »
- à la fin avec un compte : le nombre de formulaires est le nombre de nouvelles fiches

Gardez les formulaires papier sous clé, aussi longtemps que votre règle le dit. Ce sont des dossiers de santé.

::steps Préparez votre dossier de panne cette semaine
1. Imprimez le formulaire avec les mêmes champs que votre application.
2. Mettez 50 copies, deux stylos et le numéro de l’assistance dans un dossier.
3. Ajoutez une feuille avec les doses que vous utilisez le plus, copiées du guide.
4. Écrivez sur la couverture : « Système en panne ? Après 5 minutes : papier. »
5. Montrez l’endroit à tous, aussi à l’équipe de nuit.
6. Exercez-vous une fois 15 minutes avec trois patients inventés.
7. Après chaque panne, remplissez de nouveau le dossier.
::

::lab dl-downtime

::example Le jour que personne n’a remarqué
À Tamba, le courant s’arrête à 9 h 20. À 9 h 26, la maternité travaille sur papier. À 13 h, le courant revient, et à 15 h les 27 formulaires sont saisis et marqués. Les visiteurs du jour n’ont rien remarqué. Le médecin écrit une phrase dans le journal : « 3 heures 40 sans système, 27 formulaires, 27 fiches. » Avant le premier exercice, un an plus tôt, la même chose avait coûté deux jours et les données de 16 femmes.
::

::check
? L’application ne marche plus depuis cinq minutes, et 40 personnes attendent. Que faites-vous ?
* Travailler sur papier avec les mêmes champs que l’application
- Renvoyer les gens chez eux
- Continuer d’essayer jusqu’à ce que cela marche
> Les soins n’attendent pas la technique.

? Quelle date choisissez-vous quand vous saisissez le soir les formulaires papier ?
* Le jour et l’heure de la visite
- Le moment de la saisie
- Le premier jour du mois
> Sinon, les prochains rendez-vous et les âges sont mal calculés.
::

::summary
- Les soins passent en premier ; après cinq minutes, le papier.
- Le dossier de panne a les mêmes champs que l’application.
- Sans l’application, pas d’avertissement automatique : vérifiez de vos propres yeux.
- Après : chercher, vraie date, marquer, compter.
::

::read digital-principles, who-rhis, path-dl

@quiz
? Vous comptez le registre, et quelqu’un vous interrompt. Comment évitez-vous les erreurs ensuite ?
* Vous avez mis une marque à la dernière ligne comptée
- Vous devinez où vous étiez
- Vous commencez à la page suivante
- Vous ajoutez dix pour cent
> La marque coûte une seconde et évite un deuxième compte.

? Le nombre de cas de paludisme est trois fois plus élevé que le mois dernier. Que faites-vous avant d’envoyer le rapport ?
* Vérifier le compte et la définition, chercher la raison, et le signaler tout de suite si c’est vrai
- Le diviser par trois
- L’envoyer sans un mot
- Écrire le nombre du mois dernier
> Cela peut être une erreur ou une épidémie. Les deux sont importants.

? Quels trois signes peuvent faire penser à des données devinées ?
* Presque toutes les valeurs se terminent par 0 ou 5
* Le même poids pour dix enfants de suite
* 120/80 pour presque tout le monde
- Des valeurs différentes chaque jour
- Quelques valeurs avec une remarque
> De vraies mesures ont l’air irrégulières.

? Que met-on dans un dossier de panne ? Choisissez tout ce qui est juste.
* Des formulaires vides avec les mêmes champs que l’application
* Le numéro de téléphone de l’assistance
* Les doses les plus utilisées, copiées du guide
- Les mots de passe de tous les collègues
- Le registre de l’année dernière
> On ne met jamais de mots de passe dans un dossier.

? Après une panne, vous avez 27 formulaires papier et 25 nouvelles fiches dans l’application. Que faites-vous ?
* Chercher les deux formulaires sans marque, et vérifier si ces personnes étaient déjà enregistrées
- Inventer deux fiches
- Jeter deux formulaires
- Laisser ainsi, car 25 est presque 27
> Deux personnes manquent. Les marques sur les formulaires aident à les trouver.

? Associez le mot à son sens.
Pointage == Un trait pour chaque événement
Définition == Ce que l’on compte exactement
Total == La somme de toutes les valeurs
Remarque == Explique un trou ou une valeur inhabituelle
> Avant de compter, chacun doit connaître la définition.

@exam
? Un agent de santé écrit le soir, de mémoire, les visites de toute la journée. Quel signe de bonnes données souffre le plus ?
* Exactes, car la mémoire perd et change les détails
- La couleur de l’encre
- Le nombre de colonnes
- Rien, car toutes les visites sont là
> Écrivez pendant la visite, ou juste après.

? Une enfant s’appelle « Aminata » sur la carte de vaccination, et sa mère dit « Mina ». Comment l’enregistrez-vous ?
* Comme sur la carte, et vous pouvez noter le petit nom
- Comme le dit la mère
- Avec les deux noms, comme deux enfants
- Avec un nouveau nom plus facile à écrire
> La même orthographe partout aide la recherche.

? La balance montre 6,85 kg, et le formulaire n’accepte qu’une décimale. Que saisissez-vous ?
* 6,9, arrondi comme le dit la règle de votre programme
- 685
- 6
- 68,5
> D’habitude, on arrondit à la valeur la plus proche. N’oubliez jamais la virgule.

? Dans le registre d’un poste de santé, la case « Test VIH » est vide pour huit femmes. Que peut conclure le lecteur ?
* Rien de certain : peut-être non proposé, refusé, ou non écrit
- Les huit sont négatives
- Les huit sont positives
- Le test a été fait deux fois
> Écrivez donc « non fait », « refusé » ou le résultat.

? Vous échangez une vieille tablette contre une neuve. L’application de l’ancienne montre « 4 en attente ». Quelle est la première étape ?
* Connecter l’ancienne tablette au réseau et envoyer les quatre fiches
- Réinitialiser l’ancienne tablette
- Taper les quatre fiches de mémoire dans la nouvelle
- Donner l’ancienne tablette aux enfants
> On ne vide l’ancien appareil que lorsque plus rien n’attend.

? La colonne « Fièvre jaune » montre les mêmes nombres que la colonne « Rougeole », mais une ligne plus bas. Que s’est-il probablement passé ?
* Quelqu’un s’est trompé d’une ligne en copiant
- La fièvre jaune vient toujours un jour après la rougeole
- Le vaccin a été mélangé
- L’ordinateur a une mauvaise date
> Une règle sous la ligne évite cette erreur.

? Comment dit-on quand une application envoie ses fiches enregistrées au serveur et en reçoit de nouvelles ?
# synchronisation | la synchronisation | synchro | la synchro | synchroniser | sync
> Jusque-là, les fiches ne sont que sur l’appareil.

? La fille d’une cliente vous demande de supprimer une saisie fausse, car « cela fait mauvais effet ». La saisie est vraiment fausse. Que faites-vous ?
* Vous corrigez la valeur avec une raison, et expliquez que l’ancienne reste visible dans l’historique
- Vous supprimez tout le dossier
- Vous refusez tout changement
- Vous lui demandez de payer
> Corrigez ouvertement. Les données sur une personne doivent être justes, et la modification doit être traçable.

@assignment Améliorer les données de mon service | 100 | 3
Choisissez un registre ou un formulaire numérique de votre service. Mettez-vous d’accord avec votre superviseur. **N’écrivez dans votre travail ni noms, ni numéros, ni photos de patients.** Seuls des comptes et des exemples inventés sont permis.

1. **Contrôler.** Regardez vingt fiches avec les cinq questions de la leçon 8. Remettez un tableau avec le nombre de trous, de valeurs impossibles, de valeurs inhabituelles, d’ordres faux et de doublons.
2. **Comparer.** Comptez de nouveau un nombre du mois dernier dans le registre, et comparez-le avec le rapport. Expliquez la différence, ou écrivez qu’ils concordent.
3. **Améliorer.** Décrivez l’erreur la plus fréquente, sa cause probable au lieu de travail, et un changement que vous avez essayé pendant une semaine. Quel a été le résultat ?
4. **Expliquer.** Écrivez les mots avec lesquels vous dites à un client, en cinq phrases au plus, ce que vous enregistrez, pourquoi, et qui peut le lire. Ajoutez-les dans la langue que parlent vos clients, si vous voulez.

@rubric
- Contrôle de vingt fiches | 30 | Tableau complet avec des comptes plausibles, sans donnée de patient
- Comparaison du registre et du rapport | 25 | Compté de nouveau, différence calculée et expliquée
- Amélioration | 25 | Une cause au lieu de travail et pas seulement chez une personne, un changement, un résultat
- Explication aux clients | 20 | Simple, vraie, cinq phrases au plus, cite le droit de poser des questions

@checklist De bonnes données à mon lieu de travail
- Les définitions sont à côté du registre ou dans l’application
- Les cases vides sont marquées d’un tiret ou de « NF »
- Nous cherchons avant d’enregistrer, avec peu de lettres et une deuxième question
- Les unités sont écrites sur la balance, la toise et le formulaire
- Nous corrigeons avec un trait, la date et les initiales
- Toutes les fiches sont envoyées chaque soir, et le nombre en attente est zéro
- Une page est contrôlée chaque semaine, et le résultat est affiché
- Le dossier de panne est complet, et tous savent où il est

@trainer
Prévoyez deux jours, ou six séances d’environ deux heures. Le cours vit avec de vrais outils : apportez des registres vides, des feuilles de pointage, des cartes de vaccination avec des enfants inventés, une balance, et un appareil pour deux personnes. N’utilisez jamais de vrais dossiers de patients pendant la formation.

Module 1 : jouez d’abord la scène à la porte de l’exercice comme un jeu de rôle, puis à l’écran. Faites dire l’explication aux participants dans leur propre langue ; c’est la langue la plus importante du cours. Module 2 : donnez à tous les mêmes cinq fiches inventées avec des pièges, par exemple 04/05/2026, 3 200 g et une taille en mètres. Comparez les résultats au tableau : on apprend le plus des erreurs de tout le groupe. On ne nomme personne.

Module 3 : comptez à deux une vraie page de registre dont les noms sont cachés, et comparez les totaux. Dans la plupart des groupes, il y a trois résultats différents, et la discussion sur la définition commence toute seule. Terminez le cours par un exercice de panne : « L’application ne marche plus. Vous avez cinq minutes. » Chronométrez.

Erreurs habituelles : le 1er janvier comme date de naissance de tout le monde, zéro pour « pas compté », fermer les avertissements sans lire, et saisir des fiches papier avec la date du jour. Félicitez les trous honnêtes. Ceux qui peuvent écrire « inconnu » n’ont pas besoin d’inventer.

@glossary
- Données agrégées: des totaux sans information sur une seule personne
- Cohérent: les parties vont ensemble, par exemple l’ordre des dates
- Virgule décimale: le signe devant les parties d’un nombre entier ; en anglais, un point
- Définition: la description exacte de ce que l’on compte
- Panne: le temps pendant lequel un système ne marche pas
- Doublon: un deuxième dossier de la même personne
- NF: « non fait »
- Hors ligne: sans connexion à internet
- PB (périmètre brachial): le tour du bras au milieu, pour trouver la malnutrition
- Registre: un livre ou une liste avec une ligne par personne ou par visite
- Synchronisation: l’envoi des fiches enregistrées au serveur et la réception des nouvelles
- Pointage: un trait pour chaque événement, par groupes de cinq
- Validation: le contrôle automatique pendant la saisie
