@course dl-106-fr
language: fr
translates: dl-106
academy: literacy
code: DL 106 FR
level: 2
levelname: Niveau 2 · Compétences en données de santé
title: Nombres, tableaux et graphiques pour le travail de santé
difficulty: Beginner
version: Tout tableur, par exemple LibreOffice Calc, Microsoft Excel ou Google Sheets, vérifié en décembre 2026
reviewed: Décembre 2026
tags: calcul, pourcentages, couverture, abandon, tableur, formules, graphiques
professions: nurse, midwife, clinical_officer, pharmacist, lab_tech, data_officer, public_health, chw, physician, other
summary: Calculer des pourcentages, une couverture et un abandon, laisser le tableur travailler, et faire d’un tableau un graphique que votre équipe comprend.
description: Des nombres décident des vaccins, du personnel et de l’argent, et beaucoup d’agents de santé n’ont jamais appris à les utiliser. Ce cours commence par des comptes et des moyennes, explique les pourcentages, la couverture et l’abandon avec de petits exemples, et montre comment construire un tableau propre et des formules simples dans un tableur. Vous apprenez ensuite à lire un graphique sans vous laisser tromper, et à en faire un qui porte un seul message clair. Vous vous exercez dans un tableur d’apprentissage qui vérifie vos formules.
audience: Infirmiers responsables, sages-femmes, agents de santé communautaires, personnel de laboratoire et de pharmacie, et agents de saisie qui préparent ou discutent des nombres.
prereq: Vous savez additionner, soustraire, multiplier et diviser avec une calculatrice; Vous savez utiliser un ordinateur ou une tablette, par exemple après DL 102
icon: 📊

@intro
À la réunion mensuelle, le responsable du district dit : « Votre couverture est de 79 %, et votre abandon est de 11 %. » Tout le monde hoche la tête. Ensuite, la sage-femme demande tout bas au pharmacien : « Est-ce que c’est bien ? » Il ne le sait pas non plus.

Cela arrive dans beaucoup d’endroits, et ce n’est pas une question d’intelligence. Personne n’a jamais expliqué ces nombres avec dix enfants, trois villages et une feuille de papier. C’est exactement ce que fait ce cours. Vous n’avez besoin d’aucune mathématique au-delà des quatre opérations, et le tableur les fera même à votre place. À la fin, vous ne ferez pas que hocher la tête à la réunion. Vous direz : « Onze pour cent, cela veut dire que 31 enfants ont commencé et n’ont pas terminé. Onze d’entre eux vivent à Mandi, et j’ai une idée de la raison. »

@outcomes
- Calculer des totaux, des moyennes et la valeur du milieu, et choisir la bonne
- Calculer et expliquer des pourcentages, une couverture et un abandon
- Comparer honnêtement des lieux de taille différente
- Construire un tableau propre qu’un ordinateur peut utiliser
- Écrire des formules pour des sommes, des moyennes et des pourcentages, et les copier vers le bas
- Trier, filtrer et contrôler un tableau pour trouver des erreurs
- Lire un graphique d’un œil critique, et en faire un avec un seul message clair

@competencies
- Calcule sans aide les pourcentages les plus importants de son service
- Trouve les erreurs d’un petit tableau avant son envoi
- Explique un nombre à ses collègues en une phrase simple
- Présente un résultat avec un graphique adapté et une prochaine étape

@module Des nombres qui parlent
Avec dix enfants et un crayon, on comprend la couverture et l’abandon mieux qu’avec une longue définition.

@lesson Totaux et moyennes | 30 | Comptes; Moyenne; Médiane; Arrondi
obj:
- Calculer le total, la moyenne et la valeur du milieu
- Dire quand la moyenne trompe
- Arrondir des nombres pour planifier

### Le total
Le total répond à « Combien en tout ? ». Il aide pour les commandes et la charge de travail. Mais un total seul dit peu de choses : 411 visites en juin, est-ce beaucoup ? Il vous faut une comparaison : avec mai, avec juin de l’an dernier, ou avec le nombre d’agents.

### La moyenne
La **moyenne** répond à « Combien dans un mois normal ? ». Additionnez toutes les valeurs, et divisez par le nombre de valeurs.

Visites de janvier à juin : 330, 332, 374, 285, 373, 411. Le total est 2 105. Divisé par 6 mois, cela fait environ **351 visites par mois**.

La moyenne sert à planifier : si une sage-femme peut recevoir 25 femmes par jour et qu’il en vient 40 en moyenne, il vous faut deux sages-femmes.

### Quand la moyenne trompe
Cinq patients ont attendu 10, 12, 11, 9 et 88 minutes. Le total est 130, donc la moyenne est de 26 minutes. Mais personne n’a attendu 26 minutes ! Quatre personnes ont attendu environ dix minutes, et une presque une heure et demie.

Ici, la **valeur du milieu** (médiane) est meilleure. Mettez les valeurs dans l’ordre, 9, 10, **11**, 12, 88, et prenez celle du milieu : 11 minutes. S’il y a un nombre pair de valeurs, prenez la moyenne des deux du milieu.

::diagram bar | Temps d’attente de cinq patients (minutes) : la moyenne de 26 ne va à personne
x: Patient 1 | Patient 2 | Patient 3 | Patient 4 | Patient 5
Temps d’attente: 10 | 12 | 11 | 9 | 88
line Moyenne: 26
unit: minutes
highlight: Patient 5
format: fr
::

**Règle :** si une ou deux valeurs sont très différentes de toutes les autres, prenez la valeur du milieu, et parlez à part des valeurs inhabituelles. Pourquoi le patient 5 a-t-il attendu 88 minutes ?

### La plus petite et la plus grande
Regardez aussi toujours la valeur **la plus basse** et **la plus haute**. Une température moyenne de 5 °C dans le réfrigérateur des vaccins paraît parfaite. Si les valeurs étaient entre 1 °C et 14 °C, les vaccins sont en danger.

### Arrondir
35,5 enfants par mois, cela n’existe pas. Pour planifier, on arrondit **vers le haut** : 36 doses, pour que personne ne reparte sans la sienne. Dans un rapport, une décimale suffit : 9,7 %, et non 9,7347 %. N’arrondissez qu’à la fin d’un calcul.

::steps Décrire une série de nombres en une minute
1. Écrivez les nombres sur une ligne, et comptez combien il y en a.
2. Calculez le total.
3. Divisez par le nombre de valeurs. C’est la moyenne.
4. Mettez les valeurs dans l’ordre et trouvez celle du milieu.
5. Comparez la moyenne et la valeur du milieu. Sont-elles proches ? Alors prenez la moyenne.
6. Dites la valeur la plus basse et la plus haute.
7. Dites une phrase : « Dans un mois normal, nous avons environ 350 visites, entre 285 et 411. »
::

::example Trois infirmières ou quatre ?
En moyenne, 80 patients viennent à Kora par jour. L’infirmière responsable prévoit trois infirmières chaque jour. Le lundi, il y a 130 patients, car le centre est fermé le dimanche, et le vendredi il y en a 45. La moyenne était juste, et le plan était faux. Maintenant, quatre infirmières travaillent le lundi, et deux le vendredi.
::

::exercise Calculez
Accouchements par semaine : 6, 4, 7, 5, 21, 5. (a) Total ? (b) Moyenne ? (c) Valeur du milieu ? (d) Laquelle décrit une semaine normale ? (e) Que demandez-vous sur la semaine avec 21 ?
::answer
(a) 48. (b) 48 ÷ 6 = 8. (c) Dans l’ordre : 4, 5, 5, 6, 7, 21 ; le milieu est entre 5 et 6, donc 5,5. (d) La valeur du milieu : environ 5 à 6 par semaine. (e) Était-ce une faute de frappe (12 ou 2,1), ou une autre maternité était-elle fermée cette semaine-là ?
::

::check
? Le réfrigérateur montre une moyenne de 5 °C ce mois-ci. Que devez-vous encore savoir ?
* La température la plus basse et la plus haute
- Le prix du réfrigérateur
- La moyenne de l’an dernier
> Peu de temps à 14 °C peut abîmer des vaccins, et la moyenne le cache.

? Âges de cinq patients : 2, 3, 3, 4, 78. Quelle valeur décrit mieux un patient typique ?
* La valeur du milieu, 3
- La moyenne, 18
- Le total, 90
> Un seul patient très âgé tire la moyenne loin vers le haut.
::

::summary
- Un total a besoin d’une comparaison.
- Moyenne : le total divisé par le nombre de valeurs.
- Avec des valeurs extrêmes, prenez la valeur du milieu et regardez les extrêmes à part.
- Dites toujours la valeur la plus basse et la plus haute.
::

::read who-general, path-dl

@lesson Pourcentages et couverture | 35 | Pourcentages; Couverture; Dénominateur
obj:
- Calculer un pourcentage en deux étapes
- Nommer la partie et le tout
- Expliquer la couverture à un collègue

### La partie et le tout
Un pourcentage répond à « Combien sur cent ? ». Il vous faut deux nombres : **la partie** et **le tout**.

**Pourcentage = partie ÷ tout × 100**

À Mandi, il y a 45 enfants de moins d’un an. 29 d’entre eux ont reçu Penta 3. 29 ÷ 45 = 0,644, et × 100 = **64 %**. Avec des mots : sur 100 enfants, 64 sont protégés et 36 ne le sont pas.

L’erreur la plus fréquente est de prendre un mauvais tout. Dites donc toujours la phrase avec « de » : 64 % **de tous les enfants de moins d’un an de Mandi**. Sans « de quoi », un pourcentage n’est que du bruit.

### La couverture
La **couverture** est un pourcentage avec un tout particulier : **toutes les personnes qui ont besoin du service**. Pour les vaccins, ce sont tous les enfants de la zone, aussi ceux qui ne sont jamais venus chez vous.

| Nombre | Le tout | Question |
|---|---|---|
| Couverture Penta 3 | Tous les enfants de moins d’un an de la zone | Qui n’avons-nous pas atteint ? |
| Part de tests positifs | Toutes les personnes testées | Combien ont le paludisme parmi elles ? |
| Accouchements avec partogramme | Tous les accouchements de la structure | Quelle est la qualité de notre travail ? |

Dans un tableur, vous voyez souvent 0,64 au lieu de 64 %. Les deux sont le même nombre.

### D’où vient le tout ?
Le nombre d’enfants de la zone est en général une **estimation**, calculée à partir d’un recensement. Si l’on trouve une couverture de 110 %, on n’a pas vacciné plus d’enfants qu’il n’en existe. L’estimation était trop basse, ou des enfants sont venus d’autres zones. Une liste de tous les enfants, faite par les agents de santé communautaires, est souvent meilleure.

### Contrôles rapides de tête
- 10 % est un dixième : 10 % de 450 font 45.
- 50 % est la moitié, et 25 % est un quart.
- 1 % de 300 fait 3.
- Si votre calculatrice dit 640 % ou 0,64 %, vous vous êtes trompé avec le facteur 100 ou avec l’ordre des nombres.

### Pour cent et points de pourcentage
La couverture passe de 60 % à 75 %. La différence est de 15 **points de pourcentage**. Par rapport à 60, c’est une hausse de 25 %. Les journaux confondent souvent les deux. Dites « de 60 à 75 », et personne ne vous comprendra mal.

::video y-coverage

::steps Calculer une couverture et la dire avec des mots
1. Écrivez qui a besoin du service : c’est le tout.
2. Écrivez qui l’a reçu : c’est la partie.
3. Vérifiez que la partie appartient au tout : la même zone, la même période, le même âge.
4. Partie ÷ tout × 100.
5. Contrôlez de tête : le résultat est-il possible ?
6. Dites-le avec « de » : « 64 % de tous les enfants de moins d’un an de Mandi ont reçu Penta 3. »
7. Retournez-le : « Il manque encore 16 enfants. » C’est le nombre pour demain.
::

::example 100 % de qui ?
Un poste de santé dit fièrement : « Nous avons vacciné 100 %. » La superviseuse demande : « De qui ? » Réponse : « De tous les enfants qui sont venus. » Sur les 38 enfants du village, 30 étaient venus. La couverture était de 30 ÷ 38 = 79 %. Huit enfants n’avaient jamais été vus. Ils vivent de l’autre côté de la rivière, et personne n’avait demandé après eux.
::

::exercise Nommez la partie et le tout
(a) 41 femmes enceintes sur 52 sont venues à la première consultation avant la 12e semaine. (b) Un laboratoire a fait 240 tests du paludisme, et 96 étaient positifs. (c) Dans un village vivent 60 enfants de moins d’un an ; 57 ont reçu Penta 1. Calculez les pourcentages.
::answer
(a) Partie 41, tout 52 : 79 % des femmes enceintes. (b) Partie 96, tout 240 : 40 % des tests étaient positifs. (c) Partie 57, tout 60 : 95 % de couverture avec Penta 1 ; trois enfants n’ont encore reçu aucun vaccin.
::

::check
? 18 femmes sur 24 ont fait un test VIH. Quel pourcentage est-ce ?
* 75 %
- 18 %
- 133 %
> 18 ÷ 24 = 0,75.

? On trouve une couverture de 112 %. Quelle est la raison la plus probable ?
* Le nombre d’enfants estimé est trop bas, ou des enfants d’autres zones sont venus
- On a vacciné tous les enfants deux fois et plus
- Le vaccin était particulièrement bon
> Vérifiez le tout, c’est-à-dire le dénominateur.
::

::summary
- Pourcentage = partie ÷ tout × 100.
- Dites chaque pourcentage avec « de » : de qui, de quoi ?
- Couverture : le tout, ce sont tous ceux qui ont besoin du service, aussi ceux qui ne viennent pas.
- Retournez le nombre : combien de personnes manquent ?
::

::read who-general, who-red, path-dl

@lesson Abandon, taux et comparaison juste | 35 | Abandon; Taux; Comparaison; Petits nombres
obj:
- Calculer un taux d’abandon
- Comparer deux lieux de taille différente
- Être prudent avec les petits nombres

### Qui a commencé sans terminer ?
Certains services demandent plusieurs visites : trois doses de Penta, huit contacts prénatals, six mois de traitement de la tuberculose. Le **taux d’abandon** montre combien de personnes on perd en route.

**Abandon = (commencé − terminé) ÷ commencé × 100**

À Mandi, 40 enfants ont reçu Penta 1, et 29 ont reçu Penta 3. 40 − 29 = 11. 11 ÷ 40 = 0,275, soit **28 %**. Plus d’un enfant sur quatre s’est perdu en route.

La couverture et l’abandon répondent à des questions différentes, et demandent des actions différentes :

| | L’abandon est faible | L’abandon est élevé |
|---|---|---|
| **Beaucoup commencent** | Bien : continuez | Les gens viennent et ne reviennent pas : regardez l’attente, les rappels, l’accueil, les ruptures de stock |
| **Peu commencent** | Ceux qui viennent restent ; les autres ne vous atteignent pas : sorties, distance, information | Les deux problèmes à la fois |

Dans beaucoup de pays, un abandon au-dessus de 10 % est un signe qu’il faut agir. Regardez dans votre guide national.

Un abandon **négatif** (plus d’enfants avec Penta 3 qu’avec Penta 1) n’est pas un succès. Sur une année entière, il veut dire en général que des données manquent ou ont été comptées deux fois.

### Grands et petits lieux
Kora a eu 96 cas de paludisme en octobre, et Mandi 41. Est-ce pire à Kora ? Dans la zone de Kora vivent 12 400 personnes, et dans celle de Mandi 3 100. Calculez les cas **pour 1 000 personnes** :

- Kora : 96 ÷ 12 400 × 1 000 = **7,7 pour 1 000**
- Mandi : 41 ÷ 3 100 × 1 000 = **13,2 pour 1 000**

Mandi est plus durement touchée, bien que le nombre soit plus petit. Un **taux** permet de comparer des lieux de taille différente. Pour les commandes, il vous faut quand même le nombre : Kora a besoin de plus de tests que Mandi.

### Comparer ce qui est comparable
Une comparaison n’est juste que si quatre choses sont les mêmes : la **période** (un mois avec un mois, et non avec un trimestre), le **groupe** (moins d’un an avec moins d’un an), la **définition** (cas confirmés avec cas confirmés) et la **complétude** (tous les rapports sont-ils là ?). Pour les maladies de saison, comparez octobre avec octobre de l’an dernier, et non avec avril.

### Les petits nombres sautent
À Bira, il y a eu 2 accouchements en août et 4 en septembre : « 100 % de plus ! » C’est le hasard. Avec des nombres en dessous d’environ 20, les pourcentages montent et descendent sans raison. Parlez alors des personnes et non des pourcentages, ou prenez une période plus longue.

::steps Comparer honnêtement deux postes de santé
1. Écrivez la question : plus de malades, ou un plus grand risque ?
2. Prenez le même mois, le même groupe et la même définition.
3. Vérifiez que les deux ont envoyé des rapports complets.
4. Cherchez la population des deux zones.
5. Nombre ÷ population × 1 000.
6. Les nombres sont-ils petits ? Alors prenez six ou douze mois ensemble.
7. Écrivez une phrase avec les deux faits : le nombre et le taux.
::

::example Deux villages, deux réponses
Mandi et Sefa ont toutes les deux une faible couverture avec Penta 3 : 64 % et 74 %. L’équipe prévoit la même sortie pour les deux. La sage-femme calcule l’abandon : 28 % à Mandi, 7 % à Sefa. À Mandi, les enfants viennent une fois puis ne reviennent pas, car la séance tombe toujours le jour du marché. À Sefa, huit enfants ne sont jamais venus, car la rivière partage le village. Mandi reçoit un autre jour, et Sefa reçoit un bateau. Le même problème sur le papier, une aide différente.
::

::exercise Calculez et décidez
Village A : 80 enfants, 76 avec Penta 1, 55 avec Penta 3. Village B : 80 enfants, 50 avec Penta 1, 48 avec Penta 3. (a) Couverture Penta 1 et Penta 3 ? (b) Abandon ? (c) De quoi chaque village a-t-il besoin ?
::answer
(a) A : 95 % et 69 %. B : 63 % et 60 %. (b) A : (76 − 55) ÷ 76 = 28 %. B : (50 − 48) ÷ 50 = 4 %. (c) A : les enfants commencent et ne reviennent pas, donc des rappels, d’autres horaires et une discussion avec les mères. B : 30 enfants ne commencent jamais, donc des sorties et des visites à domicile.
::

::check
? 50 femmes ont commencé le suivi prénatal, 35 sont venues à la quatrième visite. Quel est l’abandon ?
* 30 %
- 70 %
- 15 %
> 50 − 35 = 15, et 15 ÷ 50 = 30 %.

? Lako a 60 cas pour 6 000 personnes, Sefa a 30 cas pour 1 500 personnes. Où le taux est-il plus élevé ?
* À Sefa : 20 pour 1 000, contre 10 pour 1 000
- À Lako, car 60 est plus que 30
- C’est pareil aux deux endroits
> 30 ÷ 1 500 × 1 000 = 20. Le plus petit nombre a le plus grand risque.
::

::summary
- Abandon = (commencé − terminé) ÷ commencé.
- La couverture montre qui vous n’atteignez pas, l’abandon montre qui vous perdez.
- Les taux pour 1 000 personnes rendent les lieux comparables.
- Même période, même groupe, même définition ; prudence avec les petits nombres.
::

::read who-red, who-general, who-rhis

@quiz
? Temps d’attente en minutes : 5, 7, 6, 8, 64. Quelle est la valeur du milieu ?
# 7 | 7 minutes | sept
> Dans l’ordre : 5, 6, 7, 8, 64. La valeur du milieu est 7 ; la moyenne serait 18.

? 270 enfants vivent dans la zone. 243 ont reçu le vaccin contre la rougeole. Quelle est la couverture ?
* 90 %
- 27 %
- 81 %
- 111 %
> 243 ÷ 270 = 0,9.

? Dans quel cas est-ce un problème de sorties et non un problème de retours ?
* Peu d’enfants commencent, et presque tous ceux qui commencent terminent
- Beaucoup d’enfants commencent, et un tiers ne termine pas
- Tous les enfants commencent et terminent
- Penta 3 est plus élevé que Penta 1
> Faible couverture avec un faible abandon : les autres n’arrivent jamais jusqu’à vous.

? Associez le nombre à son tout.
Couverture avec Penta 3 == Tous les enfants de moins d’un an de la zone
Abandon de Penta 1 à Penta 3 == Les enfants qui ont reçu Penta 1
Part de tests positifs du paludisme == Toutes les personnes testées
Cas pour 1 000 == Toutes les personnes de la zone
> La phrase avec « de » montre si vous avez le bon tout.

? La couverture est passée de 40 % à 60 %. Quelles deux phrases sont justes ?
* Elle a augmenté de 20 points de pourcentage
* Elle est une fois et demie plus élevée qu’avant
- Elle a augmenté de 20 %
- Elle a doublé
> 60 ÷ 40 = 1,5. « De 40 à 60 » est la façon la plus claire de le dire.

? Dans un petit poste de santé, les décès maternels sont passés de 1 à 2 en un an. Le meilleur titre est « La mortalité maternelle a doublé ».
= false
> Avec de si petits nombres, le hasard est grand. Chaque cas mérite un examen soigneux.

@module Des tableaux qui calculent
Un tableur est un assistant patient : il additionne, compare et trouve des erreurs, si le tableau est bien construit.

@lesson Un tableau propre | 30 | Bases du tableur; Données propres; Types de données
obj:
- Nommer une cellule, une ligne, une colonne et une plage
- Construire un tableau qu’un ordinateur peut utiliser
- Reconnaître les habitudes qui rendent un tableau inutile

### Lignes, colonnes, cellules
Un **tableur** est une feuille avec des cases. Les colonnes ont des lettres, et les lignes ont des numéros. Une case s’appelle une **cellule** et porte un nom, comme à la bataille navale : **B3** est la colonne B, ligne 3. **B2:B7** veut dire toutes les cellules de B2 à B7. C’est une **plage**.

Une cellule contient un texte, un nombre, une date ou une formule. Le tableur met tout seul les nombres à droite et le texte à gauche. Si un nombre est à gauche, le programme le prend pour un texte et ne peut pas l’additionner.

### Cinq règles pour un tableau propre
1. **Une ligne par chose.** Un village, un mois ou une personne par ligne.
2. **Une colonne par propriété.** « Moins de 5 ans » et « 5 ans et plus » sont deux colonnes, et non une cellule avec « 120/210 ».
3. **Un seul titre dans la première ligne**, court et clair, avec l’unité : « Poids (kg) ».
4. **Une valeur par cellule.** Seulement le nombre, sans « kg », « environ » ou « ? ». Les remarques ont leur propre colonne.
5. **Pas de trous ni de décoration.** Pas de lignes vides au milieu, pas de cellules fusionnées, pas de totaux au milieu des données.

| Village | Mois | Penta 1 | Penta 3 | Remarque |
|---|---|---|---|---|
| Kora | 2026-10 | 112 | 104 | |
| Mandi | 2026-10 | 40 | 29 | Séance annulée le 12 octobre |
| Duma | 2026-10 | 57 | 55 | |

Ce tableau paraît simple, et c’est sa force. L’ordinateur peut le trier, le filtrer, l’additionner et le dessiner.

### Des habitudes qui coûtent du temps
- **Des couleurs comme information :** « Rouge veut dire en retard. » L’ordinateur ne sait pas compter le rouge. Écrivez « en retard » dans une colonne.
- **Une feuille par mois :** douze feuilles se comparent mal. Mettez le mois dans une colonne, et gardez un seul long tableau.
- **Des orthographes différentes :** « Mandi », « mandi PS » et « Mandy » sont trois lieux pour l’ordinateur.
- **Des totaux tapés à la main :** quand une valeur change, le total reste faux. Utilisez une formule.
- **Des noms de patients** dans un tableau pour le district : des totaux suffisent.

### Gardez l’original
Ne travaillez jamais dans l’unique exemplaire. Enregistrez l’original avec le mot `original` dans le nom, et calculez dans un deuxième fichier.

::steps Construire un tableau pour votre service
1. Écrivez sur papier : qu’est-ce qu’une ligne ? Un mois, un village ou un jour ?
2. Écrivez les titres : huit colonnes au plus, chacune avec une unité.
3. Ouvrez un nouveau tableur et enregistrez-le sous un bon nom.
4. Tapez les titres dans la ligne 1.
5. Saisissez les données, ligne par ligne. Utilisez Tab pour la cellule suivante et Entrée pour la ligne suivante.
6. Regardez les côtés : tous les nombres sont-ils à droite ?
7. Figez la première ligne, pour qu’elle reste visible : Affichage › Figer.
::

::example Le beau tableau qui ne savait pas calculer
Une superviseuse reçoit un tableau avec des cases en couleur, deux lignes de titres, des cellules fusionnées pour les districts, et des nombres comme « env. 40 » et « 12 (en retard) ». Sur papier, il est beau. La somme de la colonne est 0, car le programme n’y trouve que des textes. Un agent de saisie met une matinée à en faire un tableau propre. Le mois suivant, il envoie à chaque structure un tableau vide avec quatre colonnes.
::

::exercise Réparez le tableau
Une ligne dit : « Kora/Mandi | oct. + nov. | 112/40 (Mandi sans le 12/10) | environ 104 ». Qu’est-ce qui ne va pas, et à quoi cela ressemble-t-il dans un tableau propre ?
::answer
Deux lieux, deux mois et plusieurs valeurs sont dans une seule cellule, et « environ » n’est pas un nombre. Propre : une ligne pour chaque lieu et chaque mois, des colonnes pour le village, le mois, Penta 1, Penta 3 et la remarque. Il faut compter les deux mois séparément dans le registre.
::

::check
? Quelle cellule est dans la colonne C et la ligne 5 ?
* C5
- 5C
- CC5
> D’abord la lettre de la colonne, puis le numéro de la ligne.

? Un nombre est à gauche de la cellule, et la somme l’ignore. Pourquoi ?
* Le programme l’a lu comme un texte, par exemple à cause de « kg » ou d’un espace
- Le nombre est trop petit
- La colonne est trop large
> Écrivez seulement le nombre, et l’unité dans le titre.
::

::summary
- Cellule, ligne, colonne et plage ont des noms simples : B3, B2:B7.
- Une ligne par chose, une colonne par propriété, une valeur par cellule.
- Pas de couleurs comme information, pas de cellules fusionnées, pas de totaux tapés.
- Gardez un original et calculez dans une copie.
::

::read libreoffice, who-general, path-dl

@lesson Laisser l’ordinateur calculer | 40 | Formules; Fonctions; Copier vers le bas
obj:
- Écrire une formule avec des noms de cellules
- Utiliser les fonctions pour la somme, la moyenne, la valeur la plus basse et la plus haute
- Copier une formule vers le bas, et comprendre les messages d’erreur

### Toute formule commence par =
Le signe **=** dit au tableur : calcule cela. Ensuite, vous utilisez les **noms des cellules**, et non les nombres eux-mêmes :

`=B2+C2` additionne les valeurs de B2 et C2.

Pourquoi pas simplement `=120+210` ? Parce que le résultat resterait le même si quelqu’un corrigeait le 120. Avec des noms, le résultat change tout seul. C’est toute la magie d’un tableur.

| Signe | Veut dire | Exemple |
|---|---|---|
| + et - | plus et moins | `=C2-D2` |
| * | fois | `=B2*12` |
| / | divisé par | `=D2/B2` |
| ( ) | calculer ceci d’abord | `=(C2-D2)/C2` |

### Quatre fonctions pour tous les jours
| Fonction | Exemple | Nom anglais |
|---|---|---|
| Somme | `=SOMME(B2:B7)` | SUM |
| Moyenne | `=MOYENNE(B2:B7)` | AVERAGE |
| Valeur la plus basse | `=MIN(B2:B7)` | MIN |
| Valeur la plus haute | `=MAX(B2:B7)` | MAX |

Les deux-points veulent dire « de … à ». Le nom des fonctions dépend de la langue du programme : sur un ordinateur en anglais, tapez SUM au lieu de SOMME. En français, un point-virgule sépare les parties d’une fonction, et en anglais c’est souvent une virgule. Le programme vous montre le bon signe pendant la saisie.

### Copier vers le bas
Vous écrivez une formule une seule fois. Ensuite, vous tirez vers le bas le petit carré en bas à droite de la cellule. À la ligne suivante, `=B2+C2` devient `=B3+C3`. Les noms avancent avec la formule.

Parfois, un nom **ne doit pas** avancer, par exemple l’objectif dans la cellule H1. Mettez alors des signes dollar : `=D2/$H$1`. Le signe dollar veut dire « reste ici ».

### Quand quelque chose d’étrange apparaît
| Signe | Sens | Que faire |
|---|---|---|
| `#DIV/0!` | Division par zéro ou par une cellule vide | Le tout manque-t-il ? |
| `#NOM?` | Le nom de la fonction est inconnu | Vérifier l’orthographe et la langue |
| `#VALEUR!` | Un texte à la place d’un nombre | Chercher « kg » ou un espace |
| `#####` | La colonne est trop étroite | L’élargir |

Un message d’erreur est une aide. Une formule avec un résultat faux et sans message est plus dangereuse. Vérifiez donc une ligne à la main.

::steps Calculer des totaux et les copier vers le bas
1. Cliquez dans la cellule D2.
2. Tapez `=`, cliquez sur B2, tapez `+`, cliquez sur C2, et appuyez sur Entrée.
3. Cliquez de nouveau sur D2. Dans la ligne au-dessus du tableau, vous voyez la formule ; dans la cellule, le résultat.
4. Tirez le petit carré jusqu’à la dernière ligne.
5. Cliquez sur D5. La formule dit-elle B5 + C5 ?
6. Écrivez `=SOMME(D2:D7)` sous la colonne.
7. Vérifiez : calculez une ligne avec la calculatrice.
::

::lab dl-sheet-first

::example Le total qui ne bougeait pas
Chaque mois, un agent de saisie tapait le total à la main : 2 105. En août, quelqu’un a corrigé avril de 98 à 189, car une page avait été oubliée. Le total est resté à 2 105, et personne ne l’a remarqué. La commande de médicaments était trop petite. Maintenant, il y a `=SOMME(...)` dans cette cellule. Depuis, le total est toujours juste, même quand avril change.
::

::check
? Que faut-il écrire au début de toute formule ?
* Le signe =
- Le mot SOMME
- Une lettre
> Sans =, le programme ne voit qu’un texte.

? En D2, il y a =B2+C2. Vous la copiez en D9. Qu’y a-t-il là ?
* =B9+C9
- =B2+C2
- =D2+D9
> Les noms des cellules avancent avec la formule.
::

::summary
- Une formule commence par = et utilise des noms de cellules.
- SOMME, MOYENNE, MIN et MAX suffisent pour la plupart des rapports.
- Copier vers le bas fait avancer les noms ; un signe dollar les retient.
- Lisez les messages d’erreur, et vérifiez une ligne à la main.
::

::read libreoffice, path-dl

@lesson Pourcentages, tri et recherche d’erreurs | 40 | Pourcentages; Trier et filtrer; Contrôle des erreurs
obj:
- Calculer la couverture et l’abandon avec des formules
- Trier et filtrer un tableau
- Trouver les erreurs typiques d’un tableau

### Les pourcentages dans un tableur
La couverture est la partie divisée par le tout : `=D2/B2`. La cellule montre 0,8667. Cliquez maintenant sur le bouton **%**, et elle montre 87 %. Le bouton ne change que l’affichage. **Ne multipliez pas aussi par 100**, sinon vous obtenez 8667 %.

L’abandon a besoin de parenthèses : `=(C2-D2)/C2`. Sans parenthèses, le programme divise d’abord et calcule autre chose.

### La moyenne des pourcentages est un piège
Kora a 87 % de 120 enfants, et Sefa a 74 % de 38 enfants. Quelle est la couverture des deux ensemble ? Ce n’est pas (87 + 74) ÷ 2 = 80,5 %. Additionnez d’abord les enfants et les doses : (104 + 28) ÷ (120 + 38) = 132 ÷ 158 = **84 %**. Les grands lieux comptent davantage, et c’est juste.

### Trier et filtrer
**Trier** met de l’ordre : marquez tout le tableau, puis choisissez Données › Trier, par exemple selon l’abandon, le plus grand d’abord. Le village avec le plus grand problème est en haut. Triez toujours **tout** le tableau. Si vous ne triez qu’une colonne, les valeurs appartiennent ensuite à d’autres villages, et personne ne peut le réparer.

**Filtrer** ne montre que certaines lignes : Données › Filtrer (dans LibreOffice : AutoFiltre), puis par exemple seulement « Mandi » ou seulement les valeurs sous 80 %. Les autres lignes sont cachées et non supprimées.

### Trouver les erreurs avant les autres
| Contrôle | Comment | Ce qu’il trouve |
|---|---|---|
| Valeur la plus basse et la plus haute | `=MIN(...)`, `=MAX(...)` | 1 120 au lieu de 112 ; des valeurs négatives |
| Nombre de valeurs | `=NB(...)` | Des mois qui manquent, des nombres qui sont des textes |
| Ordre | Penta 3 plus grand que Penta 1 ? | Des colonnes échangées |
| Somme de deux façons | Lignes et colonnes | Une ligne oubliée |
| Deux sources | Tableau et registre | Des fautes de copie |

Ici, les couleurs peuvent vous aider : avec la « mise en forme conditionnelle », le programme colore tout seul les valeurs sous 80 %. Cette couleur vient d’une règle, elle est donc toujours juste.

::steps Des nombres bruts à une liste de priorités
1. Enregistrez une copie de l’original.
2. Ajoutez les colonnes « Couverture » et « Abandon ».
3. Écrivez la formule dans la première ligne, choisissez %, et copiez vers le bas.
4. Vérifiez : une valeur est-elle au-dessus de 100 % ou en dessous de 0 % ?
5. Additionnez les nombres, et calculez la couverture totale à partir des totaux.
6. Triez tout le tableau selon le nombre d’enfants qui manquent, le plus grand d’abord.
7. Écrivez une phrase pour chacune des trois premières lignes : quelle est probablement la raison ?
::

::lab dl-sheet-coverage

::example Trié trop vite
Paul ne marque que la colonne « Abandon » et la trie. Le résultat a l’air bon : 28 %, 7 %, 7 %, 4 %. Mais les noms des villages sont restés à leur place, et maintenant Kora a les 28 % de Mandi. L’équipe visite le mauvais village. Depuis, Paul marque toujours tout le tableau avant de trier, et il compare ensuite une ligne avec l’original.
::

::exercise Trouvez les erreurs
Cinq lignes, Penta 1 et Penta 3 : Kora 112 / 104 ; Mandi 40 / 29 ; Duma 57 / 550 ; Sefa 30 / 28 ; Bira 25 / 31. Quelles deux lignes sont suspectes, et que peut-il y avoir derrière ?
::answer
Duma : 550 ne peut pas être juste avec 57 premières doses, probablement 55 avec un zéro de trop. Bira : plus de troisièmes que de premières doses. Sur un seul mois, c’est possible avec de petits nombres, par exemple après une rupture de stock ; sur une année entière, c’est un signe de données manquantes ou échangées. Regardez dans le registre pour les deux.
::

::check
? La cellule montre 0,72, et vous voulez voir 72 %. Que faites-vous ?
* Cliquer sur le bouton %
- Multiplier par 100 puis cliquer sur le bouton %
- Taper « 72 % » comme un texte
> Le bouton change l’affichage, et la valeur reste juste.

? Deux villages ont des couvertures de 90 % (200 enfants) et 50 % (20 enfants). Quelle est la couverture des deux ensemble ?
* Environ 86 %
- 70 %
- 140 %
> 180 + 10 = 190 enfants, et 190 ÷ 220 = 86 %.
::

::summary
- Divisez, puis utilisez le bouton %, et ne multipliez pas par 100.
- Calculez la couverture totale à partir des totaux, non des pourcentages.
- Triez toujours tout le tableau.
- Contrôlez la plus basse, la plus haute, le nombre et l’ordre avant d’envoyer.
::

::read libreoffice, who-general, who-red

@quiz
? Quel tableau un ordinateur peut-il le mieux utiliser ?
* Un seul titre, une ligne par village et par mois, une valeur par cellule
- Des cases en couleur et des cellules fusionnées
- Une feuille pour chaque jour
- Des nombres avec l’unité, comme « 12 kg », dans la cellule
> On peut trier, filtrer et additionner les tableaux simples.

? Vous voulez la somme des cellules de C2 à C13. Quelle formule est juste ?
* =SOMME(C2:C13)
- =C2+C13
- SOMME(C2:C13)
- =SOMME(C2;C13)
> Les deux-points veulent dire « de … à ». C2;C13 n’additionnerait que deux cellules.

? La formule =(C5-D5)/C5 est dans la cellule F5. Que calcule-t-elle, si C est Penta 1 et D est Penta 3 ?
* Le taux d’abandon
- La couverture
- La moyenne
- Le nombre d’enfants de la zone
> Ceux qui ont commencé moins ceux qui ont terminé, divisé par ceux qui ont commencé.

? Associez le message d’erreur à sa raison.
#DIV/0! == Division par zéro ou par une cellule vide
#NOM? == Nom de fonction inconnu
#VALEUR! == Un texte là où il faut un nombre
##### == La colonne est trop étroite
> Un message d’erreur vous dit où chercher.

? Que se passe-t-il si vous ne triez qu’une colonne d’un tableau ?
* Les valeurs n’appartiennent plus aux bonnes lignes
- Le tableau devient plus grand
- Rien, c’est la façon normale
- Les formules sont supprimées
> Marquez toujours tout le tableau.

? Pourquoi écrit-on =D2/$H$1 avec des signes dollar ?
* H1 doit rester le même quand on copie la formule vers le bas
- H1 contient de l’argent
- Le résultat est alors un pourcentage
- La cellule est protégée par un mot de passe
> Le signe dollar retient le nom de la cellule.

@module Graphiques et messages
Un graphique est une phrase sans mots. Vous apprenez d’abord à lire cette phrase, puis à l’écrire.

@lesson Lire un graphique sans se laisser tromper | 35 | Visualisation des données; Lecture critique
obj:
- Lire un graphique en cinq étapes
- Reconnaître un axe coupé et d’autres pièges
- Dire ce qu’un graphique ne montre pas

### Cinq étapes
1. **Titre :** de quoi s’agit-il, où, quand ?
2. **Axes :** qu’y a-t-il en bas, et sur le côté ? Quelle unité ? Où commence l’échelle ?
3. **Légende :** que veut dire chaque couleur ?
4. **Forme :** est-ce que cela monte, descend, reste pareil ? Qu’est-ce qui est le plus haut, le plus bas ?
5. **Question :** qu’est-ce qui est étrange, et qu’est-ce qui manque ?

Exercez-vous avec ce graphique. Lisez-le à voix haute à un collègue avant de continuer.

::diagram line | Tests du paludisme et cas confirmés, centre de santé de Kora, 2026 (données inventées)
x: mai | juin | juil. | août | sept. | oct.
Tests faits: 88 | 102 | 141 | 167 | 121 | 240
Cas confirmés: 21 | 27 | 45 | 61 | 48 | 96
unit: personnes par mois
format: fr
::

Les deux lignes montent jusqu’en août, descendent en septembre et sont au plus haut en octobre. Il est important que les tests montent aussi. Si vous testez davantage, vous trouvez davantage. Regardez donc la part : 61 sur 167 en août font 37 %, et 96 sur 240 en octobre font 40 %. La part a à peine changé. C’est le nombre de malades qui a doublé depuis septembre.

### Les pièges
**L’axe coupé.** Les deux graphiques suivants montrent les mêmes trois nombres. Dans le second, l’axe commence à 85 et non à 0. Une petite différence ressemble à une montagne.

::diagram bar | Les mêmes nombres sur un axe complet : presque pareil
x: Kora | Lako | Tamba
Couverture: 92 | 88 | 90
percent: yes
max: 100
format: fr
::

::diagram bar | Les mêmes nombres sur un axe qui commence à 85 : une fausse impression
x: Kora | Lako | Tamba
Couverture: 92 | 88 | 90
percent: yes
max: 94
min: 85
format: fr
::

**Le dernier mois.** Une ligne qui descend à la fin montre souvent seulement que des rapports manquent encore.
**Des nombres sans population.** Le plus grand hôpital a toujours le plus de cas.
**Des camemberts avec beaucoup de parts.** Personne ne peut comparer huit tranches. Des barres sont meilleures.
**Deux choses qui montent ensemble.** Les glaces et les noyades augmentent toutes les deux en été. L’une n’est pas la cause de l’autre.

### Que ne montre pas un graphique ?
Il ne montre pas ceux qui ne sont jamais venus. Il ne montre pas la raison. Et il ne montre pas si les données sont justes. Tout graphique mène donc à une discussion, et non directement à une décision.

::steps Lire un graphique à la réunion du personnel
1. Lisez le titre à voix haute.
2. Dites ce qu’il y a sur les deux axes, avec l’unité.
3. Regardez où commence l’échelle.
4. Décrivez la forme en une phrase, avec deux nombres.
5. Demandez : tous les rapports sont-ils complets, aussi pour le dernier mois ?
6. Demandez : quelle pourrait être la raison, et qui en sait davantage ?
7. Décidez ce que vous vérifiez jusqu’à la prochaine réunion.
::

::example « Cela a empiré, n’est-ce pas ? »
À la réunion, un graphique montre une forte baisse des accouchements au dernier mois. Le responsable veut parler aux sages-femmes. Un agent de saisie demande où en sont les rapports : deux structures sur cinq n’ont pas encore envoyé le leur. Une semaine plus tard, les deux arrivent, et la ligne est là où elle a toujours été. La réunion a maintenant une règle : on ne dessine le dernier mois que si au moins 90 % des rapports sont là.
::

::exercise Qu’est-ce qui ne va pas ?
Nommez le piège : (a) Un graphique montre « Cas : hôpital 900, poste de santé 30 » avec le titre « L’hôpital est l’endroit le plus dangereux ». (b) L’axe commence à 60, et la barre de 64 est deux fois plus longue que celle de 62. (c) Un camembert avec onze parts. (d) « Depuis que nous avons repeint le mur, il y a moins de cas de diarrhée. »
::answer
(a) Des nombres sans la population et sans le type de patients : tout le monde va à l’hôpital avec une maladie grave. (b) Un axe coupé. (c) Trop de parts ; prenez des barres par ordre de taille. (d) Deux choses en même temps ne sont pas une cause et un effet.
::

::check
? Que regardez-vous d’abord dans un graphique ?
* Le titre et les axes avec leurs unités
- Les couleurs
- Le point le plus haut
> Sans titre ni unité, vous ne savez pas ce qui monte.

? Une ligne descend fortement au dernier mois. Que vérifiez-vous d’abord ?
* Si tous les rapports de ce mois sont arrivés
- Qui est coupable
- Si l’on peut rendre le graphique plus beau
> Des rapports manquants ressemblent à une baisse.
::

::summary
- Titre, axes, légende, forme, question : cinq étapes.
- Regardez où commence l’axe.
- Le dernier mois est souvent incomplet.
- Un graphique montre quoi, et non pourquoi.
::

::read who-general, dhis2-viz

@lesson Faire un graphique et raconter l’histoire | 35 | Graphiques; Présentation; Raconter avec des données
obj:
- Choisir le bon type de graphique pour une question
- Faire un graphique simple dans un tableur
- Présenter un résultat en trois phrases

### Une question, un graphique
Écrivez d’abord la question. C’est elle qui décide du graphique.

| Question | Graphique | Exemple |
|---|---|---|
| Comment cela évolue-t-il ? | **Ligne** | Penta 3 par mois |
| Qu’est-ce qui est plus grand ? | **Barres**, par ordre de taille | Couverture de six villages |
| Où en sommes-nous par rapport à l’objectif ? | Ligne ou barres **avec une ligne d’objectif** | Doses depuis janvier |
| Quelle valeur exacte ? | **Tableau**, pas de graphique | Stock par médicament |
| Qu’est-ce qui est le plus important aujourd’hui ? | **Un seul grand nombre** | « Il manque 16 enfants » |

Ne prenez pas de camembert s’il y a plus de trois parts, et jamais de graphiques en trois dimensions. Ils ont l’air modernes, et personne ne peut les lire.

### Le titre est le message
« Penta 3 par mois » est une étiquette. « **Depuis juillet, moins d’enfants reçoivent Penta 3** » est un message. Le lecteur sait alors quoi regarder. Écrivez l’étiquette au-dessous, en petites lettres : « Doses de Penta 3 par mois, Mandi, janvier à octobre 2026 ».

### Restez sobre
Une couleur suffit pour une série. Utilisez une seconde couleur, forte, seulement pour ce qui compte, par exemple le village qui a besoin d’aide. Écrivez les nombres directement sur les barres s’il y en a peu. Laissez de côté les cadres, les ombres et les images.

::diagram bar | Mandi et Sefa ont besoin d’aide d’abord : enfants sans Penta 3, octobre 2026 (données inventées)
x: Mandi | Kora | Sefa | Duma
Enfants sans Penta 3: 16 | 16 | 10 | 5
horizontal: yes
highlight: Mandi
format: fr
::

Regardez bien : Kora a aussi 16 enfants sans Penta 3, mais sur 120, et Mandi sur 45. Le graphique est juste, et le titre dit plus que le graphique ne montre. Si c’est la **part** qui compte, dessinez la couverture. Si c’est le **nombre de visites à domicile**, dessinez les enfants. Demandez-vous pour chaque graphique : l’image prouve-t-elle vraiment mon titre ?

### Trois phrases pour l’équipe
1. **Quoi :** « À Mandi, 16 enfants sur 45 n’ont pas reçu Penta 3. »
2. **Pourquoi c’est important, ou ce qu’il y a derrière :** « Onze d’entre eux ont commencé et ne sont pas revenus. La séance tombe toujours le jour du marché. »
3. **Ce que nous faisons :** « À partir de novembre, la séance est le jeudi. Halima rend visite aux 11 familles avant le 15. »

Un résultat sans la troisième phrase n’est qu’une nouvelle. Avec elle, il devient du travail.

### Affichez-le au mur
Un graphique devant lequel tout le monde passe agit mieux qu’un fichier. Beaucoup de centres de santé dessinent les doses à la main, chaque mois, sur une grande feuille. Ce n’est pas dépassé. C’est le meilleur tableau de bord pour une équipe sans ordinateur.

::steps Faire un graphique dans un tableur
1. Écrivez votre question sur un papier.
2. Marquez le titre et les données, sans les totaux.
3. Choisissez Insertion › Graphique (dans LibreOffice : Diagramme), puis ligne ou barres.
4. Supprimez ce dont personne n’a besoin : ombre, cadre, 3D.
5. Écrivez le message comme titre, et l’étiquette au-dessous.
6. Vérifiez que l’axe des barres commence à 0 et que l’unité est là.
7. Montrez-le cinq secondes à un collègue. Qu’a-t-il compris ?
8. Changez-le jusqu’à ce que la réponse soit votre message.
::

::example Cinq secondes suffisent
Amina montre son graphique cinq secondes au gardien du centre de santé. Il dit : « Beaucoup de couleurs. » Elle supprime neuf couleurs sur dix, et change le titre « Données PEV T3 » en « Un enfant sur quatre ne revient pas ». Elle le montre de nouveau. Il dit : « Pourquoi ne reviennent-ils pas ? » Maintenant, le graphique est bon : il mène à la bonne question.
::

::exercise Choisissez le graphique
Quel graphique, ou aucun ? (a) Les consultations prénatales des douze derniers mois. (b) Le stock de 25 médicaments pour la commande. (c) La couverture de huit villages. (d) Pour le mur : les doses depuis janvier comparées à l’objectif.
::answer
(a) Une ligne. (b) Un tableau. (c) Des barres par ordre de taille, avec une ligne pour l’objectif. (d) Une ligne qui monte mois après mois, avec l’objectif comme deuxième ligne.
::

::check
? Quel titre aide le plus le lecteur ?
* Depuis juillet, moins d’enfants reviennent pour Penta 3
- Graphique 4
- Données PEV 2026
> Le message comme titre montre ce qu’il faut regarder.

? Que met-on dans la troisième phrase pour l’équipe ?
* Qui fait quoi, et pour quand
- Un remerciement au donateur
- Un autre nombre
> Un résultat devient utile grâce à une action.
::

::summary
- D’abord la question, ensuite le type de graphique.
- Le titre dit le message ; l’étiquette dit quoi, où et quand.
- Des couleurs sobres, un seul accent, l’axe des barres commence à 0.
- Trois phrases : quoi, pourquoi, ce que nous faisons.
::

::read dhis2-viz, who-general, path-dl

@quiz
? Quel graphique montre le mieux si les consultations prénatales ont augmenté pendant l’année ?
* Une ligne avec les mois en bas
- Un camembert avec douze parts
- Une liste de toutes les femmes
- Un graphique en colonnes en trois dimensions
> Le temps va de gauche à droite, et l’œil suit la ligne.

? Deux barres ont l’air très différentes, et les valeurs sont 95 % et 97 %. Quelle est probablement la raison ?
* L’axe ne commence pas à 0
- Les données ont été supprimées
- Les couleurs sont fausses
- Le graphique est trop grand
> Regardez le nombre le plus bas de l’échelle.

? Associez la question au graphique.
Évolution sur une année == Ligne
Ordre de dix villages == Barres, triées par taille
Stock exact de 30 médicaments == Tableau
Un message pour l’entrée == Un seul grand nombre avec une courte phrase
> C’est la question qui décide, et non le goût.

? Un graphique porte le titre « Paludisme ». Quelles trois informations manquent ?
* Le lieu
* La période
* Ce que l’on compte exactement, par exemple les cas confirmés par mois
- Le nom de la personne qui l’a dessiné
- Le type d’ordinateur
> Sans quoi, où et quand, personne ne peut utiliser le graphique.

? On a fait plus de tests, et trouvé plus de cas. Que regardez-vous pour juger si le paludisme a vraiment augmenté ?
* La part de tests positifs et le nombre de malades
- Seulement le nombre de tests
- La taille du laboratoire
- La couleur de la ligne
> Si la part reste la même et que bien plus de personnes viennent avec de la fièvre, il y a plus de paludisme. Si l’on fait seulement plus de tests, la part baisse en général.

? Un bon graphique prouve aussi la raison d’un changement.
= false
> Il montre ce qui s’est passé. La raison, vous la trouvez avec les personnes sur place.

@exam
? 60 femmes enceintes vivent dans la zone, 48 sont venues à une première consultation, et 30 d’entre elles sont venues à la quatrième. Quels deux nombres sont justes ?
* 80 % de toutes les femmes enceintes sont venues à une première consultation
* L’abandon de la première à la quatrième consultation est de 37,5 %
- 62,5 % de toutes les femmes enceintes sont venues à la quatrième consultation
- L’abandon est de 18 %
> 48 ÷ 60 = 80 %. (48 − 30) ÷ 48 = 37,5 %. Pour la quatrième consultation, c’est 30 ÷ 60 = 50 %.

? Un poste de santé commande 36 doses, car la moyenne est de 35,5 par mois. Quelle question faut-il poser d’abord ?
* Quel a été le mois le plus élevé, et y a-t-il une réserve ?
- Quel est le total des dix dernières années ?
- 35,5 est-il un joli nombre ?
- Peut-on arrondir la moyenne vers le bas ?
> La moyenne n’est atteinte que dans un mois normal.

? On calcule la couverture totale du district à partir de quatre structures. Comment faire correctement ?
* Additionner toutes les doses, additionner tous les enfants, puis diviser
- Prendre la moyenne des quatre pourcentages
- Prendre le pourcentage le plus élevé
- Additionner les quatre pourcentages
> Sinon, un petit poste de santé compterait autant qu’un hôpital.

? Vous voyez 0,095 dans une cellule, et le titre dit « Abandon ». Quel pourcentage est-ce ?
# 9,5 | 9,5 % | 9,5% | 9.5 | 9.5%
> 0,095 × 100 = 9,5.

? Un tableau contient les valeurs « 12 », « 15 kg », « environ 14 » et « 13 ». Que montre =SOMME() ?
* 25, car le programme ignore les deux textes
- 54
- 0
- La moyenne
> Seuls 12 et 13 sont des nombres. Un tableau propre ne contient qu’un nombre par cellule.

? Un graphique compare les cas de choléra d’une ville de 200 000 habitants et d’un village de 2 000 habitants. Qu’est-ce qui rend la comparaison juste ?
* Les cas pour 1 000 ou pour 100 000 personnes
- Deux couleurs différentes
- Un axe plus long pour le village
- Laisser la ville de côté
> Le nombre montre le travail, et le taux montre le risque.

? Votre abandon pour toute l’année est de −6 %. Que faites-vous ?
* Chercher des données manquantes ou doublées pour les deux doses
- Fêter, car c’est en dessous de 0
- Supprimer le signe moins
- Commander moins de vaccins
> Plus de troisièmes que de premières doses sur une année indiquent un problème de données, ou des enfants qui ont reçu la première dose ailleurs.

? Quelle phrase est un message complet pour la réunion de l’équipe ?
* À Mandi, 11 enfants ne sont pas revenus pour Penta 3 ; à partir de novembre, la séance est le jeudi, et Halima rend visite aux familles avant le 15
- L’abandon est de 28 %
- Nous devons faire plus
- Le graphique est en pièce jointe
> Quoi, pourquoi, et ce que nous faisons.

@assignment Une page de nombres pour mon équipe | 100 | 3
Faites une page que votre équipe peut utiliser à la prochaine réunion. Prenez des totaux de votre propre service avec l’accord de votre superviseur, ou les données inventées ci-dessous. Aucun nom de patient.

**Données inventées de cinq villages, enfants de moins d’un an / Penta 1 / Penta 3 :** Kora 120 / 112 / 104 ; Mandi 45 / 40 / 29 ; Duma 60 / 57 / 55 ; Sefa 38 / 30 / 28 ; Bira 52 / 41 / 33.

1. **Tableau.** Construisez un tableau propre avec la couverture de Penta 1 et Penta 3, l’abandon et le nombre d’enfants sans Penta 3. Tous les résultats doivent venir de formules. Remettez le fichier, ou la liste des formules utilisées.
2. **Contrôle.** Écrivez trois contrôles que vous avez faits, et ce qu’ils ont montré.
3. **Graphique.** Faites un graphique avec un message comme titre, une étiquette et un axe correct.
4. **Message.** Écrivez trois phrases pour l’équipe : quoi, pourquoi, ce que nous faisons, avec une personne et une date.

Testez votre graphique : montrez-le cinq secondes à un collègue, et écrivez ce qu’il a compris.

@rubric
- Tableau et formules | 35 | Structure propre, bonnes formules, couverture totale à partir des totaux
- Contrôles | 15 | Trois contrôles utiles avec un résultat
- Graphique | 25 | Bon type pour la question, message comme titre, axe à partir de 0, unité
- Message | 25 | Quoi, raison probable, action avec une personne et une date ; résultat du test des cinq secondes

@checklist Avant de montrer un nombre aux autres
- Je peux dire chaque pourcentage avec « de qui » ou « de quoi »
- Le pourcentage total a été calculé à partir des totaux
- J’ai regardé la valeur la plus basse et la plus haute
- Penta 3 n’est pas plus élevé que Penta 1 sur toute l’année
- Le dernier mois est complet, ou je dis qu’il ne l’est pas
- Le graphique a un message, une étiquette, une unité et un axe à partir de 0
- Je sais ce que je propose, qui le fait, et pour quand

@trainer
Prévoyez deux jours. Beaucoup de participants disent : « Je ne suis pas bon en mathématiques. » Ne commencez pas par des formules. Commencez avec dix participants devant la salle : « Sept d’entre vous ont pris le petit-déjeuner. Combien cela ferait-il sur cent ? » Avec de vraies personnes, on comprend les pourcentages en cinq minutes.

Apportez 45 cailloux ou haricots pour chaque groupe, et faites poser le village de Mandi : 45 enfants, 40 avec Penta 1, 29 avec Penta 3. La couverture et l’abandon deviennent visibles, et personne ne confond plus le tout. Passez seulement ensuite à la calculatrice, puis au tableur.

Le module 2 demande un ordinateur pour deux personnes. S’il n’y en a pas assez, le tableur d’apprentissage de l’exercice marche aussi sur une tablette. Vérifiez avant le cours si les noms des fonctions sont en français ou en anglais, et si le programme veut une virgule ou un point-virgule. Erreurs habituelles : un signe égal oublié, multiplier par 100 et utiliser le bouton %, trier une seule colonne.

Module 3 : rassemblez des graphiques de journaux, de rapports et du mur du centre de santé, et cherchez les pièges ensemble. Terminez par le test des cinq secondes : chaque groupe montre son graphique à un autre groupe. Félicitez les graphiques qui mènent à une bonne question. Rendez les résultats aux centres de santé : une page au mur vaut plus qu’un certificat dans un tiroir.

@glossary
- Moyenne: le total divisé par le nombre de valeurs
- Cellule: une case d’un tableur, par exemple B3
- Couverture: la part des personnes qui ont reçu un service parmi toutes celles qui en ont besoin
- Dénominateur: le nombre sous la barre, le tout
- Abandon: la part des personnes qui ont commencé et n’ont pas terminé
- Formule: un calcul dans un tableur qui commence par =
- Médiane: la valeur du milieu quand toutes les valeurs sont dans l’ordre
- Numérateur: le nombre au-dessus de la barre, la partie
- Point de pourcentage: la différence entre deux pourcentages, par exemple de 60 % à 75 % il y a 15 points
- Plage: plusieurs cellules, par exemple B2:B7
- Taux: un nombre pour 1 000 ou pour 100 000 personnes
- Tableur: un programme pour des tableaux qui savent calculer
