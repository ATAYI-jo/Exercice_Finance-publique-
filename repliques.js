const dialoguesDuCours = [
  [
    [
      "Introduction",
      "consumer",
      "Pourquoi parle-t-on de comportement dans un cours sur le budget de l’État ?",
      "Un prélèvement finance des services publics. S’il change le prix d’un trajet ou ce que rapporte une heure de travail, il peut aussi changer une décision. On étudie donc les recettes et les réactions qu’elles provoquent."
    ],
    [
      "1.1  Les finances publiques dans la politique économique",
      "state",
      "On envisage de taxer les carburants. Quelles questions peut-on poser ?",
      "Combien de trajets disparaîtraient ? C’est une question positive. Faut-il adopter la taxe compte tenu de la pollution et des besoins des ménages ? C’est une question normative. Pourquoi les élus ont-ils retenu ce taux ? C’est une question d’économie politique."
    ],
    [
      "1.2 Les objectifs de la politique économique",
      "producer",
      "Si la commune me commande des travaux, pourrai-je forcément embaucher ?",
      "Si des ouvriers et des machines sont disponibles, la commande peut soutenir l’emploi. Si les équipes sont déjà occupées, les devis risquent de monter. Voilà comment deux objectifs, emploi et stabilité des prix, peuvent entrer en tension."
    ],
    [
      "1.3  Les trois fonctions de l’État selon Musgrave",
      "state",
      "Éclairer une rue, verser une aide et soutenir l’emploi : est-ce la même mission ?",
      "Musgrave distingue trois fonctions. L’allocation concerne l’usage des ressources, comme pour le lampadaire. La redistribution modifie la répartition des revenus. La stabilisation cherche à atténuer les fluctuations de l’activité."
    ],
    [
      "1.4  Pourquoi l’intervention publique ?",
      "consumer",
      "Si chacun choisit ce qui lui convient, pourquoi intervenir ?",
      "Une décision peut affecter quelqu’un qui ne participe pas à l’échange. Pense aux pêcheurs en aval d’une usine. Le pouvoir de marché, l’information inégale, les marchés incomplets et les biens publics peuvent aussi empêcher une allocation efficace. Il faut ensuite évaluer l’intervention envisagée."
    ],
    [
      "Pourquoi financer un bien public ?",
      "consumer",
      "Mon voisin et moi profitons de la même lumière. Quelle valeur retenir ?",
      "Additionne vos deux évaluations, puisque le même lampadaire vous éclaire tous les deux. Avec 6 € pour toi et 4 € pour lui, le bénéfice collectif atteint 10 €."
    ],
    [
      "A. Le lampadaire coûte 8 €",
      "state",
      "Le lampadaire coûte 8 €. Aucun habitant ne veut payer seul. Est-il utile ?",
      "Oui dans cet exemple. La lumière vaut 10 € pour les deux habitants réunis. Le gain collectif est de 2 €. Le financement collectif peut résoudre la difficulté que chacun préfère laisser payer l’autre."
    ],
    [
      "B. Le lampadaire coûte 12 €",
      "consumer",
      "Et si le même lampadaire coûte 12 € ?",
      "Les habitants retirent toujours 10 € de lumière. Utiliser 12 € de ressources pour un avantage de 10 € ferait perdre 2 € à la collectivité."
    ],
    [
      "À toi de prédire",
      "state",
      "À toi de jouer : si le coût tombe à 6 €, quel est le gain collectif ?",
      "Garde les évaluations des habitants et change seulement le coût. Le gain est de 6 + 4 − 6 = 4 €."
    ]
  ],
  [
    [
      "2.1  Sur quoi porte l’impôt ?",
      "producer",
      "Comment savoir si je dois compter des euros ou des unités ?",
      "Cherche l’assiette. Une taxe de 2 € par litre porte sur une quantité. Une taxe ad valorem de 10 % porte sur une valeur. Une somme forfaitaire due indépendamment de tes achats réduit ton budget sans modifier le prix relatif des biens."
    ],
    [
      "2.2  Quel objectif poursuit-on ?",
      "state",
      "Que dois-je choisir pour financer un service, redistribuer ou décourager la pollution ?",
      "Le barème détermine comment l’effort varie avec le revenu. L’assiette détermine ce qui déclenche le prélèvement. Taxer une tonne de rejet donne une raison d’éviter cette tonne, tout en rapportant une recette si elle est émise."
    ],
    [
      "2.3  Taux moyen, taux marginal et pression fiscale",
      "consumer",
      "Je gagne 2 000 € et paie 200 €. Pourquoi le cours indique-t-il aussi 20 % ?",
      "Ton impôt représente 10 % de ton revenu total. Mais le prochain euro, au-dessus de l’abattement, supporte 20 centimes. À l’échelle d’un pays, on mesure encore autre chose en rapportant les prélèvements obligatoires au PIB."
    ],
    [
      "Une hausse de taxe rapporte-t-elle plus ?",
      "state",
      "Je passe de 2 € à 3 € par vente. Comment savoir si les recettes montent ?",
      "Multiplie la taxe par la quantité effectivement vendue après la réforme. C’est l’aire du rectangle. Compare-la aux 200 € initiaux, obtenus avec 100 ventes à 2 €."
    ],
    [
      "A. Faible réaction des achats",
      "producer",
      "Le cours dit que je vends encore 90 unités. D’où vient ce chiffre ?",
      "Le cours suppose qu’il reste quatre-vingt-dix ventes. Sur chacune, la ville gagne un euro de plus. Cela fait quatre-vingt-dix euros de recettes supplémentaires. Et les dix ventes disparues ? Elles rapportaient vingt euros. Au total, le gain est donc de soixante-dix euros."
    ],
    [
      "B. Forte réaction des achats",
      "state",
      "Même hausse, mais seulement 50 ventes. Qu’est-ce qui change ?",
      "Tu gagnes 50 € sur les ventes restantes et perds les 100 € auparavant perçus sur les 50 ventes disparues. Les recettes tombent de 200 à 150 €."
    ],
    [
      "À toi de prédire",
      "state",
      "Combien faut-il de ventes à 3 € pour dépasser 200 € ?",
      "À 66 ventes, tu obtiens 198 €. À 67 ventes, tu obtiens 201 €. Le premier nombre entier qui convient est donc 67."
    ],
    [
      "Redistribution : lire deux taux sur un revenu",
      "consumer",
      "Comment lire le graphique quand mon revenu augmente ?",
      "Pour le taux moyen, rapporte l’impôt à tout ton revenu. Pour le taux marginal, regarde ce que coûte un euro gagné en plus. Ces deux calculs peuvent donner des résultats différents."
    ],
    [
      "A. Taux uniforme de 20 %",
      "consumer",
      "Sans abattement, quelle part de mes 4 000 € est taxée ?",
      "La totalité. À 20 %, tu paies 800 €. Ton prochain euro supporte aussi 20 centimes : les deux taux valent ici 20 %."
    ],
    [
      "B. Même taux avec un abattement de 1 000 €",
      "consumer",
      "Avec 1 000 € d’abattement, pourquoi mon taux moyen augmente-t-il ?",
      "Les premiers 1 000 € sont exonérés. Ils représentent la moitié de 2 000 €, mais seulement le quart de 4 000 €. L’impôt passe de 200 à 600 €, soit de 10 % à 15 % du revenu."
    ],
    [
      "À toi de prédire",
      "consumer",
      "Quelle courbe montre la progressivité dans cet exemple ?",
      "Suis le taux moyen. Il monte avec le revenu : une personne plus aisée verse une proportion plus élevée de son revenu, même lorsque le taux marginal reste à 20 %."
    ]
  ],
  [
    [
      "3.1  Qui verse la taxe et qui la supporte ?",
      "producer",
      "Je verse 4 € à la ville pour chaque place. Est-ce forcément moi qui les supporte ?",
      "Reprenons le parking. Avant la taxe, tu gardais douze euros par place. Et maintenant ? Le client paie toujours douze euros, mais toi, tu n’en gardes que huit. Qui perd les quatre euros ? Toi, le vendeur. Voilà comment on repère la charge économique."
    ],
    [
      "3.2  Que change l’élasticité ?",
      "consumer",
      "Pourquoi le côté qui réagit le moins au prix supporte-t-il davantage ?",
      "Si tu peux difficilement renoncer à acheter, une hausse de prix réduit peu tes achats. Le vendeur peut alors répercuter davantage de taxe. Si l’offre est fixe et la demande sensible, c’est plutôt le vendeur qui absorbe la hausse."
    ],
    [
      "Incidence fiscale : construire le graphique",
      "producer",
      "Sur le dessin en prix payé, où dois-je mettre la taxe de 3 € ?",
      "Pour une même quantité, le prix payé doit dépasser de 3 € le montant que tu gardes. Décale l’offre de 3 € vers le haut, lis le prix payé au nouveau croisement, puis descends de 3 € à quantité constante."
    ],
    [
      "Incidence : change seulement la demande",
      "consumer",
      "Pourquoi garde-t-on la même offre dans les deux dessins ?",
      "Pour isoler l’effet de la sensibilité de la demande. Le point de départ et la taxe restent identiques. Compare ensuite les prix payés et gardés au prix initial de 10 €."
    ],
    [
      "A. Demande peu sensible au prix",
      "consumer",
      "Je paie 12 € au lieu de 10 €. Quelle part des 3 € est à ma charge ?",
      "Ton achat coûte 2 € de plus. Le vendeur garde 9 € au lieu de 10 €, soit 1 € de moins. Vos deux parts s’additionnent bien à 3 €."
    ],
    [
      "B. Demande plus sensible au prix",
      "producer",
      "Cette fois, le client paie 11 € et je garde 8 €. Qui absorbe le plus ?",
      "Le client supporte 1 € et toi 2 €, puisque le prix initial était de 10 €. Une demande plus sensible rend plus difficile la répercussion de la taxe sur le client."
    ],
    [
      "À toi de prédire",
      "consumer",
      "Et si j’achetais exactement 10 unités quel que soit le prix ?",
      "Avec cette demande verticale, la quantité reste à 10. À cette quantité, l’offre initiale donne 10 € nets au vendeur. Avec 3 € de taxe, tu paies donc 13 €."
    ],
    [
      "Changer celui qui reverse la taxe",
      "state",
      "Si je demande à l’acheteur de reverser les 3 €, le partage change-t-il ?",
      "Dans ce marché concurrentiel, les mêmes décisions d’achat et de vente doivent encore s’accorder. La taxe impose le même écart de 3 €. Changer le redevable change la façon de dessiner le déplacement."
    ],
    [
      "A. Le vendeur reverse les 3 €",
      "producer",
      "Je reverse la taxe. Que me reste-t-il sur les 12 € payés ?",
      "Tu retranches les 3 € versés au fisc et tu gardes 9 €. Sur l’axe en prix payé, le nouveau croisement avec la demande se lit à 12 €."
    ],
    [
      "B. L’acheteur reverse les 3 €",
      "consumer",
      "Si je verse la taxe moi-même, combien puis-je donner au vendeur ?",
      "Tu lui verses 9 € et tu verses 3 € au fisc. Ta dépense totale est toujours 12 €. Sur un axe en prix net reçu, la demande se décale de 3 € vers le bas."
    ],
    [
      "À toi de prédire",
      "consumer",
      "Je connais le prix net de 9 €. Où placer le prix brut ?",
      "À la même quantité, monte de 3 € depuis le point à 9 €. Tu arrives à 12 €, la dépense totale de l’acheteur."
    ],
    [
      "3.3  Comment une taxe crée-t-elle une perte sociale ?",
      "state",
      "Puisque je reçois la taxe, où est la perte pour la société ?",
      "La recette est un transfert. Dans cet exemple sans externalité, la perte sèche vient des échanges qui disparaissent alors que l’acheteur valorisait le bien davantage que son coût de production."
    ],
    [
      "3.4  La règle de Ramsey",
      "state",
      "Que conseille la règle de Ramsey pour obtenir une recette donnée ?",
      "Avec des demandes indépendantes et des offres parfaitement élastiques, taxer relativement plus les biens dont la demande réagit peu limite les échanges perdus. La conclusion porte sur l’efficacité ; l’effet sur les ménages modestes mérite une analyse distincte."
    ],
    [
      "Perte sèche : pourquoi le triangle grandit",
      "producer",
      "Le rectangle et le triangle du graphique représentent-ils la même chose ?",
      "Le rectangle mesure la taxe collectée sur les ventes maintenues. Le triangle mesure les gains à l’échange perdus sur les ventes disparues. Sa base se lit sur l’axe des quantités."
    ],
    [
      "A. Taxe de 3 €",
      "state",
      "Avec 3 € de taxe et 9 ventes, combien vaut chaque surface ?",
      "Le rectangle vaut 3 × 9 = 27 €. Une unité a disparu. Le triangle vaut 3 × 1 ÷ 2 = 1,50 €."
    ],
    [
      "B. Taxe de 6 €",
      "state",
      "Je double la taxe à 6 €. Pourquoi la perte quadruple-t-elle ?",
      "Dans cet exemple linéaire, deux ventes disparaissent au lieu d’une. La hauteur et la base du triangle doublent toutes les deux. Son aire passe de 1,50 € à 6 €."
    ],
    [
      "À toi de prédire",
      "producer",
      "Pourquoi mesurer les quantités avant de choisir un taux ?",
      "À recette donnée, les changements de quantité renseignent sur les échanges découragés. C’est ce coût que la règle de Ramsey cherche à limiter."
    ],
    [
      "3.5  Une hausse du taux rapporte-t-elle toujours davantage ?",
      "state",
      "Pourquoi une recette peut-elle finir par baisser lorsque le taux monte ?",
      "Tu prélèves une proportion plus élevée sur une assiette qui peut se contracter. Calcule les deux ensemble : recettes = taux × assiette restante."
    ],
    [
      "Laffer : que devient le sommet si l’assiette réagit davantage ?",
      "producer",
      "Que devient le sommet si l’assiette réagit plus fortement ?",
      "Dans le modèle du cours, R(t) = 100t(1 − εt). Quand ε augmente, l’assiette se contracte plus vite et le sommet intérieur arrive à un taux plus faible, 1/(2ε)."
    ],
    [
      "Laffer : même baisse de taux, effets opposés",
      "state",
      "Une même baisse de dix points peut-elle donner deux résultats opposés ?",
      "Oui. Sur la courbe R(t) = 100t(1 − t), repère d’abord le sommet à 50 %. Compare les hauteurs aux deux taux concernés."
    ],
    [
      "A. Le taux passe de 40 % à 30 %",
      "state",
      "Je baisse le taux de 40 % à 30 %. Est-ce que je gagne des recettes ?",
      "Avec cette courbe, les recettes passent de 24 à 21. L’assiette s’élargit trop peu pour compenser la baisse du taux."
    ],
    [
      "B. Le taux passe de 70 % à 60 %",
      "state",
      "Et si je pars de 70 % pour descendre à 60 % ?",
      "Les recettes passent de 21 à 24. Cette fois, la baisse rapproche le taux du sommet et l’élargissement de l’assiette l’emporte."
    ],
    [
      "À toi de prédire",
      "state",
      "Le taux passe de 60 % à 40 %. Le taux initial suffit-il à conclure ?",
      "Calcule les deux recettes. Elles valent toutes deux 24 sur cette courbe. La baisse traverse le sommet ; savoir de quel côté on commence ne suffit pas."
    ]
  ],
  [
    [
      "4.1  TVA, accises et droits de douane",
      "producer",
      "Comment distinguer TVA, accise et droit de douane ?",
      "Pour la TVA, tu déduis la taxe admissible sur tes achats de celle collectée sur tes ventes. Une accise peut porter sur un litre de carburant. Le droit de douane de l’exercice frappe les unités importées."
    ],
    [
      "4.2  Pourquoi taxer la pollution ?",
      "producer",
      "Pourquoi me faire payer pour la pollution de la rivière ?",
      "Ta production mobilise déjà du travail et des matières. Elle impose aussi une perte aux pêcheurs. Une taxe bien calibrée fait entrer le dommage marginal dans le coût de produire une unité supplémentaire."
    ],
    [
      "Droit de douane : sur quelle quantité porte la recette ?",
      "state",
      "Puis-je multiplier le droit de douane par toute la consommation ?",
      "Prends seulement les importations après la taxe. Soustrais la production nationale à la consommation nationale au nouveau prix, puis multiplie cette différence par le droit unitaire de 2 €."
    ],
    [
      "Taxe pigouvienne : lire le dommage au bon endroit",
      "producer",
      "Où lire le dommage marginal sur le graphique ?",
      "Trouve la quantité où bénéfice marginal et coût marginal social se rencontrent. À cette quantité, mesure l’écart vertical entre le coût social et le coût privé."
    ],
    [
      "Pigou : repérer la bonne quantité",
      "producer",
      "Je vends à 10 €. Comment la taxe modifie-t-elle mon choix ?",
      "Compare ce prix au coût de la dernière unité, taxe comprise. Lorsque la taxe reflète le dommage marginal, ton calcul tient aussi compte de la perte des pêcheurs."
    ],
    [
      "A. Dommage de 2 € par unité",
      "producer",
      "Avec 2 € de dommage par unité, à quelle quantité m’arrêter ?",
      "À 8 unités dans l’exercice. La dernière unité coûte 8 € à produire et impose 2 € de dommage. Son coût social atteint le prix de 10 €."
    ],
    [
      "B. Dommage de 4 € par unité",
      "producer",
      "Si le dommage passe à 4 €, est-ce toujours 8 unités ?",
      "La quantité optimale tombe à 6. À ce point, 6 € de coût privé et 4 € de dommage donnent 10 €. Une taxe de 4 € conduit à ce choix."
    ],
    [
      "À toi de prédire",
      "state",
      "Et si le dommage marginal dépend lui-même de la quantité produite ?",
      "Repère d’abord l’optimum avec la courbe de coût social. Puis lis le dommage de la dernière unité à cet endroit. C’est ce montant qui guide la taxe corrective."
    ],
    [
      "4.3  Lire le même problème en tonnes de pollution évitées",
      "producer",
      "Comment raisonner si l’axe compte des tonnes évitées ?",
      "Compare le coût de dépolluer une tonne de plus au dommage qu’elle évite. Dans le cours, les deux valent 6 € à la quatrième tonne évitée. Sur 10 tonnes initiales, il reste alors 6 tonnes rejetées."
    ],
    [
      "4.4  La concurrence fiscale",
      "state",
      "Pourquoi une taxe sur le capital peut-elle faire bouger son assiette ?",
      "Dans une petite économie ouverte, le capital peut chercher ailleurs un meilleur rendement net. La quantité installée dans le pays peut diminuer, ce qui modifie les recettes et la production."
    ],
    [
      "Deux cimenteries : répartir un même effort de dépollution",
      "producer",
      "Pourquoi deux cimenteries échangent-elles des permis alors que le plafond reste à 800 ?",
      "Le coût d’éviter une émission supplémentaire diffère entre elles. Celle qui dépollue à moindre coût peut vendre des permis. Dans l’exemple, 150 droits changent de main au prix de 27, pour le même plafond total."
    ],
    [
      "Pollution : lire un axe dans les deux sens",
      "producer",
      "Comment savoir si aller vers la droite signifie polluer ou dépolluer davantage ?",
      "Lis le nom de l’axe. Les émissions restantes augmentent quand la pollution augmente. Les émissions évitées augmentent quand l’effort de dépollution augmente."
    ],
    [
      "A. En abscisse : émissions restantes",
      "producer",
      "Je vois 550 émissions restantes. Combien en ai-je évité ?",
      "Sans dépollution, tu en aurais émis 1 000. Tu en as donc évité 450. Sur cet axe, dépolluer davantage revient à aller vers la gauche."
    ],
    [
      "B. En abscisse : émissions évitées",
      "producer",
      "Le second dessin indique 450 émissions évitées. La situation a-t-elle changé ?",
      "C’est le même effort. En ajoutant les 450 émissions évitées aux 550 restantes, tu retrouves les 1 000 émissions de départ."
    ],
    [
      "À toi de prédire",
      "producer",
      "Si le prix de la pollution augmente, dans quel sens me déplacer ?",
      "Tu as intérêt à éviter davantage d’émissions. Le point va vers la droite sur l’axe des émissions évitées et vers la gauche sur celui des émissions restantes."
    ],
    [
      "Capital : pourquoi la base se déplace",
      "state",
      "Je passe d’une taxe de 1 à 2 par unité de capital. Que comparer ?",
      "Observe le nombre d’unités qui restent dans le pays. La recette est le produit du prélèvement unitaire et de cette nouvelle base."
    ],
    [
      "A. Capital fixe en économie fermée",
      "producer",
      "En économie fermée, les 100 unités de capital restent en place. Quel effet ?",
      "Dans cet exemple à capital fixe, doubler la taxe double les recettes, de 100 à 200. La quantité de capital employée reste de 100 unités."
    ],
    [
      "B. Capital mobile en petite économie ouverte",
      "producer",
      "En économie ouverte, seules 70 unités de capital restent. Quelle recette ?",
      "La nouvelle recette vaut 2 × 70 = 140. Elle augmente par rapport à 100, mais la mobilité du capital limite cette hausse."
    ],
    [
      "À toi de prédire",
      "state",
      "Si je double la taxe, les recettes augmentent-elles toujours ?",
      "Avec une base initiale de 100, il faut en garder plus de 50 pour dépasser la recette initiale. À 50, tu obtiens exactement 100 ; en dessous, la recette diminue."
    ]
  ],
  [
    [
      "5.1  Que finance une dépense publique ?",
      "consumer",
      "Que change une dépense pour l’éducation ?",
      "Construire une école crée un équipement. Verser une bourse augmente le revenu disponible de l’étudiant. Pour évaluer l’effet, distingue les moyens, le service rendu et les apprentissages obtenus par rapport à la situation sans dépense."
    ],
    [
      "5.2  Comment le budget stabilise-t-il l’activité ?",
      "state",
      "En récession, pourquoi mon déficit peut-il augmenter sans nouveau vote ?",
      "Les recettes fiscales diminuent et certaines prestations augmentent automatiquement. Ces stabilisateurs amortissent la perte de revenu. Décider de rénover des écoles est une relance discrétionnaire ; son effet dépend notamment de l’épargne et des importations."
    ],
    [
      "5.3  Déficit et dette : quelle différence ?",
      "consumer",
      "Le déficit et la dette désignent-ils tous les deux ce que doit l’État ?",
      "Le déficit mesure l’écart entre dépenses et recettes pendant une période. La dette est un stock à une date donnée. Même si la dette augmente en euros, son poids dans le PIB peut diminuer si le PIB nominal croît plus vite."
    ]
  ]
];
