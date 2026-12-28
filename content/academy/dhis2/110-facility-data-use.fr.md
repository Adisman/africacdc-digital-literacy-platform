@course dhis2-110-fr
language: fr
translates: dhis2-110
academy: dhis2
code: DHIS2 110 FR
level: 1
levelname: Niveau 1 · Utiliser les données dans la structure de santé
title: Utiliser les données dans la structure de santé
difficulty: Beginner
version: DHIS2 2.40 à 2.43 (écrans décrits pour 2.43)
reviewed: Décembre 2026
tags: utilisation des données, tableau de bord, data visualizer, cibles, courbe de suivi, vérification des données, réunion sur les données, plan d’action
professions: nurse, midwife, clinical_officer, pharmacist, lab_tech, data_officer, public_health, chw, physician
summary: Utiliser chaque mois les données de votre propre centre de santé : les trouver dans DHIS2, les vérifier avec le registre, chercher la cause d’un changement et décider ce que fait votre équipe.
description: Ce cours s’adresse aux personnes qui produisent les données de santé et les revoient rarement. Vous apprenez à calculer une cible pour votre propre zone, à ouvrir et à lire le tableau de bord de votre structure, à faire un graphique qui répond à une seule question, et à vérifier un nombre avec le registre. Ensuite, vous animez une réunion mensuelle sur les données, vous cherchez avec votre équipe la cause d’un problème, et vous écrivez un plan d’action avec des noms et des dates. Tout est montré avec le centre de santé inventé de Kora.
audience: Infirmiers responsables, sages-femmes, vaccinateurs, agents de saisie, personnel de pharmacie et de laboratoire, et superviseurs d’agents de santé communautaires.
prereq: DHIS2 101 ou un peu de pratique avec DHIS2; DL 106 ou de l’aisance avec les pourcentages; Un compte pour DHIS2 ou pour un système de formation
icon: 🏥

@intro
Au mur de la salle de vaccination de Kora, il y a une courbe de 2023. Depuis, personne n’y a plus rien dessiné. Le cinq de chaque mois, l’agent de saisie tape 63 nombres dans DHIS2, l’infirmière responsable signe le papier, et c’est tout. Une fois par trimestre, le district appelle et demande pourquoi la couverture baisse. L’équipe est surprise à chaque fois.

Quelque chose est à l’envers. Ceux qui connaissent les villages, les familles et la moto en panne ne voient pas les nombres. Ceux qui voient les nombres ne connaissent pas les villages. Dans ce cours, vous retournez cela. Il vous faut une heure par mois, un graphique et une bonne question. Après trois mois, l’équipe de Kora n’attend plus l’appel du district. Elle appelle elle-même le district, et dit ce dont elle a besoin.

@outcomes
- Expliquer pourquoi le premier utilisateur des données est la structure qui les a produites
- Calculer une cible annuelle et une cible mensuelle à partir de la population de la zone
- Choisir quelques indicateurs de base, et dire ce que chacun montre et ne montre pas
- Ouvrir, filtrer et lire le tableau de bord d’une structure dans DHIS2
- Faire, enregistrer et partager un graphique dans Data Visualizer, et tenir une courbe de suivi cumulée
- Vérifier un nombre de DHIS2 avec le registre
- Distinguer une variation normale d’un signal
- Trouver une cause, animer une réunion sur les données et écrire un plan d’action

@competencies
- Examine chaque mois les données de sa structure sans qu’on le lui demande
- Trouve et corrige les différences entre le registre, le rapport et DHIS2
- Anime une réunion d’une heure qui se termine par une action, un nom et une date
- Donne un retour aux personnes qui ont collecté les données

@module Vos données, vos décisions
Avant d’ouvrir DHIS2, il faut savoir ce que vous cherchez : combien de personnes vivent dans votre zone, quelle est votre cible, et quels sont les quelques nombres qui comptent.

@lesson Le premier utilisateur de vos données, c’est vous | 25 | Culture des données; Prise de décision
obj:
- Citer des décisions que votre équipe peut prendre avec ses propres données
- Décrire le cercle de la question à l’action
- Choisir une question pour le mois prochain

### Des données qui rentrent à la maison
Les données voyagent d’habitude dans un seul sens : vers le haut. De la structure, elles vont au district, et du district au ministère. Les rapports montent, et les demandes descendent. Mais la plupart des décisions qui changent la journée d’un patient se prennent **dans la structure** : quand a lieu la séance de vaccination, qui visite quel village, combien de tests on commande, qui est de service le lundi.

| Décision dans le centre de santé | Nombre qui aide |
|---|---|
| Quel jour allons-nous à Duma ? | Doses de Penta 3 par jour de sortie |
| Combien de tests du paludisme commandons-nous ? | Tests utilisés par mois, mois le plus élevé |
| Faut-il une deuxième sage-femme le lundi ? | Consultations prénatales par jour de la semaine |
| À quelles familles rendons-nous visite ? | Liste des enfants sans la troisième dose |
| Les nouveaux horaires ont-ils aidé ? | Visites avant et après le changement |

Aucune de ces questions n’a besoin d’une autorisation de la capitale.

### Le cercle de l’utilisation des données
Utiliser des données, ce n’est pas faire un rapport. C’est un cercle qui tourne chaque mois : vous **posez** une question, vous **regardez** un nombre, vous **vérifiez** s’il est juste, vous demandez **pourquoi**, vous **agissez**, et vous **regardez de nouveau**. S’il manque une étape, le cercle ne tourne pas. Beaucoup de structures regardent et n’agissent jamais. D’autres agissent et ne regardent plus jamais.

::diagram cycle | Le cercle de l’utilisation des données dans un centre de santé
Poser une question
Regarder le nombre dans DHIS2
Le vérifier avec le registre
Demander pourquoi, avec l’équipe
Agir, avec un nom et une date
Regarder de nouveau le mois suivant
::

### Petit, c’est bien
Personne ne peut surveiller 60 indicateurs. Une équipe qui suit **une** question pendant trois mois apprend plus qu’une équipe qui imprime 60 graphiques. Les bonnes premières questions portent sur ce qui vous gêne déjà : des enfants qui ne reviennent pas, des tests qui manquent, des femmes qui ne viennent qu’une fois.

::version Ce cours utilise les noms des applications de DHIS2 2.43. Sur un écran en français, certaines portent un nom traduit, par exemple « Visualiseur de données » pour Data Visualizer. Le cours donne donc les deux noms là où c’est utile. Dans les versions plus anciennes, les applications ont un aspect un peu différent. Les étapes restent les mêmes.

::steps Trouvez votre première question
1. Demandez à trois collègues : « Qu’est-ce qui vous inquiète le plus dans votre travail en ce moment ? »
2. Écrivez chaque réponse sous forme de question : « Combien d’enfants manquent la troisième dose ? »
3. Barrez les questions pour lesquelles personne ne collecte de données.
4. Barrez les questions sur lesquelles vous n’avez pas d’influence.
5. Choisissez ensemble une des questions qui restent.
6. Écrivez quel nombre y répond, et où vous le trouvez.
7. Affichez la question au mur.
::

::example La question du lundi
À Kora, les sages-femmes se plaignent du lundi. L’infirmière responsable compte pendant deux mois les consultations prénatales par jour de la semaine : lundi 38, mardi 14, mercredi 11, jeudi 12, vendredi 9. Elle n’a pas besoin d’une nouvelle sage-femme. Elle demande aux agents de santé communautaires de proposer le mercredi et le jeudi pour les visites suivantes. Après six semaines, 24 femmes viennent le lundi, et personne n’attend plus d’une heure. Le nombre était dans le registre depuis toujours.
::

::exercise Question ou plainte ?
Transformez ces phrases en questions auxquelles un nombre peut répondre : (a) « Nous n’avons jamais assez de tests. » (b) « Les mères de Mandi ne sont pas fiables. » (c) « La nouvelle infirmière travaille bien. »
::answer
(a) Combien de tests utilisons-nous par mois, et combien en recevons-nous ? (b) Quelle part des enfants de Mandi qui reçoivent Penta 1 reçoit aussi Penta 3, comparée aux autres villages ? (c) Ce n’est pas une question pour les données de service. Les données de DHIS2 décrivent des services, et non la valeur d’une personne.
::

::check
? Qui devrait utiliser en premier les données d’un centre de santé ?
* L’équipe de ce centre de santé
- Seulement le ministère
- Seulement l’agent de saisie
> L’équipe peut agir dès le lendemain.

? Quelle étape manque si une équipe regarde des graphiques chaque mois et que rien ne change ?
* L’action, avec un nom et une date
- Un deuxième écran
- Davantage d’indicateurs
> Regarder ne vaccine aucun enfant.
::

::summary
- La plupart des décisions que sentent les patients se prennent dans la structure.
- Poser, regarder, vérifier, demander pourquoi, agir, regarder de nouveau : le cercle tourne chaque mois.
- Une question pendant trois mois vaut mieux que 60 graphiques.
- Les données décrivent des services, et non la valeur des personnes.
::

::read who-toolkit, who-rhis, dhis2-use

@lesson Combien de personnes ? Zone, population et cible | 40 | Aire de santé; Dénominateurs; Cibles
obj:
- Décrire l’aire de santé d’une structure
- Calculer le nombre attendu de naissances et d’enfants
- Fixer une cible mensuelle, et expliquer pourquoi c’est une estimation

### La zone derrière les nombres
L’**aire de santé** est la zone dont la population dépend de vous. Elle est écrite dans le plan du district, village par village. Dessinez-la sur une carte ou une grande feuille : les villages, la distance, la rivière, la route fermée en saison des pluies, et l’agent de santé communautaire de chaque village. Cette carte a sa place au mur, à côté de vos graphiques.

Tout le monde ne respecte pas les limites. Des personnes d’autres zones viennent chez vous, et certaines des vôtres vont ailleurs. Votre couverture n’est donc jamais tout à fait exacte. Pour le centre de santé à côté du marché, elle peut dépasser largement 100 %, et pour le petit poste derrière la rivière, être bien en dessous. Ce n’est pas une faute de votre part. Il faut le savoir quand vous lisez le nombre.

### De la population à la cible
Il vous faut trois nombres du bureau du district : la population de votre zone, le taux de natalité et la mortalité infantile. Pour Kora : 12 400 habitants, 36 naissances pour 1 000 habitants, 45 décès de nourrissons pour 1 000 naissances.

| Groupe | Calcul | Kora |
|---|---|---|
| Naissances attendues | 12 400 × 36 ÷ 1 000 | 446 par an |
| Grossesses attendues | un peu plus que les naissances ; beaucoup de pays utilisent un facteur fixe | demandez au district |
| Nourrissons survivants | 446 × (1 − 45 ÷ 1 000) | 426 par an |
| Enfants par mois | 426 ÷ 12 | 35,5 |
| Cible de 90 % | 35,5 × 0,9 | **32 par mois** |

Quel groupe va avec quel service ? **Le BCG, la première consultation prénatale et les accouchements** se comparent aux naissances ou aux grossesses. **Penta et la rougeole** se comparent aux nourrissons survivants, car l’enfant doit vivre assez longtemps pour les recevoir.

### Une estimation reste une estimation
Le dernier recensement a peut-être douze ans. Un nouveau quartier compte 600 personnes que personne n’a recensées. Comparez donc l’estimation avec d’autres sources : la liste des agents de santé communautaires, le nombre de familles d’une campagne de masse, les premières doses de BCG. Si les deux sont très éloignées, parlez-en au district. **Ne changez pas la cible de votre propre chef**, car plus personne ne pourrait comparer.

Si l’estimation est très incertaine, utilisez un second chemin : comparez des **nombres** avec le même mois de l’an dernier, et regardez l’**abandon**, qui n’a pas besoin de population.

::steps Calculer la cible de votre structure
1. Demandez au bureau du district la population de votre zone, le taux de natalité et la mortalité infantile, avec l’année.
2. Multipliez la population par le taux de natalité, et divisez par 1 000.
3. Retirez les décès de nourrissons. Ce sont les nourrissons survivants.
4. Divisez par 12 pour un mois.
5. Multipliez par l’objectif du programme, par exemple 0,9.
6. Comparez le résultat avec la liste des agents de santé communautaires.
7. Écrivez au mur : « Notre cible mensuelle pour Penta 3 : 32 enfants. Source : recensement 2019, projeté à 2026. »
::

::lab dhis2-targets-sheet

::example 118 pour cent
Le centre de santé de Kora est à un carrefour avec un grand marché. Sa couverture avec Penta 1 est de 118 %. La nouvelle infirmière est fière. L’ancienne regarde les adresses dans le registre : un enfant sur cinq vient de la zone de Lako. Lako n’a que 69 %. Ensemble, les deux zones ont 94 %. Maintenant, les deux équipes s’envoient une liste chaque mois, pour que personne ne cherche des enfants vaccinés depuis longtemps à l’autre endroit.
::

::exercise Calculez pour Mandi
Mandi a 3 100 habitants. Taux de natalité : 36 pour 1 000. Mortalité infantile : 45 pour 1 000. (a) Combien de naissances attend-on par an ? (b) Combien de nourrissons survivants ? (c) Quelle est la cible mensuelle pour 90 % ?
::answer
(a) 3 100 × 36 ÷ 1 000 = 111,6, soit environ 112. (b) 111,6 × 0,955 = 106,6, soit environ 107. (c) 106,6 ÷ 12 × 0,9 = 8,0, donc 8 enfants par mois. Avec de si petits nombres, regardez plusieurs mois ensemble.
::

::check
? Quel groupe utilisez-vous pour la couverture avec Penta 3 ?
* Les nourrissons survivants
- Tous les habitants
- Tous les enfants venus au centre
> Il faut aussi compter ceux qui ne viennent pas.

? Votre couverture est de 130 %. Que faites-vous d’abord ?
* Regarder d’où viennent les enfants, et de quand date l’estimation de la population
- Diminuer le nombre de doses dans DHIS2
- Augmenter vous-même la population
> Une couverture au-dessus de 100 % est en général une question de dénominateur.
::

::summary
- L’aire de santé a sa place sur une carte au mur.
- Naissances = population × taux de natalité ; nourrissons survivants = naissances moins décès de nourrissons.
- La cible est une estimation ; écrivez sa source à côté.
- Si la population est incertaine, utilisez les nombres de l’an dernier et l’abandon.
::

::read who-red, who-general, who-rhis

@lesson Huit nombres pour un centre de santé | 40 | Indicateurs de base; Interprétation
obj:
- Citer des indicateurs de base pour les services les plus importants
- Dire ce que montre chaque indicateur et ce qu’il cache
- Choisir le bon partenaire d’un indicateur

### Peu, mais les bons
L’OMS et beaucoup de pays recommandent un petit ensemble d’**indicateurs de base**. Votre pays décide lesquels sont dans votre DHIS2. Les huit suivants conviennent à presque tous les centres de santé :

| Indicateur | Partie ÷ tout | Ce qu’il vous dit |
|---|---|---|
| **Consultations externes par habitant et par an** | Nouvelles consultations ÷ population | Est-ce que les gens nous utilisent ? |
| **Première consultation prénatale avant 12 semaines** | Premières consultations précoces ÷ toutes les premières | Les femmes viennent-elles à temps ? |
| **Abandon de CPN 1 à CPN 4** | (CPN 1 − CPN 4) ÷ CPN 1 | Reviennent-elles ? |
| **Accouchements dans la structure** | Accouchements ÷ naissances attendues | Où les femmes accouchent-elles ? |
| **Couverture Penta 3** | Penta 3 ÷ nourrissons survivants | Qui protégeons-nous ? |
| **Abandon de Penta 1 à Penta 3** | (Penta 1 − Penta 3) ÷ Penta 1 | Qui perdons-nous ? |
| **Cas de paludisme testés** | Tests ÷ cas suspects | Traitons-nous avec une preuve ? |
| **Jours sans un médicament essentiel** | Jours de rupture par mois | Pouvons-nous soigner ? |

Un neuvième nombre passe avant tous les autres : **nos rapports sont-ils complets et à temps ?** Sans lui, personne ne peut se fier au reste.

### Chaque indicateur a besoin d’un partenaire
Un nombre seul est facile à mal comprendre.

- La couverture a besoin de l’**abandon**. La couverture montre qui vous n’atteignez pas, et l’abandon montre qui vous perdez.
- Les cas de paludisme ont besoin du **nombre de tests**. Plus de tests trouvent plus de cas.
- Les accouchements ont besoin des **références**. Une femme référée à temps est un succès, et non une perte.
- Les visites ont besoin des **ruptures de stock**. S’il n’y a pas de médicaments, les gens ne viennent plus, et le centre paraît « en meilleure santé » qu’il n’est.

### Ce que les nombres ne montrent pas
Ils ne montrent pas si une mère a été traitée avec respect. Ils ne montrent pas les personnes parties chez le tradipraticien. Et ils ne montrent pas la qualité : « quatre consultations prénatales » ne dit pas si la tension a été mesurée. Interrogez les patients, et regardez vous-même.

::diagram score | Un tableau de scores pour trois structures (données inventées ; les limites sont des exemples)
cols: CPN 1 précoce | Abandon CPN 4 | Penta 3 | Abandon Penta | Cas testés | Jours sans CTA
CS Kora: 52 % ! | 28 % ! | 87 % + | 7 % + | 96 % + | 0 +
CS Lako: 38 % - | 41 % - | 66 % - | 5 % + | 91 % ! | 6 -
PS Mandi: 61 % + | 19 % + | 74 % ! | 22 % - | 98 % + | 2 !
format: fr
::

Un tableau de scores montre beaucoup de nombres d’un coup d’œil. Le signe de chaque case dit : bien, à surveiller, agir. Lisez-le par **colonne** pour voir où un service est faible partout, et par **ligne** pour voir de quoi une structure a besoin. Trois cases rouges sur une ligne ne veulent pas dire « mauvaise équipe ». Elles veulent dire « ce lieu a besoin d’aide ».

::steps Choisir les indicateurs pour votre mur
1. Demandez au district la liste des indicateurs de base du pays.
2. Ouvrez le tableau de bord de votre structure, et regardez lesquels y sont déjà.
3. Choisissez-en trois à cinq qui vont avec votre question.
4. Pour chacun, écrivez : la partie, le tout, la cible, d’où viennent les nombres.
5. Ajoutez le partenaire : couverture et abandon, cas et tests.
6. Écrivez qui le regarde, et quand.
7. Après trois mois, remplacez ceux qui n’ont jamais mené à une décision.
::

::example Moins de visites, une population en meilleure santé ?
En juillet et en août, les consultations externes de Lako baissent d’un tiers. Le rapport dit : « Situation améliorée. » Le pharmacien regarde le partenaire : pendant ces deux mois, il n’y a pas eu de médicament contre le paludisme pendant 16 jours. Les gens le savaient, et allaient à la boutique. Quand le médicament arrive en septembre, les visites montent plus haut qu’avant, avec davantage de cas graves. Une baisse n’est pas toujours une bonne nouvelle.
::

::exercise Quel partenaire ?
Quel deuxième nombre voudriez-vous voir ? (a) « Les cas confirmés de paludisme ont doublé. » (b) « La couverture Penta 3 est de 91 %. » (c) « Les accouchements dans notre structure ont baissé de 20 %. »
::answer
(a) Le nombre de tests, et la part de tests positifs. (b) L’abandon, et la source de l’estimation de la population. (c) Le nombre de références, les accouchements dans les structures voisines, et si une sage-femme était en congé.
::

::check
? Beaucoup de femmes viennent à une première consultation, et peu à la quatrième. Quel indicateur le montre ?
* L’abandon de CPN 1 à CPN 4
- La couverture de CPN 1
- Le nombre d’accouchements
> L’abandon compare celles qui ont commencé avec celles qui ont continué.

? Pourquoi regarder les ruptures de stock avec les consultations externes ?
* Sans médicaments, les gens ne viennent pas, bien qu’ils soient malades
- Parce que les deux nombres sont imprimés sur la même page
- Les ruptures rendent les visites plus longues
> Une baisse des visites peut être le signe d’un problème d’approvisionnement.
::

::summary
- Trois à cinq indicateurs de base suffisent pour un mur.
- Couverture et abandon, cas et tests, visites et stock : regardez les partenaires.
- Des rapports complets et à temps passent avant tout.
- Les nombres ne montrent ni le respect ni la qualité. Interrogez les patients.
::

::read who-integrated, who-mncah, who-general

@quiz
? Quelle phrase décrit le mieux l’utilisation des données ?
* Une équipe regarde un nombre, le vérifie, trouve une cause, agit, et regarde de nouveau
- Une équipe envoie son rapport à temps
- Une équipe imprime tous les graphiques de l’année
- Une équipe demande une formation au district
> Envoyer à temps est nécessaire, et ce n’est que le début.

? Une zone a 8 000 habitants et un taux de natalité de 40 pour 1 000. Combien de naissances attend-on en un an ?
# 320 | environ 320 | 320 naissances
> 8 000 × 40 ÷ 1 000 = 320.

? Associez le service au groupe qui lui correspond.
Penta 3 == Nourrissons survivants
Accouchements dans la structure == Naissances attendues
Première consultation prénatale == Grossesses attendues
Consultations externes par habitant == Toute la population
> C’est le bon groupe qui donne un sens à une couverture.

? L’abandon de Penta 1 à Penta 3 a un grand avantage par rapport à la couverture. Lequel ?
* Il n’a pas besoin d’une estimation de la population
- Il est toujours en dessous de 10 %
- Il montre les enfants qui ne sont jamais venus
- On ne le calcule qu’une fois par an
> Les deux nombres viennent de votre propre registre.

? Un centre de santé a 0 jour sans tests du paludisme, mais seulement 60 % des cas suspects ont été testés. Que vous dit cela ?
* Les tests sont là, regardez donc la façon de travailler : qui teste, quand, et que se passe-t-il la nuit
- Les tests sont cassés
- La population est trop petite
- Il n’y a pas de paludisme
> Un indicateur et son partenaire montrent ensemble la cause.

? Une couverture de 118 % prouve qu’un centre de santé a particulièrement bien travaillé.
= false
> Elle montre souvent que des personnes viennent d’autres zones, ou que l’estimation est trop basse.

@module Voir vos données dans DHIS2
Maintenant, vous ouvrez le système : d’abord un tableau de bord que quelqu’un a préparé, puis un graphique que vous faites vous-même.

@lesson Ouvrir et lire le tableau de bord de la structure | 35 | Tableaux de bord; Filtres; Lire des graphiques
obj:
- Ouvrir un tableau de bord et choisir la période et la structure
- Lire un tableau de bord dans un ordre fixe
- Écrire un commentaire qui aide les collègues

### Votre première page
Après la connexion, DHIS2 s’ouvre souvent sur un **tableau de bord** (Dashboard) : une page avec des graphiques, des tableaux, des cartes et des textes que quelqu’un a préparée. En haut, il y a une liste de tableaux de bord. Cliquez sur l’étoile de celui dont vous avez le plus besoin, et il se place au début de la liste.

Les bons tableaux de bord pour les structures utilisent le réglage **« Unité d’organisation de l’utilisateur »** (User organisation unit). Chacun voit alors sa propre structure sans rien choisir. Si vous voyez les nombres de tout le district, choisissez un filtre.

### Les filtres
Avec **Filtrer** (Filter, ou « Ajouter un filtre »), vous choisissez une période, par exemple « 12 derniers mois », ou une unité d’organisation, par exemple le centre de santé de Kora. Tous les graphiques changent ensemble. Le filtre n’est que pour vous et que pour maintenant : personne d’autre ne le voit, et il a disparu quand vous revenez plus tard. Vous ne pouvez donc rien casser.

### Lire dans un ordre fixe
Un tableau de bord avec dix graphiques est déroutant. Lisez-le toujours dans cet ordre :

1. **Lieu et période :** de qui sont les données, et de quand ?
2. **Taux de rapportage :** tous les rapports sont-ils là ? Si le dernier mois manque, ne parlez pas du dernier mois.
3. **Le plus grand changement :** quelle ligne a le plus bougé depuis le mois dernier et depuis l’an dernier ?
4. **La cible :** qu’est-ce qui est au-dessus, qu’est-ce qui est en dessous ?
5. **Une question :** sur quoi voulez-vous en savoir plus ?

### Discuter sous le graphique
Dans le menu de chaque graphique (les trois points), vous trouvez **Afficher les interprétations et les détails** (Show interpretations and details). Vous pouvez y écrire un commentaire : « Août est bas, car deux jours de sortie ont été annulés. » Avec `@` et le nom d’utilisateur, vous appelez un collègue. Le commentaire reste avec le graphique. Dans un an, celui qui s’étonne d’août trouvera la réponse.

Vous pouvez aussi ouvrir un élément comme tableau ou comme carte, et rendre un tableau de bord **disponible hors ligne**, pour le montrer dans une réunion sans réseau. Quand vous vous déconnectez, la copie hors ligne est supprimée.

::version Sur un téléphone, le tableau de bord s’affiche sur une seule colonne, seulement pour la lecture. Pour filtrer, construire ou partager un tableau de bord, il faut un écran plus grand.

::video v-d-dash

::steps Lire votre tableau de bord en cinq minutes
1. Connectez-vous, et choisissez le tableau de bord de votre structure.
2. Regardez le titre et les noms sur les graphiques : est-ce vraiment votre structure ?
3. Regardez le taux de rapportage des trois derniers mois.
4. Parcourez les graphiques, et cherchez seulement le plus grand changement.
5. Lisez les nombres exacts : passez la souris sur le point, ou ouvrez le graphique comme tableau.
6. Comparez avec le même mois de l’an dernier.
7. Écrivez une phrase sous le graphique : ce que vous voyez, sans deviner la raison.
8. Emportez une question vers le registre ou vers l’équipe.
::

::sim d-dash

::example Le mauvais Kora
Le nouvel agent de saisie du centre de santé de Kora est effrayé : « Nous n’avons eu que quatre accouchements en septembre ! » La sage-femme se souvient d’au moins vingt. Ils regardent le filtre : il dit « Kora HP », un petit poste de santé d’un autre district avec le même nom. Après le bon choix, il y en a 23. Depuis, l’équipe lit à voix haute le nom de la structure avant de regarder un nombre.
::

::exercise Que regardez-vous d’abord ?
Votre tableau de bord montre que toutes les lignes baissent au dernier mois : visites, tests, accouchements, vaccins. Quelle est votre première idée, et comment la vérifiez-vous ?
::answer
Si tout baisse en même temps, le rapport manque probablement, ou n’a été saisi qu’en partie. Regardez le taux de rapportage de ce mois, et ouvrez l’ensemble de données dans l’application Saisie de données (Data Entry). Si les valeurs y sont, les tableaux analytiques ne sont peut-être pas encore à jour ; cela se fait souvent pendant la nuit.
::

::check
? Vous mettez le filtre « 12 derniers mois » sur un tableau de bord partagé. Que voient vos collègues ?
* La même chose qu’avant ; le filtre n’est que pour vous
- Aussi les 12 derniers mois
- Un message d’erreur
> Les filtres ne sont pas enregistrés.

? Que lisez-vous d’abord sur un tableau de bord ?
* Le lieu et la période, puis le taux de rapportage
- Le graphique le plus coloré
- La dernière ligne en bas à droite
> Il faut d’abord savoir de qui sont les données et si elles sont complètes.
::

::summary
- Une étoile place votre tableau de bord le plus important au début.
- Lieu, période, taux de rapportage, plus grand changement, cible : toujours dans cet ordre.
- Les filtres sont personnels et temporaires.
- Les commentaires sous le graphique gardent le savoir dans l’équipe.
::

::read dhis2-dash, dhis2-use, dhis2-online

@lesson Faire votre propre graphique dans Data Visualizer | 45 | Data Visualizer; Graphiques; Partage
obj:
- Traduire une question en données, période et lieu
- Faire une courbe avec une ligne cible
- Enregistrer, nommer et partager un graphique

### Trois choix et une image
Data Visualizer (Visualiseur de données) fait des graphiques et des tableaux. Chaque graphique est fait de trois choix :

- **Données** (Data) : quoi ? Par exemple les doses de Penta 1 et de Penta 3 données
- **Période** (Period) : quand ? Par exemple les 12 derniers mois
- **Unité d’organisation** (Organisation unit) : où ? Par exemple votre structure

Ils sont à gauche. Au milieu, vous voyez l’image, et au-dessus la **mise en page** : « Séries » (Series), ce sont les lignes ou les couleurs ; « Catégorie » (Category) est en bas ; et « Filtre » (Filter) vaut pour tout le graphique. Pour une évolution dans le temps, mettez les données en séries, la période en catégorie et l’unité d’organisation en filtre.

### Étape par étape
**Type.** En haut à gauche, choisissez le type de graphique. **Courbe** (Line) pour une évolution, **Colonnes** (Column) ou **Barres** (Bar) pour une comparaison, **Tableau croisé** (Pivot table) pour des nombres exacts, **Valeur unique** (Single value) pour un grand nombre.

**Données.** Cliquez sur « Données ». Choisissez le genre : indicateurs, éléments de données ou taux de rapportage. Écrivez une partie du nom dans la recherche, et passez les éléments à droite par un double-clic. Lisez le nom en entier. « Doses de Penta 1 données » et « Couverture Penta 1 » sont deux choses différentes.

**Période.** Choisissez une **période relative** comme « 12 derniers mois » (Last 12 months). Le graphique avance alors tout seul chaque mois. Une période fixe comme « Janvier 2026 » reste pour toujours.

**Unité d’organisation.** Choisissez « Unité d’organisation de l’utilisateur » pour votre propre structure, ou cliquez dessus dans l’arbre.

Cliquez ensuite sur **Mettre à jour** (Update). Rien ne se passe avant ce clic.

### La ligne cible
Sous **Options › Données** (Options › Data), activez « Ligne cible » (Target line), et entrez une valeur et un titre : 32 et « Cible mensuelle ». Sur la même page, il y a une « Ligne de tendance » (Trend line) et « Valeurs cumulées » (Cumulative values). Sous **Options › Style**, vous donnez un titre au graphique.

### Enregistrer et partager
**Fichier › Enregistrer** (File › Save). Donnez un nom que les autres comprennent : « Penta 1 et 3, CS Kora, 12 derniers mois ». Ajoutez une description avec la question. Puis **Fichier › Partager** (File › Share) : choisissez un groupe d’utilisateurs, et « Peut voir » (Can view). Seuls ceux qui doivent changer le graphique ont besoin de « Peut modifier et voir » (Can edit and view). Sous **Fichier › Obtenir le lien** (File › Get link), vous copiez l’adresse du graphique pour un e-mail.

Avec **Télécharger** (Download), vous enregistrez une image ou un PDF pour un rapport, ou les nombres pour un tableur.

::video v-d-visual

::steps Construire un graphique pour votre question
1. Écrivez la question sur papier : « Nos enfants reviennent-ils pour Penta 3 ? »
2. Ouvrez **Data Visualizer** et choisissez le type **Courbe**.
3. Données : choisissez « Doses de Penta 1 données » et « Doses de Penta 3 données ».
4. Période : choisissez « 12 derniers mois ».
5. Unité d’organisation : choisissez « Unité d’organisation de l’utilisateur ».
6. Cliquez sur **Mettre à jour**.
7. Options › Données : activez la ligne cible avec votre cible mensuelle.
8. Fichier › Enregistrer, avec un nom clair et une description.
9. Fichier › Partager avec le groupe de votre structure.
10. Écrivez sous le graphique ce que vous voyez, comme interprétation.
::

::lab dhis2-visualizer-sim

::example Une image qui trouve le jour
La vaccinatrice de Kora fait deux graphiques : les doses par mois, et la même chose pour l’an dernier. En mai, les deux lignes ont un creux. Elle demande au pharmacien : en mai, le district arrête chaque année ses livraisons pendant deux semaines pour l’inventaire. L’an prochain, elle commandera en avril pour six semaines. Sans la deuxième année, elle aurait cru au hasard.
::

::exercise Quels choix ?
Dites les données, la période, le lieu, le type et la mise en page pour : « Combien de premières consultations prénatales les quatre postes de santé de notre zone ont-ils eues le mois dernier ? »
::answer
Données : premières consultations prénatales. Période : le mois dernier. Unité d’organisation : les quatre postes de santé. Type : barres, car vous comparez des lieux. Mise en page : données en séries, unité d’organisation en catégorie, période en filtre. Triez par taille dans les options.
::

::check
? Pourquoi « 12 derniers mois » vaut-il mieux que « janvier à décembre 2026 » pour un graphique du tableau de bord ?
* Il avance tout seul chaque mois
- Il a plus de couleurs
- Il charge tout le pays
> Une période fixe convient à un rapport annuel.

? Vous avez choisi les données, la période et le lieu, et rien ne se passe. Que manque-t-il ?
* Le clic sur « Mettre à jour »
- Un nouveau compte
- La couleur de la ligne
> DHIS2 ne calcule qu’après « Mettre à jour ».
::

::summary
- D’abord la question, puis données, période, lieu, et seulement ensuite le type.
- Les périodes relatives gardent un graphique à jour.
- La ligne cible se trouve sous Options › Données.
- Enregistrez avec un nom clair, partagez avec un groupe, écrivez une interprétation.
::

::read dhis2-dv, dhis2-use, dhis2-viz

@lesson La courbe de suivi cumulée | 35 | Courbe de suivi; Données cumulées; Graphique mural
obj:
- Additionner des valeurs mois après mois
- Lire la distance entre deux lignes
- Tenir la courbe sur papier et dans DHIS2

### Pourquoi additionner ?
Sur un seul mois, 28 enfants au lieu de 32 paraissent sans gravité. Mais il en manque quatre, et le mois suivant peut-être trois de plus. Sur une courbe **cumulée**, vous additionnez toutes les doses depuis janvier. Les enfants manqués n’en disparaissent pas : la ligne est sous la ligne cible, et l’écart grandit jusqu’à ce que quelqu’un trouve les enfants.

Dans beaucoup de pays, les équipes de vaccination tiennent une telle courbe au mur depuis des dizaines d’années. Elle marche avec un crayon, et elle marche aussi pour les consultations prénatales.

::diagram line | Doses depuis janvier au centre de santé de Kora, avec la ligne cible (données inventées)
x: janv. | févr. | mars | avr. | mai | juin | juil. | août | sept. | oct. | nov. | déc.
Penta 1: 35 | 71 | 104 | 138 | 175 | 211 | - | - | - | - | - | -
Penta 3: 30 | 63 | 91 | 118 | 152 | 183 | - | - | - | - | - | -
line Cible: 32 | 64 | 96 | 128 | 160 | 192 | 224 | 256 | 288 | 320 | 352 | 384
unit: enfants depuis janvier
format: fr
::

### Lire trois choses
1. **Penta 1 et la ligne cible :** la ligne du haut est au-dessus de la cible. L’accès est donc bon, et la plupart des enfants sont atteints au moins une fois.
2. **Penta 3 et la ligne cible :** 183 au lieu de 192. Il manque neuf enfants pour atteindre la cible en juin.
3. **La distance entre Penta 1 et Penta 3 :** 211 − 183 = 28. Ces enfants ont commencé et pas terminé. Une partie d’entre eux n’a simplement pas encore l’âge de la troisième dose. Si la distance **grandit de mois en mois**, on perd des enfants.

Remarquez le dernier point. En juin, les enfants qui ont reçu Penta 1 en mai ne peuvent pas encore avoir Penta 3. La distance n’est donc jamais zéro. Ce qui compte, c’est si elle grandit plus vite que le nombre d’enfants qui attendent encore.

### Sur papier
Prenez une grande feuille. En bas, écrivez les douze mois, et sur le côté le nombre d’enfants, jusqu’à la cible de toute l’année. Tracez la ligne cible de zéro jusqu’à la cible en décembre. Chaque mois, ajoutez les nouvelles doses à la somme, et dessinez le point suivant : une couleur pour Penta 1, une autre pour Penta 3. Sous la courbe, écrivez trois lignes : doses du mois, somme, abandon en pour cent.

### Dans DHIS2
Faites une courbe comme dans la leçon précédente, choisissez la période **« Mois de cette année »** (Months this year), et activez **Options › Données › Valeurs cumulées**. La ligne cible de DHIS2 est horizontale : entrez la cible de toute l’année, par exemple 384. La ligne cumulée devrait la toucher en décembre. Si votre district enregistre les cibles mensuelles comme données, choisissez la cible comme troisième ligne ; elle monte alors comme sur le papier.

::steps Dessiner la courbe murale de cette année
1. Écrivez la cible de l’année et du mois sur la feuille : 384 et 32.
2. Tracez les axes et la ligne cible.
3. Cherchez les doses depuis janvier dans le registre ou dans DHIS2.
4. Additionnez mois après mois, et écrivez les sommes dans le tableau au-dessous.
5. Dessinez les deux lignes.
6. Calculez l’abandon à partir des sommes : (211 − 183) ÷ 211 = 13 %.
7. Signez avec la date, et ajoutez le point du mois suivant le premier jour de travail après le rapport.
::

::example 40 centimètres de papier
Halima, l’agente de santé communautaire, vient au centre de santé une fois par mois. Elle voit la courbe au mur et demande ce que veut dire l’écart entre les lignes. « Ce sont 28 enfants », dit l’infirmière. « Onze d’entre eux vivent dans vos villages. » Elles parcourent ensemble le registre, et Halima écrit les onze enfants dans sa liste de travail. Quatre semaines plus tard, l’écart est de 19. La feuille de papier a coûté moins cher qu’un café.
::

::exercise Calculez et lisez
Poste de santé de Mandi, janvier à avril. Penta 1 : 9, 8, 10, 9. Penta 3 : 7, 5, 6, 4. Cible mensuelle : 8. (a) Calculez les sommes. (b) À quelle distance de la cible est Penta 3 en avril ? (c) Quelle est la distance entre les lignes chaque mois ? Que dit-elle ?
::answer
(a) Penta 1 : 9, 17, 27, 36. Penta 3 : 7, 12, 18, 22. (b) Cible 32, atteint 22 : il manque dix enfants. (c) 2, 5, 9, 14. La distance grandit chaque mois. Des enfants commencent et ne reviennent pas ; il faut donc que quelqu’un cherche pourquoi.
::

::check
? Que veut dire une distance qui grandit entre Penta 1 et Penta 3 ?
* De plus en plus d’enfants commencent et ne terminent pas
- La cible est trop basse
- Le vaccin agit mieux
> La distance est l’image de l’abandon.

? Quelle option de Data Visualizer additionne les mois ?
* Valeurs cumulées (Cumulative values)
- Ligne de tendance (Trend line)
- Ne pas arrondir (Skip rounding)
> Vous la trouvez sous Options › Données.
::

::summary
- Additionner rend visibles les enfants manqués.
- Lisez : Penta 1 par rapport à la cible, Penta 3 par rapport à la cible, et la distance entre les deux.
- Une distance qui grandit est un avertissement.
- Le crayon et le papier au mur valent DHIS2, si quelqu’un les regarde.
::

::read who-red, dhis2-dv, who-programmes

@quiz
? Vous voulez montrer si les consultations prénatales ont augmenté pendant l’année. Quels choix sont justes ?
* Type courbe, données en séries, mois en catégorie, votre structure en filtre
- Type secteurs, mois en séries
- Type valeur unique, douze structures
- Type carte, un mois
> Le temps se met en bas, et la structure est la même pour tout le graphique.

? Que fait « Unité d’organisation de l’utilisateur » dans un graphique ?
* Chacun voit les données de sa propre structure
- Seul l’auteur voit des données
- Il montre tous les utilisateurs du système
- Il verrouille le graphique
> Un seul graphique sert alors à toutes les structures.

? La somme de Penta 3 est de 100 en avril, et la cible mensuelle est de 30. Combien d’enfants manquent pour atteindre la cible ?
# 20 | 20 enfants | vingt
> 4 × 30 = 120, et 120 − 100 = 20.

? Associez la partie de Data Visualizer à son rôle.
Données == Ce que l’on montre
Période == Quand
Unité d’organisation == Où
Options == Ligne cible, titre, valeurs cumulées
> Ces quatre choix font tout graphique.

? Un commentaire sous un graphique dit : « Août est bas à cause de deux jours de sortie annulés. » Pourquoi est-ce utile ?
* Un collègue qui regarde le graphique l’an prochain comprend le creux
- Cela augmente la couverture
- DHIS2 corrige le nombre tout seul
- Le commentaire remplace le rapport
> Le savoir reste quand les personnes changent de poste.

? Quelles deux personnes devraient avoir « Peut modifier et voir » pour un graphique de la structure ?
* L’infirmière qui s’occupe du graphique
* L’adjoint qui la remplace
- Les 300 utilisateurs du district
- Tous ceux qui ont le lien
> Peu de personnes modifient, beaucoup regardent.

@module Puis-je me fier à ce nombre ?
Un nombre faux mène à une action fausse. Deux contrôles vous protègent : la comparaison avec le registre, et la comparaison avec le passé.

@lesson DHIS2 face au registre | 35 | Vérification des données; Facteur de vérification; Erreurs de copie
obj:
- Recompter un nombre et calculer le facteur de vérification
- Trouver l’endroit où l’erreur est née
- La corriger à tous les niveaux

### Trois endroits, un nombre
Un nombre existe à trois endroits : dans le **registre**, dans le **rapport mensuel** et dans **DHIS2**. Il devrait être le même partout. Sinon, la comparaison vous dit où cela a mal tourné :

| Registre | Rapport | DHIS2 | Où est l’erreur ? |
|---|---|---|---|
| 41 | 41 | 41 | Nulle part |
| 96 | 96 | 69 | À la saisie dans DHIS2 (chiffres inversés) |
| 38 | 43 | 43 | Au comptage ou à l’addition dans le registre |
| 22 | 22 | (vide) | Pas saisi, ou enregistré dans un autre mois |

### Le facteur de vérification
**Facteur de vérification = nombre dans le registre (recompté) ÷ nombre dans DHIS2.**

Un facteur de 1,00 veut dire qu’ils concordent. 0,88 veut dire que DHIS2 montre plus que le registre ne prouve (**surdéclaration**). 1,39 veut dire que DHIS2 montre moins (**sous-déclaration**). Il n’y a pas de limite juste pour tous. Beaucoup de programmes regardent de plus près si la différence dépasse 5 % ou 10 %. Avec de petits nombres, un seul événement fait déjà 10 % ; regardez donc aussi le nombre d’événements.

### Compter de la bonne façon
Recompter paraît simple. Faites attention à trois choses : la **même définition** que le rapport (« nouveaux cas » ou « toutes les visites » ?), la **même période** (du premier au dernier jour du mois), et **toutes les sources**. On oublie facilement les registres des sorties, la maternité et les agents de santé communautaires.

Ne comptez pas seul. L’un compte, l’autre fait les traits. Et ne regardez pas le nombre du rapport avant d’avoir terminé, car l’œil trouve ce qu’il attend.

### Corriger partout
Si le registre est juste et DHIS2 faux, corrigez DHIS2 et écrivez un commentaire. Si le rapport est faux, corrigez le rapport **et** DHIS2. Si le mois est déjà verrouillé ou approuvé, demandez au district de l’ouvrir. Et si l’erreur revient chaque mois, changez la façon de travailler, par exemple avec une deuxième personne qui lit les nombres à voix haute.

::steps Vérifier trois nombres en 30 minutes
1. Choisissez trois nombres du mois dernier : un qui est important, un qui a changé, et un au hasard.
2. Écrivez la définition de chacun.
3. Recomptez-les à deux dans tous les registres concernés.
4. Regardez le rapport papier et écrivez son nombre à côté.
5. Ouvrez l’ensemble de données dans DHIS2 et écrivez ce nombre à côté.
6. Divisez : registre ÷ DHIS2.
7. Corrigez ce qui est faux, avec un commentaire.
8. Écrivez la date et le résultat dans le cahier de la qualité des données.
::

::lab dhis2-verification-sheet

::example La maternité oubliée
Pendant quatre mois, DHIS2 montre huit accouchements par mois au centre de santé de Tamba, et avant il y en avait vingt. Le district veut envoyer une sage-femme ailleurs. L’infirmière responsable vérifie : le registre principal en a huit, et le registre de la nouvelle salle d’accouchement treize de plus. Depuis l’ouverture du bâtiment, personne n’avait compté le deuxième registre. La correction prend une matinée. La sage-femme reste.
::

::exercise Calculez et jugez
Consultations externes : registre 455, DHIS2 437. Tests VIH : registre 12, DHIS2 14. (a) Calculez les deux facteurs. (b) Quelle différence suivriez-vous d’abord, et pourquoi ?
::answer
(a) 455 ÷ 437 = 1,04. 12 ÷ 14 = 0,86. (b) Les tests VIH : seulement deux événements, mais chaque test appartient à une personne, et deux tests sans trace peuvent vouloir dire deux résultats que personne n’a annoncés. Les 18 consultations font 4 %, et vous les cherchez plus tard, par exemple un jour oublié.
::

::check
? Le facteur de vérification est de 1,25. Que veut-il dire ?
* DHIS2 montre moins d’événements que le registre
- DHIS2 montre plus d’événements que le registre
- Tout concorde
> 1,25 = registre ÷ DHIS2, donc le registre en a plus.

? Le registre et le rapport disent 96, et DHIS2 dit 69. Où corrigez-vous ?
* Dans DHIS2, avec un commentaire
- Dans le registre
- Aux trois endroits, à 82
> L’erreur est née pendant la saisie.
::

::summary
- Comparez registre, rapport et DHIS2, et vous voyez où l’erreur est née.
- Facteur de vérification = registre ÷ DHIS2.
- Même définition, même période, toutes les sources, deux personnes.
- Corrigez à tous les niveaux, et changez la façon de travailler si cela se répète.
::

::read who-dqa-1, who-dqa, dhis2-use

@lesson Normal, ou un signal ? | 35 | Variation; Tendances; Graphique de suivi
obj:
- Expliquer pourquoi des nombres changent sans raison
- Reconnaître un signal avec trois règles simples
- Réagir à la bonne vitesse

### Les nombres respirent
Lancez une pièce dix fois : parfois vous obtenez quatre fois face, parfois sept. Personne n’en demande la raison. Les nombres d’un centre de santé se comportent de façon semblable. 22 accouchements, puis 25, puis 19 : c’est une **variation normale**. Si l’équipe cherche un coupable après chaque baisse et fait la fête après chaque hausse, elle se fatigue, et plus personne ne croit aux nombres.

D’un autre côté, il ne faut pas manquer un vrai changement. Comment distinguer les deux ?

### Tracez une ligne au milieu
Prenez au moins dix mois, douze de préférence. Mettez les valeurs dans l’ordre, et trouvez la **valeur du milieu** (médiane). Tracez-la comme une ligne dans le graphique. La moitié des points devrait être au-dessus, et la moitié en dessous, bien mélangés.

::diagram line | Accouchements par mois avec la valeur du milieu : six points de suite sous la ligne (données inventées)
x: nov. | déc. | janv. | févr. | mars | avr. | mai | juin | juil. | août | sept. | oct.
Accouchements: 22 | 25 | 19 | 24 | 21 | 26 | 17 | 16 | 18 | 15 | 17 | 14
line Valeur du milieu: 18.5
unit: accouchements
format: fr
::

### Trois règles
Dans le monde entier, les équipes d’amélioration de la qualité utilisent des règles comme celles-ci :

1. **Un point très loin** de tous les autres : interrogez tout de suite. C’est peut-être une faute de frappe, ou un événement.
2. **Six points ou plus de suite du même côté** de la ligne : quelque chose a changé pour plus longtemps.
3. **Cinq points ou plus de suite qui montent toujours ou descendent toujours :** une tendance.

Dans l’exemple, les mois de mai à octobre sont tous sous la ligne. Aucun mois seul n’était alarmant. Ensemble, ils sont un signal : depuis mai, moins de femmes accouchent au centre de santé. Que s’est-il passé en mai ?

### N’oubliez pas la saison
Le paludisme monte avec la pluie chaque année. Comparez donc aussi avec le **même mois de l’an dernier**. Si octobre est toujours élevé, un octobre élevé est normal, et un octobre deux fois plus élevé que d’habitude est un signal.

### La bonne vitesse
| Ce que vous voyez | À quelle vitesse |
|---|---|
| Une maladie à déclaration obligatoire (par exemple choléra, rougeole, décès inexpliqués) | **Aujourd’hui**, dès le premier cas. Pas besoin de graphique |
| Une valeur très éloignée | Cette semaine : vérifier le nombre, puis interroger |
| Six points d’un côté, ou une tendance | À la prochaine réunion sur les données : chercher la cause |
| Des hauts et des bas autour de la ligne | Rien. Continuez votre travail |

::steps Chercher des signaux dans votre graphique
1. Faites une courbe avec les 12 derniers mois.
2. Écrivez les valeurs dans l’ordre, et trouvez celle du milieu.
3. Tracez-la comme une ligne (Options › Données › Ligne de base ou Ligne cible, ou un crayon sur la page imprimée).
4. Cherchez un point très éloigné. Vérifiez-le avec le registre.
5. Comptez les points de suite d’un même côté : six ou plus ?
6. Cherchez cinq points qui vont toujours dans le même sens.
7. Comparez avec les mêmes mois de l’an dernier.
8. Décidez : agir aujourd’hui, interroger cette semaine, discuter à la réunion, ou laisser.
::

::example Que s’est-il passé en mai ?
L’équipe de Kora regarde la courbe des accouchements. Six mois sous la ligne. La sage-femme se souvient : en mai, les chauffeurs de taxi ont augmenté le prix de nuit. Les femmes en travail restent à la maison ou vont chez l’accoucheuse traditionnelle. L’équipe parle avec les chauffeurs et le comité du village : le comité paie la différence la nuit. En décembre, il y a 23 accouchements, et en janvier 25.
::

::exercise Signal ou non ?
Valeur du milieu 40. Regardez les six derniers mois : (a) 38, 43, 39, 44, 41, 37. (b) 41, 42, 44, 45, 47, 49. (c) 39, 42, 38, 91, 41, 40. (d) Que faites-vous dans chaque cas ?
::answer
(a) Variation normale autour de la ligne : rien. (b) Un signal : toujours en hausse, et les six au-dessus de la ligne. Cherchez la raison ; elle peut être bonne, par exemple un nouveau service. (c) La valeur 91 est très éloignée : vérifiez le registre cette semaine. Si elle est vraie, il s’est passé quelque chose de particulier. (d) Voir ci-dessus ; seul (c) demande un regard rapide.
::

::check
? Les accouchements sont passés de 22 à 19. Quelle est la meilleure réaction ?
* Aucune, tant que les valeurs montent et descendent autour de la valeur du milieu
- Une réunion d’urgence avec toutes les sages-femmes
- Une lettre au district
> De petits changements d’un mois à l’autre sont normaux.

? Un cas suspect de choléra est inscrit dans le registre. Quand agissez-vous ?
* Aujourd’hui
- Après six points de suite
- À la prochaine réunion sur les données
> Pour les maladies à risque d’épidémie, un seul cas est un signal.
::

::summary
- Les nombres montent et descendent sans raison. C’est normal.
- Un point très éloigné, six de suite d’un côté, cinq dans le même sens : ce sont des signaux.
- Comparez avec le même mois de l’an dernier.
- Maladies à déclaration obligatoire : agissez dès le premier cas.
::

::read who-general, cdc-surv, dhis2-dv

@quiz
? Registre 60, rapport 60, DHIS2 6. Quelle est l’erreur la plus probable ?
* Un zéro a été oublié à la saisie
- Le registre a été mal compté
- La définition a changé
- Le mois n’avait que six jours
> Le registre et le rapport concordent, donc l’erreur est née à la dernière étape.

? Pourquoi compter à deux, et pourquoi ne pas regarder d’abord le rapport ?
* On trouve facilement le nombre que l’on attend
- La loi l’exige
- On se dispute plus vite à deux
- Le rapport est secret
> Un deuxième compte honnête ne doit pas connaître le premier.

? Associez le modèle à la réaction.
Des hauts et des bas autour de la valeur du milieu == Continuer votre travail
Une valeur dix fois plus élevée que d’habitude == La vérifier dans le registre cette semaine
Six mois de suite sous la valeur du milieu == Chercher la cause à la prochaine réunion
Un cas suspect de choléra == Le déclarer aujourd’hui
> La réaction doit correspondre au signal.

? Quels trois points sont importants quand vous recomptez ?
* La même définition que dans le rapport
* La même période
* Tous les registres, aussi les sorties et la maternité
- Le même stylo
- La même personne que la première fois
> Les registres oubliés sont une des raisons les plus fréquentes d’une différence.

? Un facteur de vérification inférieur à 1 veut dire que DHIS2 montre plus d’événements que le registre ne peut en prouver.
= true
> Registre ÷ DHIS2 est inférieur à 1 si DHIS2 a le plus grand nombre.

@module Du graphique à l’action
La partie la plus importante du cercle se passe sans ordinateur : des personnes se parlent, et décident quelque chose.

@lesson Trouver la cause : cinq fois pourquoi, et le goulot | 40 | Analyse des causes; Analyse des goulots d’étranglement
obj:
- Demander « pourquoi » jusqu’à une cause que vous pouvez changer
- Trouver l’étape où l’on perd le plus de personnes
- Choisir entre plusieurs causes

### Un nombre n’est pas une cause
« La couverture est basse, car peu d’enfants viennent » dit deux fois la même chose. Une cause est quelque chose que vous pouvez **changer**. Pour la trouver, demandez plusieurs fois **« Pourquoi ? »**, environ cinq fois, et laissez répondre ceux qui étaient là.

> Penta 3 a baissé en août. **Pourquoi ?** Il n’y a pas eu de sortie à Duma et à Mandi. **Pourquoi ?** La moto n’avait pas de carburant. **Pourquoi ?** L’argent est arrivé le 24. **Pourquoi ?** Nous n’avons envoyé la demande que le 4. **Pourquoi ?** Personne n’en est responsable.

Arrêtez-vous quand vous avez trouvé quelque chose que vous pouvez changer vous-mêmes. « Le monde est injuste », c’est un pourquoi de trop.

Interrogez **les choses et les étapes**, et non les personnes. « Pourquoi la demande est-elle partie tard ? » mène à une règle. « Pourquoi l’avez-vous oubliée ? » mène au silence.

### Où la bouteille est-elle étroite ?
Un service est fait d’étapes qui dépendent les unes des autres. Si une étape est étroite, les autres n’aident pas. Regardez les étapes dans l’ordre, et donnez à chacune un pourcentage :

::diagram bar | Suivi prénatal dans la zone de Lako : où perd-on le plus de femmes ? (données inventées)
x: Médicaments et tests en stock | Sage-femme présente | Village à moins d’une heure | Venues à une première visite | Venues à une quatrième visite | Tous les tests faits aux visites
Part des femmes enceintes: 95 | 90 | 72 | 68 | 41 | 36
horizontal: yes
percent: yes
max: 100
highlight: Venues à une quatrième visite
format: fr
::

La plus grande marche vers le bas est entre la première et la quatrième visite : de 68 à 41, soit 27 points. **C’est le goulot d’étranglement.** Plus de médicaments n’y changeraient rien. La question est de savoir pourquoi les femmes ne reviennent pas.

| Étape étroite | Causes typiques | Actions typiques |
|---|---|---|
| Approvisionnement | Commandes tardives, mauvaises quantités | Jour de commande fixe, stock minimum |
| Personnel | Congés sans remplacement, une personne seule | Plan de congés, partage des tâches |
| Accès | Distance, rivière, coûts | Sorties, caisse de transport |
| Première visite | Les gens ne savent pas, n’ont pas confiance ou ont peur | Visites à domicile, causeries, groupes de femmes |
| Retour | Attente, ton de la voix, mauvais jour, pas de rappel | Rendez-vous, rappels, autres jours |
| Qualité | Appareil cassé, pas de liste de contrôle | Réparation, liste de contrôle, formation au poste |

### Trop de causes ?
Écrivez chaque cause sur une carte. Posez deux questions pour chacune : **Combien de personnes concerne-t-elle ?** et **Pouvons-nous la changer nous-mêmes en trois mois ?** Commencez par les causes qui ont « beaucoup » et « oui ». Donnez les autres au district, avec vos nombres.

### Interrogez les personnes concernées
Votre équipe croit que les mères ne viennent pas à cause de la distance. Interrogez cinq mères qui ne sont pas revenues. Souvent, la réponse est différente : « L’infirmière m’a crié dessus parce que j’avais perdu la carte. »

::steps Une analyse des causes en 20 minutes
1. Écrivez le problème avec son nombre en haut d’une grande feuille.
2. Nommez les étapes du service, et écrivez le pourcentage à côté de chacune si vous le connaissez.
3. Marquez la plus grande marche vers le bas.
4. Demandez « pourquoi » pour cette étape, et écrivez les réponses l’une sous l’autre.
5. Arrêtez-vous à une cause que vous pouvez changer.
6. Vous en avez plusieurs ? Triez-les : combien de personnes, pouvons-nous la changer ?
7. Choisissez-en une, deux au plus.
8. Décidez qui vous interrogerez avant la prochaine réunion, pour être sûrs.
::

::example La carte
À Mandi, 22 % des enfants ne reviennent pas pour la troisième dose. L’équipe croit à « trop loin ». Halima interroge sept mères. Quatre disent la même chose : elles avaient perdu la carte de vaccination et avaient peur d’être grondées, et l’une avait été renvoyée un jour pour cela. Personne n’a parlé de la distance. L’équipe imprime un avis : « Carte perdue ? Venez quand même, nous vous aidons. » Il est affiché à la porte, et les agents le disent à chaque visite. Après deux mois, l’abandon est de 12 %.
::

::exercise Continuez la chaîne
« Trop peu de tests du paludisme ont été faits en octobre. » Demandez au moins trois fois pourquoi, avec des réponses inventées mais réalistes. Où vous arrêtez-vous ?
::answer
Un exemple : Pourquoi ? Le soir et la nuit, personne n’a été testé. Pourquoi ? Seul le laborantin fait les tests, et il part à 16 h. Pourquoi ? Les infirmiers n’ont jamais appris le test rapide. Vous pouvez vous arrêter là : le laborantin peut le montrer aux infirmiers en deux heures, et le district peut valider la formation.
::

::check
? Laquelle de ces causes un centre de santé peut-il changer lui-même ?
* La demande de carburant part trop tard
- Le pays a peu de routes
- La saison des pluies
> Aux autres, on ne peut que se préparer.

? Dans un service, 90 % ont une sage-femme, 85 % viennent une fois, 45 % viennent quatre fois. Où est le goulot ?
* Entre la première et la quatrième visite
- Chez les sages-femmes
- Il n’y en a pas
> C’est là que la baisse est la plus grande, de 40 points.
::

::summary
- Demandez « pourquoi » environ cinq fois, sur les choses et les étapes, et non sur les personnes.
- Cherchez la plus grande marche vers le bas : c’est le goulot.
- Choisissez une cause qui concerne beaucoup de personnes et que vous pouvez changer.
- Interrogez ceux qui ne sont pas revenus.
::

::read who-red, who-rhis, who-mncah

@lesson Animer la réunion mensuelle sur les données | 40 | Revue des données; Animation; Décisions d’équipe
obj:
- Préparer une réunion d’une heure avec une seule question
- Conduire la discussion sans accuser
- Terminer par une décision écrite

### Une heure, toujours la même
Une réunion sur les données n’a besoin ni de salle ni de projecteur. Elle a besoin d’une date fixe, par exemple le premier mercredi après le rapport, de 14 h à 15 h. **Tous ceux** qui travaillent sur le sujet y participent : la sage-femme, le vaccinateur, le pharmacien, l’agent de saisie, un agent de santé communautaire, parfois une personne du comité du village.

| Minutes | Quoi | Qui |
|---|---|---|
| 0–10 | Actions du mois dernier : faites ou non ? Quel a été l’effet ? | Tous |
| 10–20 | Rapports complets ? Un ou deux graphiques. Que voyons-nous ? | Agent de saisie |
| 20–30 | Le nombre est-il juste ? Est-ce un signal ? | Agent de saisie et la personne du service |
| 30–45 | Pourquoi ? Chercher la cause | Tous |
| 45–55 | Que faisons-nous ? Qui, pour quand ? | Infirmière responsable |
| 55–60 | Lire les décisions à voix haute, prochaine date, merci | Infirmière responsable |

### Préparer en 30 minutes
Choisissez **une** question. Imprimez ou ouvrez **un ou deux** graphiques. Vérifiez le nombre le plus important avant la réunion, car une dispute sur un nombre faux coûte toute l’heure. Parlez à la personne dont c’est le service **avant** la réunion, pour que personne ne soit surpris devant les autres.

### Animer avec des questions
- « Que voyez-vous ? » et non « Comme vous le voyez … »
- « Qu’est-ce qui était différent en août ? » et non « Qui était responsable ? »
- « De quoi auriez-vous besoin ? » et non « Vous devez … »
- Puis attendez. Comptez lentement jusqu’à dix. Quelqu’un parlera.

Faites attention aux personnes silencieuses. L’agent d’entretien sait quand les femmes repartent parce que l’attente est trop longue. L’agent de santé communautaire sait quelle route est fermée.

### Les règles d’une discussion sûre
Les nombres servent à améliorer les services, et non à punir. Dites-le au début, et tenez parole. Aucun nom de patient. Aucun classement des collègues. Celui qui signale une erreur reçoit un merci.

::video y-datause

::steps Votre prochaine réunion sur les données
1. Écrivez la date dans le calendrier de tous, pour toute l’année.
2. Trois jours avant : choisissez la question et le graphique.
3. Deux jours avant : vérifiez le nombre, et parlez avec la personne du service.
4. Affichez le graphique, assez grand pour tous.
5. Commencez par les actions du mois dernier.
6. Demandez : que voyons-nous ? Est-ce juste ? Pourquoi ? Que faisons-nous ?
7. Écrivez la décision dans le tableau : quoi, qui, pour quand.
8. Terminez après 60 minutes. La prochaine date est déjà fixée.
::

::lab dhis2-facility-meeting

::example La première réunion a été terrible
À la première réunion de Lako, l’infirmière responsable a parlé 50 minutes, et les autres ont écouté. Il y avait onze graphiques et aucune décision. Pour la deuxième, elle a demandé à un collègue de chronométrer, et elle n’avait droit qu’à dix minutes de parole en tout. Le pharmacien a parlé pour la première fois : « Je sais depuis mai que la commande de CTA part toujours trop tard. » Il a fallu quatre minutes pour changer le jour de commande. Les ruptures ont cessé dans le même trimestre.
::

::exercise Que diriez-vous ?
Trouvez une meilleure phrase : (a) « Qui a oublié le rapport ? » (b) « Notre abandon est de 22 %. C’est mauvais. » (c) Un collègue dit : « L’ordinateur se trompe. » (d) À la fin : « Alors, faisons tous un effort. »
::answer
(a) « Le rapport est arrivé le neuf. Qu’est-ce qui nous a retardés ? » (b) « Sur 100 enfants qui commencent, 22 ne reviennent pas. Où les perdons-nous ? » (c) « Merci de le dire. Regardons ensemble dans le registre. » (d) « Paul appelle les sept familles avant vendredi. Qui le note ? »
::

::check
? Combien de questions faut-il pour une réunion d’une heure ?
* Une, deux au plus
- Tous les indicateurs du rapport
- Aucune, elle doit se dérouler librement
> Avec une seule question, il y a du temps pour la cause et pour une décision.

? Quel est le premier point de l’ordre du jour ?
* Les actions du mois dernier
- Les nouveaux graphiques
- La liste des absents
> Ainsi, chacun sait que les décisions comptent.
::

::summary
- Une heure, une date fixe, tous autour de la table.
- Une question, un ou deux graphiques, un nombre vérifié.
- Interrogez et attendez, sur les choses et non sur la faute.
- Commencez par les anciennes actions et terminez par les nouvelles : quoi, qui, pour quand.
::

::read who-rhis, dhis2-academy, who-toolkit

@lesson Plan d’action et retour d’information | 35 | Plan d’action; Suivi; Retour d’information
obj:
- Écrire une action que quelqu’un peut faire demain
- Essayer un changement à petite échelle et le mesurer
- Rendre le résultat à ceux qui ont collecté les données

### Une action a cinq parties
« Améliorer la couverture » est un souhait. Une action répond : **Quoi** exactement ? **Qui** le fait ? **Pour quand ?** **Avec quoi ?** **Comment voyons-nous que cela a marché ?**

| Souhait | Action |
|---|---|
| Plus d’enfants pour Penta 3 | Halima et Paul appellent les 18 familles et les invitent pour le 12 septembre. Avant le 9 septembre. Crédit téléphonique sur la petite caisse. Nous comptons qui vient |
| Un meilleur approvisionnement | M. Bako envoie la commande le 20 de chaque mois, à partir de septembre. L’infirmière responsable signe le 21. Nous comptons les jours sans CTA |
| Des attentes plus courtes | À partir de lundi, visites suivantes seulement le mercredi et le jeudi. Les sages-femmes le disent à chaque femme. Nous mesurons dix temps d’attente le 1er octobre |

Tout plan a besoin de deux sortes d’actions : une **pour les personnes manquées**, et une **pour que cela ne se reproduise pas**.

### Essayer en petit
Vous ne savez pas si une idée marche avant de l’avoir essayée. Commencez donc petit : un village, une sage-femme, deux semaines. **Prévoyez**, **faites**, **regardez** ce qui s’est passé, et **décidez** : garder, changer ou abandonner. Une idée qui ne marche pas après deux semaines a coûté deux semaines. Une idée ordonnée pour tout le district et qui ne marche pas a coûté un an.

### Le retour d’information
Les agents de santé communautaires, les agents de saisie et les volontaires écrivent des nombres chaque jour, et souvent ils n’apprennent jamais ce qu’ils sont devenus. Après quelques mois, ils écrivent sans soin, car « personne ne lit de toute façon ». Le retour d’information est le chemin le moins cher vers de meilleures données :

- **À ceux qui collectent :** « Grâce à votre liste, nous avons trouvé 17 enfants. »
- **Au village :** une feuille au lieu de réunion avec un graphique et une phrase.
- **Au district :** un commentaire sous le graphique dans DHIS2 : ce que nous avons trouvé, ce que nous faisons, ce dont nous avons besoin.

D’abord le compliment, puis la question, puis la demande. Ne lisez jamais des noms de patients à voix haute, et ne comparez pas des personnes en public.

### Si vous ne pouvez pas le résoudre seuls
Certaines causes sont plus haut : pas de vaccin dans le pays, pas de sage-femme dans le plan. Votre action est alors de **transmettre avec des nombres** : « En août, nous avons eu 16 jours sans CTA. 41 patients avec un paludisme confirmé n’ont reçu aucun médicament chez nous. Nous demandons 200 traitements et une livraison avant le 5 de chaque mois. » On lit une phrase avec des nombres. On met de côté une plainte sans nombres.

::steps Écrire le plan et le suivre
1. Écrivez le nombre, le lieu et la période sur la première ligne.
2. Écrivez la cause en une phrase.
3. Écrivez une action pour les personnes d’aujourd’hui, et une pour l’avenir.
4. Ajoutez qui, pour quand, avec quoi.
5. Écrivez comment et quand vous regarderez de nouveau le nombre.
6. Affichez le plan à côté du graphique.
7. Informez ceux qui ont collecté les données, et le district.
8. Commencez la prochaine réunion par ce plan.
::

::lab dhis2-action-plan

::example Quatre phrases à Duma
À la réunion des volontaires de Duma, Amina Ba montre une feuille : « En août, 31 enfants ont reçu la troisième dose, d’habitude il y en a 48. Vous avez noté qui manquait. Avec votre liste, Halima a trouvé 18 enfants, et 17 d’entre eux sont venus. Merci. » Puis elle demande : « Qu’est-ce qui vous aiderait, pour que la liste soit plus facile ? » Un vieux volontaire dit : « Un stylo qui écrit sous la pluie. » Cela ne coûte presque rien. Le mois suivant, les six villages remettent tous leur liste.
::

::exercise Réparez le plan
« Problème : CPN basse. Action : sensibilisation. Responsable : tous. Période : en continu. » Écrivez une meilleure version avec des faits inventés.
::answer
Par exemple : « En juillet, 41 % des femmes de Lako sont venues à la quatrième visite ; dans le district, c’est 58 %. Cause : elles attendent quatre heures, toujours le lundi. Action aujourd’hui : la sage-femme appelle les 14 femmes qui ont manqué leur rendez-vous de juillet, avant le 10 août. Action pour l’avenir : à partir du 15 août, les visites suivantes ont un rendez-vous le mercredi ou le jeudi ; responsable : la sage-femme Mariama. Nous mesurons dix temps d’attente le 15 septembre, et regardons CPN 4 le 7 octobre. »
::

::check
? Laquelle de ces phrases est une action ?
* Paul appelle les sept familles avant vendredi, et nous comptons qui vient
- Il nous faut plus de motivation
- La couverture doit monter
> Quoi, qui, pour quand, et comment nous le voyons.

? Pourquoi essayer d’abord une idée dans un seul village ?
* Si elle ne marche pas, on a perdu peu et appris quelque chose
- Parce que les autres villages n’en veulent pas
- Pour que personne ne le remarque
> Essayer, regarder, décider.
::

::summary
- Quoi, qui, pour quand, avec quoi, et comment nous le voyons : cinq parties.
- Une action pour les personnes d’aujourd’hui, une pour l’avenir.
- Essayez en petit, regardez, et décidez.
- Le retour à ceux qui collectent les données est le chemin le moins cher vers de meilleures données.
::

::read who-rhis, who-red, dhis2-academy

@quiz
? Quelle question aide à trouver une cause ?
* « Qu’est-ce qui était différent la semaine où personne n’est venu ? »
- « À qui la faute ? »
- « Pourquoi êtes-vous toujours en retard ? »
- « Êtes-vous d’accord que c’est mauvais ? »
> Des questions ouvertes sur des faits apportent des informations.

? Stock 95 %, personnel 88 %, première visite 85 %, troisième visite 82 %, qualité de la visite 40 %. Quelle action convient ?
* Une liste de contrôle et une formation au poste, pour que chaque visite contienne toutes les étapes
- Acheter plus de médicaments
- Une campagne d’information
- Un deuxième bâtiment
> La plus grande baisse est dans la qualité : les gens viennent et ne reçoivent pas tout.

? Associez la partie d’une action à un exemple.
Quoi == Appeler les sept familles
Qui == Paul
Pour quand == Vendredi 9 octobre
Comment nous le voyons == Nombre d’enfants venus le 12 octobre
> S’il manque une partie, cela reste un souhait.

? La réunion sur les données dure toujours trois heures, et à la fin personne ne se souvient d’une décision. Quels deux changements aident le plus ?
* Une seule question au lieu de tous les indicateurs
* Lire les décisions à voix haute et les afficher
- Inviter plus de personnes
- Montrer plus de graphiques
> Moins de contenu, plus de décision.

? Une volontaire demande : « Que faites-vous de mes nombres ? » Quelle est la meilleure réponse ?
* Vous lui montrez une décision prise grâce à ses données
- « Ils vont au ministère. »
- « Ce n’est pas votre travail. »
- « Nous les gardons. »
> Ceux qui voient l’utilité écrivent avec plus de soin.

? Vous ne pouvez pas résoudre vous-mêmes une rupture de stock. Quelle est la meilleure action ?
* La signaler avec des nombres : jours, patients concernés, quantité nécessaire, date
- Attendre qu’elle passe
- Retirer l’indicateur du mur
- Écrire « pas de médicaments » sans détails
> Des nombres transforment une plainte en une demande à laquelle on peut répondre.

@exam
? L’équipe d’un poste de santé avec 5 accouchements par mois voit « −40 % d’accouchements » sur le tableau de bord : de 5 à 3. Quelle est la meilleure interprétation ?
* Avec de si petits nombres, cela peut être le hasard ; regarder une période plus longue
- Il faut remplacer la sage-femme
- Il faut fermer le poste de santé
- DHIS2 a une panne
> Deux événements de plus ou de moins changent beaucoup le pourcentage.

? Votre zone a 6 000 habitants, un taux de natalité de 40 pour 1 000 et une mortalité infantile de 50 pour 1 000. Quel est le nombre de nourrissons survivants par an ?
* 228
- 240
- 300
- 190
> 6 000 × 40 ÷ 1 000 = 240 naissances, et 240 × 0,95 = 228.

? Sur une courbe cumulée, la ligne de Penta 3 est plate entre juillet et août. Que veut-elle dire ?
* En août, presque aucun enfant n’a reçu Penta 3
- La cible a été atteinte
- La couverture est passée sous zéro
- Tous les enfants sont vaccinés
> La ligne peut monter ou rester plate, et elle ne descend jamais.

? Une infirmière responsable trouve la valeur 480 pour le paludisme dans le tableau de bord ; d’habitude, c’est environ 48. Le registre dit 48. Que fait-elle ?
* Corriger DHIS2 à 48, écrire un commentaire, et chercher un moyen de l’éviter
- Écrire un rapport d’épidémie
- Changer le registre à 480
- Laisser, car l’année n’est pas finie
> D’abord vérifier, ensuite agir. Le registre est la source.

? Comment appelle-t-on la valeur au milieu de toutes les valeurs, avec une moitié au-dessus et une moitié en dessous ?
# médiane | la médiane | mediane | valeur du milieu | la valeur du milieu
> Les valeurs extrêmes la dérangent moins que la moyenne.

? Quelles trois étapes viennent avant « Pourquoi ? » dans le cercle mensuel ?
* Poser une question
* Regarder le nombre
* Vérifier s’il est juste
- Punir le responsable
- Commander du nouveau matériel
> Un nombre faux n’a pas de cause à chercher dans le service.

? Le tableau de bord montre que 40 % des femmes viennent à la première visite avant 12 semaines. Quel nombre partenaire vous aide à décider que faire ?
* La part par village, pour voir où les femmes viennent tard
- Le nombre de lits
- La taille du bâtiment
- Le nombre de tests du paludisme
> Si un village se distingue, vous savez avec qui parler.

? Vous voulez montrer un graphique dans un village sans réseau. Que pouvez-vous faire dans DHIS2 avant de partir ?
* Rendre le tableau de bord disponible hors ligne, ou télécharger le graphique en image ou en PDF
- Donner votre mot de passe au chef du village
- Rien n’est possible
- Copier toute la base de données sur le téléphone
> N’oubliez pas que la copie hors ligne est supprimée quand vous vous déconnectez.

@assignment Une question, un mois | 100 | 6
Faites une fois le tour du cercle de l’utilisation des données avec une vraie question de votre structure, ou avec le centre de santé de Kora dans le système de formation. Demandez l’autorisation de votre superviseur si vous utilisez de vrais totaux. **Aucun nom de patient, aucune photo de registre.**

Remettez un document de deux à quatre pages avec :

1. **Question et cible.** La question de votre équipe, l’indicateur avec la partie et le tout, et le calcul de la cible avec sa source.
2. **Graphique.** Un graphique de DHIS2 (ou dessiné à la main) avec un message comme titre, au moins six mois, et la cible ou la valeur du milieu.
3. **Vérification.** Un nombre, recompté dans le registre, comparé avec le rapport et DHIS2, avec le facteur de vérification.
4. **Cause.** Votre chaîne de « pourquoi », le goulot, et une phrase sur ce qu’un patient ou un volontaire en a dit.
5. **Réunion et plan d’action.** Qui a participé, ce que vous avez décidé, et le plan de l’exercice pratique avec des noms de fonctions et des dates.
6. **Retour d’information.** Les mots avec lesquels vous avez rendu le résultat à ceux qui ont collecté les données.

@rubric
- Question, indicateur et cible | 15 | Question claire, bonne partie et bon tout, calcul correct avec une source
- Graphique | 20 | Bon type, message comme titre, cible ou valeur du milieu, lecture correcte
- Vérification | 15 | Recompté, facteur calculé, différence expliquée
- Analyse des causes | 20 | Au moins trois fois « pourquoi », goulot nommé, une cause que l’on peut changer
- Plan d’action | 20 | Quoi, qui, pour quand, avec quoi, mesure ; une action pour aujourd’hui et une pour l’avenir
- Retour d’information | 10 | Compréhensible, aimable, avec un résultat concret

@checklist L’heure mensuelle des données
- Le rapport était complet et à temps
- Une question pour ce mois est affichée au mur
- La courbe cumulée est à jour
- Le nombre le plus important a été vérifié avec le registre
- Nous l’avons comparé avec le mois dernier et avec le même mois de l’an dernier
- Nous avons demandé « pourquoi » et parlé des choses, non de la faute
- L’action a un nom et une date
- Les volontaires et le district ont reçu un retour
- La prochaine date est fixée

@trainer
Prévoyez trois jours, ou six demi-journées réparties sur un mois, pour que les participants puissent faire entre-temps le tour du cercle avec leurs propres données. La seconde façon est bien meilleure : on apprend l’utilisation des données avec ses propres nombres. Demandez à chaque participant d’apporter les rapports mensuels des douze derniers mois (seulement des totaux) et la population de la zone.

Préparation : des comptes dans le système de formation DHIS2, un tableau de bord avec le réglage « Unité d’organisation de l’utilisateur », de grandes feuilles, des stylos de couleur, des notes adhésives. Vérifiez si les noms des indicateurs de votre pays sont différents de ceux du cours, et faites une liste avec les deux.

Jour 1 : cibles et indicateurs. Calculez ensemble au tableau la cible d’une vraie structure. Dans presque chaque groupe, il y a une discussion sur la population, et elle mérite son temps. Jour 2 : DHIS2 et la courbe murale. Faites dessiner à chacun une courbe cumulée à la main avant d’utiliser l’option de Data Visualizer. Jour 3 : vérification, causes, réunion. Jouez la réunion avec des rôles : l’infirmière responsable qui parle trop, le volontaire silencieux, la personne qui dit « l’ordinateur se trompe ».

Erreurs habituelles : la couverture sans l’abandon, la recherche d’un coupable, sept actions au lieu d’une, et l’oubli du retour d’information. Fixez une date après quatre semaines où chacun rend compte d’une action.

@glossary
- Ligne de base: une ligne horizontale dans un graphique, par exemple pour la valeur du milieu ou la valeur de départ
- Goulot d’étranglement: l’étape d’un service où l’on perd le plus de personnes
- Aire de santé: la zone dont la population dépend d’une structure
- Cumulé: additionné depuis le début, par exemple depuis janvier
- CPN: consultation prénatale
- CTA: combinaison thérapeutique à base d’artémisinine, un médicament contre le paludisme
- Interprétation: un commentaire sous un graphique dans DHIS2
- Médiane: la valeur du milieu quand toutes les valeurs sont dans l’ordre
- Période relative: une période qui avance toute seule, par exemple « 12 derniers mois »
- Signal: un changement qui n’est probablement pas le hasard
- Nourrissons survivants: les enfants qui atteignent leur premier anniversaire ; le dénominateur habituel de Penta 3
- Cible: le nombre que l’on veut atteindre, en général une estimation
- Unité d’organisation de l’utilisateur: le réglage qui montre à chacun sa propre structure
- Facteur de vérification: le nombre dans le registre divisé par le nombre dans DHIS2
