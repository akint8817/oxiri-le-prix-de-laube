"use strict";
/* ---------------- DATA ----------------
   Remplace ce bloc par le contenu réel de ton jeu.
   Chaque entrée: id, catégorie, nom, court résumé, image-couleur (accent), infos, description.
*/
const ENTRIES_BASE = [
    { id: 'alice-alfreya', cat: 'personnages', name: 'Alice Alfreya', tagline: 'Hybride de rang A', rarity: 'rare', faction: 'halcyon', squad: 'oracle',
        image: 'assets/characters/alice-alfreya.jpg',
        quote: "« Ça ? Ce n'était rien, je suis capable de faire beaucoup mieux vous savez. »",
        summary: "Jeune hybride de rang A, fraîchement augmentée, qui met sa vie en jeu sur le terrain au service de Halcyon tout en doutant des véritables intentions de son supérieur.",
        info: { "Rang": "Fraîchement augmentée — Rang A", "Gène d'Oxiri lié": "Kitzo", "Capacité": "Matérialisation", "Faction": "Halcyon" },
        body: ["Alice est une jeune hybride de rang A. Malgré son jeune âge, elle a déjà fait ses preuves sur le terrain en risquant sa vie pour sauver son monde. Elle est consciente qu'elle a été créée comme une arme pour Halcyon et vit en tant que telle, faisant tout son possible pour mener à bien la mission qui lui a été confiée. Elle est un élément très fiable, sur et en dehors du champ de bataille.",
            "Malgré les nombreux obstacles qui se sont mis sur sa route depuis sa création, elle n'a jamais cessé d'avancer. Cependant, malgré son sérieux et son application dans la guerre dans laquelle elle est impliquée, de nombreux doutes subsistent en elle quant aux véritables intentions de son supérieur. Alice se demande si Halcyon cherche réellement à sauver le monde ou s'il poursuit un autre objectif caché.",
            "Cette incertitude la trouble et la pousse à remettre en question son rôle dans cette guerre. Malgré tout, Alice continue à se battre avec détermination pour protéger les innocents et vaincre les ennemis de son monde."],
        story: ["Exemple de chapitre — remplace ce texte par le véritable chapitre 1 dans le champ « story » de cette entrée.",
            "La pluie tombait sur les toits de verre du complexe Halcyon lorsqu'Alice ouvrit les yeux pour la première fois depuis son augmentation. Autour d'elle, les techniciens s'affairaient sans un mot, comme si sa réussite n'était qu'une ligne de plus dans un rapport.",
            "Elle ne se souvenait pas d'avoir eu peur. Seulement de ce vide étrange, cette sensation d'être devenue quelque chose de neuf — ni tout à fait elle-même, ni tout à fait une arme. Ce sentiment ne l'a plus jamais quittée depuis."] },
    { id: 'rook-halvenn', cat: 'personnages', name: 'Rook Halvenn', tagline: 'Hybride de rang C', rarity: 'common', faction: 'halcyon',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Halcyon.",
        info: { "Rang": "Rang C", "Faction": "Halcyon" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'nyx-sorel', cat: 'personnages', name: 'Nyx Sorel', tagline: 'Hybride de rang B', rarity: 'common', faction: 'halcyon',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Halcyon.",
        info: { "Rang": "Rang B", "Faction": "Halcyon" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'vesper-kaine', cat: 'personnages', name: 'Vesper Kaine', tagline: 'Hybride de rang B', rarity: 'common', faction: 'halcyon',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Halcyon.",
        info: { "Rang": "Rang B", "Faction": "Halcyon" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'thorne-adell', cat: 'personnages', name: 'Thorne Adell', tagline: 'Hybride de rang A', rarity: 'rare', faction: 'halcyon',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Halcyon.",
        info: { "Rang": "Rang A", "Faction": "Halcyon" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'mira-solenne', cat: 'personnages', name: 'Mira Solenne', tagline: 'Hybride de rang C', rarity: 'common', faction: 'halcyon',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Halcyon.",
        info: { "Rang": "Rang C", "Faction": "Halcyon" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'valen-korr', cat: 'personnages', name: 'Valen Korr', tagline: 'Général déchu', rarity: 'rare', faction: 'bannis', region: 'hauteterres',
        summary: "Ancien commandant de la garde royale, aujourd'hui hors-la-loi après la chute de la citadelle.",
        info: { "Rôle": "PNJ allié", "Région": "Hauteterres", "Statut": "Vivant", "Faction": "Les Bannis" },
        body: ["Valen Korr était autrefois le plus jeune général jamais nommé à la tête de la garde royale. Après la trahison du conseil, il a choisi l'exil plutôt que la soumission.",
            "Il apparaît pour la première fois au chapitre 2, dans les ruines de l'ancienne citadelle, où il propose son aide au joueur en échange d'une faveur future."] },
    { id: 'garrick-voss', cat: 'personnages', name: 'Garrick Voss', tagline: 'Soldat en exil', rarity: 'common', faction: 'bannis',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Les Bannis.",
        info: { "Rôle": "PNJ allié", "Faction": "Les Bannis" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'isolde-marrow', cat: 'personnages', name: 'Isolde Marrow', tagline: 'Éclaireuse bannie', rarity: 'common', faction: 'bannis',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Les Bannis.",
        info: { "Rôle": "PNJ allié", "Faction": "Les Bannis" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'sylwen', cat: 'personnages', name: 'Sylwen', tagline: "Marchande d'ombres", rarity: 'common', faction: 'errants', region: 'marais-bas',
        summary: "Tient une échoppe itinérante qui n'apparaît qu'au crépuscule.",
        info: { "Rôle": "Marchande", "Région": "Variable", "Statut": "Vivant", "Faction": "Les Errants" },
        body: ["Sylwen vend des objets rares que l'on ne trouve nulle part ailleurs, mais son échoppe ne se matérialise qu'entre le coucher et le lever du soleil.",
            "Certains joueurs rapportent qu'elle se souvient des choix passés, modifiant ses prix en conséquence."] },
    { id: 'fenn-adair', cat: 'personnages', name: 'Fenn Adair', tagline: 'Éclaireur nomade', rarity: 'common', faction: 'errants',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Les Errants.",
        info: { "Rôle": "PNJ neutre", "Faction": "Les Errants" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'kaelen-thorr', cat: 'personnages', name: 'Kaelen Thorr', tagline: 'Archiviste du Conclave', rarity: 'rare', faction: 'conclave', region: 'hauteterres',
        summary: "Gardien des savoirs anciens, il protège les ruines des Hauteterres contre les pillards comme contre l'oubli.",
        info: { "Rôle": "PNJ allié", "Région": "Hauteterres", "Statut": "Vivant", "Faction": "Conclave Ivoire" },
        body: ["Kaelen Thorr a consacré sa vie au Conclave Ivoire, un ordre voué à préserver la mémoire de l'âge d'avant la chute.",
            "Il se méfie profondément de la technologie de la Direction Aurore, qu'il considère comme une seconde catastrophe en préparation."] },
    { id: 'petra-aldric', cat: 'personnages', name: 'Petra Aldric', tagline: 'Gardienne des archives', rarity: 'common', faction: 'conclave',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Conclave Ivoire.",
        info: { "Rôle": "PNJ allié", "Faction": "Conclave Ivoire" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'iris-vex', cat: 'personnages', name: 'Iris Vex', tagline: 'Agente de terrain', rarity: 'rare', faction: 'aurora', region: 'cote-ecarlate',
        summary: "Envoyée par la Direction Aurore pour cartographier les ruines à l'aide de drones et de reliques technologiques.",
        info: { "Rôle": "PNJ neutre", "Région": "Côte Écarlate", "Statut": "Vivant", "Faction": "Direction Aurore" },
        body: ["Iris Vex incarne le présent technologique du monde : équipée d'implants et de drones, elle étudie scientifiquement ce que le Conclave considère comme sacré.",
            "Sa relation avec le joueur évolue selon que celui-ci favorise le progrès de la Direction Aurore ou les traditions des Errants et du Conclave."] },
    { id: 'kess-ryn', cat: 'personnages', name: 'Kess Ryn', tagline: 'Ingénieure de terrain', rarity: 'common', faction: 'aurora',
        summary: "Exemple de fiche — remplace ce personnage par un vrai membre de la faction Direction Aurore.",
        info: { "Rôle": "PNJ neutre", "Faction": "Direction Aurore" },
        body: ["Ceci est une fiche d'exemple ajoutée pour démontrer le carrousel 3D avec plusieurs personnages dans une même faction.",
            "Remplace ce texte par la vraie histoire de ton personnage, ou supprime cette entrée dans ENTRIES."] },
    { id: 'sariah-frosleaf', cat: 'personnages', name: 'Sariah Frosleaf', tagline: "Commandant de l'Escadron Oracle", rarity: 'rare', faction: 'halcyon', squad: 'oracle',
        image: 'assets/characters/sariah frosleaf.jpg',
        quote: "« Malgré nos sacrifices, nous gardons la flamme de notre détermination intacte ! »",
        summary: "Général de l'Escadron Oracle, doté d'une force impressionnante et d'une grande intelligence stratégique — l'une des premières réussites du projet d'hybridation.",
        info: { "Rang hybride": "S", "Grade": "Commandant de l'Escadron Oracle", "Gène d'Oxiri lié": "Apoleia", "Capacité": "[Accès réservé aux hauts gradés]" },
        body: ["Le général de l'Escadron Oracle est une figure imposante et charismatique, dotée d'une force impressionnante et d'une grande intelligence stratégique. Elle a été l'une des premières réussites du projet d'hybridation, car son code génétique était étrangement compatible avec les gènes d'Oxiri.",
            "Sous son apparence stricte et juste, elle dirige l'escadron avec une main de maître depuis sa création. Elle n'est pas intéressée par la gloire ou le renom, mais plutôt motivée par un désir ardent d'annihiler Oxiri une bonne fois pour toutes. Elle a la totale confiance de ses supérieurs, ce qui témoigne de son engagement et de sa loyauté envers sa mission.",
            "Cependant, malgré sa puissance et son influence, il y a peu d'informations disponibles sur son passé. Les seules choses connues vont jusqu'à sa transformation en hybride. Il existe même une rumeur selon laquelle elle aurait été impliquée dans un événement grave par le passé, mais cela reste à confirmer."] },
    { id: 'edrick', cat: 'personnages', name: 'Edrick', tagline: 'Le Dernier', rarity: 'common', faction: 'halcyon', squad: 'oracle',
        image: 'assets/characters/Edrick.jpg', imagePos: 'center 35%',
        quote: "« Vous pouvez y arriver, tous, j'y crois... »",
        summary: "Considéré comme faible par ses pairs hors du groupe Oracle, il cache pourtant son jeu mieux que quiconque dans l'organisation — et reste extrêmement respecté.",
        info: { "Rang hybride": "D", "Grade": "Bras droit de l'Escadron Oracle", "Gène d'Oxiri lié": "[//////]", "Capacité": "[//////]" },
        body: ["L'histoire d'Edrick ne sera jamais racontée. Bien que considéré très faible par ses pairs hors du groupe Oracle, il est la personne qui cache le mieux son jeu de toute l'organisation. Il reste pourtant extrêmement respecté, par son simple comportement très sympathique et inflexible en toute circonstance.",
            "D'aucuns diraient qu'il est celui qui a permis à Ord'jaris de devenir ce qu'elle est maintenant et que leur étroite relation lui a permis de devenir son bras droit. Tout le reste concernant Edrick est inconnu ; énormément de rumeurs circulent à son sujet qui, malgré le fait qu'elles aient été démenties plusieurs fois, restent dans la bouche des plus sceptiques.",
            "Il n'empêche pas l'homme de faire de son mieux pour encourager les troupes et faire sortir le meilleur d'eux-mêmes, ayant démontré de fins talents pour la psychologie, l'écoute et la manipulation."] },
    { id: 'professeur', cat: 'personnages', name: 'Professeur', tagline: 'Chercheur en chef de Halcyon', rarity: 'rare', faction: 'halcyon',
        image: 'assets/characters/Professeur.jpg',
        quote: "« Si vous continuez à me gêner, je ferai en sorte que vous ne puissiez plus jamais le faire... »",
        summary: "L'un des hommes à l'origine du projet d'hybridation, doté d'un savoir extraordinaire — mais dont l'identité et le passé restent presque entièrement inconnus.",
        info: { "Rang": "Chercheur en chef de Halcyon", "Gène d'Oxiri lié": "Aucune information à ce sujet", "Capacité": "??" },
        body: ["Cet éminent scientifique est l'un des hommes à l'origine du projet d'hybridation, doté d'un savoir extraordinaire et à l'origine des plus grandes créations de Halcyon. Malheureusement, peu d'informations sont disponibles sur lui. On ignore pourquoi il a rejoint Halcyon, à quoi il ressemble ou d'où il vient.",
            "Il parle très peu, voire jamais de lui-même, mais se concentre uniquement sur son travail. Tout ce que l'on sait, c'est qu'il a rejoint l'organisation dès sa création et que la recherche sur Oxiri semble être sa principale préoccupation.",
            "Sa présence est souvent ressentie comme intimidante, car il exige un niveau d'excellence extrême de la part de ses collègues scientifiques, et ses méthodes peuvent sembler controversées pour certains. Mais il est incontestable que ses contributions à la recherche d'Halcyon ont permis de faire progresser la compréhension de l'Oxiri et ont ouvert la voie à de nouvelles avancées scientifiques."] },
    { id: 'lame-du-crepuscule', cat: 'objets', name: 'Lame du Crépuscule', tagline: 'Épée légendaire', rarity: 'rare',
        summary: "Une lame qui s'assombrit à mesure que son porteur accumule les victoires.",
        info: { "Type": "Arme — Épée", "Dégâts": "48-62", "Rareté": "Légendaire", "Obtention": "Quête « Le dernier serment »" },
        body: ["Forgée dans le cœur d'une étoile éteinte, cette lame absorbe une partie de l'énergie de ses adversaires vaincus.",
            "Son bonus passif augmente les dégâts critiques de 12% mais réduit la régénération de vie de 5%."] },
    { id: 'fiole-de-brume', cat: 'objets', name: 'Fiole de Brume', tagline: 'Consommable', rarity: 'common',
        summary: "Rend le porteur invisible pendant quelques secondes.",
        info: { "Type": "Consommable", "Effet": "Invisibilité (6s)", "Rareté": "Commune", "Obtention": "Achat / Loot" },
        body: ["Un classique pour les approches furtives. Se combine bien avec les compétences de type Assassin.",
            "Le temps de recharge après usage est de 45 secondes."] },
    { id: 'hybrides', cat: 'hybrides', name: 'Les Hybrides', tagline: "Ce qu'ils sont, comment ils sont créés", rarity: 'rare',
        summary: "Qui sont les hybrides, comment ils sont créés et ce qu'ils deviennent.",
        info: {},
        body: ["Cette page explique ce que sont les hybrides. Texte à rédiger : active « Mise en page » puis modifie ce bloc.",
            "# Qu'est-ce qu'un hybride ?", "À rédiger.",
            "# Comment sont-ils créés ?", "À rédiger.",
            "# Les rangs", "À rédiger.",
            "# Le gène d'Oxiri", "À rédiger."] },
];
const ENTRIES = ENTRIES_BASE.map(e => ({ ...e }));
/* ---------------- ARCHIVES HALCYON — ARTEFACTS OXIRIENS (dossiers secrets des armes) ---------------- */
const WEAPONS = [
    { id: 'jugement-equinoxe', dossier: '001', name: "Jugement de l'Équinoxe", danger: 'Extrême', status: 'PERDU',
        image: "assets/arme/Le Jugement de l'Équinoxe.jpg",
        info: { 'Type': 'Artefact de symbiose spirituelle', 'Classification': 'Oxirien — Classe Inconnue', 'Dangerosité': 'Extrême',
            'Compatibilité humaine': 'Très faible', 'Dernière apparition connue': 'Inconnue', 'Statut': 'PERDU' },
        sections: [
            { heading: 'Description', paragraphs: [
                    { text: "Le Jugement de l'Équinoxe est l'un des artefacts les plus mystérieux jamais recensés." },
                    { text: "Contrairement aux armes Oxiriennes traditionnelles, il ne semble pas avoir été conçu pour canaliser directement l'énergie d'Oxiri." },
                    { text: "Son fonctionnement repose sur un principe différent : la séparation et la matérialisation de l'âme." },
                    { text: "L'utilisateur est capable de faire apparaître une entité correspondant à une partie de sa propre conscience." },
                    { text: "Cette entité peut prendre une forme physique et agir indépendamment de son hôte." },
                    { text: "Les anciens textes décrivent cette manifestation comme :" },
                    { quote: "L'autre moitié de celui qui porte le Jugement." },
                ] },
            { heading: 'Fonctionnement', paragraphs: [
                    { text: "Lors de l'activation, l'artefact établit une connexion avec l'âme de son porteur. Une seconde entité apparaît alors. Cette entité possède :" },
                    { list: ["les souvenirs de son hôte", "ses émotions", "certaines de ses capacités", "ses peurs", "ses désirs",
                            "mais également les parties de sa personnalité que l'utilisateur cherche généralement à dissimuler"] },
                    { text: "Plus la synchronisation augmente, plus l'entité devient autonome." },
                    { text: "À un niveau de synchronisation suffisamment élevé, l'utilisateur et l'esprit peuvent combattre comme s'ils ne formaient qu'un seul être." },
                ] },
            { heading: 'Contrecoup', paragraphs: [
                    { text: "La symbiose n'est pas sans conséquence. L'utilisation prolongée provoque une diminution progressive de la séparation entre les deux consciences." },
                    { text: "Au début, l'utilisateur entend simplement une seconde voix. Puis l'esprit peut parler sans être invoqué. Il peut influencer les émotions du porteur. Il peut contester ses décisions." },
                    { text: "Dans les cas extrêmes, la distinction entre les deux personnalités devient impossible. Le stade final est appelé :" },
                    { quote: 'Inversion' },
                    { text: "L'esprit cesse d'être une extension de l'utilisateur. L'utilisateur devient l'extension de l'esprit." },
                ] },
            { heading: 'Théorie Halcyon', paragraphs: [
                    { text: "Certains chercheurs pensent que l'esprit invoqué n'est pas réellement une partie de l'âme. Il pourrait s'agir d'une entité d'Oxiri utilisant l'âme humaine comme modèle." },
                    { text: "Cette théorie reste officiellement rejetée." },
                ] },
            { heading: 'Fragment historique', paragraphs: [
                    { text: "Un texte vieux de plusieurs millénaires décrit :" },
                    { quote: "Celui qui cherche son véritable visage devra accepter de regarder ce qu'il refuse de voir." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Une expérience menée sur un sujet hybride aurait permis d'obtenir un résultat impossible." },
                { text: "L'esprit invoqué ne ressemblait pas au sujet. Il ressemblait à une personne morte depuis plusieurs siècles." },
                { text: "L'expérience fut immédiatement interrompue. Tous les rapports concernant le sujet ont été supprimés." },
            ] } },
    { id: 'lamentation-morts', dossier: '002', name: 'La Lamentation des Morts', danger: 'Catastrophique', status: 'PERDUE',
        image: 'assets/arme/La Lamentation des Morts.jpg',
        info: { 'Type': 'Arme spirituelle', 'Classification': 'Oxirien — Classe Nécrotique', 'Dangerosité': 'Catastrophique',
            'Compatibilité humaine': 'Variable', 'Dernière localisation': 'Inconnue', 'Statut': 'PERDUE' },
        sections: [
            { heading: 'Description', paragraphs: [
                    { text: "La Lamentation des Morts est une arme dont l'origine remonte aux guerres de la première Éruption." },
                    { text: "Son créateur aurait cherché à empêcher les victimes de la guerre de disparaître dans l'oubli. Il utilisa les âmes des morts pour forger l'arme." },
                    { text: "Le résultat fut une arme capable de manipuler les résidus spirituels laissés par les êtres décédés." },
                    { text: "La Lamentation ne contrôle donc pas simplement les morts." },
                    { quote: 'Elle les entend.' },
                ] },
            { heading: 'Capacités', paragraphs: [
                    { text: "L'arme permet à son utilisateur de manipuler les ombres des personnes mortes. Les manifestations peuvent prendre différentes formes :" },
                    { list: ['silhouettes', 'mains spectrales', 'soldats morts', 'souvenirs matérialisés', 'fragments de conscience'] },
                    { text: "Plus une bataille provoque de morts à proximité, plus l'arme devient puissante." },
                    { text: "Elle peut également absorber temporairement les derniers souvenirs d'une personne décédée." },
                ] },
            { heading: 'Contrecoup', paragraphs: [
                    { text: "Chaque âme absorbée laisse une trace dans l'esprit de l'utilisateur." },
                    { list: ['Une voix.', 'Une émotion.', 'Un souvenir.', 'Une peur.'] },
                    { text: "Au début, ces voix sont faibles. Après plusieurs utilisations, elles deviennent permanentes." },
                    { text: "Le porteur commence à entendre des centaines de personnes parler simultanément." },
                    { text: "À un stade avancé, les morts peuvent commenter les actions de l'utilisateur. Certains anciens porteurs auraient même affirmé que les morts leur demandaient :" },
                    { quote: 'Pourquoi nous as-tu tués ?' },
                    { text: "Même lorsque le porteur n'était pas responsable de leur mort." },
                ] },
            { heading: 'Danger psychologique', paragraphs: [
                    { text: "La Lamentation ne rend pas nécessairement fou. Elle crée quelque chose de plus dangereux : elle détruit progressivement la frontière entre la mémoire des morts et celle du vivant." },
                    { text: "Certains utilisateurs finissent par croire qu'ils sont eux-mêmes plusieurs personnes." },
                ] },
            { heading: 'Histoire', paragraphs: [
                    { text: "Une légende affirme que le premier porteur utilisa l'arme pour sauver une ville entière. Il invoqua les soldats morts durant la bataille précédente. Une armée de milliers de spectres combattit à ses côtés. La ville fut sauvée." },
                    { text: "Mais le lendemain matin, le porteur aurait demandé :" },
                    { quote: 'Pourquoi suis-je encore vivant ?' },
                    { text: "Il mourut trois jours plus tard." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Les analyses modernes ont révélé une anomalie." },
                { text: "Les âmes contenues dans l'arme ne semblent pas complètement humaines. Une partie de leur énergie possède les mêmes caractéristiques que celle d'Oxiri." },
            ] } },
    { id: 'serment-helix', dossier: '003', name: 'Le Serment de Helix', danger: 'Catastrophique', status: 'PERDU',
        image: 'assets/arme/Le Serment de Helix.jpg',
        info: { 'Type': 'Arme dimensionnelle', 'Classification': 'Oxirien — Classe Zéro', 'Dangerosité': 'Catastrophique',
            'Compatibilité humaine': 'Inconnue', 'Statut': 'PERDU', 'Localisation supposée': 'Zone Zéro' },
        sections: [
            { heading: 'Description', paragraphs: [
                    { text: "Le Serment de Helix est une arme créée à partir d'un alliage extrêmement rare. Son matériau principal provient des cellules de la Deuxième Entropy." },
                    { text: "Il possède une propriété unique :" },
                    { quote: 'il peut trancher la réalité.' },
                    { text: "Une blessure causée par Helix n'est pas simplement une blessure physique. L'arme peut couper :" },
                    { list: ['la matière', 'l’énergie', 'la magie', 'les barrières dimensionnelles', 'les connexions spirituelles', 'et, dans certains cas, l’espace lui-même'] },
                ] },
            { heading: 'La Zone Zéro', paragraphs: [
                    { text: "Helix permet d'ouvrir des passages vers une dimension appelée :" },
                    { quote: 'Zone Zéro' },
                    { text: "Les informations concernant cette zone sont extrêmement limitées. Les objets qui y sont envoyés ne réapparaissent jamais." },
                    { text: "Certaines théories affirment qu'ils sont détruits. D'autres affirment qu'ils continuent d'exister dans un espace où les lois physiques n'ont plus de sens." },
                ] },
            { heading: 'Le Réceptacle', paragraphs: [
                    { text: "L'arme contient encore une partie de la conscience de la Deuxième Entropy." },
                    { text: "Cette conscience semble attendre. Elle cherche constamment un corps capable de l'accueillir." },
                    { text: "Plus le porteur utilise Helix, plus la présence de l'Entropy devient forte. Elle peut alors :" },
                    { list: ['communiquer', 'influencer les rêves', 'modifier certaines perceptions', 'provoquer des hallucinations', 'tenter de prendre le contrôle du corps'] },
                ] },
            { heading: 'Contrecoup', paragraphs: [
                    { text: "Le principal danger de Helix n'est pas la destruction physique." },
                    { quote: 'C’est la possession.' },
                    { text: "Le porteur peut progressivement perdre le contrôle de son propre corps. Dans les cas extrêmes :" },
                    { quote: 'Manifestation Helix' },
                    { text: "Le corps devient temporairement un réceptacle pour la Deuxième Entropy." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Une archive récupérée dans un laboratoire abandonné mentionne :" },
                { quote: "Helix n'est pas une prison." },
                { text: "La phrase suivante a été détruite." },
            ] } },
    { id: 'souvenir-passe', dossier: '004', name: 'Souvenir du Passé', danger: 'Très élevée', status: 'PERDU',
        image: 'assets/arme/souvenir du passé.jpg',
        info: { 'Type': 'Arme temporelle', 'Classification': 'Oxirien — Classe Temporelle', 'Dangerosité': 'Très élevée', 'Statut': 'PERDU' },
        sections: [
            { heading: 'Description', paragraphs: [
                    { text: "Souvenir du Passé est une arme composée d'un matériau cristallin inconnu." },
                    { text: "Elle utilise des projectiles capables de suspendre temporairement ce qu'ils touchent dans un état situé hors du cours normal du temps." },
                    { text: "Une cible touchée peut être figée :" },
                    { list: ['physiquement', 'magiquement', 'émotionnellement', 'et temporellement'] },
                ] },
            { heading: 'Propriété principale', paragraphs: [
                    { text: "L'arme permet également à son porteur de conserver parfaitement ses souvenirs." },
                    { list: ['Aucune maladie.', 'Aucun traumatisme.', 'Aucune altération mentale.'] },
                    { text: "Aucun passage du temps ne peut naturellement effacer ce qui a été mémorisé." },
                ] },
            { heading: 'Le Prix', paragraphs: [
                    { text: "Cela semble être un avantage." },
                    { quote: 'C’est tout le contraire.' },
                    { text: "Le cerveau humain est conçu pour oublier. Oublier permet de vivre." },
                    { text: "Le porteur de Souvenir du Passé ne peut plus réellement oublier." },
                    { list: ['Chaque douleur reste intacte.', 'Chaque décès reste présent.', 'Chaque erreur est constamment accessible.', 'Chaque traumatisme peut être revécu avec la même intensité.'] },
                ] },
            { heading: 'Danger psychologique', paragraphs: [
                    { text: "Les anciens porteurs finissaient par vivre dans le passé. Certains refusaient de prendre de nouvelles décisions. Ils préféraient revivre leurs souvenirs." },
                    { text: "D'autres cherchaient à utiliser l'arme pour figer des personnes importantes pour eux." },
                ] },
            { heading: 'Utilisation historique', paragraphs: [
                    { text: "Une ancienne porteuse aurait utilisé l'arme pour sauver son enfant. Elle le figea dans le temps afin qu'il ne meure jamais." },
                    { text: "Le problème est qu'elle ne pouvait plus accepter de le libérer. Elle conserva ainsi son enfant pendant plusieurs siècles." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Une hypothèse suggère que Souvenir du Passé n'a jamais été créé pour préserver les souvenirs." },
                { text: "Il aurait été créé pour préserver quelque chose qu'Oxiri voulait empêcher l'humanité d'oublier." },
            ] } },
    { id: 'jumeaux-eden', dossier: '005', name: "Jumeaux d'Éden", danger: 'Extrême', status: 'DISPARUS',
        image: "assets/arme/jumeau d'eden.jpg",
        info: { 'Type': 'Arme double', 'Classification': 'Oxirien — Classe Équilibre', 'Dangerosité': 'Extrême',
            'Nombre de porteurs connus': '2', 'Statut': 'DISPARUS' },
        sections: [
            { heading: 'Description', paragraphs: [
                    { text: "Les Jumeaux d'Éden sont deux lames qui ne peuvent être séparées." },
                    { text: "La première représente l'ombre. La seconde représente la lumière." },
                    { text: "Contrairement à la plupart des artefacts Oxiriens, leur fonctionnement repose entièrement sur leur utilisation simultanée." },
                ] },
            { heading: "Lame de l'ombre", paragraphs: [
                    { text: "Elle absorbe la lumière et crée une zone de ténèbres absolues. Cette obscurité peut dissimuler :" },
                    { list: ['les corps', 'la magie', 'les sons', 'les présences spirituelles'] },
                    { text: "Mais elle possède une capacité plus dangereuse : elle peut cacher temporairement certaines vérités." },
                ] },
            { heading: 'Lame de la lumière', paragraphs: [
                    { text: "Elle révèle ce qui est caché. Elle peut détecter :" },
                    { list: ['les illusions', 'les mensonges', 'les blessures', 'les souvenirs', "les traces d'Oxiri"] },
                    { text: "Mais révéler une vérité ne signifie pas nécessairement qu'elle est supportable." },
                ] },
            { heading: 'Leur véritable pouvoir', paragraphs: [
                    { text: "Lorsque les deux lames sont utilisées ensemble, elles peuvent créer un phénomène appelé :" },
                    { quote: 'Éden' },
                    { text: "Pendant quelques secondes, la lumière et les ténèbres atteignent un équilibre parfait. Le monde environnant est alors révélé tel qu'il est réellement." },
                    { list: ['Sans illusion.', 'Sans magie.', 'Sans mensonge.'] },
                ] },
            { heading: 'Contrecoup', paragraphs: [
                    { text: "Le porteur doit constamment accepter deux visions opposées." },
                    { text: "S'il privilégie la lumière, il devient incapable d'accepter le mensonge ou l'imperfection. S'il privilégie l'ombre, il devient progressivement incapable d'accepter la vérité." },
                    { text: "La maîtrise exige donc une stabilité psychologique exceptionnelle." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Les deux lames auraient autrefois appartenu à deux frères." },
                { text: "L'un devint défenseur d'Oxiri. L'autre devint son adversaire." },
                { text: "Les deux auraient disparu le même jour." },
            ] } },
    { id: 'division-astrale', dossier: '006', name: 'Division Astrale', danger: 'INCONNUE', status: 'INCONNU',
        image: 'assets/arme/division astrale.jpg',
        info: { 'Type': 'INCONNU', 'Classification': 'OXIRIEN — DONNÉES CORROMPUES', 'Dangerosité': 'INCONNUE', 'Origine': 'INCONNUE', 'Statut': 'INCONNU' },
        sections: [
            { heading: 'Avertissement', paragraphs: [
                    { text: "LES DONNÉES DE CE DOSSIER PRÉSENTENT DES INCOHÉRENCES." },
                    { text: "Plusieurs copies du même document produisent des descriptions différentes de l'artefact." },
                ] },
            { heading: 'Descriptions contradictoires', paragraphs: [
                    { quote: '01 — Arme capable de traverser les distances séparant les étoiles.' },
                    { quote: '02 — Clé permettant d’ouvrir les frontières entre les dimensions.' },
                    { quote: '03 — Objet destiné à couper les liens entre les êtres vivants.' },
                    { quote: "04 — Ce n'est pas une arme." },
                ] },
            { heading: 'Particularité', paragraphs: [
                    { text: "Aucune photographie de Division Astrale ne correspond parfaitement aux autres." },
                    { text: "Certains rapports décrivent une lame. D'autres un arc. D'autres encore une arme qui ne possède aucune forme physique." },
                ] },
            { heading: 'Danger', paragraphs: [
                    { text: "Les individus ayant affirmé avoir utilisé Division Astrale ont tous fourni des témoignages différents." },
                    { text: "Certains affirment avoir vu des étoiles. D'autres affirment avoir vu leur propre mort. Certains parlent d'une ville inconnue." },
                    { text: "Un seul témoignage est considéré comme cohérent :" },
                    { quote: "J'ai vu Oxiri avant qu'il ne devienne Oxiri." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Une analyse des données corrompues fait apparaître une phrase répétée :" },
                { quote: 'Ce qui est divisé ne peut plus être réuni.' },
                { text: 'Puis :' },
                { quote: 'Ce qui a été réuni ne devrait jamais être divisé.' },
                { text: 'Origine inconnue.' },
            ] } },
    { id: 'armure-exusial', dossier: '007', name: "Armure d'Exusial", danger: 'Catastrophique', status: 'ACTIVE',
        info: { 'Type': 'Armure de combat', 'Classification': 'Technologie Halcyon / Oxirienne', 'Dangerosité': 'Catastrophique',
            'Compatible': 'Hybrides uniquement', 'Statut': 'ACTIVE', 'Propriété': 'HALCYON' },
        sections: [
            { heading: 'Description', paragraphs: [
                    { text: "Contrairement aux autres artefacts Oxiriens, l'Armure d'Exusial n'est pas une relique ancienne." },
                    { text: "Elle est une création moderne. Elle représente le résultat de plusieurs décennies de recherches menées par Halcyon sur les Entropy." },
                    { text: "Son noyau central contient un fragment du noyau de la Troisième Entropy." },
                ] },
            { heading: 'Fonctionnement', paragraphs: [
                    { text: "Lorsqu'elle est activée, l'armure injecte directement l'énergie d'Entropy dans le corps de son porteur." },
                    { text: "Les capacités physiques sont considérablement augmentées. Le porteur obtient :" },
                    { list: ['une force surhumaine', 'une vitesse accrue', 'une résistance extrême', 'une régénération accélérée', 'une capacité de manipulation d’énergie Oxirienne'] },
                    { text: "L'armure peut également générer une forme avancée appelée :" },
                    { quote: 'EXUSIAL — OVERDRIVE' },
                ] },
            { heading: 'Problème', paragraphs: [
                    { text: "Les cellules humaines ne sont pas conçues pour supporter cette quantité d'énergie. Le corps commence progressivement à se transformer." },
                    { list: ['Les cellules humaines sont remplacées.', 'La peau change.', 'Les organes se dégradent.', 'La structure osseuse se modifie.', "Le système nerveux devient compatible avec l'énergie d'Oxiri."] },
                ] },
            { heading: 'Stade final', paragraphs: [
                    { text: "Si l'utilisateur dépasse la limite critique, il entre dans un état appelé :" },
                    { quote: 'Entropisation' },
                    { text: "L'individu ne meurt pas immédiatement. Il devient progressivement quelque chose d'autre. Quelque chose qui n'est plus entièrement humain." },
                ] },
            { heading: 'Protocole Halcyon', paragraphs: [
                    { text: "Les utilisateurs d'Exusial doivent être des hybrides. Même chez eux, le taux de mortalité reste extrêmement élevé." },
                    { text: "Le protocole officiel affirme :" },
                    { quote: "L'intégrité biologique du sujet constitue une variable acceptable au regard de la nécessité militaire." },
                ] },
        ],
        classified: { heading: 'Information classifiée', paragraphs: [
                { text: "Un rapport interne contient une phrase particulièrement inquiétante :" },
                { quote: "L'Armure ne détruit pas le corps de l'utilisateur." },
                { text: 'La phrase suivante :' },
                { quote: 'Elle prépare son corps à autre chose.' },
            ] } },
    { id: 'verite-armes-oxiriennes', dossier: 'FINAL', name: 'La Vérité sur les Armes Oxiriennes', danger: '—', status: 'INTERDIT', restricted: true,
        info: { 'Accès': 'INTERDIT' },
        sections: [
            { heading: 'La vérité', paragraphs: [
                    { text: "Les sept artefacts ne sont pas indépendants." },
                    { text: "Ils possèdent tous une signature énergétique similaire. Cette signature correspond à celle d'Oxiri." },
                    { text: "Mais les recherches récentes démontrent quelque chose d'impossible." },
                    { text: "Les armes ne semblent pas contenir des fragments arrachés à Oxiri." },
                    { quote: 'Elles semblent avoir été données.' },
                    { text: "Quelqu'un — ou quelque chose — aurait volontairement transmis une partie de son essence à l'humanité." },
                    { quote: 'Pourquoi ?' },
                    { text: 'La réponse reste inconnue.' },
                ] },
            { heading: 'Une expérience', paragraphs: [
                    { text: 'Une théorie commence cependant à émerger.' },
                    { text: 'Les armes ne seraient pas des armes.' },
                    { quote: 'Elles seraient des expériences.' },
                    { text: "Oxiri aurait utilisé les humains afin d'observer :" },
                    { list: ['leur rapport à la mort', 'leur rapport à la mémoire', 'leur rapport à la vérité', 'leur rapport à la liberté',
                            'leur rapport à leur propre identité', 'leur capacité à sacrifier leur humanité', "leur capacité à accepter ce qu'ils ne comprennent pas"] },
                    { text: 'Chaque arme représente une question.' },
                    { text: 'Et après mille ans d’observation...' },
                    { text: 'Oxiri serait enfin arrivé à une conclusion.' },
                    { quote: "L'humanité n'a jamais été son ennemie." },
                    { quote: 'Elle était son expérience.' },
                ] },
        ],
        classified: { heading: 'Dernière note', paragraphs: [
                { text: "Document retrouvé dans une archive datant de la première Éruption. Auteur inconnu." },
                { quote: 'Vous appelez cela une guerre.' },
                { quote: 'Nous appelons cela une conversation.' },
                { quote: 'Vous nous tuez.' },
                { quote: 'Nous vous transformons.' },
                { quote: 'Vous nous haïssez.' },
                { quote: 'Nous cherchons seulement à comprendre.' },
                { quote: 'Alors pourquoi tant de morts ?' },
                { quote: 'Parce que vous avez refusé de changer.' },
                { text: 'Fin du document.' },
            ] } },
];
let armesFinalUnlocked = false;
const CATS = {
    personnages: { label: 'Personnages', desc: "Alliés, ennemis, marchands et figures rencontrées au fil de l'aventure." },
    hybrides: { label: 'Hybrides', desc: "Dossiers médicaux des hybrides : rang, gène d'Oxiri, observations et suivi." },
    objets: { label: 'Objets & armes', desc: "Équipements, armes, consommables et reliques trouvables dans le jeu." },
    lieux: { label: 'Lieux', desc: "Régions, villages et zones explorables de la carte." },
    bestiaire: { label: 'Bestiaire', desc: "Créatures et ennemis, du plus commun au plus redoutable." },
};
const ICONS = {
    personnages: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
    hybrides: '<path d="M3 12h4l2-5 3 10 2-5h7"/><path d="M12 21c-6-4-9-7.5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 1.6-.6 3.2-1.8 4.8"/>',
    objets: '<path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>',
    lieux: '<path d="M1 6l7-3 8 3 7-3v15l-7 3-8-3-7 3z"/><line x1="8" y1="3" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="21"/>',
    bestiaire: '<path d="M4 12c0-4 3-7 8-7s8 3 8 7-3 7-8 7-8-3-8-7z"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/>',
};
function iconSvg(cat, size = 20) {
    return `<svg class="card-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${ICONS[cat] || ''}</svg>`;
}
function esc(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
}

function escAttr(s) {
    return esc(s).replace(/"/g, '&quot;');
}
function applyInlineFormatting(escapedText) {
    return escapedText.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
const LOCK_SENTINEL = String.fromCharCode(0) + 'LOCK' + String.fromCharCode(0);
function simpleHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) { h = (Math.imul(31, h) + s.charCodeAt(i)) | 0; }
    return (h >>> 0).toString(36);
}
function encodeLockedBlock(code, innerLines) {
    return LOCK_SENTINEL + code + LOCK_SENTINEL[0] + JSON.stringify(innerLines);
}
function lockedBlockHtml(code, innerLines) {
    const blockId = 'lock-' + Math.random().toString(36).slice(2, 10);
    const innerHtml = renderRichBody(innerLines);
    const hash = simpleHash(code.trim().toLowerCase());
    return `
    <div class="locked-archive" id="${blockId}" data-code-hash="${hash}">
      <div class="locked-archive-head">
        <span class="locked-archive-icon">🔒</span>
        <span class="locked-archive-label">Archive verrouillée</span>
      </div>
      <div class="locked-archive-form">
        <input type="text" class="locked-archive-input" placeholder="Entrer le code d'accès…" onkeydown="if(event.key==='Enter'){ unlockArchive('${blockId}'); }">
        <span class="btn btn-ghost" onclick="unlockArchive('${blockId}')">Déverrouiller</span>
      </div>
      <div class="locked-archive-error"></div>
      <div class="locked-archive-content">${innerHtml}</div>
    </div>
  `;
}
function unlockArchive(blockId) {
    const block = document.getElementById(blockId);
    if (!block) return;
    const input = block.querySelector('.locked-archive-input');
    const errEl = block.querySelector('.locked-archive-error');
    const attempt = (input?.value || '').trim().toLowerCase();
    if (simpleHash(attempt) === block.dataset.codeHash) {
        if (errEl) errEl.textContent = '';
        block.classList.add('unlocking');
        setTimeout(() => {
            block.classList.remove('unlocking');
            block.classList.add('unlocked');
            const chronoBody = block.closest('.chrono-body, .tl-body');
            if (chronoBody && chronoBody.style.maxHeight && chronoBody.style.maxHeight !== '0px') {
                chronoBody.style.maxHeight = chronoBody.scrollHeight + 'px';
            }
        }, 550);
    } else {
        if (errEl) errEl.textContent = 'Code incorrect.';
        block.classList.remove('shake');
        void block.offsetWidth;
        block.classList.add('shake');
    }
}
function tryRenderLockedBlock(raw) {
    if (!raw.startsWith(LOCK_SENTINEL)) return null;
    const rest = raw.slice(LOCK_SENTINEL.length);
    const sepIdx = rest.indexOf(LOCK_SENTINEL[0]);
    if (sepIdx === -1) return null;
    const code = rest.slice(0, sepIdx);
    let innerLines;
    try { innerLines = JSON.parse(rest.slice(sepIdx + 1)); } catch { innerLines = []; }
    return lockedBlockHtml(code, innerLines);
}
function decodeBodyLineForEdit(line) {
    if (!line.startsWith(LOCK_SENTINEL)) return line;
    const rest = line.slice(LOCK_SENTINEL.length);
    const sepIdx = rest.indexOf(LOCK_SENTINEL[0]);
    if (sepIdx === -1) return line;
    const code = rest.slice(0, sepIdx);
    let innerLines;
    try { innerLines = JSON.parse(rest.slice(sepIdx + 1)); } catch { innerLines = []; }
    const innerText = innerLines.map(decodeBodyLineForEdit).join('\n\n');
    return `[${code}]${innerText}]`;
}
function renderRichBody(lines) {
    const out = [];
    let list = [];
    const flushList = () => {
        if (list.length) {
            out.push(`<ul class="dossier-list-block">${list.map(li => `<li>${applyInlineFormatting(esc(li))}</li>`).join('')}</ul>`);
            list = [];
        }
    };
    for (const raw of lines) {
        const locked = tryRenderLockedBlock(raw);
        if (locked !== null) { flushList(); out.push(locked); continue; }
        const line = raw.trim();
        if (!line) continue;
        if (line.startsWith('#')) {
            flushList();
            out.push(`<h3>${esc(line.replace(/^#+\s*/, ''))}</h3>`);
        } else if (line.startsWith('- ') || line.startsWith('* ')) {
            list.push(line.slice(2).trim());
        } else if (line.startsWith('> ')) {
            flushList();
            out.push(`<div class="dossier-quote">« ${applyInlineFormatting(esc(line.slice(2).trim()))} »</div>`);
        } else {
            flushList();
            out.push(`<p>${applyInlineFormatting(esc(line))}</p>`);
        }
    }
    flushList();
    return out.join('');
}
function findEntry(id) { return ENTRIES.find(e => e.id === id); }

function extractLockedBlocks(raw) {
    return raw.replace(/\[([^\[\]\n]+)\]([\s\S]*?)\]/g, (_m, code, inner) => {
        return '\n' + encodeLockedBlock(code.trim(), parseWriteBody(inner)) + '\n';
    });
}
function parseWriteBody(raw) {
    raw = extractLockedBlocks(raw);
    const out = [];
    let buffer = [];
    let parenBuffer = null;
    const flushBuffer = () => {
        if (buffer.length) {
            out.push(buffer.join(' ').trim());
            buffer = [];
        }
    };
    for (const rawLine of raw.split('\n')) {
        const line = rawLine.trim();
        if (line.startsWith(LOCK_SENTINEL)) {
            flushBuffer();
            out.push(line);
            continue;
        }
        if (parenBuffer !== null) {
            if (line.endsWith(')')) {
                parenBuffer.push(line.slice(0, -1));
                out.push(parenBuffer.join(' ').replace(/\s+/g, ' ').trim());
                parenBuffer = null;
            } else {
                parenBuffer.push(line);
            }
            continue;
        }
        if (!line) {
            flushBuffer();
            continue;
        }
        if (line.startsWith('(')) {
            flushBuffer();
            const inner = line.slice(1);
            const closeIdx = inner.indexOf(')');
            if (closeIdx === -1) {
                parenBuffer = [inner];
            } else {
                out.push(inner.slice(0, closeIdx).trim());
                const rest = inner.slice(closeIdx + 1).trim();
                if (rest) buffer.push(rest);
            }
            continue;
        }
        if (line.startsWith('#') || line.startsWith('- ') || line.startsWith('* ') || line.startsWith('> ')) {
            flushBuffer();
            out.push(line);
        } else {
            buffer.push(line);
        }
    }
    if (parenBuffer !== null && parenBuffer.length) {
        out.push(parenBuffer.join(' ').replace(/\s+/g, ' ').trim());
    }
    flushBuffer();
    return out.filter(s => s.length > 0);
}

function parseChronoBody(raw) {
    return parseWriteBody(raw).map(line =>
        line.startsWith('> ') ? { quote: line.slice(2).trim() } : line
    );
}

function chronoBodyToText(body) {
    return body.map(item => typeof item === 'string' ? decodeBodyLineForEdit(item) : ('> ' + item.quote)).join('\n\n');
}

const AUTH_KEY = 'akiAuthUser';
const AUTH_USERS = {
    'aki': 'yw3547',
    'wingless': 'aurora',
    'pencry': 'caca',
    'alter': 'pyke',
};

function capitalize(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
function getCurrentUser() {
    const u = localStorage.getItem(AUTH_KEY);
    return u && Object.prototype.hasOwnProperty.call(AUTH_USERS, u) ? u : null;
}
function isLoggedIn() {
    return getCurrentUser() !== null;
}

let customEntriesCache = [];
let customPagesCache = [];
let customChronoCache = [];
let wfImagesDraft = [];
let ficheRequestsCache = [];
let frqImagesDraft = [];
let halcyonInfoCache = { dirigeant: '', dirigeantDesc: '' };
let halcyonTierMembersCache = [];
let halcyonSquadMembersCache = [];
let halcyonTierDocsCache = [];
let orgTierEditId = null;
let halcyonSquadDocsCache = [];
let halcyonSquadProjectsCache = [];
const PROJECT_IMAGE_BUDGET_BYTES = 700 * 1024;
let spjImageDraft = {};
let secretFilesCache = [];
const SECRET_IMAGE_BUDGET_BYTES = 700 * 1024;
let sfImageDraft = '';
let halcyonEditMode = false;
let squadDossierEditId = null;
function getFirestoreDb() {
    return window.db || null;
}

const IMAGE_BUDGET_BYTES = 700 * 1024;

const SQUAD_IMAGE_BUDGET_BYTES = 900 * 1024;
let sqdImageDraft = '';
let sqdLogoDraft = '';
let squadProjectEditId = null;
const ORG_IMAGE_BUDGET_BYTES = 900 * 1024;
let orgfImageDraft = '';
let orgfLogoDraft = '';
let orgdImageDraft = '';
let orgdLogoDraft = '';
let orgDossierEditId = null;

function estimateImageBytes(dataUrl) {
    const commaIdx = dataUrl.indexOf(',');
    const b64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
    const padding = b64.endsWith('==') ? 2 : (b64.endsWith('=') ? 1 : 0);
    return Math.max(0, Math.floor((b64.length * 3) / 4) - padding);
}

function totalWfImagesBytes() {
    return wfImagesDraft.reduce((sum, img) => sum + estimateImageBytes(img.url), 0);
}

const DRAFT_FIELD_IDS = ['wfCat', 'wfName', 'wfTagline', 'wfQuote', 'wfFactionSelect', 'wfFaction', 'wfOxiriGene','wfMenace', 'wfSpecialite', 'wfCapacite', 'wfMusic', 'wfBody', 'wfEditId', 'ceDate', 'ceTitle', 'ceBody', 'ceEditId', 'cnpLabel', 'cnpBody', 'hiDirigeant', 'hiDirigeantDesc', 'hsqName', 'hsqDesc', 'sqdName', 'sqdDesc', 'sqdTag', 'sqdCategory', 'sqdMusic', 'sqdBody', 'sfTitle', 'sfDanger', 'sfBody', 'sfEditId', 'orgfEditId', 'orgfName', 'orgfTag', 'orgfCategory', 'orgfDesc', 'orgdName', 'orgdTag', 'orgdCategory', 'orgdDesc', 'orgdMusic', 'orgdBody', 'frqEditId', 'frqName', 'frqTagline', 'frqQuote', 'frqFactionSelect', 'frqFaction', 'frqOxiriGene', 'frqRang', 'frqStats', 'wfRang', 'wfStats', 'frqSpecialite', 'frqCapacite', 'frqMusic', 'frqBody'];

function captureDraftFormState() {
    const state = {};
    for (const id of DRAFT_FIELD_IDS) {
        const el = document.getElementById(id);
        if (el) state[id] = el.value;
    }
    const checkedTags = Array.from(document.querySelectorAll('.ceTagCheck:checked')).map(c => c.value);
    if (checkedTags.length) state['__ceTags'] = checkedTags.join(',');
    const checkedLinked = Array.from(document.querySelectorAll('.wfLinkedCheck:checked')).map(c => c.value);
    if (checkedLinked.length) state['__wfLinked'] = checkedLinked.join(',');
    const checkedFrqLinked = Array.from(document.querySelectorAll('.frqLinkedCheck:checked')).map(c => c.value);
    if (checkedFrqLinked.length) state['__frqLinked'] = checkedFrqLinked.join(',');
    return state;
}

function restoreDraftFormState(state) {
    for (const id of DRAFT_FIELD_IDS) {
        if (!(id in state)) continue;
        const el = document.getElementById(id);
        if (el) el.value = state[id];
    }
    if ('wfFactionSelect' in state) onWfFactionSelectChange();
    if ('frqFactionSelect' in state) onFrqFactionSelectChange();
    if (state['__ceTags']) {
        const tags = state['__ceTags'].split(',');
        document.querySelectorAll('.ceTagCheck').forEach(c => { c.checked = tags.includes(c.value); });
    }
    if (state['__wfLinked']) {
        const linked = state['__wfLinked'].split(',');
        document.querySelectorAll('.wfLinkedCheck').forEach(c => { c.checked = linked.includes(c.value); });
    }
    if (state['__frqLinked']) {
        const linked = state['__frqLinked'].split(',');
        document.querySelectorAll('.frqLinkedCheck').forEach(c => { c.checked = linked.includes(c.value); });
    }
    if (state['wfEditId']) {
        const btn = document.getElementById('wfSubmitBtn'); if (btn) btn.textContent = 'Enregistrer les modifications';
        const cancelBtn = document.getElementById('wfCancelBtn'); if (cancelBtn) cancelBtn.style.display = '';
    }
    if (state['ceEditId']) {
        const btn = document.getElementById('ceSubmitBtn'); if (btn) btn.textContent = 'Enregistrer les modifications';
        const cancelBtn = document.getElementById('ceCancelBtn'); if (cancelBtn) cancelBtn.style.display = '';
    }
    if (state['frqEditId']) {
        const btn = document.getElementById('frqSubmitBtn'); if (btn) btn.textContent = 'Enregistrer les modifications';
        const cancelBtn = document.getElementById('frqCancelBtn'); if (cancelBtn) cancelBtn.style.display = '';
    }
}

function initFirestoreSync() {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('entries').onSnapshot((snap) => {
        const list = [];
        const overrides = {};
        const deletedOverrideIds = new Set();
        snap.forEach((doc) => {
            const data = doc.data();
            const specialite = Array.isArray(data.specialite)
                ? data.specialite
                : (data.specialite ? parseWriteBody(data.specialite) : undefined);
            const isOverride = ENTRIES_BASE.some(e => e.id === doc.id);
            if (isOverride) {
                if (data.deleted) { deletedOverrideIds.add(doc.id); return; }
                overrides[doc.id] = { cat: data.cat, name: data.name, tagline: data.tagline, quote: data.quote || undefined, body: data.body || [], images: data.images, specialite, capacite: data.capacite || undefined, faction: data.faction || undefined, factionId: data.factionId || undefined, music: data.music || undefined, linkedIds: data.linkedIds || undefined, oxiriGene: data.oxiriGene || undefined, rang: data.rang || undefined, stats: data.stats || undefined, menace: data.menace || undefined };
                return;
            }
            const images = data.images || (data.image ? [{ url: data.image, caption: '' }] : []);
            list.push({ id: doc.id, cat: data.cat, name: data.name, tagline: data.tagline, quote: data.quote || undefined, body: data.body || [], author: data.author || 'aki', images, specialite, capacite: data.capacite || undefined, faction: data.faction || undefined, factionId: data.factionId || undefined, music: data.music || undefined, linkedIds: data.linkedIds || undefined, oxiriGene: data.oxiriGene || undefined, rang: data.rang || undefined, stats: data.stats || undefined, menace: data.menace || undefined });
        });
        ENTRIES.length = 0;
        ENTRIES_BASE.forEach(base => {
            if (deletedOverrideIds.has(base.id)) return;
            const ov = overrides[base.id];
            ENTRIES.push(ov ? mergeEntryOverride(base, ov) : { ...base });
        });
        list.forEach(c => ENTRIES.push(customEntryToEntry(c)));
        customEntriesCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (entries) :', err));

    db.collection('ficheRequests').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({
                id: doc.id, name: data.name || '', tagline: data.tagline || '', quote: data.quote || undefined,
                faction: data.faction || undefined, factionId: data.factionId || undefined, oxiriGene: data.oxiriGene || undefined,
                rang: data.rang || undefined, stats: data.stats || undefined,
                specialite: data.specialite || undefined, capacite: data.capacite || undefined, music: data.music || undefined,
                linkedIds: data.linkedIds || undefined, body: data.body || [], images: data.images || undefined,
                author: data.author || 'aki', ownerToken: data.ownerToken || undefined,
            });
        });
        ficheRequestsCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (ficheRequests) :', err));

    db.collection('navPages').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, label: data.label, body: data.body || [] });
        });
        customPagesCache = list;
        refreshCustomNavLinks();
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (pages) :', err));

    db.collection('chronoEvents').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, date: data.date, title: data.title, tags: data.tags || [], body: data.body || [], deleted: !!data.deleted });
        });
        customChronoCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (chrono) :', err));

    db.collection('halcyonInfo').doc('main').onSnapshot((doc) => {
        const data = doc.data() || {};
        halcyonInfoCache = { dirigeant: data.dirigeant || '', dirigeantDesc: data.dirigeantDesc || '' };
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (halcyonInfo) :', err));

    db.collection('halcyonTierMembers').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, groupId: data.tierId, entryId: data.entryId });
        });
        halcyonTierMembersCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (halcyonTierMembers) :', err));

    db.collection('halcyonTierOverrides').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, label: data.label, desc: Array.isArray(data.desc) ? data.desc : (data.desc ? [data.desc] : undefined), position: typeof data.position === 'number' ? data.position : undefined, memberIds: Array.isArray(data.memberIds) ? data.memberIds : undefined });
        });
        halcyonTierDocsCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (halcyonTierOverrides) :', err));

    db.collection('halcyonSquadMembers').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, groupId: data.squadId, entryId: data.entryId });
        });
        halcyonSquadMembersCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (halcyonSquadMembers) :', err));

    db.collection('halcyonSquads').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, name: data.name, desc: data.desc, tag: data.tag, category: data.category, image: data.image, logo: data.logo, music: data.music, body: data.body });
        });
        halcyonSquadDocsCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (halcyonSquads) :', err));

    db.collection('organisations').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, name: data.name, desc: data.desc, tag: data.tag, category: data.category, image: data.image, logo: data.logo, music: data.music, body: data.body });
        });
        organisationDocsCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (organisations) :', err));

    db.collection('halcyonSquadProjects').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, groupId: data.squadId, title: data.title, desc: data.desc || '', image: data.image || undefined, type: data.type || 'projet', note: data.note || undefined });
        });
        halcyonSquadProjectsCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (halcyonSquadProjects) :', err));

    db.collection('secretFiles').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => {
            const data = doc.data();
            list.push({ id: doc.id, title: data.title, danger: data.danger || '', body: data.body || (data.line ? [data.line] : []), image: data.image || undefined, author: data.author || 'aki' });
        });
        secretFilesCache = list;
        const draft = captureDraftFormState();
        render();
        restoreDraftFormState(draft);
    }, (err) => console.error('Firestore (secretFiles) :', err));
    db.collection('cityPages').onSnapshot((snap) => {
        const m = {};
        snap.forEach((doc) => { m[doc.id] = doc.data(); });
        cityPagesCache = m;
        // les échanges du duel en ligne et la présence ne redessinent pas la page
        const changed = snap.docChanges ? snap.docChanges().map((c) => c.doc.id) : [];
        gcPvSync();
        if (changed.length && changed.every(id => id.indexOf('gcp') === 0))
            return;
        if (document.querySelector('.city, .es-page, #gcPage'))
            render();
    }, (err) => console.error('Firestore (cityPages) :', err));
    db.collection('novelancePois').onSnapshot((snap) => {
        const docs = {};
        snap.forEach((doc) => { docs[doc.id] = doc.data(); });
        nvPoiDocs = docs;
        nvPoisLoaded = true;
        nvApplyPois();
        if (document.querySelector('.city') || (window.location.hash || '').startsWith('#poi-'))
            render();
    }, (err) => console.error('Firestore (novelancePois) :', err));
}
function getCustomEntriesRaw() {
    return customEntriesCache;
}
function customEntryToEntry(c) {
    const info = {};
    if (c.rang) info['Rang'] = c.rang;
    if (c.oxiriGene) info["Gène d'Oxiri lié"] = c.oxiriGene;
    if (c.capacite) info['Spécificité'] = c.capacite;
    info['Auteur'] = capitalize(c.author || 'aki');
    return {
        id: 'custom-' + c.id, cat: c.cat, name: c.name, tagline: c.tagline, rarity: 'common',
        quote: c.quote, summary: c.tagline, info, body: c.body,
        specialite: c.specialite,
        stats: c.stats,
        menace: c.menace,
        faction: c.factionId,
        factionLabel: c.faction,
        music: c.music,
        linkedIds: c.linkedIds,
        image: c.images && c.images[0] ? c.images[0].url : undefined,
        images: c.images,
    };
}
function mergeEntryOverride(base, ov) {
    const images = ov.images && ov.images.length ? ov.images : base.images;
    const info = { ...base.info };
    if (ov.capacite) {
        delete info['Capacité'];
        delete info['Spécificité'];
        info['Spécificité'] = ov.capacite;
    }
    if (ov.oxiriGene) info["Gène d'Oxiri lié"] = ov.oxiriGene;
    if (ov.rang) info['Rang'] = ov.rang;
    return {
        ...base,
        menace: ov.menace || base.menace,
        stats: ov.stats && ov.stats.length ? ov.stats : base.stats,
        cat: ov.cat || base.cat,
        name: ov.name || base.name,
        tagline: ov.tagline || base.tagline,
        quote: ov.quote !== undefined ? (ov.quote || undefined) : base.quote,
        body: ov.body && ov.body.length ? ov.body : base.body,
        images,
        image: images && images[0] ? images[0].url : base.image,
        specialite: ov.specialite && ov.specialite.length ? ov.specialite : base.specialite,
        info,
        faction: ov.factionId || base.faction,
        factionLabel: ov.faction || base.factionLabel,
        music: ov.music || base.music,
        linkedIds: ov.linkedIds && ov.linkedIds.length ? ov.linkedIds : base.linkedIds,
    };
}
function updateAuthUI() {
    const loggedIn = isLoggedIn();
    const user = getCurrentUser();
    const label = user ? capitalize(user) : '';
    const btn = document.getElementById('authBtn');
    const out = document.getElementById('authFormLoggedOut');
    const inn = document.getElementById('authFormLoggedIn');
    const welcomeName = document.getElementById('authWelcomeName');
    const ecritureLink = document.getElementById('ecritureNavLink');
    const compteLink = document.getElementById('compteNavLink');
    const gachaLink = document.getElementById('gachaNavLink');
    const avatar = getAvatar();
    if (btn) {
        btn.innerHTML = loggedIn
            ? (avatar ? `<img class="auth-btn-avatar" src="${avatar}" alt="">${esc(label)}` : esc(label))
            : 'Connexion';
    }
    if (welcomeName) welcomeName.textContent = label;
    if (out) out.style.display = loggedIn ? 'none' : '';
    if (inn) inn.style.display = loggedIn ? '' : 'none';
    if (ecritureLink) ecritureLink.style.display = loggedIn ? '' : 'none';
    if (compteLink) compteLink.style.display = loggedIn ? '' : 'none';
    if (gachaLink) gachaLink.style.display = gcAllowed() ? '' : 'none';
}
function toggleAuthPanel() {
    document.getElementById('authPanel')?.classList.toggle('open');
}
function submitLogin() {
    const userEl = document.getElementById('authUser');
    const codeEl = document.getElementById('authCode');
    const errEl = document.getElementById('authError');
    const u = (userEl?.value || '').trim().toLowerCase();
    const c = (codeEl?.value || '').trim();
    if (Object.prototype.hasOwnProperty.call(AUTH_USERS, u) && AUTH_USERS[u] === c) {
        localStorage.setItem(AUTH_KEY, u);
        if (errEl) errEl.textContent = '';
        if (userEl) userEl.value = '';
        if (codeEl) codeEl.value = '';
        document.getElementById('authPanel')?.classList.remove('open');
        updateAuthUI();
    } else if (errEl) {
        errEl.textContent = 'Identifiants incorrects.';
    }
}
function logout() {
    localStorage.removeItem(AUTH_KEY);
    updateAuthUI();
    document.getElementById('authPanel')?.classList.remove('open');
    if ((window.location.hash || '').includes('ecriture')) navigate('home');
}
document.addEventListener('click', (ev) => {
    const panel = document.getElementById('authPanel');
    const dock = document.getElementById('authDock');
    if (!panel || !panel.classList.contains('open')) return;
    if (dock && !dock.contains(ev.target)) panel.classList.remove('open');
});
function slugify(s) {
    return s.toLowerCase().normalize('NFD').replace(new RegExp('[\\u0300-\\u036f]', 'g'), '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
function renderFicheRequestForm() {
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Demande de fiche</div>
    <h1 style="font-size:26px; margin-bottom:6px;">Demande de fiche</h1>
    <p style="color:var(--text-dim); font-size:13px; margin-bottom:22px;">
      Pas besoin de compte : écris ta fiche de personnage tranquillement et envoie-la. Elle part en
      attente de validation par l'équipe ; tant qu'elle n'est pas validée, tu peux la retrouver et la
      modifier ci-dessous (sur cet appareil). Une fois validée, elle rejoint la page Personnages.
    </p>
    <div class="write-form">
      <input type="hidden" id="frqEditId" value="">
      <div class="write-row">
        <label>Nom</label>
        <input id="frqName" type="text" placeholder="Nom du personnage…">
      </div>
      <div class="write-row">
        <label>Titre / tagline</label>
        <input id="frqTagline" type="text" placeholder="Courte description affichée sous le nom">
      </div>
      <div class="write-row">
        <label>Citation (optionnel)</label>
        <input id="frqQuote" type="text" placeholder="« ... »">
      </div>
      <div class="write-row">
        <label>Faction (optionnel)</label>
        <select id="frqFactionSelect" onchange="onFrqFactionSelectChange()">
          <option value="">— Aucune —</option>
          ${FACTIONS.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join('')}
          <option value="__custom">Autre (texte libre)…</option>
        </select>
        <input id="frqFaction" type="text" placeholder="Ex : Eidolon…" style="margin-top:8px; display:none;">
        <div class="write-hint">En choisissant une faction existante, le personnage apparaîtra automatiquement dans son roster une fois la fiche validée.</div>
      </div>
      <div class="write-row">
        <label>Gène d'Oxiri lié (optionnel)</label>
        <input id="frqOxiriGene" type="text" placeholder="Ex : Kitzo, Apoleia…">
        <div class="write-hint">S'affiche comme ligne d'info "Gène d'Oxiri lié" sur la fiche, comme pour Alice ou Sariah.</div>
      </div>
      <div class="write-row">
        <label>Rang (optionnel)</label>
        <input id="frqRang" type="text" placeholder="Ex : Rang A, S, D…">
        <div class="write-hint">S'affiche dans l'encadré « Rang » à gauche de la fiche.</div>
      </div>
      <div class="write-row">
        <label>Statistiques (optionnel)</label>
        <textarea id="frqStats" rows="5" placeholder="Sexe : Femme&#10;Âge : 24 ans&#10;Taille : 168 cm&#10;Anniversaire : 10 avril"></textarea>
        <div class="write-hint">Une statistique par ligne, au format <code>Libellé : valeur</code>. Elles s'affichent en grille dans l'onglet « Présentation générale ».</div>
      </div>
      <div class="write-row">
        <label>Spécificité (optionnel)</label>
        <input id="frqCapacite" type="text" placeholder="Ex : Androïde de dernière génération, Rang A…">
        <div class="write-hint">S'affiche comme info courte à côté de la fiche.</div>
      </div>
      <div class="write-row">
        <label>Capacité (optionnel)</label>
        <textarea id="frqSpecialite" rows="5" placeholder="Décris la capacité en détail… peut faire plusieurs paragraphes."></textarea>
        <div class="write-hint">S'affiche dans un grand encadré sous la fiche.</div>
      </div>
      <div class="write-row">
        <label>Texte (un paragraphe par bloc de lignes)</label>
        <textarea id="frqBody" rows="8" placeholder="Écris l'histoire ici…"></textarea>
        <div class="write-hint">Astuce : les lignes qui se suivent forment un même paragraphe — laisse une ligne vide pour commencer un nouveau paragraphe, ou entoure tout le texte d'un paragraphe de parenthèses <code>( )</code> pour être sûr qu'il reste groupé. Commence une ligne par <code># </code> pour un titre de section, <code>- </code> pour une liste à puces, ou <code>&gt; </code> pour une citation encadrée. Entoure un mot de <code>**</code> pour le mettre en gras. Écris <code>[code]</code> suivi du texte caché puis <code>]</code> pour créer une archive verrouillée déverrouillable avec ce code (ex : <code>[1234]texte secret]</code>).</div>
      </div>
      <div class="write-row">
        <label>Images (optionnel, 700 Ko au total pour cette fiche)</label>
        <div class="write-images-list" id="frqImagesList">${frqImagesListHtml()}</div>
        <input id="frqImageFile" type="file" accept="image/*" onchange="handleFrqImage(this)">
      </div>
      <div class="write-row">
        <label>Musique (optionnel)</label>
        <input id="frqMusic" type="url" placeholder="Lien vers un fichier audio, ou lien SoundCloud">
        <div class="write-hint">Crée une barre de lecture sur la fiche une fois validée.</div>
      </div>
      <div class="write-row">
        <label>Personnages liés (optionnel)</label>
        <div class="write-linked-checks" id="frqLinkedChecks">
          ${ENTRIES.filter(x => x.cat === 'personnages').map(p => `
            <label class="write-linked-check"><input type="checkbox" value="${p.id}" class="frqLinkedCheck"> ${esc(p.name)}</label>
          `).join('') || '<span class="write-hint">Aucun personnage écrit pour l\'instant.</span>'}
        </div>
        <div class="write-hint">Les personnages cochés s'affichent en photo de profil cliquable, en haut à gauche de la fiche.</div>
      </div>
      <div class="write-error" id="frqError"></div>
      <span class="btn btn-primary" id="frqSubmitBtn" onclick="submitFicheRequest()">Envoyer ma fiche</span>
      <span class="btn btn-ghost" id="frqCancelBtn" style="display:none; margin-left:8px;" onclick="cancelFicheRequestForm()">Annuler</span>
    </div>

    ${(() => {
        const mine = ficheRequestsCache.filter(isMyFicheRequest);
        if (!mine.length) return '';
        return `
      <h2 style="font-size:18px; margin:36px 0 14px; color:var(--verdigris);">Tes demandes envoyées</h2>
      <div class="account-list">
        ${mine.map(r => `
          <div class="account-list-row">
            <span>${esc(r.name)} <span style="color:var(--text-dim); font-size:12px;">— ${esc(r.tagline)}</span></span>
            <span style="display:flex; gap:8px;">
              <span class="btn btn-ghost" onclick="editFicheRequest('${r.id}')">Modifier</span>
              <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cette demande ?')){ deleteFicheRequest('${r.id}'); }">Supprimer</span>
            </span>
          </div>`).join('')}
      </div>`;
    })()}
  `;
}
function renderEcriture() {
    if (!isLoggedIn()) {
        return `<div class="empty-state">Connecte-toi pour accéder à l'espace d'écriture.</div>`;
    }
    const mine = getCustomEntriesRaw().filter(c => c.author === getCurrentUser());
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Écriture</div>
    <h1 style="font-size:26px; margin-bottom:6px;">Espace d'écriture</h1>
    <p style="color:var(--text-dim); font-size:13px; margin-bottom:22px;">
      Crée de nouvelles pages de lore. Elles s'ajoutent directement dans la catégorie choisie
      et sont visibles par tous les visiteurs du site.
    </p>
    <div class="write-form">
      <input type="hidden" id="wfEditId" value="">
      <div class="write-row">
        <label>Catégorie</label>
        <select id="wfCat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}">${esc(c.label)}</option>`).join('')}</select>
      </div>
      <div class="write-row">
        <label>Nom</label>
        <input id="wfName" type="text" placeholder="Nom du personnage / objet / lieu…">
      </div>
      <div class="write-row">
        <label>Titre / tagline</label>
        <input id="wfTagline" type="text" placeholder="Courte description affichée sous le nom">
      </div>
      <div class="write-row">
        <label>Citation (optionnel)</label>
        <input id="wfQuote" type="text" placeholder="« ... »">
      </div>
      <div class="write-row">
        <label>Faction (optionnel)</label>
        <select id="wfFactionSelect" onchange="onWfFactionSelectChange()">
          <option value="">— Aucune —</option>
          ${FACTIONS.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join('')}
          <option value="__custom">Autre (texte libre)…</option>
        </select>
        <input id="wfFaction" type="text" placeholder="Ex : Eidolon…" style="margin-top:8px; display:none;">
        <div class="write-hint">En choisissant une faction existante, le personnage apparaît automatiquement dans son roster (page Personnages). "Autre" affiche juste un nom libre, sans rattachement.</div>
      </div>
      <div class="write-row">
        <label>Gène d'Oxiri lié (optionnel)</label>
        <input id="wfOxiriGene" type="text" placeholder="Ex : Kitzo, Apoleia…">
        <div class="write-hint">S'affiche comme ligne d'info "Gène d'Oxiri lié" sur la fiche, comme pour Alice ou Sariah.</div>
      </div>
      <div class="write-row">
        <label>Rang (optionnel)</label>
        <input id="wfRang" type="text" placeholder="Ex : Rang A, S, D…">
        <div class="write-hint">S'affiche dans l'encadré « Rang » à gauche de la fiche d'un personnage.</div>
      </div>
      <div class="write-row">
        <label>Niveau de menace (optionnel)</label>
        <select id="wfMenace">
          <option value="">Automatique (selon le rang)</option>
          <option value="0">Non évaluée</option>
          <option value="1">1 — Faible</option>
          <option value="2">2 — Modérée</option>
          <option value="3">3 — Élevée</option>
          <option value="4">4 — Sévère</option>
          <option value="5">5 — Critique</option>
          <option value="6">6 — ABSOLU (l'affichage glitche)</option>
        </select>
        <div class="write-hint">Jauge « Niveau de menace » de la carte d'identité d'un personnage. Les niveaux 1 à 5 s'affichent normalement ; le niveau 6 (absolu) la remplit entièrement et fait glitcher l'affichage.</div>
      </div>
      <div class="write-row">
        <label>Statistiques (optionnel)</label>
        <textarea id="wfStats" rows="5" placeholder="Sexe : Femme&#10;Âge : 24 ans&#10;Taille : 168 cm&#10;Anniversaire : 10 avril"></textarea>
        <div class="write-hint">Une statistique par ligne, au format <code>Libellé : valeur</code>. Elles s'affichent en grille dans l'onglet « Présentation générale » d'un personnage.</div>
      </div>
      <div class="write-row">
        <label>Spécificité (optionnel)</label>
        <input id="wfCapacite" type="text" placeholder="Ex : Androïde de dernière génération, Rang A…">
        <div class="write-hint">S'affiche comme info courte à côté de la fiche (et en haut, à côté de la faction, pour un personnage).</div>
      </div>
      <div class="write-row">
        <label>Capacité (optionnel)</label>
        <textarea id="wfSpecialite" rows="5" placeholder="Décris la capacité en détail… peut faire plusieurs paragraphes."></textarea>
        <div class="write-hint">S'affiche dans un grand encadré sous la fiche — peut être aussi long que tu veux (plusieurs paragraphes, gras, listes...).</div>
      </div>
      <div class="write-row">
        <label>Texte (un paragraphe par bloc de lignes)</label>
        <textarea id="wfBody" rows="8" placeholder="Écris l'histoire ici…"></textarea>
        <div class="write-hint">Astuce : les lignes qui se suivent forment un même paragraphe — laisse une ligne vide pour commencer un nouveau paragraphe, ou entoure tout le texte d'un paragraphe de parenthèses <code>( )</code> pour être sûr qu'il reste groupé. Commence une ligne par <code># </code> pour un titre de section, <code>- </code> pour une liste à puces, ou <code>&gt; </code> pour une citation encadrée. Entoure un mot de <code>**</code> pour le mettre en gras. Écris <code>[code]</code> suivi du texte caché puis <code>]</code> pour créer une archive verrouillée déverrouillable avec ce code (ex : <code>[1234]texte secret]</code>).</div>
      </div>
      <div class="write-row">
        <label>Images (optionnel, 700 Ko au total pour cette fiche)</label>
        <div class="write-images-list" id="wfImagesList">${wfImagesListHtml()}</div>
        <input id="wfImageFile" type="file" accept="image/*" onchange="handleCustomEntryImage(this)">
      </div>
      <div class="write-row">
        <label>Musique (optionnel)</label>
        <input id="wfMusic" type="url" placeholder="Lien vers un fichier audio, ou lien SoundCloud">
        <div class="write-hint">Crée une barre de lecture sur la fiche. Un lien SoundCloud (page du morceau) fonctionne directement. Pour un autre lien, il doit pointer vers le fichier audio lui-même (pas vers une page) — par exemple un lien de fichier joint Discord.</div>
      </div>
      <div class="write-row">
        <label>Personnages liés (optionnel)</label>
        <div class="write-linked-checks" id="wfLinkedChecks">
          ${ENTRIES.filter(x => x.cat === 'personnages').map(p => `
            <label class="write-linked-check"><input type="checkbox" value="${p.id}" class="wfLinkedCheck"> ${esc(p.name)}</label>
          `).join('') || '<span class="write-hint">Aucun personnage écrit pour l\'instant.</span>'}
        </div>
        <div class="write-hint">Les personnages cochés s'affichent en photo de profil cliquable, en haut à gauche de la fiche.</div>
      </div>
      <div class="write-error" id="wfError"></div>
      <span class="btn btn-primary" id="wfSubmitBtn" onclick="submitCustomEntry()">Publier</span>
      <span class="btn btn-ghost" id="wfCancelBtn" style="display:none; margin-left:8px;" onclick="cancelEditCustomEntry()">Annuler</span>
    </div>

    <h2 style="font-size:16px; margin:30px 0 14px; color:var(--verdigris);">Mes pages écrites</h2>
    <div class="grid">
      ${mine.length ? mine.map(m => `
        <div class="card" style="cursor:default;">
          <div class="card-top">${iconSvg(m.cat)}<span class="tag common">${esc(CATS[m.cat].label)}</span></div>
          <h3 onclick="navigate('entry-custom-${m.id}')" style="cursor:pointer;">${esc(m.name)}</h3>
          <p>${esc(m.tagline)}</p>
          <div style="display:flex; gap:8px; margin-top:10px;">
            <span class="btn btn-ghost" onclick="editCustomEntry('${m.id}')">Modifier</span>
            <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cette fiche ?')){ deleteCustomEntry('${m.id}'); }">Supprimer</span>
          </div>
        </div>`).join('') : `<div class="empty-state">Aucune page écrite pour l'instant.</div>`}
    </div>

    <h1 id="chronoWriteForm" style="font-size:26px; margin:44px 0 6px;">Chronologie</h1>
    <p style="color:var(--text-dim); font-size:13px; margin-bottom:22px;">
      Ajoute un événement à la frise chronologique du monde. Il est placé automatiquement au bon endroit
      dans la frise selon sa date (numéro, position, style des tags générés tout seuls) — tu n'as qu'à
      remplir la date, le titre, les catégories et le texte. Tu peux aussi modifier n'importe quel
      événement déjà écrit, y compris ceux déjà présents sur la frise, avec le bouton « Modifier ».
    </p>
    <div class="write-form">
      <input type="hidden" id="ceEditId" value="">
      <div class="write-row">
        <label>Date / Époque</label>
        <input id="ceDate" type="text" placeholder="Ex : + 25">
      </div>
      <div class="write-row">
        <label>Titre</label>
        <input id="ceTitle" type="text" placeholder="Nom de l'événement">
      </div>
      <div class="write-row">
        <label>Catégories</label>
        <div class="chrono-tag-checks">
          ${Object.entries(CHRONO_TAGS).map(([key, t]) => `
            <label class="chrono-tag-check"><input type="checkbox" value="${key}" class="ceTagCheck"> ${esc(t.label)}</label>
          `).join('')}
        </div>
      </div>
      <div class="write-row">
        <label>Texte (un paragraphe par bloc de lignes)</label>
        <textarea id="ceBody" rows="6" placeholder="Raconte l'événement…"></textarea>
        <div class="write-hint">Astuce : les lignes qui se suivent forment un même paragraphe — laisse une ligne vide pour commencer un nouveau paragraphe, ou entoure tout le texte d'un paragraphe de parenthèses <code>( )</code> pour être sûr qu'il reste groupé. Commence une ligne par <code># </code> pour un titre, <code>- </code> pour une liste à puces, ou <code>&gt; </code> pour une citation encadrée. Entoure un mot de <code>**</code> pour le mettre en gras. Écris <code>[code]</code> suivi du texte caché puis <code>]</code> pour créer une archive verrouillée déverrouillable avec ce code (ex : <code>[1234]texte secret]</code>).</div>
      </div>
      <div class="write-error" id="ceError"></div>
      <span class="btn btn-primary" id="ceSubmitBtn" onclick="submitChronoEvent()">Publier l'événement</span>
      <span class="btn btn-ghost" id="ceCancelBtn" style="display:none; margin-left:8px;" onclick="cancelEditChronoEvent()">Annuler</span>
    </div>

    <h1 style="font-size:26px; margin:44px 0 6px;">Organisations</h1>
    <p style="color:var(--text-dim); font-size:13px; margin-bottom:22px;">
      Crée une nouvelle organisation, avec sa bannière et son logo — elle apparaît directement dans
      le menu « Organisations », visible par tous les visiteurs du site. Halcyon est déjà là : tu
      peux modifier sa carte (image, logo, tag, catégorie, résumé) depuis la liste ci-dessous, sans
      toucher à sa page dédiée.
    </p>
    <div class="write-form" style="max-width:520px; margin-bottom:20px;">
      <input type="hidden" id="orgfEditId" value="">
      <div class="write-row"><label>Nom</label><input id="orgfName" type="text" placeholder="Ex : Groupe Astia"></div>
      <div class="write-row"><label>Tag de la bannière</label><input id="orgfTag" type="text" placeholder="Ex : ASTIA — sinon le nom est utilisé"></div>
      <div class="write-row"><label>Catégorie</label><input id="orgfCategory" type="text" placeholder="Ex : Mégacorporation"></div>
      <div class="write-row"><label>Description courte (carte de la liste)</label><textarea id="orgfDesc" rows="3" placeholder="Ce qui s'affiche sur la carte, dans la liste des organisations…"></textarea></div>
      <div class="write-row">
        <label>Image de bannière (optionnel)</label>
        <div class="write-images-list" id="orgfImagePreview">${orgFormImagePreviewHtml('image')}</div>
        <input id="orgfImageFile" type="file" accept="image/*" onchange="handleOrgFormImage(this,'image')">
      </div>
      <div class="write-row">
        <label>Logo / emblème (optionnel)</label>
        <div class="write-images-list" id="orgfLogoPreview">${orgFormImagePreviewHtml('logo')}</div>
        <input id="orgfLogoFile" type="file" accept="image/*" onchange="handleOrgFormImage(this,'logo')">
      </div>
      <div class="write-error" id="orgfError"></div>
      <span class="btn btn-primary" id="orgfSubmitBtn" onclick="saveOrganisationForm()">Ajouter l'organisation</span>
      <span class="btn btn-ghost" id="orgfCancelBtn" style="display:none; margin-left:8px;" onclick="cancelEditOrganisationForm()">Annuler</span>
      <div class="write-hint">Le texte complet du dossier (paragraphes, musique) se modifie depuis la page de l'organisation une fois créée.</div>
    </div>
    <div class="account-list">
      ${getAllOrganisations().map(o => `
        <div class="account-list-row">
          <span>${esc(o.name)}</span>
          <span style="display:flex; gap:8px;">
            <span class="btn btn-ghost" onclick="editOrganisationForm('${o.id}')">Modifier</span>
            ${o.id !== 'halcyon' ? `<span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cette organisation ?')){ deleteOrganisation('${o.id}'); }">Supprimer</span>` : ''}
          </span>
        </div>`).join('')}
    </div>

    <h1 style="font-size:26px; margin:44px 0 6px;">Fichiers secrets</h1>
    <p style="color:var(--text-dim); font-size:13px; margin-bottom:22px;">
      Un fichier secret n'a pas de fiche publique : il n'apparaît que dans la fuite de données du
      Fichier Zéro (l'archive corrompue, une fois le terminal piraté), mélangé aux personnages et
      armes déjà écrits. Seuls les fichiers que tu as toi-même écrits apparaissent dans la liste
      ci-dessous.
    </p>
    <div class="write-form" style="max-width:520px; margin-bottom:20px;">
      <input type="hidden" id="sfEditId" value="">
      <div class="write-row"><label>Titre</label><input id="sfTitle" type="text" placeholder="Ex : SUJET NÉANT"></div>
      <div class="write-row">
        <label>Danger / classification (courte)</label>
        <input id="sfDanger" type="text" placeholder="Ex : Catastrophique, Extrême, Élevée, Inconnue…">
        <div class="write-hint">C'est tout ce qui s'affiche sur la petite vignette flottante de la fuite de données (avec le titre) — le texte complet ci-dessous n'apparaît que si on clique dessus pour l'ouvrir.</div>
      </div>
      <div class="write-row">
        <label>Texte (un paragraphe par bloc de lignes)</label>
        <textarea id="sfBody" rows="5" placeholder="Écris le contenu du fichier…"></textarea>
        <div class="write-hint">Mêmes règles que l'espace d'écriture : <code># </code> pour un titre, <code>- </code> pour une liste, <code>&gt; </code> pour une citation, <code>**mot**</code> pour du gras, <code>[code]texte]</code> pour une archive verrouillée.</div>
      </div>
      <div class="write-row">
        <label>Image (optionnel, 700 Ko max)</label>
        <div class="write-images-list" id="sfImagePreview">${secretFileImagePreviewHtml()}</div>
        <input id="sfImageFile" type="file" accept="image/*" onchange="handleSecretFileImage(this)">
      </div>
      <div class="write-error" id="sfError"></div>
      <span class="btn btn-primary" id="sfSubmitBtn" onclick="saveSecretFile()">Ajouter le fichier</span>
      <span class="btn btn-ghost" id="sfCancelBtn" style="display:none; margin-left:8px;" onclick="cancelEditSecretFile()">Annuler</span>
    </div>
    <div class="account-list">
      ${(() => {
        const mine = secretFilesCache.filter(s => s.author === getCurrentUser());
        return mine.length ? mine.map(s => `
        <div class="account-list-row">
          <span>${esc(s.title)}</span>
          <span style="display:flex; gap:8px;">
            <span class="btn btn-ghost" onclick="editSecretFile('${s.id}')">Modifier</span>
            <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement ce fichier ?')){ deleteSecretFile('${s.id}'); }">Supprimer</span>
          </span>
        </div>`).join('') : `<div class="empty-state">Aucun fichier secret pour l'instant.</div>`;
      })()}
    </div>
  `;
}
function wfImagesListHtml() {
    return wfImagesDraft.map((img, i) => `
    <div class="write-image-item">
      <img src="${img.url}" alt="">
      <input type="text" class="write-image-caption" placeholder="Description de cette image (optionnel)" value="${escAttr(img.caption || '')}" oninput="updateWfImageCaption(${i}, this.value)">
      <span class="btn btn-ghost" onclick="removeWfImage(${i})">Retirer</span>
    </div>`).join('');
}
function refreshWfImagesList() {
    const wrap = document.getElementById('wfImagesList');
    if (wrap) wrap.innerHTML = wfImagesListHtml();
}
function handleCustomEntryImage(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const remaining = IMAGE_BUDGET_BYTES - totalWfImagesBytes();
    if (file.size > remaining) {
        const remainingKo = Math.max(0, Math.floor(remaining / 1024));
        alert(`Pas assez de place : il reste environ ${remainingKo} Ko sur les 700 Ko disponibles au total pour cette fiche (toutes les images additionnées). Choisis une image plus légère ou retire-en une.`);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        wfImagesDraft.push({ url: reader.result, caption: '' });
        input.value = '';
        refreshWfImagesList();
    };
    reader.readAsDataURL(file);
}
function updateWfImageCaption(i, value) {
    if (wfImagesDraft[i]) wfImagesDraft[i].caption = value;
}
function removeWfImage(i) {
    wfImagesDraft.splice(i, 1);
    refreshWfImagesList();
}
function frqImagesListHtml() {
    return frqImagesDraft.map((img, i) => `
    <div class="write-image-item">
      <img src="${img.url}" alt="">
      <input type="text" class="write-image-caption" placeholder="Description de cette image (optionnel)" value="${escAttr(img.caption || '')}" oninput="updateFrqImageCaption(${i}, this.value)">
      <span class="btn btn-ghost" onclick="removeFrqImage(${i})">Retirer</span>
    </div>`).join('');
}
function refreshFrqImagesList() {
    const wrap = document.getElementById('frqImagesList');
    if (wrap) wrap.innerHTML = frqImagesListHtml();
}
function totalFrqImagesBytes() {
    return frqImagesDraft.reduce((sum, img) => sum + estimateImageBytes(img.url), 0);
}
function handleFrqImage(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const remaining = IMAGE_BUDGET_BYTES - totalFrqImagesBytes();
    if (file.size > remaining) {
        const remainingKo = Math.max(0, Math.floor(remaining / 1024));
        alert(`Pas assez de place : il reste environ ${remainingKo} Ko sur les 700 Ko disponibles au total pour cette fiche (toutes les images additionnées). Choisis une image plus légère ou retire-en une.`);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        frqImagesDraft.push({ url: reader.result, caption: '' });
        input.value = '';
        refreshFrqImagesList();
    };
    reader.readAsDataURL(file);
}
function updateFrqImageCaption(i, value) {
    if (frqImagesDraft[i]) frqImagesDraft[i].caption = value;
}
function removeFrqImage(i) {
    frqImagesDraft.splice(i, 1);
    refreshFrqImagesList();
}
function handleSquadDossierImage(input, field) {
    const file = input.files && input.files[0];
    if (!file) return;
    const other = field === 'image' ? sqdLogoDraft : sqdImageDraft;
    const remaining = SQUAD_IMAGE_BUDGET_BYTES - (other ? estimateImageBytes(other) : 0);
    if (file.size > remaining) {
        const remainingKo = Math.max(0, Math.floor(remaining / 1024));
        alert(`Image trop lourde : il reste environ ${remainingKo} Ko disponibles (bannière et logo partagent le même budget).`);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        if (field === 'image') sqdImageDraft = reader.result;
        else sqdLogoDraft = reader.result;
        input.value = '';
        refreshSquadDossierImagePreviews();
    };
    reader.readAsDataURL(file);
}
function removeSquadDossierImage(field) {
    if (field === 'image') sqdImageDraft = '';
    else sqdLogoDraft = '';
    refreshSquadDossierImagePreviews();
}
function squadImagePreviewHtml(field) {
    const val = field === 'image' ? sqdImageDraft : sqdLogoDraft;
    return val
        ? `<div class="write-image-item"><img src="${val}" alt=""><span class="btn btn-ghost" onclick="removeSquadDossierImage('${field}')">Retirer</span></div>`
        : '';
}
function refreshSquadDossierImagePreviews() {
    const imgWrap = document.getElementById('sqdImagePreview');
    if (imgWrap) imgWrap.innerHTML = squadImagePreviewHtml('image');
    const logoWrap = document.getElementById('sqdLogoPreview');
    if (logoWrap) logoWrap.innerHTML = squadImagePreviewHtml('logo');
}
function handleOrgFormImage(input, field) {
    const file = input.files && input.files[0];
    if (!file) return;
    const other = field === 'image' ? orgfLogoDraft : orgfImageDraft;
    const remaining = ORG_IMAGE_BUDGET_BYTES - (other ? estimateImageBytes(other) : 0);
    if (file.size > remaining) {
        const remainingKo = Math.max(0, Math.floor(remaining / 1024));
        alert(`Image trop lourde : il reste environ ${remainingKo} Ko disponibles (bannière et logo partagent le même budget).`);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        if (field === 'image') orgfImageDraft = reader.result;
        else orgfLogoDraft = reader.result;
        input.value = '';
        refreshOrgFormImagePreviews();
    };
    reader.readAsDataURL(file);
}
function removeOrgFormImage(field) {
    if (field === 'image') orgfImageDraft = '';
    else orgfLogoDraft = '';
    refreshOrgFormImagePreviews();
}
function orgFormImagePreviewHtml(field) {
    const val = field === 'image' ? orgfImageDraft : orgfLogoDraft;
    return val
        ? `<div class="write-image-item"><img src="${val}" alt=""><span class="btn btn-ghost" onclick="removeOrgFormImage('${field}')">Retirer</span></div>`
        : '';
}
function refreshOrgFormImagePreviews() {
    const imgWrap = document.getElementById('orgfImagePreview');
    if (imgWrap) imgWrap.innerHTML = orgFormImagePreviewHtml('image');
    const logoWrap = document.getElementById('orgfLogoPreview');
    if (logoWrap) logoWrap.innerHTML = orgFormImagePreviewHtml('logo');
}
function handleOrgDossierImage(input, field) {
    const file = input.files && input.files[0];
    if (!file) return;
    const other = field === 'image' ? orgdLogoDraft : orgdImageDraft;
    const remaining = ORG_IMAGE_BUDGET_BYTES - (other ? estimateImageBytes(other) : 0);
    if (file.size > remaining) {
        const remainingKo = Math.max(0, Math.floor(remaining / 1024));
        alert(`Image trop lourde : il reste environ ${remainingKo} Ko disponibles (bannière et logo partagent le même budget).`);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        if (field === 'image') orgdImageDraft = reader.result;
        else orgdLogoDraft = reader.result;
        input.value = '';
        refreshOrgDossierImagePreviews();
    };
    reader.readAsDataURL(file);
}
function removeOrgDossierImage(field) {
    if (field === 'image') orgdImageDraft = '';
    else orgdLogoDraft = '';
    refreshOrgDossierImagePreviews();
}
function orgDossierImagePreviewHtml(field) {
    const val = field === 'image' ? orgdImageDraft : orgdLogoDraft;
    return val
        ? `<div class="write-image-item"><img src="${val}" alt=""><span class="btn btn-ghost" onclick="removeOrgDossierImage('${field}')">Retirer</span></div>`
        : '';
}
function refreshOrgDossierImagePreviews() {
    const imgWrap = document.getElementById('orgdImagePreview');
    if (imgWrap) imgWrap.innerHTML = orgDossierImagePreviewHtml('image');
    const logoWrap = document.getElementById('orgdLogoPreview');
    if (logoWrap) logoWrap.innerHTML = orgDossierImagePreviewHtml('logo');
}
function handleNewSquadProjectImage(squadId, input) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (file.size > PROJECT_IMAGE_BUDGET_BYTES) {
        alert('Image trop lourde : 700 Ko maximum.');
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        spjImageDraft[squadId] = reader.result;
        input.value = '';
        refreshNewSquadProjectImagePreview(squadId);
    };
    reader.readAsDataURL(file);
}
function removeNewSquadProjectImage(squadId) {
    delete spjImageDraft[squadId];
    refreshNewSquadProjectImagePreview(squadId);
}
function newSquadProjectImagePreviewHtml(squadId) {
    const val = spjImageDraft[squadId];
    return val
        ? `<div class="write-image-item"><img src="${val}" alt=""><span class="btn btn-ghost" onclick="removeNewSquadProjectImage('${squadId}')">Retirer</span></div>`
        : '';
}
function refreshNewSquadProjectImagePreview(squadId) {
    const wrap = document.getElementById('spjImagePreview-' + squadId);
    if (wrap) wrap.innerHTML = newSquadProjectImagePreviewHtml(squadId);
}
function handleSquadProjectImage(id, input) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (file.size > PROJECT_IMAGE_BUDGET_BYTES) {
        alert('Image trop lourde : 700 Ko maximum.');
        input.value = '';
        return;
    }
    const db = getFirestoreDb();
    if (!db) return;
    const reader = new FileReader();
    reader.onload = () => {
        db.collection('halcyonSquadProjects').doc(id).update({ image: reader.result });
        input.value = '';
    };
    reader.readAsDataURL(file);
}
function removeSquadProjectImage(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('halcyonSquadProjects').doc(id).update({ image: null });
}
function onWfFactionSelectChange() {
    const select = document.getElementById('wfFactionSelect');
    const input = document.getElementById('wfFaction');
    if (!select || !input) return;
    const isCustom = select.value === '__custom';
    input.style.display = isCustom ? '' : 'none';
    if (!isCustom) input.value = '';
}
function submitCustomEntry() {
    const catEl = document.getElementById('wfCat');
    const nameEl = document.getElementById('wfName');
    const taglineEl = document.getElementById('wfTagline');
    const quoteEl = document.getElementById('wfQuote');
    const factionSelectEl = document.getElementById('wfFactionSelect');
    const factionEl = document.getElementById('wfFaction');
    const oxiriGeneEl = document.getElementById('wfOxiriGene');
    const rangEl = document.getElementById('wfRang');
    const statsEl = document.getElementById('wfStats');
    const specialiteEl = document.getElementById('wfSpecialite');
    const capaciteEl = document.getElementById('wfCapacite');
    const musicEl = document.getElementById('wfMusic');
    const bodyEl = document.getElementById('wfBody');
    const editIdEl = document.getElementById('wfEditId');
    const errEl = document.getElementById('wfError');
    const cat = (catEl?.value || 'personnages');
    const name = (nameEl?.value || '').trim();
    const tagline = (taglineEl?.value || '').trim();
    const quote = (quoteEl?.value || '').trim();
    const factionSelect = factionSelectEl?.value || '';
    const factionId = factionSelect && factionSelect !== '__custom' ? factionSelect : '';
    const faction = factionSelect === '__custom' ? (factionEl?.value || '').trim() : '';
    const oxiriGene = (oxiriGeneEl?.value || '').trim();
    const rang = (rangEl?.value || '').trim();
    const menace = (document.getElementById('wfMenace'))?.value || '';
    const stats = (statsEl?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const specialite = parseWriteBody(specialiteEl?.value || '');
    const capacite = (capaciteEl?.value || '').trim();
    const music = (musicEl?.value || '').trim();
    const linkedIds = Array.from(document.querySelectorAll('.wfLinkedCheck:checked')).map(c => c.value);
    const body = parseWriteBody(bodyEl?.value || '');
    const images = wfImagesDraft.slice();
    const editId = editIdEl?.value || '';
    if (!name || !tagline || body.length === 0) {
        if (errEl) errEl.textContent = 'Remplis au moins le nom, le titre et le texte.';
        return;
    }
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    if (errEl) errEl.textContent = '';
    if (editId) {
        const existing = customEntriesCache.find(c => c.id === editId);
        db.collection('entries').doc(editId).set({
            cat, name, tagline, quote: quote || null, faction: faction || null, factionId: factionId || null, oxiriGene: oxiriGene || null, rang: rang || null, menace: menace || null, stats: stats.length ? stats : null, specialite: specialite.length ? specialite : null, capacite: capacite || null, music: music || null, linkedIds: linkedIds.length ? linkedIds : null, body, images,
            author: existing ? existing.author : (getCurrentUser() || 'aki'),
        }).catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
    } else {
        db.collection('entries').add({
            cat, name, tagline, quote: quote || null, faction: faction || null, factionId: factionId || null, oxiriGene: oxiriGene || null, rang: rang || null, menace: menace || null, stats: stats.length ? stats : null, specialite: specialite.length ? specialite : null, capacite: capacite || null, music: music || null, linkedIds: linkedIds.length ? linkedIds : null, body, images, author: getCurrentUser() || 'aki',
        }).catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
    }
    cancelEditCustomEntry();
}
function editCustomEntry(id) {
    const isHardcoded = ENTRIES_BASE.some(e => e.id === id);
    const rawCustom = isHardcoded ? undefined : customEntriesCache.find(c => c.id === id);
    if (!isHardcoded && !rawCustom) return;
    const entry = isHardcoded ? findEntry(id) : customEntryToEntry(rawCustom);
    if (!entry) return;
    if (!document.getElementById('wfCat')) {
        navigate('ecriture');
        setTimeout(() => editCustomEntry(id), 60);
        return;
    }
    document.getElementById('wfCat').value = entry.cat;
    document.getElementById('wfName').value = entry.name;
    document.getElementById('wfTagline').value = entry.tagline;
    document.getElementById('wfQuote').value = entry.quote || '';
    document.getElementById('wfFactionSelect').value = entry.faction || (entry.factionLabel ? '__custom' : '');
    document.getElementById('wfFaction').value = entry.factionLabel || '';
    onWfFactionSelectChange();
    document.getElementById('wfOxiriGene').value = entry.info["Gène d'Oxiri lié"] || '';
    document.getElementById('wfRang').value = entry.info['Rang'] || entry.info['Rang hybride'] || '';
    document.getElementById('wfMenace').value = entry.menace || '';
    document.getElementById('wfStats').value = (entry.stats || []).join('\n');
    document.getElementById('wfSpecialite').value = (entry.specialite || []).map(decodeBodyLineForEdit).join('\n\n');
    document.getElementById('wfCapacite').value = entry.info['Spécificité'] || entry.info['Capacité'] || '';
    document.getElementById('wfMusic').value = entry.music || '';
    document.querySelectorAll('.wfLinkedCheck').forEach(c => { c.checked = (entry.linkedIds || []).includes(c.value); });
    document.getElementById('wfBody').value = entry.body.map(decodeBodyLineForEdit).join('\n\n');
    document.getElementById('wfEditId').value = id;
    wfImagesDraft = (entry.images || []).map(img => ({ ...img }));
    refreshWfImagesList();
    const btn = document.getElementById('wfSubmitBtn');
    if (btn) btn.textContent = 'Enregistrer les modifications';
    const cancelBtn = document.getElementById('wfCancelBtn');
    if (cancelBtn) cancelBtn.style.display = '';
    document.querySelector('.write-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function cancelEditCustomEntry() {
    document.getElementById('wfEditId').value = '';
    document.getElementById('wfCat').value = 'personnages';
    document.getElementById('wfName').value = '';
    document.getElementById('wfTagline').value = '';
    document.getElementById('wfQuote').value = '';
    document.getElementById('wfFactionSelect').value = '';
    document.getElementById('wfFaction').value = '';
    onWfFactionSelectChange();
    document.getElementById('wfOxiriGene').value = '';
    document.getElementById('wfRang').value = '';
    document.getElementById('wfMenace').value = '';
    document.getElementById('wfStats').value = '';
    document.getElementById('wfSpecialite').value = '';
    document.getElementById('wfCapacite').value = '';
    document.getElementById('wfMusic').value = '';
    document.querySelectorAll('.wfLinkedCheck').forEach(c => { c.checked = false; });
    document.getElementById('wfBody').value = '';
    wfImagesDraft = [];
    refreshWfImagesList();
    const fileEl = document.getElementById('wfImageFile');
    if (fileEl) fileEl.value = '';
    const btn = document.getElementById('wfSubmitBtn');
    if (btn) btn.textContent = 'Publier';
    const cancelBtn = document.getElementById('wfCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
    const errEl = document.getElementById('wfError');
    if (errEl) errEl.textContent = '';
}
function deleteCustomEntry(id) {
    const db = getFirestoreDb();
    if (!db) return;
    const isHardcoded = ENTRIES_BASE.some(e => e.id === id);
    if (isHardcoded) {
        db.collection('entries').doc(id).set({ deleted: true });
    } else {
        db.collection('entries').doc(id).delete();
    }
}
function onFrqFactionSelectChange() {
    const select = document.getElementById('frqFactionSelect');
    const input = document.getElementById('frqFaction');
    if (!select || !input) return;
    const isCustom = select.value === '__custom';
    input.style.display = isCustom ? '' : 'none';
    if (!isCustom) input.value = '';
}
function getFrqOwnerToken() {
    let token = localStorage.getItem('frqOwnerToken');
    if (!token) {
        token = 'anon-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem('frqOwnerToken', token);
    }
    return token;
}
function isMyFicheRequest(r) {
    if (isLoggedIn() && r.author === getCurrentUser()) return true;
    return !!r.ownerToken && r.ownerToken === getFrqOwnerToken();
}
function submitFicheRequest() {
    const nameEl = document.getElementById('frqName');
    const taglineEl = document.getElementById('frqTagline');
    const quoteEl = document.getElementById('frqQuote');
    const factionSelectEl = document.getElementById('frqFactionSelect');
    const factionEl = document.getElementById('frqFaction');
    const oxiriGeneEl = document.getElementById('frqOxiriGene');
    const rangEl = document.getElementById('frqRang');
    const statsEl = document.getElementById('frqStats');
    const specialiteEl = document.getElementById('frqSpecialite');
    const capaciteEl = document.getElementById('frqCapacite');
    const musicEl = document.getElementById('frqMusic');
    const bodyEl = document.getElementById('frqBody');
    const editIdEl = document.getElementById('frqEditId');
    const errEl = document.getElementById('frqError');
    const name = (nameEl?.value || '').trim();
    const tagline = (taglineEl?.value || '').trim();
    const quote = (quoteEl?.value || '').trim();
    const factionSelect = factionSelectEl?.value || '';
    const factionId = factionSelect && factionSelect !== '__custom' ? factionSelect : '';
    const faction = factionSelect === '__custom' ? (factionEl?.value || '').trim() : '';
    const oxiriGene = (oxiriGeneEl?.value || '').trim();
    const rang = (rangEl?.value || '').trim();
    const stats = (statsEl?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const specialite = parseWriteBody(specialiteEl?.value || '');
    const capacite = (capaciteEl?.value || '').trim();
    const music = (musicEl?.value || '').trim();
    const linkedIds = Array.from(document.querySelectorAll('.frqLinkedCheck:checked')).map(c => c.value);
    const body = parseWriteBody(bodyEl?.value || '');
    const images = frqImagesDraft.slice();
    const editId = editIdEl?.value || '';
    if (!name || !tagline || body.length === 0) {
        if (errEl) errEl.textContent = 'Remplis au moins le nom, le titre et le texte.';
        return;
    }
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    if (errEl) errEl.textContent = '';
    const data = {
        name, tagline, quote: quote || null, faction: faction || null, factionId: factionId || null,
        oxiriGene: oxiriGene || null, rang: rang || null, stats: stats.length ? stats : null, specialite: specialite.length ? specialite : null, capacite: capacite || null,
        music: music || null, linkedIds: linkedIds.length ? linkedIds : null, body, images,
        author: getCurrentUser() || 'aki', ownerToken: getFrqOwnerToken(),
    };
    const req = editId ? db.collection('ficheRequests').doc(editId).set(data, { merge: true }) : db.collection('ficheRequests').add(data);
    req.then(() => { cancelFicheRequestForm(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function editFicheRequest(id) {
    const req = ficheRequestsCache.find(r => r.id === id);
    if (!req) return;
    if (!document.getElementById('frqName')) {
        navigate('demande-fiche');
        setTimeout(() => editFicheRequest(id), 60);
        return;
    }
    document.getElementById('frqName').value = req.name;
    document.getElementById('frqTagline').value = req.tagline;
    document.getElementById('frqQuote').value = req.quote || '';
    document.getElementById('frqFactionSelect').value = req.factionId || (req.faction ? '__custom' : '');
    document.getElementById('frqFaction').value = req.faction || '';
    onFrqFactionSelectChange();
    document.getElementById('frqOxiriGene').value = req.oxiriGene || '';
    document.getElementById('frqRang').value = req.rang || '';
    document.getElementById('frqStats').value = (req.stats || []).join('\n');
    document.getElementById('frqSpecialite').value = (req.specialite || []).map(decodeBodyLineForEdit).join('\n\n');
    document.getElementById('frqCapacite').value = req.capacite || '';
    document.getElementById('frqMusic').value = req.music || '';
    document.querySelectorAll('.frqLinkedCheck').forEach(c => { c.checked = (req.linkedIds || []).includes(c.value); });
    document.getElementById('frqBody').value = req.body.map(decodeBodyLineForEdit).join('\n\n');
    document.getElementById('frqEditId').value = id;
    frqImagesDraft = (req.images || []).map(img => ({ ...img }));
    refreshFrqImagesList();
    const btn = document.getElementById('frqSubmitBtn');
    if (btn) btn.textContent = 'Enregistrer les modifications';
    const cancelBtn = document.getElementById('frqCancelBtn');
    if (cancelBtn) cancelBtn.style.display = '';
    document.querySelector('.write-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function cancelFicheRequestForm() {
    document.getElementById('frqEditId').value = '';
    document.getElementById('frqName').value = '';
    document.getElementById('frqTagline').value = '';
    document.getElementById('frqQuote').value = '';
    document.getElementById('frqFactionSelect').value = '';
    document.getElementById('frqFaction').value = '';
    onFrqFactionSelectChange();
    document.getElementById('frqOxiriGene').value = '';
    document.getElementById('frqRang').value = '';
    document.getElementById('frqStats').value = '';
    document.getElementById('frqSpecialite').value = '';
    document.getElementById('frqCapacite').value = '';
    document.getElementById('frqMusic').value = '';
    document.querySelectorAll('.frqLinkedCheck').forEach(c => { c.checked = false; });
    document.getElementById('frqBody').value = '';
    frqImagesDraft = [];
    refreshFrqImagesList();
    const fileEl = document.getElementById('frqImageFile');
    if (fileEl) fileEl.value = '';
    const btn = document.getElementById('frqSubmitBtn');
    if (btn) btn.textContent = 'Envoyer ma fiche';
    const cancelBtn = document.getElementById('frqCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
    const errEl = document.getElementById('frqError');
    if (errEl) errEl.textContent = '';
}
function deleteFicheRequest(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('ficheRequests').doc(id).delete();
}
function validateFicheRequest(id) {
    const db = getFirestoreDb();
    if (!db) return;
    const req = ficheRequestsCache.find(r => r.id === id);
    if (!req) return;
    if (!confirm(`Valider la fiche de ${req.name} et la publier dans Personnages ?`)) return;
    db.collection('entries').add({
        cat: 'personnages', name: req.name, tagline: req.tagline, quote: req.quote || null,
        faction: req.faction || null, factionId: req.factionId || null, oxiriGene: req.oxiriGene || null,
        rang: req.rang || null, stats: req.stats && req.stats.length ? req.stats : null,
        specialite: req.specialite && req.specialite.length ? req.specialite : null, capacite: req.capacite || null,
        music: req.music || null, linkedIds: req.linkedIds && req.linkedIds.length ? req.linkedIds : null,
        body: req.body, images: req.images || [], author: req.author,
    }).then(() => {
        db.collection('ficheRequests').doc(id).delete();
    });
}

function submitChronoEvent() {
    const dateEl = document.getElementById('ceDate');
    const titleEl = document.getElementById('ceTitle');
    const bodyEl = document.getElementById('ceBody');
    const editIdEl = document.getElementById('ceEditId');
    const errEl = document.getElementById('ceError');
    const date = (dateEl?.value || '').trim();
    const title = (titleEl?.value || '').trim();
    const tags = Array.from(document.querySelectorAll('.ceTagCheck:checked')).map(c => c.value);
    const body = parseChronoBody(bodyEl?.value || '');
    const editId = editIdEl?.value || '';
    if (!date || !title || body.length === 0) {
        if (errEl) errEl.textContent = 'Remplis au moins la date, le titre et le texte.';
        return;
    }
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    if (errEl) errEl.textContent = '';
    if (editId) {
        db.collection('chronoEvents').doc(editId).set({ date, title, tags, body })
            .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
    } else {
        db.collection('chronoEvents').add({ date, title, tags, body })
            .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
    }
    cancelEditChronoEvent();
}
function editChronoEvent(id) {
    const source = customChronoCache.find(c => c.id === id) || CHRONO_EVENTS.find(e => e.id === id);
    if (!source) return;
    navigate('ecriture');
    setTimeout(() => {
        document.getElementById('ceDate').value = source.date;
        document.getElementById('ceTitle').value = source.title;
        document.getElementById('ceBody').value = chronoBodyToText(source.body);
        document.querySelectorAll('.ceTagCheck').forEach(c => { c.checked = source.tags.includes(c.value); });
        document.getElementById('ceEditId').value = id;
        const btn = document.getElementById('ceSubmitBtn');
        if (btn) btn.textContent = 'Enregistrer les modifications';
        const cancelBtn = document.getElementById('ceCancelBtn');
        if (cancelBtn) cancelBtn.style.display = '';
        document.getElementById('chronoWriteForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
}
function cancelEditChronoEvent() {
    const dateEl = document.getElementById('ceDate');
    const titleEl = document.getElementById('ceTitle');
    const bodyEl = document.getElementById('ceBody');
    const editIdEl = document.getElementById('ceEditId');
    if (dateEl) dateEl.value = '';
    if (titleEl) titleEl.value = '';
    if (bodyEl) bodyEl.value = '';
    if (editIdEl) editIdEl.value = '';
    document.querySelectorAll('.ceTagCheck').forEach(c => { c.checked = false; });
    const btn = document.getElementById('ceSubmitBtn');
    if (btn) btn.textContent = "Publier l'événement";
    const cancelBtn = document.getElementById('ceCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
    const errEl = document.getElementById('ceError');
    if (errEl) errEl.textContent = '';
}
function deleteChronoEvent(id) {
    const db = getFirestoreDb();
    if (!db) return;
    const isOriginal = CHRONO_EVENTS.some(ev => ev.id === id);
    if (isOriginal) {
        db.collection('chronoEvents').doc(id).set({ deleted: true });
    } else {
        db.collection('chronoEvents').doc(id).delete();
    }
}

const AVATAR_KEY = 'akiAvatar';

function avatarKey() {
    return AVATAR_KEY + '_' + (getCurrentUser() || 'guest');
}
function getAvatar() {
    return localStorage.getItem(avatarKey());
}
function setAvatarFromFile(file) {
    if (file.size > 2 * 1024 * 1024) { alert('Image trop lourde (2 Mo maximum).'); return; }
    const reader = new FileReader();
    reader.onload = () => {
        try {
            localStorage.setItem(avatarKey(), reader.result);
        } catch {
            alert("Impossible d'enregistrer cette image (trop volumineuse pour le stockage local).");
            return;
        }
        updateAuthUI();
        if ((window.location.hash || '').includes('compte')) render();
    };
    reader.readAsDataURL(file);
}
function removeAvatar() {
    localStorage.removeItem(avatarKey());
    updateAuthUI();
    if ((window.location.hash || '').includes('compte')) render();
}
function getCustomPagesRaw() {
    return customPagesCache;
}
function refreshCustomNavLinks() {
    const wrap = document.getElementById('customNavLinksWrap');
    if (!wrap) return;
    wrap.innerHTML = customPagesCache.map(p => `
    <a class="nav-link" data-route="page-${p.id}" onclick="navigate('page-${p.id}')">
      <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      ${esc(p.label)}
    </a>`).join('');
}
function addCustomNavPage() {
    const labelEl = document.getElementById('cnpLabel');
    const bodyEl = document.getElementById('cnpBody');
    const errEl = document.getElementById('cnpError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const label = (labelEl?.value || '').trim();
    const body = parseWriteBody(bodyEl?.value || '');
    if (!label) {
        if (errEl) errEl.textContent = "Donne un nom à l'onglet.";
        return;
    }
    if (errEl) errEl.textContent = '';
    db.collection('navPages').add({ label, body })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function deleteCustomNavPage(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('navPages').doc(id).delete().then(() => {
        if ((window.location.hash || '').replace('#', '') === 'page-' + id) navigate('home');
    });
}
function toggleHalcyonEditMode() {
    halcyonEditMode = !halcyonEditMode;
    render();
}
function saveHalcyonDirigeant() {
    const nameEl = document.getElementById('hiDirigeant');
    const descEl = document.getElementById('hiDirigeantDesc');
    const errEl = document.getElementById('hiError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const dirigeant = (nameEl?.value || '').trim();
    const dirigeantDesc = (descEl?.value || '').trim();
    if (errEl) errEl.textContent = '';
    db.collection('halcyonInfo').doc('main').set({ dirigeant, dirigeantDesc })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function addHalcyonTierMember(tierId) {
    const selectEl = document.getElementById('htmSelect-' + tierId);
    const errEl = document.getElementById('htmError-' + tierId);
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const entryId = selectEl?.value || '';
    if (!entryId) { if (errEl) errEl.textContent = 'Choisis un personnage.'; return; }
    if (errEl) errEl.textContent = '';
    db.collection('halcyonTierMembers').add({ tierId, entryId })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function deleteHalcyonTierMember(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('halcyonTierMembers').doc(id).delete();
}
function addOrgTier(besideId) {
    const labelEl = document.getElementById('otLabel');
    const descEl = document.getElementById('otDesc');
    const errEl = document.getElementById('otError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const label = (labelEl?.value || '').trim();
    const desc = parseWriteBody(descEl?.value || '');
    if (!label) { if (errEl) errEl.textContent = 'Donne un nom au palier.'; return; }
    if (errEl) errEl.textContent = '';
    const tiers = getAllHierarchyTiers();
    let position;
    if (besideId === 'top') position = (tiers[0]?.position ?? 0) - 10;
    else if (besideId === 'bottom') position = (tiers[tiers.length - 1]?.position ?? 0) + 10;
    else {
        const ref = besideId ? tiers.find(t => t.id === besideId) : undefined;
        position = ref ? ref.position : (tiers[tiers.length - 1]?.position ?? 0) + 10;
    }
    db.collection('halcyonTierOverrides').add({ label, desc, position })
        .then(() => {
            if (labelEl) labelEl.value = '';
            if (descEl) descEl.value = '';
        })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function toggleOrgTierEditMode(id) {
    orgTierEditId = orgTierEditId === id ? null : id;
    render();
}
function saveOrgTier(id) {
    const labelEl = document.getElementById('otEditLabel-' + id);
    const descEl = document.getElementById('otEditDesc-' + id);
    const errEl = document.getElementById('otEditError-' + id);
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const label = (labelEl?.value || '').trim();
    const desc = parseWriteBody(descEl?.value || '');
    if (!label) { if (errEl) errEl.textContent = 'Donne un nom au palier.'; return; }
    if (errEl) errEl.textContent = '';
    db.collection('halcyonTierOverrides').doc(id).set({ label, desc }, { merge: true })
        .then(() => { orgTierEditId = null; render(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function deleteOrgTier(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('halcyonTierOverrides').doc(id).delete();
}
function removeOrgTierBaseMember(tierId, entryId) {
    const db = getFirestoreDb();
    if (!db) return;
    const tier = getAllHierarchyTiers().find(t => t.id === tierId);
    if (!tier) return;
    const memberIds = tier.memberIds.filter(id => id !== entryId);
    db.collection('halcyonTierOverrides').doc(tierId).set({ memberIds }, { merge: true });
}
function addHalcyonSquadMember(squadId) {
    const selectEl = document.getElementById('hsmSelect-' + squadId);
    const errEl = document.getElementById('hsmError-' + squadId);
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const entryId = selectEl?.value || '';
    if (!entryId) { if (errEl) errEl.textContent = 'Choisis un personnage.'; return; }
    if (errEl) errEl.textContent = '';
    db.collection('halcyonSquadMembers').add({ squadId, entryId })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function deleteHalcyonSquadMember(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('halcyonSquadMembers').doc(id).delete();
}
function addHalcyonSquad() {
    const nameEl = document.getElementById('hsqName');
    const descEl = document.getElementById('hsqDesc');
    const errEl = document.getElementById('hsqError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const name = (nameEl?.value || '').trim();
    const desc = (descEl?.value || '').trim();
    if (!name) { if (errEl) errEl.textContent = "Donne un nom à l'escadron."; return; }
    if (errEl) errEl.textContent = '';
    db.collection('halcyonSquads').add({ name, desc })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function deleteHalcyonSquad(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('halcyonSquads').doc(id).delete();
}
function allCharacterEntries() {
    return ENTRIES.filter(e => e.cat === 'personnages');
}
function getAllSquads() {
    const overridesById = {};
    const customList = [];
    halcyonSquadDocsCache.forEach(doc => {
        if (SQUADS.some(s => s.id === doc.id)) overridesById[doc.id] = doc;
        else customList.push({
            id: doc.id, name: doc.name || '', desc: doc.desc || '',
            tag: doc.tag, category: doc.category, image: doc.image, logo: doc.logo, music: doc.music, body: doc.body,
        });
    });
    const merged = SQUADS.map(s => {
        const ov = overridesById[s.id];
        if (!ov) return s;
        return {
            ...s,
            name: ov.name || s.name,
            desc: ov.desc || s.desc,
            tag: ov.tag !== undefined ? ov.tag : s.tag,
            category: ov.category !== undefined ? ov.category : s.category,
            image: ov.image !== undefined ? ov.image : s.image,
            logo: ov.logo !== undefined ? ov.logo : s.logo,
            music: ov.music !== undefined ? ov.music : s.music,
            body: ov.body !== undefined ? ov.body : s.body,
        };
    });
    return [...merged, ...customList];
}
function saveSquadDossier(id) {
    const nameEl = document.getElementById('sqdName');
    const descEl = document.getElementById('sqdDesc');
    const tagEl = document.getElementById('sqdTag');
    const categoryEl = document.getElementById('sqdCategory');
    const musicEl = document.getElementById('sqdMusic');
    const bodyEl = document.getElementById('sqdBody');
    const errEl = document.getElementById('sqdError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const name = (nameEl?.value || '').trim();
    const desc = (descEl?.value || '').trim();
    if (!name) { if (errEl) errEl.textContent = "Donne un nom à l'escadron."; return; }
    if (errEl) errEl.textContent = '';
    const body = parseWriteBody(bodyEl?.value || '');
    db.collection('halcyonSquads').doc(id).set({
        name, desc,
        tag: (tagEl?.value || '').trim(),
        category: (categoryEl?.value || '').trim(),
        image: sqdImageDraft,
        logo: sqdLogoDraft,
        music: (musicEl?.value || '').trim(),
        body,
    }, { merge: true })
        .then(() => { squadDossierEditId = null; render(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function toggleSquadDossierEditMode(id) {
    const wasEditingThis = squadDossierEditId === id;
    squadDossierEditId = wasEditingThis ? null : id;
    if (!wasEditingThis) {
        const squad = getAllSquads().find(s => s.id === id);
        sqdImageDraft = squad?.image || '';
        sqdLogoDraft = squad?.logo || '';
    }
    render();
}
function saveOrganisationForm() {
    const editIdEl = document.getElementById('orgfEditId');
    const nameEl = document.getElementById('orgfName');
    const tagEl = document.getElementById('orgfTag');
    const categoryEl = document.getElementById('orgfCategory');
    const descEl = document.getElementById('orgfDesc');
    const errEl = document.getElementById('orgfError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const editId = editIdEl?.value || '';
    const name = (nameEl?.value || '').trim();
    if (!name) { if (errEl) errEl.textContent = "Donne un nom à l'organisation."; return; }
    if (errEl) errEl.textContent = '';
    const data = {
        name,
        tag: (tagEl?.value || '').trim(),
        category: (categoryEl?.value || '').trim(),
        desc: (descEl?.value || '').trim(),
        image: orgfImageDraft,
        logo: orgfLogoDraft,
    };
    const req = editId ? db.collection('organisations').doc(editId).set(data, { merge: true }) : db.collection('organisations').add(data);
    req.then(() => { cancelEditOrganisationForm(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function editOrganisationForm(id) {
    const org = getAllOrganisations().find(o => o.id === id);
    if (!org) return;
    document.getElementById('orgfEditId').value = id;
    document.getElementById('orgfName').value = org.name;
    document.getElementById('orgfTag').value = org.tag || '';
    document.getElementById('orgfCategory').value = org.category || '';
    document.getElementById('orgfDesc').value = org.desc;
    orgfImageDraft = org.image || '';
    orgfLogoDraft = org.logo || '';
    refreshOrgFormImagePreviews();
    const btn = document.getElementById('orgfSubmitBtn');
    if (btn) btn.textContent = 'Enregistrer les modifications';
    const cancelBtn = document.getElementById('orgfCancelBtn');
    if (cancelBtn) cancelBtn.style.display = '';
    document.querySelector('.write-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function cancelEditOrganisationForm() {
    const editIdEl = document.getElementById('orgfEditId');
    const nameEl = document.getElementById('orgfName');
    const tagEl = document.getElementById('orgfTag');
    const categoryEl = document.getElementById('orgfCategory');
    const descEl = document.getElementById('orgfDesc');
    if (editIdEl) editIdEl.value = '';
    if (nameEl) nameEl.value = '';
    if (tagEl) tagEl.value = '';
    if (categoryEl) categoryEl.value = '';
    if (descEl) descEl.value = '';
    orgfImageDraft = '';
    orgfLogoDraft = '';
    refreshOrgFormImagePreviews();
    const btn = document.getElementById('orgfSubmitBtn');
    if (btn) btn.textContent = "Ajouter l'organisation";
    const cancelBtn = document.getElementById('orgfCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
}
function deleteOrganisation(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('organisations').doc(id).delete();
}
function saveOrganisationDossier(id) {
    const nameEl = document.getElementById('orgdName');
    const descEl = document.getElementById('orgdDesc');
    const tagEl = document.getElementById('orgdTag');
    const categoryEl = document.getElementById('orgdCategory');
    const musicEl = document.getElementById('orgdMusic');
    const bodyEl = document.getElementById('orgdBody');
    const errEl = document.getElementById('orgdError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const name = (nameEl?.value || '').trim();
    const desc = (descEl?.value || '').trim();
    if (!name) { if (errEl) errEl.textContent = "Donne un nom à l'organisation."; return; }
    if (errEl) errEl.textContent = '';
    const body = parseWriteBody(bodyEl?.value || '');
    db.collection('organisations').doc(id).set({
        name, desc,
        tag: (tagEl?.value || '').trim(),
        category: (categoryEl?.value || '').trim(),
        image: orgdImageDraft,
        logo: orgdLogoDraft,
        music: (musicEl?.value || '').trim(),
        body,
    }, { merge: true })
        .then(() => { orgDossierEditId = null; render(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function toggleOrgDossierEditMode(id) {
    const wasEditingThis = orgDossierEditId === id;
    orgDossierEditId = wasEditingThis ? null : id;
    if (!wasEditingThis) {
        const org = getAllOrganisations().find(o => o.id === id);
        orgdImageDraft = org?.image || '';
        orgdLogoDraft = org?.logo || '';
    }
    render();
}
function addSquadProject(squadId) {
    const titleEl = document.getElementById('spjTitle-' + squadId);
    const descEl = document.getElementById('spjDesc-' + squadId);
    const typeEl = document.getElementById('spjType-' + squadId);
    const noteEl = document.getElementById('spjNote-' + squadId);
    const errEl = document.getElementById('spjError-' + squadId);
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const title = (titleEl?.value || '').trim();
    const desc = (descEl?.value || '').trim();
    const type = typeEl?.value || 'projet';
    const note = (noteEl?.value || '').trim();
    if (!title) { if (errEl) errEl.textContent = 'Donne un titre au projet.'; return; }
    if (errEl) errEl.textContent = '';
    const image = spjImageDraft[squadId] || null;
    db.collection('halcyonSquadProjects').add({ squadId, title, desc, image, type, note: note || null })
        .then(() => {
            if (titleEl) titleEl.value = '';
            if (descEl) descEl.value = '';
            if (typeEl) typeEl.value = 'projet';
            if (noteEl) noteEl.value = '';
            delete spjImageDraft[squadId];
            refreshNewSquadProjectImagePreview(squadId);
        })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function deleteSquadProject(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('halcyonSquadProjects').doc(id).delete();
}
function toggleSquadProjectEditMode(id) {
    squadProjectEditId = squadProjectEditId === id ? null : id;
    render();
}
function saveSquadProject(id) {
    const titleEl = document.getElementById('spjEditTitle-' + id);
    const descEl = document.getElementById('spjEditDesc-' + id);
    const typeEl = document.getElementById('spjEditType-' + id);
    const noteEl = document.getElementById('spjEditNote-' + id);
    const errEl = document.getElementById('spjEditError-' + id);
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const title = (titleEl?.value || '').trim();
    const desc = (descEl?.value || '').trim();
    const type = typeEl?.value || 'projet';
    const note = (noteEl?.value || '').trim();
    if (!title) { if (errEl) errEl.textContent = 'Donne un titre au projet.'; return; }
    if (errEl) errEl.textContent = '';
    db.collection('halcyonSquadProjects').doc(id).update({ title, desc, type, note: note || null })
        .then(() => { squadProjectEditId = null; render(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function handleSecretFileImage(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (file.size > SECRET_IMAGE_BUDGET_BYTES) {
        alert(`Image trop lourde : 700 Ko maximum.`);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        sfImageDraft = reader.result;
        input.value = '';
        refreshSecretFileImagePreview();
    };
    reader.readAsDataURL(file);
}
function removeSecretFileImage() {
    sfImageDraft = '';
    refreshSecretFileImagePreview();
}
function secretFileImagePreviewHtml() {
    return sfImageDraft
        ? `<div class="write-image-item"><img src="${sfImageDraft}" alt=""><span class="btn btn-ghost" onclick="removeSecretFileImage()">Retirer</span></div>`
        : '';
}
function refreshSecretFileImagePreview() {
    const wrap = document.getElementById('sfImagePreview');
    if (wrap) wrap.innerHTML = secretFileImagePreviewHtml();
}
function saveSecretFile() {
    const editIdEl = document.getElementById('sfEditId');
    const titleEl = document.getElementById('sfTitle');
    const dangerEl = document.getElementById('sfDanger');
    const bodyEl = document.getElementById('sfBody');
    const errEl = document.getElementById('sfError');
    const db = getFirestoreDb();
    if (!db) { if (errEl) errEl.textContent = 'Connexion au serveur indisponible.'; return; }
    const editId = editIdEl?.value || '';
    const title = (titleEl?.value || '').trim();
    const danger = (dangerEl?.value || '').trim();
    const body = parseWriteBody(bodyEl?.value || '');
    if (!title) { if (errEl) errEl.textContent = 'Donne un titre au fichier.'; return; }
    if (!body.length) { if (errEl) errEl.textContent = 'Écris au moins une ligne de texte.'; return; }
    if (errEl) errEl.textContent = '';
    const image = sfImageDraft;
    const data = { title, danger, body, image, author: getCurrentUser() || 'aki' };
    const req = editId ? db.collection('secretFiles').doc(editId).update(data) : db.collection('secretFiles').add(data);
    req.then(() => { cancelEditSecretFile(); })
        .catch((err) => { if (errEl) errEl.textContent = 'Erreur : ' + err.message; });
}
function editSecretFile(id) {
    const file = secretFilesCache.find(s => s.id === id);
    if (!file) return;
    document.getElementById('sfEditId').value = id;
    document.getElementById('sfTitle').value = file.title;
    document.getElementById('sfDanger').value = file.danger || '';
    document.getElementById('sfBody').value = file.body.map(decodeBodyLineForEdit).join('\n\n');
    sfImageDraft = file.image || '';
    refreshSecretFileImagePreview();
    const btn = document.getElementById('sfSubmitBtn');
    if (btn) btn.textContent = 'Enregistrer les modifications';
    const cancelBtn = document.getElementById('sfCancelBtn');
    if (cancelBtn) cancelBtn.style.display = '';
    document.querySelector('.write-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function cancelEditSecretFile() {
    const editIdEl = document.getElementById('sfEditId');
    const titleEl = document.getElementById('sfTitle');
    const dangerEl = document.getElementById('sfDanger');
    const bodyEl = document.getElementById('sfBody');
    if (editIdEl) editIdEl.value = '';
    if (titleEl) titleEl.value = '';
    if (dangerEl) dangerEl.value = '';
    if (bodyEl) bodyEl.value = '';
    sfImageDraft = '';
    refreshSecretFileImagePreview();
    const btn = document.getElementById('sfSubmitBtn');
    if (btn) btn.textContent = 'Ajouter le fichier';
    const cancelBtn = document.getElementById('sfCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
}
function deleteSecretFile(id) {
    const db = getFirestoreDb();
    if (!db) return;
    db.collection('secretFiles').doc(id).delete();
}
function renderCustomPage(id) {
    const page = customPagesCache.find(p => p.id === id);
    if (!page) return renderNotFound();
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / ${esc(page.label)}</div>
    <h1 style="font-size:26px; margin-bottom:16px;">${esc(page.label)}</h1>
    <div class="custom-page-body">
      ${page.body.length ? renderRichBody(page.body) : `<p style="color:var(--text-dim)">Page vide.</p>`}
    </div>
  `;
}
/* ---------------- Gacha (compte d'Aki uniquement) ----------------
   Portail d'invocation : cartes à collectionner façon TCG tirées de l'univers (personnages, armes, artefacts, lieux, bestiaire, objets).
   Raretés 3★ / 4★ / 5★ et « Oxirien » (la vedette de bannière). Pity Oxirien à 80, pity doux à partir de 66 ; 4★ garanti toutes les 10.
   Monnaie : cristaux d'Essence (160 par invocation). État sauvegardé dans cityPages/gacha-aki (+ copie locale). */

const GC_PLAYERS = ['aki', 'wingless', 'pencry'];
// Réglages de la bannière et des cartes : ceux d'Aki s'appliquent à tous les joueurs.
const GC_CFG_KEYS = ['star', 'title', 'bimg', 'rar', 'quotes', 'stats', 'custom', 'cardOv', 'hidden', 'btitles', 'bimgs', 'gifts', 'fx'];
// Cristaux offerts par Aki à certains joueurs : chacun récupère ses dons une seule fois en ouvrant le gacha.
const GC_GIFTS = [];
let gcGiftBusy = false;

function gcClaimGifts(st) {
  if(!gcAllowed() || !gcFromDb || gcGiftBusy) return;
  const got = st.gotGifts || [];
  const all = GC_GIFTS.concat(st.gifts || []);
  let n = 0;
  const me = gcMe();
  let msg = '';
  all.forEach((g) => {
    if(!g || !g.id || got.indexOf(g.id) >= 0 || !(g.n > 0)) return;
    if(g.to && g.to.indexOf(me) < 0) return;
    got.push(g.id);
    n += g.n;
    if(g.msg) msg = g.msg;
  });
  if(!n) return;
  st.gotGifts = got;
  st.cur += n;
  gcGiftBusy = true;
  window.setTimeout(() => {
    gcGiftBusy = false;
    gcSave();
    gcUpdateHud();
    gcToast('Cadeau d’Aki : +' + gcFmt(n) + ' cristaux d’Essence' + (msg ? ' — « ' + msg + ' »' : ''));
  }, 0);
}

// Aki donne des cristaux aux joueurs de son choix (ils les reçoivent à leur prochaine ouverture du gacha).
function gcGiftAll() {
  if(!isAki()) return;
  gcModal(`<h3>Donner des cristaux</h3>
    <p class="gc-note" style="margin:0 0 14px">Les joueurs choisis les reçoivent une seule fois, à leur prochaine ouverture du gacha (tout de suite s'ils l'ont déjà ouvert).</p>
    <div class="gc-f"><span>À qui ?</span><div class="gc-gift-to">${GC_PLAYERS.map(u => `<label><input type="checkbox" value="${escAttr(u)}" checked> ${esc(gcName(u))}</label>`).join('')}</div></div>
    <label class="gc-f"><span>Nombre de cristaux</span><input id="gcGiftN" type="number" min="1" step="160" value="3200"></label>
    <label class="gc-f"><span>Petit mot (facultatif)</span><input id="gcGiftMsg" type="text" maxlength="80" placeholder="Bon tirage !"></label>
    <div class="gc-m-act"><button type="button" class="gc-btn" onclick="gcSendGift()">Envoyer</button></div>`, 'gc-m-form');
}

function gcSendGift() {
  if(!isAki()) return;
  const to = Array.from(document.querySelectorAll('.gc-gift-to input:checked')).map(i => i.value);
  const n = parseInt((document.getElementById('gcGiftN'))?.value || '', 10);
  const msg = ((document.getElementById('gcGiftMsg'))?.value || '').trim();
  if(!to.length){ gcToast('Choisis au moins un joueur.'); return; }
  if(!(n > 0)){ gcToast('Indique un nombre de cristaux.'); return; }
  const st = gcLoad();
  st.gifts = (st.gifts || []).concat([{ id: 'g-' + Date.now().toString(36), n, to, msg }]).slice(-40);
  gcSave();
  gcCloseModal();
  gcToast(gcFmt(n) + ' cristaux envoyés à ' + to.map(gcName).join(', '));
  gcClaimGifts(st);
}
// Part des invocations Oxiriennes qui donnent la vedette du portail (le reste : un des autres Oxiriens).
const GC_FEAT = 0.6;
const GC_NEW = 1600;
let gcStateUser = '';

function gcMe() {
  return getCurrentUser() || '';
}

function gcAllowed() {
  return GC_PLAYERS.indexOf(gcMe()) >= 0;
}

function gcDocOf(u) {
  return 'gacha-' + u;
}

function gcLsKey() {
  return gcMe() === 'aki' ? 'akiGachaState' : 'akiGachaState-' + gcMe();
}

function gcName(u) {
  return u ? u.charAt(0).toUpperCase() + u.slice(1) : '';
}

let gcCfgRaw = '';
let gcCfgLast = '';

function gcParse(v) {
  try { return typeof v === 'string' && v ? JSON.parse(v) : null; } catch(e){ return null; }
}

// Sauvegarde d'un joueur : texte JSON complet (gcj) ; l'ancien champ « gc » (fusionné par Firestore) sert de repli.
function gcDocState(u) {
  const d = (cityPagesCache)[gcDocOf(u)];
  if(!d) return null;
  return gcParse(d.gcj) || d.gc || null;
}

// Images d'origine des cartes tirées du site (avant modification) : une image identique n'a pas besoin d'être copiée dans la config.
const gcBaseImgs = {};

function gcCfgOf(st) {
  const o = {};
  GC_CFG_KEYS.forEach(k => { o[k] = st[k] === undefined ? null : st[k]; });
  if(o.cardOv){
    const ov = {};
    Object.keys(o.cardOv).forEach(id => {
      const x = o.cardOv[id];
      if(x && typeof x.img === 'string' && x.img.length > 200 && x.img === gcBaseImgs[id]){ const y = { ...x }; delete y.img; ov[id] = y; }
      else ov[id] = x;
    });
    o.cardOv = ov;
  }
  return JSON.stringify(o);
}

// Réglages des cartes et de la bannière, communs à tous les joueurs : document gacha-cfg (repli : la sauvegarde d'Aki).
function gcSharedCfg() {
  const d = (cityPagesCache)['gacha-cfg'];
  return (d && gcParse(d.cfgj)) || gcDocState('aki');
}

function gcApplyCfg(st) {
  const d = (cityPagesCache)['gacha-cfg'];
  gcCfgRaw = d && d.cfgj ? d.cfgj : '';
  const cfg = gcSharedCfg();
  if(!cfg) return;
  GC_CFG_KEYS.forEach(k => { if(cfg[k] !== undefined && cfg[k] !== null) st[k] = JSON.parse(JSON.stringify(cfg[k])); });
  if(!st.star) st.star = gcDefaultStar();
  gcCfgLast = gcCfgOf(st);
}

function gcWriteCfg(st) {
  const j = gcCfgOf(st);
  gcCfgLast = j;
  gcCfgRaw = j;
  (cityPagesCache)['gacha-cfg'] = { ...((cityPagesCache)['gacha-cfg'] || {}), cfgj: j };
  writeCityPatch('gacha-cfg', { cfgj: j }).catch(err => console.error('Gacha : réglages des cartes non enregistrés', err));
}
const GC_COST = 160;
const GC_START = 160000;
const GC_DAILY = 1600;
const GC_REFUND = { '3': 10, '4': 40, '5': 160, 'o': 480 };
const GC_KINDS = { perso: 'Personnage', artefact: 'Artefact', arme: 'Arme', lieu: 'Lieu', bete: 'Bestiaire', objet: 'Objet', sort: 'Sortilège' };
const GC_RLABEL = { '3': '★★★', '4': '★★★★', '5': '★★★★★', 'o': 'OXIRIEN' };
let gcState = null;
let gcTab = 'banner';
let gcFilterK = 'all';
let gcFilterR = 'all';
let gcSaveTimer = 0;
let gcBusy = false;

function isAki() {
  return getCurrentUser() === 'aki';
}

function gcNorm(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// Vedette historique (portail principal) : le personnage choisi dans l'éditeur de bannière.
function gcLegacyStarId() {
  const st = gcLoad();
  return st.star && st.star.indexOf('c:') === 0 ? st.star : 'p:' + st.star;
}

// Tous les personnages Oxiriens disponibles : chacun a son propre portail.
function gcOxList() {
  const main = gcLegacyStarId();
  return gcPool().filter(c => c.r === 'o' && !c.nopull).sort((a, b) => (a.id === main ? -1 : 0) - (b.id === main ? -1 : 0) || a.name.localeCompare(b.name));
}

// Vedette du portail affiché : celui choisi par le joueur, sinon le portail principal.
function gcStarId() {
  const st = gcLoad();
  if(st.bsel && gcOxList().some(c => c.id === st.bsel)) return st.bsel;
  return gcLegacyStarId();
}

function gcBannerTitle(c) {
  const st = gcLoad();
  if(!c) return st.title;
  if(st.btitles && st.btitles[c.id]) return st.btitles[c.id];
  if(c.id === gcLegacyStarId()) return st.title;
  const fn = c.name.split(' ')[0];
  return /^[aeiouyhâàéèêëîïôûüAEIOUYHÂÀÉÈÊËÎÏÔÛÜ]/.test(fn) ? 'Écho d’' + fn : 'Écho de ' + fn;
}

function gcSetBanner(id) {
  const st = gcLoad();
  st.bsel = id;
  gcSave();
  gcRenderView();
}

function gcPortalsHtml() {
  const L = gcOxList();
  if(L.length < 2) return '';
  const sid = gcStarId();
  return `<div class="bx-sel"><span>PORTAILS</span><div>${L.map(c => `<button type="button" class="${c.id === sid ? 'on' : ''}" onclick="gcSetBanner('${escAttr(c.id)}')">${c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph">${esc(gcInitials(c.name))}</i>`}<b>${esc(c.name)}</b><small>${esc(gcBannerTitle(c))}</small></button>`).join('')}</div></div>`;
}

function gcDefaultStar() {
  const ch = ENTRIES.filter(e => e.cat === 'personnages');
  const a = ch.find(e => gcNorm(e.name).indexOf('aelys') >= 0);
  return a ? a.id : (ch[0] ? ch[0].id : '');
}

function gcBlank() {
  return { cur: isAki() ? GC_START : GC_NEW, pO: 0, p4: 0, coll: {}, hist: [], star: gcDefaultStar(), title: "Écho d'Oxiri", bimg: '', rar: {}, daily: '', total: 0, quotes: {}, stats: {}, duel: { w: 0, l: 0 }, starter: false, diff: 'normal', dmusic: '', dmusicVol: 60, dmusicOff: false, epoch: 0, deck: [], sfxVol: 70, custom: [], story: { cleared: {} } };
}

// La base est-elle déjà chargée ? Tant qu'elle ne l'est pas, on ne réécrit jamais la sauvegarde distante.
let gcFromDb = false;

function gcDbReady() {
  return Object.keys(cityPagesCache).length > 0;
}

function gcLoad() {
  if(gcState && gcStateUser !== gcMe()){ gcState = null; gcFromDb = false; gcPv = null; gcCfgLast = ''; gcCfgRaw = ''; }
  if(gcState){
    const cd = (cityPagesCache)['gacha-cfg'];
    if(cd && cd.cfgj && cd.cfgj !== gcCfgRaw){ gcApplyCfg(gcState); gcClaimGifts(gcState); }
    return gcState;
  }
  let src = gcDocState(gcMe());
  let local = null;
  try { const raw = localStorage.getItem(gcLsKey()); if(raw) local = JSON.parse(raw); } catch(e){ local = null; }
  if(gcDbReady()) gcFromDb = true;
  // garde la sauvegarde la plus avancée (plus grand nombre d'invocations) entre la base et la copie locale
  // une remise à zéro (epoch plus récent) l'emporte toujours ; sinon on garde la sauvegarde avec le plus d'invocations
  if(!src || (local && ((local.epoch || 0) > (src.epoch || 0) || ((local.epoch || 0) === (src.epoch || 0) && (local.total || 0) > (src.total || 0))))) src = local || src;
  const b = gcBlank();
  gcState = src ? { ...b, ...src, coll: { ...(src.coll || {}) }, rar: { ...(src.rar || {}) }, custom: (src.custom || []).slice(), cardOv: { ...(src.cardOv || {}) }, hidden: { ...(src.hidden || {}) }, story: { cleared: { ...((src.story && src.story.cleared) || {}) } }, quotes: { ...(src.quotes || {}) }, stats: { ...(src.stats || {}) }, duel: { w: 0, l: 0, ...(src.duel || {}) }, hist: (src.hist || []).slice(0, 150) } : b;
  if(!gcState.star) gcState.star = gcDefaultStar();
  gcStateUser = gcMe();
  if(gcDbReady()){
    // première fois : Aki publie ses réglages de cartes pour tout le monde
    if((cityPagesCache)['gacha-cfg'] || !isAki()) gcApplyCfg(gcState);
    else if(gcAllowed()) gcWriteCfg(gcState);
    gcClaimGifts(gcState);
  }
  return gcState;
}

function gcSave() {
  const st = gcState;
  if(!st) return;
  try { localStorage.setItem(gcLsKey(), JSON.stringify(st)); } catch(e){ /* stockage local indisponible */ }
  if(!gcFromDb) return;
  if(!gcAllowed() || gcStateUser !== gcMe()) return;
  const doc = gcDocOf(gcMe());
  if(gcCfgLast && gcCfgOf(st) !== gcCfgLast) gcWriteCfg(st);
  clearTimeout(gcSaveTimer);
  gcSaveTimer = window.setTimeout(() => {
    const data = JSON.parse(JSON.stringify(st));
    GC_CFG_KEYS.forEach(k => { delete data[k]; });
    writeCityPatch(doc, { gcj: JSON.stringify(data) }).catch(err => console.error('Gacha : sauvegarde impossible', err));
  }, 500);
}

function gcEntryImg(e) {
  return e.image || (e.images && e.images[0] ? e.images[0].url : '') || '';
}

// Toutes les cartes du pool, numérotées dans un ordre stable (personnages, artefacts, armes, lieux, bestiaire, objets).
function gcPool(all = false) {
  const st = gcLoad();
  const out = [];
  function add(c) {
    if(!all && st.hidden && st.hidden[c.id]) return;
    const co = st.cardOv && st.cardOv[c.id];
    if(c.img) gcBaseImgs[c.id] = c.img;
    if(co){
      if(co.name) c.name = co.name;
      if(typeof co.sub === 'string') c.sub = co.sub;
      if(co.kind) c.kind = co.kind;
      if(typeof co.img === 'string') c.img = gcImgOf(co.img);
      if(co.r) c.r = co.r;
      if(co.q) c.q = co.q;
      c.nopull = !!co.nopull;
      if(c.id === gcLegacyStarId()) c.r = 'o';
    }
    const ov = st.rar[c.id];
    if(ov && /^(3|4|5|o)$/.test(ov)) c.r = ov;
    if(st.quotes[c.id]) c.q = st.quotes[c.id];
    out.push(c);
  }
  ENTRIES.filter(e => e.cat === 'personnages' || e.cat === 'hybrides').forEach(e => {
    const lvl = ficheThreat(e.info['Rang'] || e.tagline || '', e.menace).lvl;
    add({ id: 'p:' + e.id, kind: 'perso', name: e.name, sub: e.tagline || '', img: gcEntryImg(e), r: e.id === st.star ? 'o' : (lvl >= 4 ? '5' : '4'), link: 'entry-' + e.id, no: 0, q: e.quote || '' });
  });
  WEAPONS.forEach(w => {
    add({ id: 'w:' + w.id, kind: 'artefact', name: w.name, sub: w.dossier || w.danger || '', img: w.image || '', r: arLevel(w.danger) >= 4 ? '5' : '4', link: 'arme-' + w.id, no: 0 });
  });
  arsDocs().forEach(x => {
    add({ id: 'a:' + x.id, kind: 'arme', name: x.d.name || '', sub: x.d.sub || '', img: x.d.image || '', r: '4', link: 'cat-objets', no: 0 });
  });
  ENTRIES.filter(e => e.cat === 'lieux').forEach(e => {
    add({ id: 'e:' + e.id, kind: 'lieu', name: e.name, sub: e.tagline || '', img: gcEntryImg(e), r: '4', link: 'entry-' + e.id, no: 0 });
  });
  nvListPois().forEach(p => {
    const im = p.images && p.images.length ? p.images[p.mainImg || 0] || p.images[0] : (p.logo || '');
    add({ id: 'l:' + p.id, kind: 'lieu', name: p.name, sub: p.tagline || lieuDistrictLabel(p.district) || '', img: im || '', r: p.important ? '4' : '3', link: 'poi-' + p.id, no: 0 });
  });
  ENTRIES.filter(e => e.cat === 'bestiaire').forEach(e => {
    add({ id: 'e:' + e.id, kind: 'bete', name: e.name, sub: e.tagline || '', img: gcEntryImg(e), r: '4', link: 'entry-' + e.id, no: 0 });
  });
  ENTRIES.filter(e => e.cat === 'objets').forEach(e => {
    add({ id: 'e:' + e.id, kind: 'objet', name: e.name, sub: e.tagline || '', img: gcEntryImg(e), r: '3', link: 'entry-' + e.id, no: 0 });
  });
  (st.custom || []).forEach((c) => {
    add({ id: c.id, kind: c.kind, name: c.name, sub: c.sub || '', img: gcImgOf(c.img), r: c.id === st.star ? 'o' : (c.r || '4'), link: '', no: 0, q: c.q || '', nopull: !!c.nopull });
  });
  GC_BUILTIN.forEach((b) => add({ id: b.id, kind: 'sort', name: b.name, sub: 'Soutien oxirien', img: '', r: b.r, link: '', no: 0, q: '' }));
  out.forEach((c, i) => { c.no = i + 1; });
  return out;
}

function gcFind(id) {
  return gcPool().find(c => c.id === id);
}

// Probabilité d'Oxirien au n-ième tirage depuis le dernier : 0,3 %, puis +4,5 % par tirage à partir du 68e, garanti au 80e.
function gcRateO(n) {
  if(n >= 80) return 1;
  return Math.min(1, 0.003 + Math.max(0, n - 67) * 0.045);
}

function gcRoll(st, pool) {
  const nO = st.pO + 1;
  const n4 = st.p4 + 1;
  const has = (r) => pool.some(c => c.r === r);
  const x = Math.random();
  let r = '3';
  const pO = gcRateO(nO);
  if(x < pO && has('o')) r = 'o';
  else if(x < pO + 0.04 && has('5')) r = '5';
  else if(x < pO + 0.04 + 0.13 || n4 >= 10) r = has('4') ? '4' : (has('5') ? '5' : '3');
  if(r === '3' && !has('3')) r = has('4') ? '4' : '5';
  st.pO = r === 'o' ? 0 : nO;
  st.p4 = r === '3' ? n4 : 0;
  let cands = pool.filter(c => c.r === r);
  if(r === 'o'){
    const star = cands.find(c => c.id === gcStarId());
    if(star && (cands.length === 1 || Math.random() < GC_FEAT)) cands = [star];
    else if(star) cands = cands.filter(c => c.id !== star.id);
  }
  const c = cands[Math.floor(Math.random() * cands.length)];
  const dup = (st.coll[c.id] || 0) > 0;
  st.coll[c.id] = (st.coll[c.id] || 0) + 1;
  const refund = dup ? GC_REFUND[r] : 0;
  st.cur += refund;
  st.total += 1;
  st.hist.unshift(c.id + '|' + r + '|' + Date.now());
  if(st.hist.length > 150) st.hist.length = 150;
  return { c, r, dup, refund };
}

function gcToday() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

function gcFmt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function gcToast(msg) {
  let el = document.getElementById('gcToast');
  if(!el){
    el = document.createElement('div');
    el.id = 'gcToast';
    el.className = 'gc-toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.remove('on');
  void el.offsetWidth;
  el.classList.add('on');
}

const GC_KIND_ICONS = {
  perso: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  artefact: '<path d="M12 2l6 7-6 13-6-13z"/><path d="M6 9h12"/>',
  arme: '<path d="M4 20l9-9M14 4l6 6-7 7-6-6z"/>',
  lieu: '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  bete: '<path d="M4 12c0-4 3-7 8-7s8 3 8 7-3 7-8 7-8-3-8-7z"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/>',
  objet: '<path d="M10 2h4v5l4 9a3 3 0 0 1-3 4H9a3 3 0 0 1-3-4l4-9z"/>',
};

function gcIcon(kind) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${GC_KIND_ICONS[kind] || GC_KIND_ICONS.objet}</svg>`;
}

function gcInitials(name) {
  return name.split(/[\s'’-]+/).filter(Boolean).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('');
}

// Blason d'Oxiri (losange à facettes), utilisé sur les dos de cartes et les boosters.
function gcCrest() {
  return '<svg class="tc-crest" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 L35 20 L20 38 L5 20Z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M20 8 L29 20 L20 32 L11 20Z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width=".8"/><path d="M5 20 H35 M20 2 V38" stroke="currentColor" stroke-width=".5" opacity=".6"/><circle cx="20" cy="20" r="2.6" fill="currentColor"/></svg>';
}

// Carte TCG : cadre de métal selon la rareté, bandeau de nom, niveau, illustration, ligne de type, encart de texte, ATK / DEF.
// Une carte pas encore obtenue est montrée de dos.
function gcCardHtml(c, opts) {
  const click = opts.click ? ` onclick="${opts.click}"` : '';
  const no = 'OX-' + String(c.no).padStart(3, '0');
  if(opts.hidden){
    return `<div class="gc-card tc hid r-${c.r}" data-id="${escAttr(c.id)}" style="--i:${opts.i || 0}"${click}><div class="gc-cin"><div class="tc-back">${gcCrest()}<b>???</b><small>${no}</small></div></div></div>`;
  }
  const sv = gcStats(c);
  const ct = gcCType(c);
  const ff = gcFxOf(c.id);
  const fxt = ff && ff.what ? gcFxText(ff) : '';
  const art = c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph"><span>${esc(gcInitials(c.name))}</span></i>`;
  const rar = c.r === 'o' ? '<em class="tc-ox">OXIRIEN</em>' : `<em class="tc-st">${'★'.repeat(Number(c.r))}</em>`;
  const spk = ct === 'magie' ? (ff && ff.type === 'magiec' ? 'MAGIE CONTINUE' : 'MAGIE') : ct === 'piege' ? 'PIÈGE' : '';
  return `<div class="gc-card tc r-${c.r}${sv.eq ? ' eq' : ''}${spk ? ' sp-' + ct : ''}${fxt && !spk ? ' has-fx' : ''}" data-id="${escAttr(c.id)}" style="--i:${opts.i || 0}"${click}>
    <div class="gc-cin">
      <div class="tc-head"><b>${esc(c.name)}</b><span class="tc-gem"></span></div>
      <div class="tc-lvrow">${spk ? `<span class="tc-spell ${ct}">CARTE ${spk}</span>` : sv.eq ? '<span class="tc-spell">MAGIE · ÉQUIPEMENT</span>' : '<i></i>'.repeat(Math.min(10, sv.lv))}</div>
      <div class="tc-art">${art}</div>
      <div class="tc-type">${gcIcon(c.kind)}<span>${spk ? 'CARTE ' + spk : esc((GC_KINDS[c.kind] || '').toUpperCase())}</span>${rar}</div>
      <div class="tc-text${fxt ? ' fx' + (fxt.length > 190 ? ' l5' : fxt.length > 140 ? ' l4' : fxt.length > 95 ? ' l3' : fxt.length > 60 ? ' l2' : '') : ''}">${fxt ? (spk ? '' : '✦ ') + esc(fxt) : c.sub ? esc(c.sub) : '<span class="tc-dash">— carte d’Oxiri —</span>'}</div>
      <div class="tc-foot"><span>${no}</span><b>${spk ? `<small>${spk}</small>` : sv.eq ? `+${sv.atk} <small>ATK</small> · +${sv.def} <small>DEF</small>` : `${sv.atk} <small>ATK</small> · ${sv.def} <small>DEF</small>`}</b></div>
      <div class="gc-holo"></div>
      ${opts.count && opts.count > 1 ? `<em class="gc-cnt">×${opts.count}</em>` : ''}
      ${opts.isNew ? '<em class="gc-new">NOUVEAU</em>' : ''}
      ${opts.dup && opts.refund ? `<em class="gc-ref">+${opts.refund} ◆</em>` : ''}
    </div>
  </div>`;
}

function gcCrystal() {
  return '<svg class="gc-cry" viewBox="0 0 24 24"><path d="M12 2l6 7-6 13-6-13z" fill="currentColor" opacity=".35"/><path d="M12 2l6 7-6 13-6-13zM6 9h12M12 2l-2 7 2 13 2-13z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
}

function renderGachaPage() {
  const st = gcLoad();
  return `
    <div class="gc-page" id="gcPage">
      <div class="gc-bg" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="gc-bar">
        <div class="gc-brand"><span class="gc-k">PORTAIL D'INVOCATION // ACCÈS ${esc(gcMe().toUpperCase())}</span><h1>Gacha</h1></div>
        <div class="gc-wallet">
          <div class="gc-cur" title="Cristaux d'Essence">${gcCrystal()}<b id="gcCur">${gcFmt(st.cur)}</b></div>
          <button type="button" class="gc-btn ghost" id="gcDailyBtn" onclick="gcDaily()">${st.daily === gcToday() ? '✓ Bonus du jour' : '+ Bonus du jour'}</button>
          ${isAki() ? `<button type="button" class="gc-btn ghost" onclick="gcRecharge()">+ Recharge test</button>
          <button type="button" class="gc-btn ghost" onclick="gcZeroCur()" title="Remettre les cristaux à 0">⟲ 0</button>
          <button type="button" class="gc-btn ghost" onclick="gcGiftAll()" title="Donner des cristaux aux joueurs de ton choix">🎁 Donner</button>` : ''}
          <button type="button" class="gc-btn ghost" onclick="gcOpenSumMusic()" title="Musique de fond du gacha">♪ Musique</button>
        </div>
      </div>
      <div class="gc-tabs" role="tablist">
        <button type="button" data-t="banner" onclick="gcSetTab('banner')">Bannière</button>
        <button type="button" data-t="coll" onclick="gcSetTab('coll')">Collection</button>
        <button type="button" data-t="duel" onclick="gcSetTab('duel')">Duel</button>
        <button type="button" data-t="story" onclick="gcSetTab('story')">Histoire</button>
        <button type="button" data-t="hist" onclick="gcSetTab('hist')">Historique</button>
        <button type="button" data-t="players" onclick="gcSetTab('players')">Joueurs</button>
        <button type="button" data-t="notes" onclick="gcSetTab('notes')">Notes de patch<i class="gc-tab-dot" id="gcNotesDot"${gcNotesUnread() ? '' : ' hidden'}></i></button>
        <button type="button" data-t="edit" onclick="gcSetTab('edit')">Modification</button>
      </div>
      <div class="gc-view" id="gcView"></div>
    </div>`;
}

function initGachaPage() {
  gcRenderView();
  const page = document.getElementById('gcPage');
  if(page) gcBindTilt(page);
  gcBgStart();
}

// Une synchro Firestore relance render() : on ne reconstruit pas la page (animation en cours), on met juste à jour l'état s'il arrive.
function gcSoftRefresh() {
  const cd = (cityPagesCache)['gacha-cfg'];
  if(gcState && gcStateUser === gcMe() && cd && cd.cfgj && cd.cfgj !== gcCfgRaw){
    // un autre joueur a modifié les cartes : on reprend ses réglages et on redessine si rien n'est en cours
    gcApplyCfg(gcState);
    if(!gcBusy && !document.getElementById('gd3') && !document.querySelector('.gc-modal') && !(document.activeElement && (document.activeElement).id === 'gcEditQ')) gcRenderView();
  }
  if(gcState && !gcFromDb && gcDbReady()){
    // la base vient d'arriver : on recharge en gardant la sauvegarde la plus avancée, puis on resynchronise
    const busy = gcBusy || !!document.getElementById('gd3');
    gcState = null;
    gcLoad();
    if(!busy){ gcRenderView(); gcUpdateHud(); }
    gcSave();
    return;
  }
  if(!gcState && (cityPagesCache)[gcDocOf(gcMe())]){
    gcLoad();
    gcRenderView();
    gcUpdateHud();
  }
}

function gcUpdateHud() {
  const st = gcLoad();
  const c = document.getElementById('gcCur');
  if(c) c.textContent = gcFmt(st.cur);
  const d = document.getElementById('gcDailyBtn');
  if(d) d.textContent = st.daily === gcToday() ? '✓ Bonus du jour' : '+ Bonus du jour';
  const p = document.getElementById('gcPityO');
  if(p) p.textContent = String(80 - st.pO);
  const p4 = document.getElementById('gcPity4');
  if(p4) p4.textContent = String(10 - st.p4);
  const sg = document.getElementById('gcSegs');
  if(sg) sg.innerHTML = gcPitySegs(st.pO);
}

function gcSetTab(t) {
  gcTab = t;
  gcRenderView();
  if(t === 'duel' || t === 'story') gcCheckStarter();
}

function gcRenderView() {
  const v = document.getElementById('gcView');
  if(!v) return;
  document.querySelectorAll('.gc-tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === gcTab));
  v.innerHTML = gcTab === 'notes' ? gcNotesHtml() : gcTab === 'players' ? gcPlayersHtml() : gcTab === 'edit' ? gcEditHtml() : gcTab === 'coll' ? gcCollHtml() : gcTab === 'hist' ? gcHistHtml() : gcTab === 'duel' ? gcDuelHtml() : gcTab === 'deck' ? gcDeckHtml() : gcTab === 'story' ? gcStoryHtml() : gcPortalsHtml() + gcBannerHtml();
  gcUpdateHud();
}

// Jauge de pity en segments (un par tirage) : zone de pity doux marquée à partir du 66e.
function gcPitySegs(n) {
  let h = '';
  for(let i = 1; i <= 80; i++) h += `<i class="${i <= n ? 'on' : ''}${i > 67 ? ' soft' : ''}${i === 80 ? ' hard' : ''}"></i>`;
  return h;
}

// Bannière « affiche » : illustration du personnage vedette en grand, bande de couleur en diagonale, nom géant en filigrane,
// panneau d'infos à droite, raccourcis vers les autres cartes 5★ à gauche, boutons d'invocation en bas à droite.
function gcBannerHtml() {
  const st = gcLoad();
  const pool = gcPool();
  const star = pool.find(c => c.id === gcStarId());
  const own = star && st.bimgs && st.bimgs[star.id] ? st.bimgs[star.id] : '';
  const img = gcImgOf(own) || (star && star.id === gcLegacyStarId() ? gcImgOf(st.bimg) : '') || (star ? star.img : '');
  const feat5 = pool.filter(c => c.r === '5').slice(0, 5);
  const nm = star ? star.name : 'Aucune vedette';
  const open = star ? ` onclick="gcOpenCard('${escAttr(star.id)}')"` : '';
  const left = 80 - st.pO;
  return `<section class="gc-banner bx" id="gcBanner">
    <div class="bx-bg"${img ? ` style="background-image:url('${escAttr(img)}')"` : ''}></div>
    <div class="bx-slab" aria-hidden="true"></div>
    <div class="bx-stripe" aria-hidden="true"></div>
    <div class="bx-ghost" aria-hidden="true">${esc(nm)}</div>
    ${img ? `<div class="bx-art" style="background-image:url('${escAttr(img)}')"${open} title="Voir la carte"></div>` : ''}
    <div class="bx-top"><span>// PORTAIL D'INVOCATION</span><b>BANNIÈRE LIMITÉE</b></div>
    ${feat5.length ? `<aside class="bx-side"><span>AUSSI</span>${feat5.map(c => `<button type="button" class="bx-th r-${c.r}" onclick="gcOpenCard('${escAttr(c.id)}')" title="${escAttr(c.name)}">${c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph">${esc(gcInitials(c.name))}</i>`}</button>`).join('')}</aside>` : ''}
    <div class="bx-panel">
      <div class="bx-title"><h2>${esc(gcBannerTitle(star))}</h2><span>Carte vedette · taux augmenté</span></div>
      <div class="bx-feat"${open}>
        <div class="bx-face"${img ? ` style="background-image:url('${escAttr(img)}')"` : ''}></div>
        <div class="bx-who">
          <small>CARTE VEDETTE</small>
          <b>${esc(nm)}</b>
          <div class="bx-rar"><span class="bx-ox">OXIRIEN</span><em>◆◆◆◆◆◆</em></div>
          <i>${esc(star ? star.sub : '')}</i>
        </div>
      </div>
      <div class="bx-chip">EXCLUSIVITÉ DE LA BANNIÈRE</div>
      <div class="bx-pity">
        <p><b id="gcPityO">${left}</b> invocation(s) avant l'Oxirien garanti</p>
        <div class="gc-segs" id="gcSegs">${gcPitySegs(st.pO)}</div>
        <p class="sm">Chances accrues dès le 68<sup>e</sup> · 4★ ou mieux garanti dans <b id="gcPity4">${10 - st.p4}</b></p>
      </div>
    </div>
    <div class="bx-foot">
      <div class="bx-links"><button type="button" onclick="gcOpenRates()">Taux et détails</button>${isAki() ? '<button type="button" onclick="gcOpenBannerEditor()">⚙ Modifier la bannière</button>' : ''}</div>
      <div class="bx-btns">
        <button type="button" class="bx-go" onclick="gcSummon(1)"><span>Invoquer ×1</span><small>${gcCrystal()} ${GC_COST}</small></button>
        <button type="button" class="bx-go big" onclick="gcSummon(10)"><span>Invoquer ×10</span><small>${gcCrystal()} ${gcFmt(GC_COST * 10)}</small></button>
      </div>
    </div>
  </section>`;
}


function gcCollHtml() {
  const st = gcLoad();
  const pool = gcPool();
  const owned = pool.filter(c => st.coll[c.id]).length;
  const pct = pool.length ? Math.round(owned / pool.length * 100) : 0;
  const list = pool.filter(c => (gcFilterK === 'all' || c.kind === gcFilterK) && (gcFilterR === 'all' || c.r === gcFilterR))
    .sort((a, b) => 'o543'.indexOf(a.r) - 'o543'.indexOf(b.r) || a.no - b.no);
  const kb = [['all', 'Tout']].concat(Object.keys(GC_KINDS).filter(k => pool.some(c => c.kind === k)).map(k => [k, GC_KINDS[k]]));
  const rb = [['all', 'Toutes'], ['o', 'Oxirien'], ['5', '5★'], ['4', '4★'], ['3', '3★']];
  return `<section class="gc-coll">
    <div class="gc-coll-head">
      <div class="gc-prog"><b>${owned}</b> / ${pool.length} cartes <span>${pct} %</span><i style="--p:${pct / 100}"></i></div>
      <div class="gc-reset"${isAki() ? '' : ' hidden'}>${Object.keys(st.hidden || {}).filter(k => (st.hidden || {})[k]).length ? `<button type="button" class="gc-btn ghost" onclick="gcOpenHidden()">Cartes retirées (${Object.keys(st.hidden || {}).filter(k => (st.hidden || {})[k]).length})</button>` : ''}<button type="button" class="gc-btn ghost" onclick="gcUnlockAll()" title="Met 3 exemplaires de chaque carte dans ta collection, pour tester">🔓 Tout débloquer</button>${st.collBak ? '<button type="button" class="gc-btn ghost" onclick="gcUnlockUndo()" title="Rend ta collection d’avant le déblocage">↺ Annuler le déblocage</button>' : ''}<button type="button" class="gc-btn" onclick="gcCustomForm('')">+ Créer une carte</button><button type="button" class="gc-btn ghost" onclick="gcResetAll()">⟲ Repartir de zéro</button></div>
      <div class="gc-filt">${kb.map(k => `<button type="button" class="${gcFilterK === k[0] ? 'on' : ''}" onclick="gcFilter('k','${k[0]}')">${esc(k[1])}</button>`).join('')}</div>
      <div class="gc-filt r">${rb.map(k => `<button type="button" class="${gcFilterR === k[0] ? 'on' : ''}" onclick="gcFilter('r','${k[0]}')">${esc(k[1])}</button>`).join('')}</div>
    </div>
    <div class="gc-grid">${list.map((c, i) => gcCardHtml(c, { hidden: !st.coll[c.id], count: st.coll[c.id] || 0, i: Math.min(i, 30), click: st.coll[c.id] ? `gcOpenCard('${escAttr(c.id)}')` : '' })).join('') || '<p class="gc-empty">Aucune carte dans cette sélection.</p>'}</div>
  </section>`;
}

function gcFilter(kind, val) {
  if(kind === 'k') gcFilterK = val; else gcFilterR = val;
  gcRenderView();
}

function gcHistHtml() {
  const st = gcLoad();
  const pool = gcPool();
  if(!st.hist.length) return '<p class="gc-empty">Aucune invocation pour le moment.</p>';
  const rows = st.hist.map(h => {
    const p = h.split('|');
    const c = pool.find(x => x.id === p[0]);
    const d = new Date(Number(p[2]));
    const when = d.toLocaleDateString('fr-FR') + ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    return `<tr class="r-${p[1]}"><td><span class="gc-hr">${GC_RLABEL[p[1]] || ''}</span></td><td>${esc(c ? c.name : '(carte retirée)')}</td><td>${esc(c ? GC_KINDS[c.kind] : '')}</td><td>${when}</td></tr>`;
  }).join('');
  return `<section class="gc-hist"><div class="gc-hist-sum">${gcFmt(st.total)} invocations au total · ${st.hist.length} dernières affichées</div><table><thead><tr><th>Rareté</th><th>Carte</th><th>Type</th><th>Date</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}

function gcDaily() {
  const st = gcLoad();
  if(st.daily === gcToday()){ gcToast('Bonus déjà récupéré aujourd’hui.'); return; }
  st.daily = gcToday();
  st.cur += GC_DAILY;
  gcSave();
  gcUpdateHud();
  gcToast('+' + gcFmt(GC_DAILY) + ' cristaux d’Essence');
}

function gcRecharge() {
  if(!isAki()) return;
  const st = gcLoad();
  st.cur += 16000;
  gcSave();
  gcUpdateHud();
  gcToast('+16 000 cristaux (recharge de test)');
}

function gcModal(html, cls) {
  gcCloseModal();
  const m = document.createElement('div');
  m.className = 'gc-modal ' + cls;
  m.id = 'gcModal';
  m.innerHTML = `<div class="gc-modal-in">${html}<button type="button" class="gc-x" onclick="gcCloseModal()" aria-label="Fermer">×</button></div>`;
  m.addEventListener('click', ev => { if(ev.target === m) gcCloseModal(); });
  document.body.appendChild(m);
  gcBindTilt(m);
  return m;
}

function gcCloseModal() {
  const m = document.getElementById('gcModal');
  if(m) m.remove();
}

function gcOpenRates() {
  gcModal(`<h3>Taux d'invocation</h3>
    <table class="gc-rates"><tr><td><span class="gc-ox">OXIRIEN</span></td><td>0,3 %</td><td>Pity doux dès le 68<sup>e</sup> tirage (+4,5 % par tirage), garanti au 80<sup>e</sup> (en moyenne un Oxirien tous les ~76 tirages). 60 % de chances que ce soit la vedette du portail, sinon un des autres personnages Oxiriens. Le compteur est commun à tous les portails.</td></tr>
    <tr><td class="c5">★★★★★</td><td>4 %</td><td>Hybrides de rang A/S, artefacts les plus dangereux…</td></tr>
    <tr><td class="c4">★★★★</td><td>13 %</td><td>Garanti au moins une fois toutes les 10 invocations.</td></tr>
    <tr><td class="c3">★★★</td><td>reste</td><td>Lieux, objets…</td></tr></table>
    <p class="gc-note">Doublons convertis en cristaux : 3★ +10, 4★ +40, 5★ +160, Oxirien +480. Une invocation coûte ${GC_COST} cristaux.</p>
    ${gcRatesPoolHtml()}`, 'gc-m-rates');
}

function gcOpenBannerEditor() {
  if(!isAki()) return;
  const st = gcLoad();
  const pool = gcPool();
  const sid = gcStarId();
  const star = pool.find(c => c.id === sid);
  const main = sid === gcLegacyStarId();
  const ch = ENTRIES.filter(e => e.cat === 'personnages' || e.cat === 'hybrides');
  const persos = pool.filter(c => c.kind === 'perso' && c.r !== 'o');
  const own = (st.bimgs && st.bimgs[sid]) || (main ? st.bimg : '');
  gcModal(`<h3>Portail · ${esc(star ? star.name : "?")}</h3>
    <label class="gc-f"><span>Titre de ce portail</span><input id="gcBnTitle" type="text" value="${escAttr(gcBannerTitle(star))}"></label>
    <div class="gc-f"><span>Image de ce portail (facultatif — sinon l'image du personnage)</span>${gcUpHtml('gcBnImg', own, 'Une grande illustration rend mieux. Compressée automatiquement.')}</div>
    ${main ? `<label class="gc-f"><span>Personnage du portail principal</span><select id="gcBnStar"><optgroup label="Personnages du site">${ch.map(e => `<option value="${escAttr(e.id)}"${e.id === st.star ? ' selected' : ''}>${esc(e.name)}</option>`).join('')}</optgroup>${(st.custom || []).filter((c) => c.kind === 'perso').length ? `<optgroup label="Mes cartes créées">${(st.custom || []).filter((c) => c.kind === 'perso').map((c) => `<option value="${escAttr(c.id)}"${c.id === st.star ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</optgroup>` : ''}</select></label>` : `<div class="gc-m-act" style="justify-content:flex-start;margin:-4px 0 14px"><button type="button" class="gc-btn ghost danger" onclick="gcCloseBanner('${escAttr(sid)}')">Fermer ce portail</button></div>`}
    <label class="gc-f"><span>Ouvrir un nouveau portail pour un personnage (il devient Oxirien)</span><select id="gcBnNew"><option value="">—</option>${persos.map(c => `<option value="${escAttr(c.id)}">${esc(c.name)}</option>`).join('')}</select></label>
    <div class="gc-m-act"><button type="button" class="gc-btn" onclick="gcSaveBanner()">Enregistrer</button></div>`, 'gc-m-form');
}

function gcSaveBanner() {
  if(!isAki()) return;
  const st = gcLoad();
  const sid = gcStarId();
  const main = sid === gcLegacyStarId();
  const t = ((document.getElementById('gcBnTitle'))?.value || '').trim();
  const s2 = (document.getElementById('gcBnStar'))?.value;
  const nw = (document.getElementById('gcBnNew'))?.value || '';
  const im = gcUpCommit('gcBnImg', 'banner-' + gcSlug(sid));
  if(!st.btitles) st.btitles = {};
  if(!st.bimgs) st.bimgs = {};
  if(main){
    if(t) st.title = t;
    if(st.bimg && st.bimg !== im) gcUpDelete(st.bimg);
    st.bimg = im || '';
  } else {
    if(t) st.btitles[sid] = t; else delete st.btitles[sid];
    if(st.bimgs[sid] && st.bimgs[sid] !== im) gcUpDelete(st.bimgs[sid]);
    if(im) st.bimgs[sid] = im; else delete st.bimgs[sid];
  }
  if(main && s2 && s2 !== st.star) st.star = s2;
  if(nw){
    st.rar[nw] = 'o';
    st.bsel = nw;
  }
  gcSave();
  gcCloseModal();
  if(nw) gcToast('Nouveau portail ouvert');
  gcRenderView();
}

// Fermer un portail : le personnage reprend sa rareté normale (il ne sort plus comme Oxirien).
function gcCloseBanner(id) {
  if(!isAki()) return;
  if(!confirm('Fermer ce portail ? Le personnage reprend sa rareté normale.')) return;
  const st = gcLoad();
  delete st.rar[id];
  if(st.cardOv && st.cardOv[id] && st.cardOv[id].r === 'o') delete st.cardOv[id].r;
  if(st.btitles) delete st.btitles[id];
  if(st.bimgs){ if(st.bimgs[id]) gcUpDelete(st.bimgs[id]); delete st.bimgs[id]; }
  st.bsel = '';
  gcSave();
  gcCloseModal();
  gcRenderView();
}

function gcOpenCard(id) {
  const st = gcLoad();
  const c = gcFind(id);
  if(!c) return;
  const opts = [['', 'Auto'], ['3', '3★'], ['4', '4★'], ['5', '5★'], ['o', 'Oxirien']];
  const cur = st.rar[id] || '';
  gcModal(`<div class="gc-detail">${gcCardHtml(c, { count: st.coll[id] || 0 })}
    <div class="gc-dinfo">
      <div class="gc-bn-k">${esc(GC_KINDS[c.kind] || '')} · OX-${String(c.no).padStart(3, '0')}</div>
      <h3>${esc(c.name)}</h3>
      <p>${esc(c.sub)}</p>
      <div class="gc-dl"><span>Rareté</span><b class="c${c.r}">${GC_RLABEL[c.r]}</b></div>
      <div class="gc-dl"><span>Exemplaires</span><b>${st.coll[id] || 0}</b></div>
      ${c.r === 'o' && gcNorm(c.name).indexOf('aelys') >= 0 ? `<div class="gc-dfx"><span>✦ Passifs d’Aelys</span><p>${esc(GC_AELYS_TXT)}</p></div>` : ''}
      ${c.r === 'o' && gcNorm(c.name).indexOf('isolde') >= 0 ? `<div class="gc-dfx"><span>✦ Passifs d’Isolde</span><p>${esc(GC_ISOLDE_TXT)}</p></div>` : ''}
      ${gcFxOf(id) && gcFxOf(id).what ? `<div class="gc-dfx"><span>✦ Effet</span><p>${esc(gcFxText(gcFxOf(id)))}</p></div>` : ''}
      ${gcCType(c) === 'magie' || gcCType(c) === 'piege' ? `<div class="gc-dl"><span>Type de carte</span><b>${gcCType(c) === 'magie' ? 'Magie' : 'Piège'}</b></div>` : gcIsEquip(c) ? '<div class="gc-dl"><span>Type de carte</span><b>Magie d\u2019équipement</b></div>' : `<div class="gc-dl"><span>Niveau · sacrifices</span><b>${gcStats(c).lv} · ${gcTrib(gcStats(c).lv) || 'aucun'}</b></div>`}
      <div class="gc-dstats"><label${gcIsEquip(c) ? ' style="display:none"' : ''}><span>Niveau</span><input id="gcStLv" type="number" min="1" max="10" value="${gcStats(c).lv}"></label><label><span>${gcIsEquip(c) ? 'Bonus ' : ''}ATK</span><input id="gcStAtk" type="number" min="0" max="9999" step="50" value="${gcStats(c).atk}"></label><label><span>${gcIsEquip(c) ? 'Bonus ' : ''}DEF</span><input id="gcStDef" type="number" min="0" max="9999" step="50" value="${gcStats(c).def}"></label></div>
      <div class="gc-m-act" style="margin:-4px 0 12px"><button type="button" class="gc-btn ghost" onclick="gcResetStats('${escAttr(id)}')">Stats auto</button><button type="button" class="gc-btn" onclick="gcSaveStats('${escAttr(id)}')">Enregistrer les stats</button></div>
      ${c.kind === 'perso' ? `<label class="gc-f"><span>Citation affichée avant la révélation Oxirienne</span><textarea id="gcQuoteIn" rows="3" placeholder="${escAttr(gcQuoteOf(c))}">${esc(st.quotes[id] || '')}</textarea></label><div class="gc-m-act" style="margin-top:-6px;margin-bottom:10px"><button type="button" class="gc-btn ghost" onclick="gcSaveQuote('${escAttr(id)}')">Enregistrer la citation</button></div>` : ''}
      <label class="gc-f"><span>Forcer la rareté de cette carte</span><select onchange="gcSetRarity('${escAttr(id)}', this.value)">${opts.map(o => `<option value="${o[0]}"${o[0] === cur ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label>
      <div class="gc-m-act"><button type="button" class="gc-btn ghost danger" onclick="${c.id.indexOf('c:') === 0 ? 'gcCustomDelete' : 'gcCardRemove'}('${escAttr(c.id)}')">🗑 Supprimer</button><button type="button" class="gc-btn ghost" onclick="gcCustomForm('${escAttr(c.id)}')">✎ Modifier la carte</button>${c.link ? `<button type="button" class="gc-btn" onclick="gcCloseModal(); navigate('${escAttr(c.link)}')">Voir la fiche →</button>` : ''}</div>
    </div></div>`, 'gc-m-card');
}

function gcSaveQuote(id) {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const v = ((document.getElementById('gcQuoteIn'))?.value || '').trim();
  if(v) st.quotes[id] = v; else delete st.quotes[id];
  gcSave();
  gcToast(v ? 'Citation enregistrée' : 'Citation de la fiche rétablie');
}

// Citation d'un personnage : celle choisie dans le gacha, sinon celle de sa fiche, sinon une phrase par défaut.
function gcQuoteOf(c) {
  const q = (c.q || '').replace(/^[\s«“"'‘]+|[\s»”"'’]+$/g, '').trim();
  return q || 'Le monde a oublié mon nom. Oxiri, lui, s\u2019en souvient.';
}

function gcSetRarity(id, v) {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  if(v) st.rar[id] = v; else delete st.rar[id];
  gcSave();
  gcNoteDiff(id, nb, 'Rareté modifiée');
  gcOpenCard(id);
  gcRenderView();
}

// Inclinaison 3D + reflet holographique qui suit la souris.
function gcBindTilt(root) {
  root.addEventListener('pointermove', ev => {
    const card = (ev.target).closest('.gc-card');
    if(!card || card.classList.contains('hid')) return;
    const b = card.getBoundingClientRect();
    const x = (ev.clientX - b.left) / b.width;
    const y = (ev.clientY - b.top) / b.height;
    card.style.setProperty('--rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
    card.style.setProperty('--ry', ((x - 0.5) * 20).toFixed(2) + 'deg');
    card.style.setProperty('--hx', (x * 100).toFixed(1) + '%');
    card.style.setProperty('--hy', (y * 100).toFixed(1) + '%');
  });
  root.addEventListener('pointerout', ev => {
    const card = (ev.target).closest('.gc-card');
    if(!card || (ev.relatedTarget && card.contains(ev.relatedTarget))) return;
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  });
}

function gcSummon(n) {
  if(gcBusy) return;
  const st = gcLoad();
  const cost = n * GC_COST;
  if(st.cur < cost){ gcToast('Pas assez de cristaux d’Essence.'); return; }
  const pool = gcPool().filter(c => !c.nopull);
  if(!pool.length){ gcToast('Le portail est vide : aucune carte disponible.'); return; }
  st.cur -= cost;
  const before = { ...st.coll };
  const res = [];
  for(let i = 0; i < n; i++) res.push(gcRoll(st, pool));
  gcSave();
  gcUpdateHud();
  gcPlay(res, before);
}

/* ----- Animation d'invocation : approche d'une planète au milieu de débris, porte-anneau, tunnel d'anneaux mécaniques,
   cœur d'énergie et anneaux HUD, saut en vitesse lumière, explosion à la couleur de la rareté, puis révélation des cartes. ----- */
const GC_COL = { '3': [110, 190, 255], '4': [190, 120, 255], '5': [255, 200, 90], 'o': [255, 40, 80] };

function gcPlay2D(res, before) {
  gcBusy = true;
  const top = res.some(p => p.r === 'o') ? 'o' : res.some(p => p.r === '5') ? '5' : res.some(p => p.r === '4') ? '4' : '3';
  const ov = document.createElement('div');
  ov.className = 'gc-sum top-' + top;
  ov.innerHTML = `<canvas></canvas><div class="gc-sum-ui"></div><div class="gc-alert" aria-hidden="true">ANOMALIE OXIRIENNE DÉTECTÉE</div>${gcLoad().smusic || gcLoad().sfile ? `<button type="button" class="gc-mute${gcLoad().smusicOff ? ' off' : ''}" data-smusic onclick="gcToggleSumMusic()" title="Musique d'ambiance">♪</button>` : ''}<button type="button" class="gc-skip">Passer ›</button>`;
  document.body.appendChild(ov);
  document.body.style.overflow = 'hidden';
  const cv = ov.querySelector('canvas');
  const g = cv.getContext('2d');
  const ui = ov.querySelector('.gc-sum-ui');
  if(!g){ gcReveal(ov, ui, res, before, top); return; }
  const ctx = g;
  let W = 0;
  let H = 0;
  const dpr = liteDpr(2);
  function size() {
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
  }
  size();
  window.addEventListener('resize', size);
  const stars = [];
  for(let i = 0; i < 380; i++) stars.push([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 1 + 0.05, Math.random()]);
  const rocks = [];
  for(let i = 0; i < 46; i++){
    const nv = 6 + Math.floor(Math.random() * 4);
    const shape = [];
    for(let k = 0; k < nv; k++) shape.push(0.65 + Math.random() * 0.5);
    rocks.push({ x: (Math.random() * 2 - 1) * 1.6, y: (Math.random() * 2 - 1) * 1.0, z: 0.2 + Math.random() * 2.6, s: 0.03 + Math.random() * 0.09, a: Math.random() * 6.28, va: (Math.random() - 0.5) * 2, shape });
  }
  const bolts = [];
  const tc = GC_COL[top];
  const T_GATE = 1.7;
  const T_TUN = 3.7;
  const T_CORE = 4.8;
  const T_WARP = 5.6;
  const T_END = 6.5;
  let t = 0;
  let last = performance.now();
  let done = false;
  let shake = 0;
  function rgba(c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')';
  }
  function ease(x) {
    const k = Math.max(0, Math.min(1, x));
    return k * k * (3 - 2 * k);
  }
  function finish() {
    if(done) return;
    done = true;
    window.removeEventListener('resize', size);
    gcReveal(ov, ui, res, before, top);
  }
  (ov.querySelector('.gc-skip')).onclick = () => { ov.classList.add('skipped'); finish(); };
  function bolt(x0, y0, x1, y1, depth) {
    const pts = [[x0, y0]];
    const n = 9;
    for(let i = 1; i < n; i++){
      const k = i / n;
      const off = (Math.random() - 0.5) * Math.hypot(x1 - x0, y1 - y0) * 0.16;
      const nx = -(y1 - y0);
      const ny = x1 - x0;
      const l = Math.hypot(nx, ny) || 1;
      pts.push([x0 + (x1 - x0) * k + nx / l * off, y0 + (y1 - y0) * k + ny / l * off]);
    }
    pts.push([x1, y1]);
    if(depth > 0 && Math.random() < 0.7){
      const p = pts[3 + Math.floor(Math.random() * 4)];
      bolts.push(bolt(p[0], p[1], p[0] + (x1 - x0) * 0.35 + (Math.random() - 0.5) * 120, p[1] + (y1 - y0) * 0.35 + (Math.random() - 0.5) * 120, depth - 1));
    }
    return pts;
  }
  // Un anneau du tunnel : couronne métallique ombrée (dégradé radial), joints, blocs en relief, rangées de voyants, liseré lumineux.
  function ring(rr, rot, fog, idx, z) {
    const cx = W / 2;
    const cy = H / 2;
    const th = rr * 0.13;
    const r0 = rr - th / 2;
    const r1 = rr + th / 2;
    if(r0 > Math.max(W, H) * 1.6) return;
    ctx.save();
    ctx.globalAlpha = fog;
    ctx.globalCompositeOperation = 'source-over';
    const mg = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
    mg.addColorStop(0, '#0c0f18');
    mg.addColorStop(0.12, '#8a96b4');
    mg.addColorStop(0.3, '#3d4660');
    mg.addColorStop(0.55, '#5c6784');
    mg.addColorStop(0.78, '#a9b4cf');
    mg.addColorStop(0.9, '#2b3246');
    mg.addColorStop(1, '#07090f');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(cx, cy, r1, 0, 6.2832);
    ctx.arc(cx, cy, r0, 0, 6.2832, true);
    ctx.fill();
    // ombre portée : la moitié basse de l'anneau est plus sombre (lumière venant du haut)
    const sh = ctx.createLinearGradient(cx, cy - r1, cx, cy + r1);
    sh.addColorStop(0, 'rgba(0,0,0,0)');
    sh.addColorStop(1, 'rgba(0,0,10,0.55)');
    ctx.fillStyle = sh;
    ctx.fill();
    // joints entre les plaques
    const seg = 24;
    ctx.strokeStyle = 'rgba(5,6,12,0.85)';
    ctx.lineWidth = Math.max(1, rr * 0.006);
    ctx.beginPath();
    for(let s = 0; s < seg; s++){
      const a = rot + s * 6.2832 / seg;
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    }
    ctx.stroke();
    // blocs en relief
    ctx.lineWidth = th * 0.28;
    for(let s = 0; s < 6; s++){
      const a = rot * 1.0 + s * 1.047 + (idx % 3) * 0.3;
      ctx.strokeStyle = s % 2 ? 'rgba(180,192,220,0.55)' : 'rgba(20,24,36,0.7)';
      ctx.beginPath();
      ctx.arc(cx, cy, rr + th * 0.18, a, a + 0.32);
      ctx.stroke();
    }
    // voyants et liseré
    ctx.globalCompositeOperation = 'lighter';
    const nl = 48;
    const lr = rr - th * 0.3;
    const ls = Math.max(1.2, rr * 0.008);
    for(let s = 0; s < nl; s++){
      if(s % 4 === 3) continue;
      const a = -rot * 0.6 + s * 6.2832 / nl;
      const blink = 0.55 + 0.45 * Math.sin(t * 7 + s * 0.9 + idx);
      ctx.fillStyle = 'rgba(110,215,255,' + (0.9 * blink).toFixed(3) + ')';
      ctx.fillRect(cx + Math.cos(a) * lr - ls / 2, cy + Math.sin(a) * lr - ls / 2, ls, ls);
    }
    ctx.lineWidth = Math.max(1, rr * 0.004);
    ctx.strokeStyle = 'rgba(120,200,255,0.6)';
    ctx.beginPath();
    ctx.arc(cx, cy, r0 + 1, rot, rot + 4.6);
    ctx.stroke();
    ctx.restore();
    if(z > 2.2){
      // au loin, la porte se fond dans la brume bleue
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = Math.min(0.85, (z - 2.2) * 0.7);
      ctx.strokeStyle = '#020208';
      ctx.lineWidth = th + 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, 6.2832);
      ctx.stroke();
      ctx.restore();
    }
  }
  function frame() {
    if(done) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.max(W, H);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if(shake > 0.01){ ctx.translate((Math.random() - 0.5) * 30 * shake, (Math.random() - 0.5) * 30 * shake); shake *= 0.9; }
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#020208';
    ctx.fillRect(-40, -40, W + 80, H + 80);
    // vitesse de la caméra : lente à l'approche, rapide dans le tunnel, folle pendant le saut
    const spd = t < T_GATE ? 0.35 : t < T_TUN ? 1.1 : t < T_CORE ? 0.5 : 3.5;
    ctx.globalCompositeOperation = 'lighter';
    // étoiles (deviennent des traînées pendant le saut)
    const warp = ease((t - T_CORE) / (T_WARP - T_CORE));
    for(let i = 0; i < stars.length; i++){
      const s = stars[i];
      s[2] -= dt * spd * 0.25;
      if(s[2] < 0.03){ s[2] = 1.05; s[0] = Math.random() * 2 - 1; s[1] = Math.random() * 2 - 1; }
      const px = cx + s[0] / s[2] * R * 0.18;
      const py = cy + s[1] / s[2] * R * 0.18;
      const a = Math.min(1, (1.05 - s[2]) * 1.6) * (0.5 + s[3] * 0.5);
      if(warp > 0.02){
        const z2 = s[2] + 0.05 + warp * 0.25;
        ctx.strokeStyle = t > T_CORE ? rgba(tc, a) : 'rgba(200,220,255,' + a.toFixed(3) + ')';
        ctx.lineWidth = 1 + warp * 1.5;
        ctx.beginPath();
        ctx.moveTo(cx + s[0] / z2 * R * 0.18, cy + s[1] / z2 * R * 0.18);
        ctx.lineTo(px, py);
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(210,225,255,' + a.toFixed(3) + ')';
        ctx.fillRect(px, py, 1.4, 1.4);
      }
    }
    // planète : énorme sphère sombre au liseré lumineux, qui glisse vers le bas pendant l'approche
    if(t < T_GATE + 0.6){
      const k = ease(t / (T_GATE + 0.6));
      const pr = R * (0.7 + k * 0.6);
      const py = cy + pr * 0.55 + k * R * 0.6;
      ctx.globalCompositeOperation = 'source-over';
      const pg = ctx.createRadialGradient(cx - pr * 0.25, py - pr * 0.35, pr * 0.1, cx, py, pr);
      pg.addColorStop(0, 'rgba(70,40,120,' + (1 - k) + ')');
      pg.addColorStop(0.7, 'rgba(18,10,40,' + (1 - k) + ')');
      pg.addColorStop(1, 'rgba(6,4,16,' + (1 - k) + ')');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(cx, py, pr, 0, 6.2832);
      ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      const rim = ctx.createRadialGradient(cx, py, pr * 0.96, cx, py, pr * 1.08);
      rim.addColorStop(0, 'rgba(120,170,255,0)');
      rim.addColorStop(0.4, 'rgba(140,190,255,' + (0.55 * (1 - k)).toFixed(3) + ')');
      rim.addColorStop(1, 'rgba(120,80,255,0)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, py, pr * 1.08, 0, 6.2832);
      ctx.fill();
    }
    // porte puis tunnel d'anneaux mécaniques : la porte grossit seule au-dessus de la planète, puis on s'engouffre dans le tunnel
    if(t < T_GATE){
      const k = ease(t / T_GATE);
      const z = 3.4 - k * 3.05;
      ring(R * 0.22 / z, t * 0.25, Math.min(1, k * 2.5), 0, z);
    } else {
      const tunA = t < T_CORE ? Math.min(1, (t - T_GATE) / 0.25) : 1 - ease((t - T_CORE) / 0.5);
      if(tunA > 0.01){
        const travel = (t - T_GATE) * (t < T_TUN ? 1.5 : 0.7);
        const NR = 12;
        const gap = 0.55;
        for(let i = NR - 1; i >= 0; i--){
          const z = i * gap - (travel % gap) + 0.2;
          if(z < 0.12) continue;
          const fog = Math.max(0, Math.min(1, 1.5 - z * 0.24)) * tunA;
          if(fog < 0.01) continue;
          const idx = i + Math.floor(travel / gap);
          ring(R * 0.22 / z, t * (idx % 2 ? 0.5 : -0.4) + idx * 0.9, fog, idx, z);
        }
      }
    }
    // débris qui défilent vers la caméra pendant l'approche
    if(t < T_TUN){
      const ra = t < T_GATE ? 1 : 1 - ease((t - T_GATE) / 0.8);
      ctx.globalCompositeOperation = 'source-over';
      rocks.forEach(rk => {
        rk.z -= dt * (0.5 + spd * 0.6);
        rk.a += rk.va * dt;
        if(rk.z < 0.08){ rk.z = 2.8; rk.x = (Math.random() * 2 - 1) * 1.6; rk.y = (Math.random() * 2 - 1); }
        const px = cx + rk.x / rk.z * R * 0.22;
        const py = cy + rk.y / rk.z * R * 0.22;
        const sz = rk.s / rk.z * R * 0.22;
        const al = Math.min(1, (2.8 - rk.z) * 0.8) * ra;
        if(al < 0.02) return;
        ctx.beginPath();
        rk.shape.forEach((m, k) => {
          const an = rk.a + k * 6.2832 / rk.shape.length;
          const x = px + Math.cos(an) * sz * m;
          const y = py + Math.sin(an) * sz * m * 0.8;
          if(k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath();
        const rg = ctx.createLinearGradient(px - sz, py - sz, px + sz, py + sz);
        rg.addColorStop(0, 'rgba(120,125,150,' + al.toFixed(3) + ')');
        rg.addColorStop(1, 'rgba(20,20,32,' + al.toFixed(3) + ')');
        ctx.fillStyle = rg;
        ctx.fill();
        ctx.strokeStyle = 'rgba(170,190,240,' + (0.25 * al).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }
    // cœur d'énergie au fond du tunnel
    ctx.globalCompositeOperation = 'lighter';
    const coreK = t < T_GATE ? 0.15 * ease(t / T_GATE) : t < T_TUN ? 0.15 + 0.5 * ease((t - T_GATE) / (T_TUN - T_GATE)) : t < T_CORE ? 0.65 + 0.35 * ease((t - T_TUN) / (T_CORE - T_TUN)) : 1;
    const ccol = t < T_TUN ? [110, 190, 255] : [Math.round(110 + (tc[0] - 110) * ease((t - T_TUN) / 0.8)), Math.round(190 + (tc[1] - 190) * ease((t - T_TUN) / 0.8)), Math.round(255 + (tc[2] - 255) * ease((t - T_TUN) / 0.8))];
    const cr = R * (0.05 + coreK * 0.12) * (1 + warp * 1.5);
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr * 3);
    cg.addColorStop(0, 'rgba(255,255,255,' + (0.9 * coreK + 0.1) + ')');
    cg.addColorStop(0.15, rgba(ccol, 0.9 * coreK + 0.1));
    cg.addColorStop(0.5, rgba(ccol, 0.25 * coreK));
    cg.addColorStop(1, rgba(ccol, 0));
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, cr * 3, 0, 6.2832);
    ctx.fill();
    // anneaux HUD d'énergie autour du cœur
    if(t > T_TUN - 0.4 && t < T_WARP + 0.3){
      const k = ease((t - (T_TUN - 0.4)) / 0.9);
      const fa = t > T_WARP - 0.2 ? 1 - ease((t - (T_WARP - 0.2)) / 0.5) : 1;
      for(let i = 0; i < 6; i++){
        const rr = R * (0.06 + i * 0.045) * (0.6 + 0.4 * k) * (1 + warp * 0.8);
        ctx.strokeStyle = rgba(ccol, (0.7 - i * 0.08) * k * fa);
        ctx.lineWidth = i % 2 ? 1.2 : 2.6;
        ctx.setLineDash(i % 3 === 0 ? [2, 6] : i % 3 === 1 ? [26, 10] : []);
        const rot = t * (i % 2 ? 1.4 : -1) * (1 + i * 0.2);
        ctx.beginPath();
        ctx.arc(cx, cy, rr, rot, rot + (i % 3 === 2 ? 4.2 : 6.2832));
        ctx.stroke();
      }
      ctx.setLineDash([]);
      // pixels de données aspirés vers le cœur
      for(let i = 0; i < 40; i++){
        const an = i * 2.4 + t * 0.6;
        const d = (1 - ((t * 0.9 + i * 0.137) % 1)) * R * 0.4;
        ctx.fillStyle = rgba(ccol, 0.8 * k * fa);
        ctx.fillRect(cx + Math.cos(an) * d, cy + Math.sin(an) * d, 3, 3);
      }
    }
    // explosion finale
    if(t > T_WARP){
      const k = (t - T_WARP) / (T_END - T_WARP);
      if(bolts.length === 0 && (top === '5' || top === 'o')){
        for(let i = 0; i < (top === 'o' ? 12 : 8); i++){
          const an = Math.random() * 6.2832;
          bolts.push(bolt(cx, cy, cx + Math.cos(an) * R * 0.7, cy + Math.sin(an) * R * 0.7, 2));
        }
        shake = top === 'o' ? 1.2 : 0.6;
      }
      const fl = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.2 + k * 1.2));
      fl.addColorStop(0, 'rgba(255,255,255,' + Math.min(1, 0.4 + k) + ')');
      fl.addColorStop(0.35, rgba(tc, 0.85));
      fl.addColorStop(1, rgba(tc, 0));
      ctx.fillStyle = fl;
      ctx.fillRect(-40, -40, W + 80, H + 80);
      // rayons
      for(let i = 0; i < 18; i++){
        const an = i * 0.349 + t * 0.3;
        ctx.strokeStyle = rgba(tc, 0.35 * (1 - k));
        ctx.lineWidth = 10 + (i % 3) * 14;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(an) * R, cy + Math.sin(an) * R);
        ctx.stroke();
      }
      bolts.forEach(b => {
        for(let pass = 0; pass < 2; pass++){
          ctx.strokeStyle = pass === 0 ? rgba(tc, 0.5 * (1 - k * 0.6)) : 'rgba(255,255,240,' + (0.95 * (1 - k * 0.6)).toFixed(3) + ')';
          ctx.lineWidth = pass === 0 ? 7 : 2;
          ctx.beginPath();
          b.forEach((p, i) => { if(i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
          ctx.stroke();
        }
      });
      if(top === 'o'){
        // corruption : bandes décalées rouges et noires
        ctx.globalCompositeOperation = 'source-over';
        for(let i = 0; i < 14; i++){
          ctx.fillStyle = i % 3 === 0 ? 'rgba(0,0,0,0.75)' : 'rgba(255,30,70,' + (0.3 + Math.random() * 0.4).toFixed(2) + ')';
          ctx.fillRect(Math.random() * W - 100, Math.random() * H, 80 + Math.random() * W * 0.5, 2 + Math.random() * 18);
        }
      }
      if(k > 0.7){
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(255,255,255,' + ((k - 0.7) / 0.3).toFixed(3) + ')';
        ctx.fillRect(-40, -40, W + 80, H + 80);
      }
    }
    if(top === 'o' && t > T_TUN + 0.3 && !ov.classList.contains('alert')) ov.classList.add('alert');
    if(t >= T_END){ finish(); return; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Révélation : chaque 5★ / Oxirien a droit à son écran plein (« splash »), puis toutes les cartes se retournent.
function gcReveal(ov, ui, res, before, top) {
  ov.classList.add('reveal');
  const cv = ov.querySelector('canvas');
  if(cv) cv.remove();
  const skip = ov.querySelector('.gc-skip');
  const skipped = ov.classList.contains('skipped');
  const highs = skipped ? [] : res.filter(p => p.r === 'o' || p.r === '5').sort((a, b) => (a.r === 'o' ? -1 : 0) - (b.r === 'o' ? -1 : 0));
  let k = 0;
  // en multi, une fois les cartes rares révélées : les autres une par une (de la plus rare à la moins rare), « Passer » mène au récapitulatif
  const ORDD = 'o543';
  const rest = skipped || res.length < 2 ? [] : res.map((p, i) => ({ p, i })).filter(x => highs.indexOf(x.p) < 0).sort((a, b) => ORDD.indexOf(a.p.r) - ORDD.indexOf(b.p.r) || a.i - b.i).map(x => x.p);
  let j = 0;
  function one() {
    const p = rest[j++];
    const c = p.c;
    const isNew = !before[c.id] && res.findIndex(q => q.c.id === c.id) === res.indexOf(p);
    if(skip) skip.style.display = '';
    ov.classList.remove('quote-on');
    ui.innerHTML = `<div class="gc-one r-${p.r}" onclick="this.dispatchEvent(new CustomEvent('gcnext', {bubbles:true}))">
      <div class="gc-one-glow" aria-hidden="true"></div>
      <div class="gc-one-card">${gcCardHtml({ ...c, r: p.r }, { isNew, dup: p.dup, refund: p.refund })}</div>
      <div class="gc-one-txt"><span class="gc-one-n">CARTE ${j} / ${rest.length}</span><b>${esc(c.name)}</b><em>${p.r === 'o' ? 'OXIRIEN' : '★'.repeat(Number(p.r))}</em><small class="${isNew ? 'nw' : ''}">${isNew ? 'Nouvelle carte' : 'Doublon · +' + p.refund + ' cristaux'}</small></div>
      <div class="gc-sp-hint">Touchez pour la suivante · « Passer » pour tout voir</div>
    </div>`;
  }
  function grid() {
    if(skip) skip.style.display = 'none';
    ov.classList.add('grid-on');
    ov.classList.remove('alert');
    const flat = `<div class="gc-stage-fx" aria-hidden="true"><i></i><i></i></div><div class="gc-res n${res.length}">${res.map((p, i) => `<div class="gc-slot r-${p.r}" style="--i:${i}"><i class="gc-beam"></i><svg class="gc-trace" viewBox="0 0 100 140" preserveAspectRatio="none"><rect x="1" y="1" width="98" height="138" rx="7" pathLength="100"/></svg><div class="gc-mat">${gcCardHtml({ ...p.c, r: p.r }, { i, dup: p.dup, refund: p.refund, isNew: !before[p.c.id] && res.findIndex(q => q.c.id === p.c.id) === i })}</div><i class="gc-scanl"></i><i class="gc-burst"></i></div>`).join('')}</div>
      <div class="gc-res-act" style="--n:${res.length}"><button type="button" class="gc-sbtn" onclick="gcCloseSummon(); gcSummon(${res.length})"><span>Invoquer encore ×${res.length}</span><small>${gcCrystal()} ${gcFmt(GC_COST * res.length)}</small></button><button type="button" class="gc-btn ghost" onclick="gcCloseSummon()">Terminer</button></div>`;
    const act = `<div class="gc-res-act" style="--n:${res.length}"><button type="button" class="gc-sbtn" onclick="gcCloseSummon(); gcSummon(${res.length})"><span>Invoquer encore ×${res.length}</span><small>${gcCrystal()} ${gcFmt(GC_COST * res.length)}</small></button><button type="button" class="gc-btn ghost" onclick="gcCloseSummon()">Terminer</button></div>`;
    gcSnd('arc');
    if(window.innerWidth < 760){ ui.innerHTML = flat; gcBindTilt(ui); return; }
    // grands panneaux verticaux en arc concave ; la caméra part tout près du centre puis recule
    const n = res.length;
    const cw = Math.min(n === 1 ? 260 : 150, (window.innerWidth - 80) / n * 0.74);
    const ch = Math.min(window.innerHeight * 0.66, cw * (n === 1 ? 1.7 : 4.4));
    const R = 1500;
    const step = (cw + 12) / R * 57.2958;
    const c0 = (n - 1) / 2;
    const ORD = '345o';
    const bestI = res.reduce((m, q, i) => ORD.indexOf(q.r) > ORD.indexOf(res[m].r) ? i : m, 0);
    ui.innerHTML = `<div class="gc-stage-fx" aria-hidden="true"><i></i><i></i></div><div class="gc-arc n${n}" style="--cw:${cw.toFixed(1)}px;--ch:${ch.toFixed(1)}px;--R:${R}px"><div class="gc-arc-in">${res.map((q, i) => {
      const c = q.c;
      const isNew = !before[c.id] && res.findIndex(x => x.c.id === c.id) === i;
      const art = c.img ? `<div class="gc-col-art" style="background-image:url('${escAttr(c.img)}')"></div>` : `<div class="gc-col-art ph"><span>${esc(gcInitials(c.name))}</span></div>`;
      const stars = q.r === 'o' ? '<span class="gc-ox">OXIRIEN</span>' : `<span class="gc-col-st">${'★'.repeat(Number(q.r))}</span>`;
      return `<div class="gc-col r-${q.r}${i === bestI && q.r !== '3' ? ' best' : ''}" style="--a:${(-(i - c0) * step).toFixed(2)}deg;--o:${Math.abs(i - c0).toFixed(1)}" onclick="gcOpenCard('${escAttr(c.id)}')"><i class="gc-col-beam"></i><div class="gc-col-in">${art}<i class="gc-col-sheen"></i><div class="gc-col-info"><small>${esc(GC_KINDS[c.kind] || '')}</small><b>${esc(c.name)}</b>${stars}${isNew ? '<em class="gc-col-tag new">NOUVEAU</em>' : q.dup && q.refund ? `<em class="gc-col-tag">+${q.refund} ◆</em>` : ''}</div></div></div>`;
    }).join('')}</div></div>${act}`;
    res.forEach((q, i) => window.setTimeout(() => { if(ov.isConnected) gcSnd(i === bestI && q.r !== '3' ? 'best' : 'col'); }, 700 + Math.abs(i - c0) * 110));
    gcBindTilt(ui);
  }
  const quoted = {};
  let stage = 0;
  function next() {
    if(k >= highs.length){ if(j < rest.length) one(); else grid(); return; }
    stage++;
    if(highs[k].r === 'o' && !quoted[k]){
      quoted[k] = true;
      const qc = highs[k].c;
      const words = gcQuoteOf(qc).split(/\s+/);
      const my = stage;
      const ws = Math.min(0.07, 1.3 / Math.max(1, words.length));
      const full = Math.round(1000 * (0.9 + words.length * ws)) + 300;
      ui.innerHTML = `<div class="gc-quote" data-end="${Date.now() + full}" style="--ws:${ws.toFixed(3)}s" onclick="gcQuoteTap(this)">
        ${qc.img ? `<div class="gc-q-bg" style="background-image:url('${escAttr(qc.img)}')"></div>` : ''}
        <div class="gc-q-in">
          <span class="gc-q-mark">«</span>
          <p class="gc-q-txt">${words.map((w, i) => `<span style="--w:${i}">${esc(w)}</span>`).join(' ')}</p>
          <span class="gc-q-mark r" style="--w:${words.length}">»</span>
          <i class="gc-q-line" style="--w:${words.length}"></i>
          <div class="gc-q-who" style="--w:${words.length}">— ${esc(qc.name)}</div>
        </div>
        <div class="gc-sp-hint">Touchez pour continuer</div>
      </div>`;
      ov.classList.add('quote-on');
      gcSnd('quote');
      words.forEach((_w, wi) => window.setTimeout(() => { if(stage === my) gcSnd('word'); }, 250 + wi * ws * 1000));
      const dur = full + Math.min(5000, Math.max(2600, words.length * 170));
      window.setTimeout(() => { if(stage === my && ov.isConnected) next(); }, dur);
      return;
    }
    ov.classList.remove('quote-on');
    const p = highs[k++];
    gcSnd(p.r === 'o' ? 'splashO' : 'splash5');
    const c = p.c;
    const ox = p.r === 'o';
    let li = 0;
    const letters = c.name.split(' ').map(w => `<span class="w">${Array.from(w).map(ch => `<span style="--l:${li++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
    ui.innerHTML = `<div class="gc-sp2 r-${p.r}" onclick="this.dispatchEvent(new CustomEvent('gcnext', {bubbles:true}))">
      <div class="gc-sp2-art">${c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph"><span>${esc(gcInitials(c.name))}</span></i>`}${ox ? '<b class="gl"></b>' : ''}</div>
      <div class="gc-sp2-shade"></div>
      <div class="gc-sp2-slash" aria-hidden="true"><i></i><i></i></div>
      <div class="gc-sp2-mark" aria-hidden="true">${ox ? 'OXIRIEN' : 'V'}</div>
      <div class="gc-sp2-frame" aria-hidden="true"><i></i><i></i><i></i><i></i><em>OXIRI · LE PRIX DE L'AUBE</em><em class="r">OX-${String(c.no).padStart(3, '0')} · ${esc((GC_KINDS[c.kind] || '').toUpperCase())}</em></div>
      <div class="gc-sp2-dust" aria-hidden="true">${Array.from({ length: 18 }, () => `<u style="--x:${(Math.random() * 100).toFixed(0)}%;--y:${(Math.random() * 100).toFixed(0)}%;--d:${(4 + Math.random() * 6).toFixed(1)}s;--o:${(Math.random() * -6).toFixed(1)}s"></u>`).join('')}</div>
      <div class="gc-sp2-txt">
        <div class="gc-sp2-r"><i></i><span>${ox ? 'OXIRIEN' : Array.from({ length: 5 }, (_v, i) => `<b style="--s:${i}">★</b>`).join('')}</span><i></i></div>
        <h2>${letters}</h2>
        <p>${esc(GC_KINDS[c.kind] || '')}${c.sub ? ' — ' + esc(c.sub) : ''}</p>
        <div class="gc-sp2-tag">${!before[c.id] ? '<em class="nw">Nouvelle carte</em>' : `<em>Doublon · +${p.refund} cristaux</em>`}</div>
      </div>
      <div class="gc-sp-hint">Touchez pour continuer</div>
      <div class="gc-sp2-flash"></div>
    </div>`;
  }
  ui.addEventListener('gcnext', () => next());
  ov.classList.remove('alert');
  if(skip) skip.onclick = () => grid();
  next();
}

// Citation : un premier toucher affiche tout le texte d'un coup, le suivant passe à la révélation.
function gcQuoteTap(el) {
  if(!el.classList.contains('all') && Date.now() < Number(el.dataset.end || 0)){
    el.classList.add('all');
    el.dataset.end = '0';
    return;
  }
  el.dispatchEvent(new CustomEvent('gcnext', { bubbles: true }));
}

function gcCloseSummon() {
  const ov = document.querySelector('.gc-sum');
  if(ov) ov.remove();
  gcSumMusicStop();
  document.body.style.overflow = '';
  gcBusy = false;
  if(gcTab !== 'banner') gcRenderView();
  gcUpdateHud();
}

/* ----- Gacha en vraie 3D (WebGL / Three.js + halo « bloom ») : double hélice d'ADN holographique, portes-anneaux, cœur cristallin,
   gyroscope d'énergie, éclats. Chargé à la demande depuis le CDN ; si le chargement échoue, on retombe sur l'animation 2D. ----- */
let gcThreeP = null;

function gcThree() {
  if(!gcThreeP){
    const base = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
    gcThreeP = Promise.all([
      import(base + 'build/three.module.js'),
      import(base + 'examples/jsm/postprocessing/EffectComposer.js'),
      import(base + 'examples/jsm/postprocessing/RenderPass.js'),
      import(base + 'examples/jsm/postprocessing/UnrealBloomPass.js'),
      import(base + 'examples/jsm/postprocessing/OutputPass.js'),
    ]).then(m => ({ T: m[0], EffectComposer: m[1].EffectComposer, RenderPass: m[2].RenderPass, UnrealBloomPass: m[3].UnrealBloomPass, OutputPass: m[4].OutputPass }));
    gcThreeP.catch(() => { gcThreeP = null; });
  }
  return gcThreeP;
}

function gcGlowTex(T) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  if(g){
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.22, 'rgba(255,255,255,0.75)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0.18)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
  }
  return new T.CanvasTexture(c);
}

function gcAdd(T, color, opacity, extra) {
  return new T.MeshBasicMaterial({ color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, ...(extra || {}) });
}

// Double hélice le long de -z : poussière de points lumineux, filaments entremêlés, barreaux, nœuds à facettes. Les brins convergent au bout (taper).
// Tunnel holographique : parois en alvéoles hexagonales (certaines manquantes), bandes de lumière le long du tunnel.
function gcHexTunnel(T, glow, rad, len, color) {
  const g = new T.Group();
  const c = new T.Color(color);
  const s = 1.25;
  const nA = Math.round(6.2832 * rad / (s * 1.732));
  const rows = Math.round(len / (s * 1.5));
  const pts = [];
  const fills = [];
  for(let rI = 0; rI < rows; rI++){
    const z = -rI * s * 1.5;
    for(let k = 0; k < nA; k++){
      if(Math.random() < 0.28) continue;
      const a0 = (k + (rI % 2) * 0.5) / nA * 6.2832;
      const hv = [];
      for(let v = 0; v < 6; v++){
        const ang = v / 6 * 6.2832 + Math.PI / 6;
        const dx = Math.cos(ang) * s * 0.92;
        const dz = Math.sin(ang) * s * 0.92;
        const a = a0 + dx / rad;
        hv.push([Math.cos(a) * rad, Math.sin(a) * rad, z + dz]);
      }
      for(let v = 0; v < 6; v++){
        const A = hv[v];
        const B = hv[(v + 1) % 6];
        pts.push(A[0], A[1], A[2], B[0], B[1], B[2]);
      }
      if(Math.random() < 0.06){
        for(let v = 0; v < 6; v++){
          const A = hv[v];
          const B = hv[(v + 1) % 6];
          fills.push(Math.cos(a0) * rad, Math.sin(a0) * rad, z, A[0], A[1], A[2], B[0], B[1], B[2]);
        }
      }
    }
  }
  const lg = new T.BufferGeometry();
  lg.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  const lm = new T.LineBasicMaterial({ color: c.clone(), transparent: true, opacity: 0.22, blending: T.AdditiveBlending, depthWrite: false });
  g.add(new T.LineSegments(lg, lm));
  const fg = new T.BufferGeometry();
  fg.setAttribute('position', new T.Float32BufferAttribute(fills, 3));
  const fm = gcAdd(T, c.clone().multiplyScalar(0.9), 0.16, null);
  g.add(new T.Mesh(fg, fm));
  const sp = [];
  for(let k = 0; k < 8; k++){
    const a = k / 8 * 6.2832 + 0.2;
    sp.push(Math.cos(a) * rad * 0.97, Math.sin(a) * rad * 0.97, 2, Math.cos(a) * rad * 0.97, Math.sin(a) * rad * 0.97, -len);
  }
  const sg = new T.BufferGeometry();
  sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
  const sm = new T.LineBasicMaterial({ color: c.clone().multiplyScalar(1.5), transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false });
  g.add(new T.LineSegments(sg, sm));
  g.userData = { mats: [lm, fm, sm] };
  return g;
}

// Porte-anneau holographique : anneau fin lumineux, arcs épais, graduations, points de lumière.
function gcGate(T, glow, r, color) {
  const g = new T.Group();
  const c = new T.Color(color);
  const m1 = gcAdd(T, c.clone().multiplyScalar(1.8), 0.95, null);
  g.add(new T.Mesh(new T.TorusGeometry(r, r * 0.006, 6, 180), m1));
  const m2 = gcAdd(T, c.clone(), 0.32, null);
  for(let i = 0; i < 3; i++){
    const a0 = i * 2.094 + Math.random() * 0.6;
    g.add(new T.Mesh(new T.RingGeometry(r * 1.03, r * 1.08, 48, 1, a0, 0.9 + Math.random() * 0.7), m2));
  }
  const m4 = gcAdd(T, c.clone().multiplyScalar(0.6), 0.14, null);
  g.add(new T.Mesh(new T.RingGeometry(r * 0.86, r * 0.97, 96, 1), m4));
  const tp = [];
  for(let i = 0; i < 120; i++){
    const a = i / 120 * 6.2832;
    const l = i % 10 === 0 ? 0.1 : 0.04;
    tp.push(Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97, 0, Math.cos(a) * r * (0.97 - l), Math.sin(a) * r * (0.97 - l), 0);
  }
  const tg = new T.BufferGeometry();
  tg.setAttribute('position', new T.Float32BufferAttribute(tp, 3));
  const m3 = new T.LineBasicMaterial({ color: c.clone().multiplyScalar(1.3), transparent: true, opacity: 0.7, blending: T.AdditiveBlending, depthWrite: false });
  g.add(new T.LineSegments(tg, m3));
  const dp = [];
  for(let i = 0; i < 24; i++){
    const a = i / 24 * 6.2832;
    dp.push(Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12, 0);
  }
  const dg = new T.BufferGeometry();
  dg.setAttribute('position', new T.Float32BufferAttribute(dp, 3));
  const m5 = new T.PointsMaterial({ color: c.clone().multiplyScalar(2), size: r * 0.05, map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
  g.add(new T.Points(dg, m5));
  g.userData = { mats: [m1, m2, m3, m4, m5], spin: (Math.random() < 0.5 ? -1 : 1) * (0.2 + Math.random() * 0.4) };
  return g;
}

// Cœur cristallin + gyroscope d'anneaux.
function gcCore(T, glow, color, dark) {
  const g = new T.Group();
  const c = new T.Color(color);
  const inner = new T.Mesh(new T.IcosahedronGeometry(1.4, 0), new T.MeshBasicMaterial({ color: dark ? new T.Color('#050005') : c.clone().multiplyScalar(0.35), transparent: true, opacity: 0.92 }));
  g.add(inner);
  const edgeMat = new T.LineBasicMaterial({ color: c.clone().multiplyScalar(2.4), transparent: true, opacity: 1, blending: T.AdditiveBlending, depthWrite: false });
  const edges = new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(1.42, 0)), edgeMat);
  g.add(edges);
  const shell = new T.Mesh(new T.IcosahedronGeometry(2.1, 1), new T.MeshBasicMaterial({ color: c.clone().multiplyScalar(1.2), wireframe: true, transparent: true, opacity: 0.22, blending: T.AdditiveBlending, depthWrite: false }));
  g.add(shell);
  const halo = new T.Sprite(new T.SpriteMaterial({ map: glow, color: c.clone().multiplyScalar(1.6), transparent: true, opacity: 0.9, blending: T.AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(7);
  g.add(halo);
  const rings = [];
  [2.8, 3.4, 4.1, 4.9].forEach((r, i) => {
    const m = gcAdd(T, c.clone().multiplyScalar(i === 0 ? 2.2 : 1.4), i === 3 ? 0.45 : 0.85, null);
    const ring = new T.Mesh(new T.TorusGeometry(r, i === 0 ? 0.035 : 0.022, 6, 160), m);
    const piv = new T.Group();
    piv.add(ring);
    piv.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    piv.userData.ax = new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    piv.userData.sp = (i % 2 ? -1 : 1) * (0.6 + i * 0.25);
    if(i === 2){
      const dp = [];
      for(let k = 0; k < 64; k++){ const a = k / 64 * 6.2832; dp.push(Math.cos(a) * r * 1.06, Math.sin(a) * r * 1.06, 0); }
      const dg = new T.BufferGeometry();
      dg.setAttribute('position', new T.Float32BufferAttribute(dp, 3));
      piv.add(new T.Points(dg, new T.PointsMaterial({ color: c.clone().multiplyScalar(2), size: 0.16, map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
    }
    g.add(piv);
    rings.push(piv);
  });
  g.userData = { inner, edges, edgeMat, shell, halo, rings };
  return g;
}

function gcDispose(scene) {
  scene.traverse((o) => {
    if(o.geometry) o.geometry.dispose();
    if(o.material){
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.forEach((m) => { if(m.map) m.map.dispose(); m.dispose(); });
    }
  });
}

function gcRenderer(L, canvas, alpha, bloomS) {
  const T = L.T;
  const renderer = new T.WebGLRenderer({ canvas, antialias: !gLite(), alpha, powerPreference: 'high-performance' });
  renderer.setPixelRatio(gLite() ? 0.6 : Math.min(1.5, window.devicePixelRatio || 1));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  if(alpha) renderer.setClearColor(0x000000, 0);
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(60, 1, 0.05, 400);
  const composer = new L.EffectComposer(renderer);
  composer.addPass(new L.RenderPass(scene, cam));
  const bloom = new L.UnrealBloomPass(new T.Vector2(256, 256), bloomS, 0.55, 0.04);
  composer.addPass(bloom);
  if(gLite()) bloom.enabled = false;
  composer.addPass(new L.OutputPass());
  function size(w, h) {
    renderer.setSize(w, h, false);
    composer.setPixelRatio(gLite() ? 0.6 : Math.min(1.5, window.devicePixelRatio || 1));
    composer.setSize(w, h);
    cam.aspect = w / Math.max(1, h);
    cam.updateProjectionMatrix();
  }
  return { renderer, scene, cam, composer, bloom, size };
}

/* ----- Bannière : décor 3D vivant derrière l'illustration (hélice vermillon-violet, gyroscope, poussière, sol quadrillé) ----- */
function gcBannerFx() {
  const canvas = document.getElementById('gcBn3d');
  const host = document.getElementById('gcBanner');
  if(!canvas || !host) return;
  gcThree().then(L => {
    if(!canvas.isConnected) return;
    const T = L.T;
    const R = gcRenderer(L, canvas, true, 0.5);
    R.bloom.threshold = 0.45;
    R.bloom.radius = 0.4;
    const glow = gcGlowTex(T);
    const scene = R.scene;
    scene.fog = new T.FogExp2(0x05030c, 0.045);
    // colonne d'énergie entre l'illustration et le panneau ; anneaux en orbite inclinée autour du personnage
    const NP = 420;
    const cp = [];
    const cv = [];
    for(let i = 0; i < NP; i++){
      const a = Math.random() * 6.2832;
      const r = Math.pow(Math.random(), 1.6) * 0.7;
      cp.push(-0.6 + Math.cos(a) * r, (Math.random() - 0.5) * 12, -2.5 + Math.sin(a) * r);
      cv.push(0.6 + Math.random() * 1.6);
    }
    const cg = new T.BufferGeometry();
    const cAttr = new T.Float32BufferAttribute(cp, 3);
    cg.setAttribute('position', cAttr);
    scene.add(new T.Points(cg, new T.PointsMaterial({ color: new T.Color('#ff7a9c'), size: 0.09, map: glow, transparent: true, opacity: 0.85, depthWrite: false, blending: T.AdditiveBlending })));
    const lp = [-0.6, -6, -2.5, -0.6, 6, -2.5, -0.75, -6, -2.5, -0.75, 6, -2.5];
    const lgeo = new T.BufferGeometry();
    lgeo.setAttribute('position', new T.Float32BufferAttribute(lp, 3));
    scene.add(new T.LineSegments(lgeo, new T.LineBasicMaterial({ color: new T.Color('#ff4a7a'), transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false })));
    const core = gcCore(T, glow, '#ff3c6e', true);
    core.scale.setScalar(0.34);
    core.position.set(0.3, 2.3, -1.5);
    core.userData.halo.material.opacity = 0.3;
    scene.add(core);
    const gate = gcGate(T, glow, 4.8, '#ffc85a');
    gate.position.set(-4.3, -1.6, -1.5);
    gate.rotation.x = 1.32;
    scene.add(gate);
    const gate2 = gcGate(T, glow, 3.3, '#ff6a8e');
    gate2.position.set(-4.3, 2.3, -1.5);
    gate2.rotation.x = 1.2;
    scene.add(gate2);
    const dp = [];
    for(let i = 0; i < 900; i++) dp.push((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 16, -Math.random() * 22 + 4);
    const dg = new T.BufferGeometry();
    dg.setAttribute('position', new T.Float32BufferAttribute(dp, 3));
    const dust = new T.Points(dg, new T.PointsMaterial({ color: new T.Color('#e8d8ff'), size: 0.07, map: glow, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending }));
    scene.add(dust);
    const grid = new T.GridHelper(60, 60, 0x9a6bff, 0x3a2266);
    grid.position.y = -4.2;
    grid.material.transparent = true;
    grid.material.opacity = 0.18;
    grid.material.blending = T.AdditiveBlending;
    scene.add(grid);
    const cam = R.cam;
    cam.fov = 50;
    let mx = 0;
    let my = 0;
    host.addEventListener('pointermove', ev => {
      const b = host.getBoundingClientRect();
      mx = (ev.clientX - b.left) / b.width - 0.5;
      my = (ev.clientY - b.top) / b.height - 0.5;
      host.style.setProperty('--mx', mx.toFixed(3));
      host.style.setProperty('--my', my.toFixed(3));
    });
    function fit() {
      R.size(host.clientWidth, host.clientHeight);
    }
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    host.classList.add('fx3d');
    let t = 0;
    let last = performance.now();
    function loop() {
      if(!canvas.isConnected){ ro.disconnect(); gcDispose(scene); R.composer.dispose && R.composer.dispose(); R.renderer.dispose(); return; }
      requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if(gcBusy || document.hidden) return;
      t += dt;
      for(let i = 0; i < NP; i++){
        let y = cAttr.getY(i) + dt * cv[i];
        if(y > 6) y -= 12;
        cAttr.setY(i, y);
      }
      cAttr.needsUpdate = true;
      core.rotation.y = t * 0.5;
      core.rotation.x = t * 0.3;
      core.userData.rings.forEach((p) => p.rotateOnAxis(p.userData.ax, dt * p.userData.sp));
      const pulse = 1 + 0.06 * Math.sin(t * 2.2);
      core.scale.setScalar(0.34 * pulse);
      gate.rotation.z += dt * gate.userData.spin;
      gate2.rotation.z += dt * gate2.userData.spin * 0.6;
      dust.rotation.y = t * 0.02;
      grid.position.z = (t * 0.8) % 1;
      cam.position.set(mx * 1.6, 0.4 - my * 0.9, 9);
      cam.lookAt(-0.6, 0, -3);
      R.composer.render();
    }
    loop();
  }).catch(err => console.warn('Gacha 3D indisponible', err));
}

/* ----- Invocation 3D : activation → plongée dans l'hélice (portes-anneaux qui défilent, traînées) → convergence vers le cœur
   (teinte de la rareté) → surcharge (gyroscope affolé, implosion, rayons, éclairs) → rupture (éclats, onde de choc, flash) ----- */
function gcPlay(res, before) {
  gcBusy = true;
  window.setTimeout(gcSumMusicStart, 60);
  gcThree().then(L => {
    try { gcPlay3D(L, res, before); } catch(e){ console.error(e); gcPlay2D(res, before); }
  }).catch(() => gcPlay2D(res, before));
}

// Nuage de points d'un hologramme à partir d'une image : contours (Sobel) + reflets, dans un masque elliptique,
// pour obtenir une silhouette « fil de lumière » reconnaissable quel que soit le fond.
function gcHoloSample(src, w, h) {
  const CW = 110;
  const CH = 146;
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const g = c.getContext('2d');
  if(!g || !w || !h) return null;
  const s = Math.max(CW / w, CH / h);
  g.drawImage(src, (CW - w * s) / 2, 0, w * s, h * s);
  let d = null;
  try { d = g.getImageData(0, 0, CW, CH).data; } catch(e){ return null; }
  const lum = new Float32Array(CW * CH);
  for(let i = 0; i < CW * CH; i++) lum[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
  const sc = [];
  for(let y = 1; y < CH - 1; y++){
    for(let x = 1; x < CW - 1; x++){
      const i = y * CW + x;
      const gx = lum[i - CW + 1] + 2 * lum[i + 1] + lum[i + CW + 1] - lum[i - CW - 1] - 2 * lum[i - 1] - lum[i + CW - 1];
      const gy = lum[i + CW - 1] + 2 * lum[i + CW] + lum[i + CW + 1] - lum[i - CW - 1] - 2 * lum[i - CW] - lum[i - CW + 1];
      const e = Math.sqrt(gx * gx + gy * gy);
      const nx = x / CW - 0.5;
      const ny = y / CH - 0.42;
      const m = Math.max(0, Math.min(1, 1.35 - (nx * nx / 0.16 + ny * ny / 0.26)));
      const v = (e * 1.0 + Math.max(0, lum[i] - 0.75) * 0.6) * m;
      if(v > 0.02) sc.push([x / CW - 0.5, 0.5 - y / CH, Math.min(1, e * 1.6 + lum[i] * 0.3), v]);
    }
  }
  if(sc.length < 300) return null;
  sc.sort((q, r) => r[3] - q[3]);
  return sc.slice(0, Math.floor(sc.length * 0.42)).map(q => [q[0], q[1], q[2]]);
}

// Repli quand l'image est absente ou illisible : initiales du nom dans un cadre de carte.
function gcHoloText(name) {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 128;
  const g = c.getContext('2d');
  if(!g) return [];
  g.fillStyle = '#000';
  g.fillRect(0, 0, 96, 128);
  g.strokeStyle = '#fff';
  g.lineWidth = 3;
  g.strokeRect(8, 8, 80, 112);
  g.lineWidth = 1;
  g.strokeRect(14, 14, 68, 100);
  g.fillStyle = '#fff';
  g.font = '900 44px Orbitron, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(gcInitials(name) || '?', 48, 60);
  g.beginPath();
  g.moveTo(48, 92);
  g.lineTo(58, 102);
  g.lineTo(48, 112);
  g.lineTo(38, 102);
  g.closePath();
  g.fill();
  return gcHoloSample(c, 96, 128) || [];
}

function gcHoloLoad(c) {
  return new Promise(resolve => {
    let done = false;
    function ok(p) { if(!done){ done = true; resolve(p); } }
    function fb() { ok(gcHoloText(c.name)); }
    if(!c.img){ fb(); return; }
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      const p = gcHoloSample(im, im.naturalWidth, im.naturalHeight);
      if(p && p.length > 400) ok(p); else fb();
    };
    im.onerror = fb;
    im.src = c.img;
    setTimeout(fb, 2600);
  });
}

// Anneaux de circuits : arcs concentriques interrompus par des décrochements à angle droit, façon piste de circuit imprimé.
function gcCircuit(T, r0, n, color) {
  const pts = [];
  for(let i = 0; i < n; i++){
    let r = r0 + i * 1.55;
    let a = Math.random() * 6.2832;
    const end = a + 6.2832;
    while(a < end){
      const l = 0.12 + Math.random() * 0.5;
      const a2 = Math.min(end, a + l);
      const st = Math.max(3, Math.round((a2 - a) * r * 2));
      for(let k = 0; k < st; k++){
        const b0 = a + (a2 - a) * k / st;
        const b1 = a + (a2 - a) * (k + 1) / st;
        pts.push(Math.cos(b0) * r, Math.sin(b0) * r, 0, Math.cos(b1) * r, Math.sin(b1) * r, 0);
      }
      const q = Math.random();
      if(q < 0.35){
        const r2 = r + (Math.random() < 0.5 ? -0.28 : 0.28);
        pts.push(Math.cos(a2) * r, Math.sin(a2) * r, 0, Math.cos(a2) * r2, Math.sin(a2) * r2, 0);
        r = r2;
      } else if(q < 0.6){
        a = a2 + 0.05 + Math.random() * 0.25;
        continue;
      }
      a = a2;
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  const m = new T.LineBasicMaterial({ color: new T.Color(color), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false });
  const l = new T.LineSegments(g, m);
  l.userData.mat = m;
  return l;
}

/* ----- Invocation 3D : synchronisation → plongée dans le tunnel → acquisition du signal (anneaux de circuits) →
   matérialisation d'un hologramme de la carte obtenue (particules) avec montée en rareté par paliers (bleu → violet → or → rouge) →
   rupture (l'hologramme explose en étincelles) → coupure au noir → révélation. ----- */
function gcPlay3D(L, res, before) {
  const T = L.T;
  const ORDER = '345o';
  const top = res.some(p => p.r === 'o') ? 'o' : res.some(p => p.r === '5') ? '5' : res.some(p => p.r === '4') ? '4' : '3';
  const best = res.slice().sort((a, b) => ORDER.indexOf(b.r) - ORDER.indexOf(a.r))[0];
  const RC = { '3': '#5ab8ff', '4': '#b46cff', '5': '#ffb43c', 'o': '#ff2448' };
  const ov = document.createElement('div');
  ov.className = 'gc-sum gc-sum3 top-' + top;
  ov.innerHTML = `<canvas></canvas><div class="gc-h3"><b>PORTAIL D'INVOCATION</b><span id="gcH3">SYNCHRONISATION…</span><i></i></div><div class="gc-scan3"></div><div class="gc-flash"></div><div class="gc-sum-ui"></div><div class="gc-alert" aria-hidden="true">ANOMALIE OXIRIENNE DÉTECTÉE</div>${gcLoad().smusic || gcLoad().sfile ? `<button type="button" class="gc-mute${gcLoad().smusicOff ? ' off' : ''}" data-smusic onclick="gcToggleSumMusic()" title="Musique d'ambiance">♪</button>` : ''}<button type="button" class="gc-skip">Passer ›</button>`;
  document.body.appendChild(ov);
  document.body.style.overflow = 'hidden';
  const canvas = ov.querySelector('canvas');
  const ui = ov.querySelector('.gc-sum-ui');
  const flash = ov.querySelector('.gc-flash');
  const hud = ov.querySelector('#gcH3');
  const R = gcRenderer(L, canvas, false, 0.9);
  R.bloom.threshold = 0.12;
  const scene = R.scene;
  const cam = R.cam;
  const glow = gcGlowTex(T);
  scene.background = new T.Color(0x020108);
  scene.fog = new T.FogExp2(0x020108, 0.016);
  const HZ = -80;
  let holoPts = null;
  gcHoloLoad(best.c).then(p => { holoPts = p; });
  gcSnd('portal');
  const tunnel = gcHexTunnel(T, glow, 9, 92, '#4a8cff');
  scene.add(tunnel);
  const gates = [];
  for(let i = 0; i < 10; i++){
    const gt = gcGate(T, glow, 7 + (i % 3) * 0.8, i % 2 ? '#6ebeff' : '#9a7bff');
    gt.position.z = -6 - i * 7;
    gt.rotation.z = Math.random() * 6;
    scene.add(gt);
    gates.push(gt);
  }
  // traînées de vitesse
  const NS = 900;
  const sp = [];
  const sd = [];
  for(let i = 0; i < NS; i++){
    const a = Math.random() * 6.2832;
    const r = 2.5 + Math.random() * 16;
    sd.push([Math.cos(a) * r, Math.sin(a) * r, 20 - Math.random() * 110]);
    sp.push(0, 0, 0, 0, 0, 0);
  }
  const sg = new T.BufferGeometry();
  const sAttr = new T.Float32BufferAttribute(sp, 3);
  sg.setAttribute('position', sAttr);
  const sMat = new T.LineBasicMaterial({ color: new T.Color('#bfe4ff'), transparent: true, opacity: 0.7, blending: T.AdditiveBlending, depthWrite: false });
  scene.add(new T.LineSegments(sg, sMat));
  // sanctuaire : anneaux de circuits derrière l'hologramme
  const circuits = [gcCircuit(T, 4.2, 6, '#5ab8ff'), gcCircuit(T, 6.5, 5, '#5ab8ff'), gcCircuit(T, 3.2, 4, '#9fd8ff')];
  circuits[0].position.z = HZ - 4;
  circuits[1].position.z = HZ - 10;
  circuits[2].position.z = HZ - 1.5;
  circuits.forEach(c => scene.add(c));
  // étincelles flottantes
  const NK = 380;
  const kp = [];
  for(let i = 0; i < NK; i++) kp.push((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20, HZ - 18 + Math.random() * 22);
  const kg = new T.BufferGeometry();
  const kAttr = new T.Float32BufferAttribute(kp, 3);
  kg.setAttribute('position', kAttr);
  const kMat = new T.PointsMaterial({ color: new T.Color(RC['3']), size: 0.32, map: glow, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending });
  scene.add(new T.Points(kg, kMat));
  // socle de projection
  const base = new T.Group();
  base.position.set(0, -4.6, HZ);
  const baseMats = [];
  [3.2, 3.6, 4.4].forEach((r, i) => {
    const m = gcAdd(T, new T.Color(RC['3']).multiplyScalar(1.4), 0, null);
    const ring = new T.Mesh(new T.TorusGeometry(r, i === 1 ? 0.05 : 0.02, 6, 140), m);
    ring.rotation.x = Math.PI / 2;
    base.add(ring);
    baseMats.push(m);
  });
  scene.add(base);
  // ondes des paliers de rareté
  const waves = [];
  for(let i = 0; i < 5; i++){
    const w = new T.Mesh(new T.RingGeometry(0.96, 1, 160), gcAdd(T, new T.Color('#ffffff'), 0, null));
    w.position.z = HZ - 0.5;
    w.userData.t0 = -9;
    scene.add(w);
    waves.push(w);
  }
  let wi = 0;
  function pulse(col) {
    const w = waves[wi++ % waves.length];
    w.material.color.copy(col).multiplyScalar(1.3);
    w.userData.t0 = t;
  }
  // hologramme (créé quand le nuage de points est prêt)
  let holo = null;
  let hAttr = null;
  let hMat = null;
  let hT = [];
  let hS = [];
  let hV = [];
  let hD = [];
  let hStart = 0;
  const scanM = gcAdd(T, new T.Color('#ffffff'), 0, null);
  const scan = new T.Mesh(new T.PlaneGeometry(7.5, 0.06), scanM);
  scan.position.z = HZ + 0.6;
  scene.add(scan);
  function buildHolo(pts) {
    const N = Math.min(6500, pts.length);
    const pick = [];
    for(let i = 0; i < N; i++) pick.push(pts.length > N ? pts[Math.floor(Math.random() * pts.length)] : pts[i]);
    const pos = [];
    const col = [];
    pick.forEach(p => {
      const tx = p[0] * 6.2;
      const ty = p[1] * 8.4 + 0.2;
      const tz = (p[2] - 0.5) * 0.9 + (Math.random() - 0.5) * 0.12;
      hT.push([tx, ty, tz]);
      const a = Math.random() * 6.2832;
      const r = 6 + Math.random() * 10;
      hS.push([Math.cos(a) * r, Math.sin(a) * r, 8 + Math.random() * 16]);
      hV.push([0, 0, 0]);
      hD.push(Math.random() * 0.9 + (0.5 - p[1]) * 0.35);
      pos.push(0, 0, 0);
      const b = 0.45 + p[2] * 1.1;
      col.push(b, b, b);
    });
    const g = new T.BufferGeometry();
    hAttr = new T.Float32BufferAttribute(pos, 3);
    g.setAttribute('position', hAttr);
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    hMat = new T.PointsMaterial({ color: new T.Color(RC['3']).multiplyScalar(1.8), size: 0.1, map: glow, vertexColors: true, transparent: true, opacity: 1, depthWrite: false, blending: T.AdditiveBlending });
    holo = new T.Points(g, hMat);
    holo.position.z = HZ;
    scene.add(holo);
  }
  // paliers : on part du bleu et on monte jusqu'à la rareté obtenue
  const tiers = ORDER.slice(0, ORDER.indexOf(top) + 1).split('');
  const T1 = 1.0;
  const T2 = 3.5;
  const TA = 3.9;
  const steps = tiers.map((_r, i) => TA + 0.55 + i * 0.62);
  const TB = Math.max(5.5, steps[steps.length - 1] + (top === 'o' ? 1.0 : 0.75));
  const TE = TB + 0.8;
  let tier = -1;
  let curCol = new T.Color(RC['3']);
  let tgtCol = new T.Color(RC['3']);
  function fit() { R.size(window.innerWidth, window.innerHeight); }
  fit();
  window.addEventListener('resize', fit);
  function ease(x) { const k = Math.max(0, Math.min(1, x)); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  function eout(x) { const k = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - k, 3); }
  let t = 0;
  let last = performance.now();
  let done = false;
  let prevZ = 16;
  let roll = 0;
  let kick = 0;
  let boom = false;
  let arrived = false;
  let cutSnd = false;
  const wind = gcWind();
  let glT = 0;
  let glBand = [0, 0];
  let label = '';
  function setLabel(s) {
    if(s === label) return;
    label = s;
    hud.textContent = s;
    hud.classList.remove('in');
    void hud.offsetWidth;
    hud.classList.add('in');
  }
  function finish() {
    if(done) return;
    done = true;
    window.removeEventListener('resize', fit);
    gcDispose(scene);
    R.composer.dispose && R.composer.dispose();
    R.renderer.dispose();
    R.renderer.forceContextLoss();
    flash.style.opacity = '0';
    if(wind) wind.stop();
    gcReveal(ov, ui, res, before, top);
  }
  (ov.querySelector('.gc-skip')).onclick = () => { ov.classList.add('skipped'); finish(); };
  function frame() {
    if(done) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    // libellés
    if(t < T1) setLabel('SYNCHRONISATION DU PORTAIL…');
    else if(t < T2) setLabel('PLONGÉE // FLUX D’ESSENCE');
    else if(t < TA + 0.4) setLabel('ACQUISITION DU SIGNAL…');
    else if(t < TB) setLabel(tier < 0 ? 'MATÉRIALISATION…' : 'SIGNAL ' + (tiers[tier] === 'o' ? '██ OXIRIEN ██' : GC_RLABEL[tiers[tier]]));
    else setLabel('RUPTURE');
    // paliers de rareté
    while(tier + 1 < steps.length && t >= steps[tier + 1]){
      tier++;
      tgtCol = new T.Color(RC[tiers[tier]]);
      gcSnd('tier' + tiers[tier]);
      pulse(tgtCol);
      kick = tier === 0 ? 0.15 : 0.35 + tier * 0.12;
      R.bloom.strength += 0.22;
      if(tiers[tier] === 'o') ov.classList.add('alert');
    }
    curCol.lerp(tgtCol, Math.min(1, dt * 7));
    // caméra
    let z = 16;
    if(t < T1) z = 16 - 4 * eout(t / T1);
    else if(t < TA + 0.6) z = 12 - 82 * ease((t - T1) / (TA + 0.6 - T1));
    else z = -70 + 1.4 * Math.min(1, (t - TA - 0.6) / Math.max(0.1, TB - TA - 0.6)) + (t > TB ? 1.5 * eout((t - TB) / 0.4) : 0);
    const speed = Math.abs(prevZ - z) / Math.max(dt, 0.001);
    prevZ = z;
    if(wind && t < TB) wind.set(speed);
    if(!arrived && t >= T2){ arrived = true; gcSnd('arrive'); }
    kick *= Math.pow(0.02, dt);
    const shake = kick + (t > TB && t < TB + 0.5 ? (top === 'o' ? 0.5 : 0.3) : 0) + (top === 'o' && tier >= 0 && tiers[tier] === 'o' ? 0.06 : 0);
    const blend = eout((t - T2 + 0.3) / (TA + 0.9 - T2));
    const amp = 1 - 0.7 * blend;
    cam.position.set(Math.sin(t * 0.9) * 0.5 * amp + (Math.random() - 0.5) * shake, Math.cos(t * 0.7) * 0.35 * amp + (Math.random() - 0.5) * shake, z);
    cam.fov = 58 + Math.min(34, speed * 0.75);
    cam.updateProjectionMatrix();
    cam.lookAt(0, 0, z - 20);
    roll += dt * 0.3 * Math.min(1, speed / 28);
    cam.rotation.z = roll + Math.sin(t * 0.5) * (0.08 - 0.06 * blend);
    // tunnel et portes : s'effacent à l'arrivée dans le sanctuaire
    const tunFade = 1 - 0.82 * eout((t - T2 + 0.2) / 1.2);
    tunnel.rotation.z = t * 0.12;
    tunnel.userData.mats.forEach((m) => {
      if(!m.userData.base){ m.userData.base = m.color.clone(); m.userData.op = m.opacity; }
      m.color.copy(m.userData.base).lerp(curCol, t > TA ? 0.7 : 0);
      m.opacity = m.userData.op * Math.min(1, t * 1.2) * tunFade * (t > TB ? Math.max(0, 1 - (t - TB) * 3) : 1);
    });
    gates.forEach(gt => {
      gt.rotation.z += dt * gt.userData.spin * (1 + speed * 0.02);
      if(!gt.userData.passed && gt.position.z > z - 1){ gt.userData.passed = true; if(t > 0.6) gcSnd('gate'); }
      const vis = gt.position.z - z > 1.5 ? 0 : 1;
      gt.userData.mats.forEach((m) => {
        if(!m.userData.base){ m.userData.base = m.color.clone(); m.userData.op = m.opacity; }
        m.opacity = m.userData.op * vis * Math.min(1, t * 1.5) * (1 - eout((t - T2 + 0.3) / 0.9));
      });
    });
    // traînées
    const len = 0.15 + speed * 0.045;
    for(let i = 0; i < NS; i++){
      const d = sd[i];
      if(d[2] > z + 3) d[2] -= 110;
      sAttr.setXYZ(i * 2, d[0], d[1], d[2]);
      sAttr.setXYZ(i * 2 + 1, d[0], d[1], d[2] - len);
    }
    sAttr.needsUpdate = true;
    sMat.opacity = Math.min(0.85, 0.15 + speed * 0.012);
    // sanctuaire
    const sa = eout((t - T2 + 0.4) / 1.2) * (t > TB ? Math.max(0, 1 - (t - TB) * 2.5) : 1);
    circuits.forEach((c, i) => {
      c.rotation.z += dt * (i === 1 ? -0.08 : i === 2 ? 0.25 : 0.12) * (1 + (tier + 1) * 0.6);
      c.userData.mat.opacity = sa * (i === 1 ? 0.35 : 0.7) * (0.85 + 0.15 * Math.sin(t * 9 + i));
      c.userData.mat.color.copy(curCol).multiplyScalar(i === 2 ? 1.6 : 1.1);
    });
    baseMats.forEach((m, i) => { m.opacity = sa * (0.7 - i * 0.15); m.color.copy(curCol).multiplyScalar(1.5); });
    base.rotation.y += dt * 0.3;
    kMat.opacity = sa * 0.9;
    kMat.color.copy(curCol).multiplyScalar(1.3);
    for(let i = 0; i < NK; i++){
      let kz = kAttr.getZ(i) + dt * (1.2 + (tier + 1) * 1.5 + (t > TB ? 25 : 0));
      if(kz > HZ + 9) kz -= 24;
      kAttr.setZ(i, kz);
    }
    kAttr.needsUpdate = true;
    waves.forEach(w => {
      const k = (t - w.userData.t0) / 0.9;
      if(k < 0 || k > 1){ w.material.opacity = 0; return; }
      w.scale.setScalar(2.5 + eout(k) * 12);
      w.material.opacity = (1 - k) * (1 - k) * 0.4;
    });
    // hologramme
    if(!holo && holoPts && t >= TA){ buildHolo(holoPts); hStart = t; gcSnd('mater'); }
    if(holo){
      const at = t - hStart;
      const N = hT.length;
      if(t > TB && !boom){
        boom = true;
        for(let i = 0; i < N; i++){
          const p = hT[i];
          const l = Math.hypot(p[0], p[1], p[2] + 0.5) || 1;
          const sp2 = 6 + Math.random() * 22;
          hV[i] = [p[0] / l * sp2 + (Math.random() - 0.5) * 4, p[1] / l * sp2 + (Math.random() - 0.5) * 4, 4 + Math.random() * 14];
          hT[i] = [hAttr.getX(i), hAttr.getY(i), hAttr.getZ(i)];
        }
        R.bloom.strength += 0.7;
        gcSnd(top === 'o' ? 'ruptureo' : 'rupture');
        if(wind) wind.stop();
        pulse(curCol);
        pulse(new T.Color('#ffffff'));
      }
      if(t >= steps[0] - 0.3 && !boom && top === 'o' && tier >= 0 && tiers[tier] === 'o'){
        glT -= dt;
        if(glT <= 0){ glT = 0.07; glBand = Math.random() < 0.6 ? [Math.random() * 8 - 4, 0.3 + Math.random() * 1.2] : [99, 0]; }
      }
      for(let i = 0; i < N; i++){
        const tp = hT[i];
        if(boom){
          const v = hV[i];
          tp[0] += v[0] * dt;
          tp[1] += v[1] * dt;
          tp[2] += v[2] * dt;
          v[0] *= Math.pow(0.4, dt);
          v[1] *= Math.pow(0.4, dt);
          hAttr.setXYZ(i, tp[0], tp[1], tp[2]);
          continue;
        }
        const k = eout((at - hD[i]) / 1.0);
        const s = hS[i];
        const sw = (1 - k) * 2.4;
        const c = Math.cos(sw);
        const sn = Math.sin(sw);
        const x0 = s[0] * c - s[1] * sn;
        const y0 = s[0] * sn + s[1] * c;
        let x = x0 + (tp[0] - x0) * k;
        const y = y0 + (tp[1] - y0) * k;
        const zz = s[2] + (tp[2] - s[2]) * k;
        if(Math.abs(y - glBand[0]) < glBand[1]) x += 0.45;
        hAttr.setXYZ(i, x, y, zz + (k >= 1 ? Math.sin(t * 3 + y * 2) * 0.04 : 0));
      }
      hAttr.needsUpdate = true;
      hMat.color.copy(curCol).multiplyScalar(boom ? 2.4 : 1.8);
      hMat.opacity = boom ? Math.max(0, 1 - (t - TB) / 0.65) : (0.82 + 0.18 * Math.sin(t * 31) * Math.sin(t * 17));
      hMat.size = boom ? 0.13 : 0.1;
      holo.rotation.y = boom ? holo.rotation.y : Math.sin(t * 0.8) * 0.28;
      // balayage de scan
      scanM.opacity = boom ? 0 : Math.min(0.75, at * 0.8);
      scanM.color.copy(curCol).multiplyScalar(2);
      scan.position.y = Math.sin(t * 2.2) * 4.3 + 0.2;
      scan.rotation.y = holo.rotation.y;
    }
    R.bloom.strength += ((t > TB ? 1.2 : 0.75 + (tier + 1) * 0.08) - R.bloom.strength) * Math.min(1, dt * 4);
    // flash blanc à la rupture puis coupure au noir
    if(t > TB){
      const k = (t - TB) / (TE - TB);
      if(k < 0.55){
        flash.style.background = '#fff';
        flash.style.opacity = String(k < 0.06 ? k / 0.06 * 0.85 : Math.max(0, 0.85 - (k - 0.06) * 2.4));
      } else {
        flash.style.background = '#000';
        flash.style.opacity = String(Math.min(1, (k - 0.55) / 0.12));
      }
    }
    R.composer.render();
    if(t >= TE){ finish(); return; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}


/* ----- Cartes jouables (façon jeu de cartes à duel) : niveau, ATK, DEF, sacrifices ; duel simple contre l'ordinateur ----- */

/* ----- Cartes jouables : les personnages, lieux et créatures sont des unités (niveau, ATK, DEF) ;
   les armes, artefacts et objets sont des cartes Magie d'équipement (bonus d'ATK et de DEF pour une unité alliée). ----- */
function gcIsEquip(c) {
  return gcCType(c) === 'equip';
}

function gcStats(c) {
  const st = gcLoad();
  const r = tmSeeded(tmHash('stat-' + c.id));
  const ov = st.stats[c.id];
  if(gcIsEquip(c)){
    const B = { '3': [300, 200], '4': [500, 300], '5': [800, 400], 'o': [1200, 600] };
    const b = B[c.r] || [300, 200];
    let atk = b[0] + (c.kind === 'artefact' ? 200 : c.kind === 'objet' ? -100 : 0) + Math.round((r() - 0.5) * 4) * 50;
    let def = b[1] + (c.kind === 'objet' ? 200 : 0) + Math.round((r() - 0.5) * 4) * 50;
    atk = Math.max(0, atk);
    def = Math.max(0, def);
    if(ov){
      if(typeof ov.atk === 'number') atk = ov.atk;
      if(typeof ov.def === 'number') def = ov.def;
    }
    return { lv: 0, atk, def, eq: true };
  }
  if(gcCType(c) !== 'unit') return { lv: 0, atk: 0, def: 0, eq: false, sp: gcCType(c) };
  let lv = c.r === 'o' ? 9 + Math.floor(r() * 2) : c.r === '5' ? 5 + Math.floor(r() * 4) : c.r === '4' ? 3 + Math.floor(r() * 4) : 1 + Math.floor(r() * 4);
  const MOD = { perso: [1.05, 0.95], lieu: [0.6, 1.35], bete: [1.1, 1.0] };
  const m = MOD[c.kind] || [1, 1];
  const base = lv * 330 + 150;
  let atk = Math.max(0, Math.min(5000, Math.round((base * m[0] + (r() - 0.4) * 400) / 50) * 50));
  let def = Math.max(0, Math.min(5000, Math.round((base * m[1] + (r() - 0.4) * 400) / 50) * 50));
  if(ov){
    if(ov.lv) lv = ov.lv;
    if(typeof ov.atk === 'number') atk = ov.atk;
    if(typeof ov.def === 'number') def = ov.def;
  }
  return { lv, atk, def, eq: false };
}

// Sacrifices nécessaires pour invoquer : niveau 1-4 : aucun, 5-6 : 1, 7-8 : 2, 9-10 : 3.
function gcTrib(lv) {
  return lv <= 4 ? 0 : lv <= 6 ? 1 : lv <= 8 ? 2 : 3;
}

function gcSaveStats(id) {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  const lv = parseInt((document.getElementById('gcStLv'))?.value || '', 10);
  const atk = parseInt((document.getElementById('gcStAtk'))?.value || '', 10);
  const def = parseInt((document.getElementById('gcStDef'))?.value || '', 10);
  const o = {};
  if(lv >= 1 && lv <= 10) o.lv = lv;
  if(atk >= 0 && atk <= 9999) o.atk = atk;
  if(def >= 0 && def <= 9999) o.def = def;
  st.stats[id] = o;
  gcSave();
  gcNoteDiff(id, nb, 'Statistiques modifiées');
  gcToast('Statistiques enregistrées');
  gcOpenCard(id);
  gcRenderView();
}

function gcResetStats(id) {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  delete st.stats[id];
  gcSave();
  gcNoteDiff(id, nb, 'Statistiques automatiques');
  gcOpenCard(id);
  gcRenderView();
}

/* ----- Duel ----- */
let gcD = null;
let gcDBusy = false;
let gcUid = 1;

function gcShuffle(a) {
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const x = a[i];
    a[i] = a[j];
    a[j] = x;
  }
  return a;
}

function gcUnit(c) {
  const s = gcStats(c);
  return { uid: gcUid++, c, lv: s.lv, atk: s.atk, def: s.def, eq: !!s.eq, k: gcCType(c) };
}

function gcDeckOwned() {
  const st = gcLoad();
  const list = [];
  gcPool().forEach(c => {
    const n = Math.min(3, st.coll[c.id] || 0);
    for(let i = 0; i < n; i++) list.push(c);
  });
  return list;
}

// Deck automatique (IA, mode Histoire, collection sans deck enregistré) : jusqu'à 45 cartes, environ un quart de soutien.
function gcBuildDeck(cards) {
  const u = gcShuffle(cards.filter(c => !gcIsSupport(c)));
  const e = gcShuffle(cards.filter(c => gcIsSupport(c)));
  const ne = Math.min(12, e.length);
  return gcShuffle(u.slice(0, 45 - ne).concat(e.slice(0, ne))).map(gcUnit);
}

function gcDeckAi() {
  const pool = gcPool();
  const by = { '3': [], '4': [], '5': [], 'o': [] };
  pool.forEach(c => by[c.r].push(c));
  const out = [];
  for(let i = 0; i < 45; i++){
    const x = Math.random();
    const dg = gcLoad().diff || 'normal';
    const W = dg === 'easy' ? [0, 0.05, 0.4] : dg === 'hard' ? [0.07, 0.35, 0.75] : [0.03, 0.17, 0.55];
    const r = x < W[0] && by.o.length ? 'o' : x < W[1] && by['5'].length ? '5' : x < W[2] && by['4'].length ? '4' : '3';
    const arr = by[r].length ? by[r] : pool;
    out.push(arr[Math.floor(Math.random() * arr.length)]);
  }
  return out;
}

function gcDuelStart(sto = -1) {
  const myDeck = gcDuelDeck();
  if(!myDeck){ gcToast('Il te faut au moins 15 unités dans ta collection (ou un deck valide) pour jouer.'); return; }
  const ch = sto >= 0 ? gcStoryChapters()[sto] : null;
  const dg = ch ? ch.diff : (gcLoad().diff || 'normal');
  const lpe = ch ? ch.lp : dg === 'easy' ? 6000 : 8000;
  // pile ou face : qui joue en premier
  const first = Math.random() < 0.5 ? 'p' : 'e';
  gcFxFrozen = null;
  const fxs = JSON.parse(JSON.stringify(gcLoad().fx || {}));
  gcD = {
    fxs,
    turn: 1, who: first, coin: first, phase: 'main', diff: dg, lp: { p: 8000, e: lpe }, lpMax: { p: 8000, e: lpe },
    story: ch ? sto : -1, foe: ch ? { name: ch.foe.name, img: ch.foe.img } : null, reward: 0, storyLine: '', unlocked: '',
    deck: { p: myDeck, e: gcBuildDeck(ch ? gcStoryDeck(ch) : gcDeckAi()) },
    hand: { p: [], e: [] }, field: { p: [null, null, null, null, null], e: [null, null, null, null, null] },
    spell: { p: [null, null, null, null, null], e: [null, null, null, null, null] }, gy: { p: 0, e: 0 }, gyc: { p: [], e: [] },
    summoned: false, sel: -1, need: 0, trib: [], eqSel: -1, atk: -1, fx: [], log: [first === 'p' ? 'Pile ou face : tu joues en premier.' : 'Pile ou face : l\u2019adversaire joue en premier.'], over: '',
  };
  for(let i = 0; i < 5; i++){ gcDuelDraw('p', true); gcDuelDraw('e', true); }
  if(gcD.diff === 'hard') gcDuelDraw('e', true);
  if(ch) gcLog('Chapitre ' + (sto + 1) + ' : ' + ch.foe.name + ' t\u2019attend.');
  else gcLog(gcD.diff === 'easy' ? 'Difficulté facile : l\u2019adversaire commence avec 6 000 LP.' : gcD.diff === 'hard' ? 'Difficulté difficile : l\u2019adversaire a un deck plus fort et une carte de plus.' : 'Difficulté normale.');
  gcDBusy = true;
  gaInfo = null;
  const old = document.getElementById('gd3');
  if(old) old.remove();
  gaOpen();
  const D = gcD;
  window.setTimeout(() => {
    if(!gcD || gcD !== D) return;
    gcDBusy = false;
    if(first === 'e') gcAiTurn(true); else gcDuelRender();
  }, 2900);
}

function gcDuelQuit() {
  if(gcD && !gcD.over && !confirm('Abandonner le duel en cours ?')) return;
  if(gcD && !gcD.over){
    gcDuelFinish('e', gcPv ? gcPvN('p') + ' abandonne.' : 'Tu as abandonné.');
    if(gcPv) gcPvPush(true);
  }
  gcD = null;
  gcPv = null;
  gaClose();
}

function gcLog(s) {
  gcD.log.unshift(s);
  if(gcD.log.length > 7) gcD.log.length = 7;
}

function gcDuelDraw(side, silent) {
  const d = gcD.deck[side];
  if(!d.length){
    gcDuelFinish(side === 'p' ? 'e' : 'p', gcPv ? 'Le deck de ' + gcPvN(side) + ' est vide.' : side === 'p' ? 'Ton deck est vide : tu ne peux plus piocher.' : 'Le deck adverse est vide.');
    return false;
  }
  gcD.hand[side].push(d.pop());
  if(!silent && side === 'p'){ gcLog('Tu pioches une carte.'); gaSfx('draw'); }
  return true;
}

function gcDuelFinish(winner, why) {
  if(gcD.over) return;
  gcD.over = winner;
  gcLog(why);
  const st = gcLoad();
  if(gcPv){
    gcPv.done = true;
    st.pvp = st.pvp || { w: 0, l: 0 };
    if(winner === 'p') st.pvp.w++; else st.pvp.l++;
  } else if(winner === 'p') st.duel.w++; else st.duel.l++;
  gcStoryResult(winner === 'p');
  gcSave();
  window.setTimeout(() => gaSfx(winner === 'p' ? 'win' : 'lose'), 300);
}

function gcFree(side) {
  return gcD.field[side].indexOf(null);
}

function gcFreeS(side) {
  return gcD.spell[side].indexOf(null);
}

function gcCount(side) {
  return gcD.field[side].filter((x) => x).length;
}

// Bonus des équipements attachés à une unité.
function gcBonus(side, s) {
  let a = 0;
  let d = 0;
  gcD.spell[side].forEach((e) => { if(e && !e.set && e.host === s.u.uid){ a += e.u.atk; d += e.u.def; } });
  return [a + (s.ba || 0) + gcAura(side, s), d + (s.bd || 0)];
}

function gcAtk(side, s) {
  const a = Math.max(0, s.u.atk + gcBonus(side, s)[0]);
  return gcAelysGuarded(side, s) ? a * 2 : a;
}

function gcDef(side, s) {
  return Math.max(0, s.u.def + gcBonus(side, s)[1]);
}

function gcDmg(side, n) {
  if(n <= 0) return;
  if(gcD.lp[side] - n <= 0 && gcAelysIII(side, 'lp')) return;
  gcD.lp[side] = Math.max(0, gcD.lp[side] - n);
  gcD.fx.push({ k: 'lp', side, txt: '-' + n });
  if(gcD.lp[side] <= 0) gcDuelFinish(side === 'p' ? 'e' : 'p', gcPv ? 'Les points de vie de ' + gcPvN(side) + ' tombent à 0.' : side === 'p' ? 'Tes points de vie tombent à 0.' : 'Les points de vie adverses tombent à 0.');
}

// Retire une unité (destruction ou sacrifice) ; ses équipements partent au cimetière avec elle.
function gcRemove(side, i, fx) {
  const s = gcD.field[side][i];
  if(!s) return;
  gcD.field[side][i] = null;
  gcD.gy[side]++;
  gcD.gyc[side].push(s.u);
  gcD.spell[side].forEach((e, k) => {
    if(e && !e.set && e.host === s.u.uid){
      gcD.spell[side][k] = null;
      gcD.gy[side]++;
      gcD.gyc[side].push(e.u);
      if(fx) gcD.fx.push({ k: 'die', side, row: 's', i: k, img: e.u.c.img });
    }
  });
  if(fx) gcD.fx.push({ k: 'die', side, row: 'm', i, name: s.down ? '' : s.u.c.name, img: s.down ? '' : s.u.c.img });
}

function gcKill(side, i, force = false) {
  const s = gcD.field[side][i];
  if(s && gcAelysGuarded(side, s)){ gcLog(s.u.c.name + ' ne peut pas être détruite ce tour.'); return; }
  if(s && !force && gcIsAelys(s.u) && !s.down && gcAelysIII(side, 'destroy')) return;
  const f = s && !s.down && gcCType(s.u.c) === 'unit' ? gcFxOf(s.u.c.id) : null;
  gcRemove(side, i, true);
  if(s) gcWeaveMark(side);
  if(s) gcAelysOnDestroy(side);
  if(s && f && f.when === 'destroyed'){
    if(gcRoyaume(side)) gcLog('L’effet de ' + s.u.c.name + ' est étouffé par le Royaume de l’éternité.');
    else gcFxRun(side, s.u.c, f, { type: 'unit' });
  }
}

function gcPlace(side, hi, trib, pos) {
  const u = gcD.hand[side][hi];
  trib.forEach(i => { if(i >= 0) gcRemove(side, i, true); else gcRemove(side === 'p' ? 'e' : 'p', -i - 1, true); });
  gcD.hand[side].splice(hi, 1);
  const slot = gcFree(side);
  const divine = gcIsDivineU(u);
  const down = pos === 'd' && !divine;
  gcD.field[side][slot] = { u, pos, sT: gcD.turn, attacked: false, changed: false, down };
  if(divine){ if(gcD.tb) gcD.tb[side] = null; if(gcD.rit) gcD.rit[side] = 0; if(gcD.tbc) gcD.tbc[side] = null; if(gcD.ftr) gcD.ftr[side] = null; }
  gcD.summoned = true;
  gcD.fx.push({ k: 'in', side, i: slot });
  const tr = trib.length ? ' en sacrifiant ' + trib.length + ' carte' + (trib.length > 1 ? 's' : '') : '';
  // une carte posée en défense l'est face cachée : l'adversaire ne voit que son dos
  if(down) gcLog((gcPv ? gcPvN(side) + ' pose une carte' : side === 'p' ? 'Tu poses ' + u.c.name : 'L’adversaire pose une carte') + ' face cachée en défense' + tr + '.');
  else gcLog((gcPv ? gcPvN(side) + ' invoque ' : side === 'p' ? 'Tu invoques ' : 'L’adversaire invoque ') + u.c.name + tr + (pos === 'a' ? ' en attaque.' : ' en défense.'));
  if(!down){
    gcFxUnit(side, slot, 'summon');
    gcTrapCheck(side === 'p' ? 'e' : 'p', ['oppsummon'], { summoned: { side, i: slot } });
    if(gcD.field[side][slot] && gcIsAelys(gcD.field[side][slot].u)) gcAelysSummon(side, slot);
  }
}

function gcEquip(side, hi, mi) {
  const u = gcD.hand[side][hi];
  const host = gcD.field[side][mi];
  const k = gcFreeS(side);
  if(!u || !host || k < 0) return;
  gcD.hand[side].splice(hi, 1);
  gcD.spell[side][k] = { u, host: host.u.uid };
  gcD.fx.push({ k: 'eq', side, i: k, mi });
  gcLog((gcPv ? gcPvN(side) + ' équipe ' : side === 'p' ? 'Tu équipes ' : 'L’adversaire équipe ') + host.u.c.name + ' de ' + u.c.name + ' (+' + u.atk + ' ATK, +' + u.def + ' DEF).');
}

// Combat : ATK contre ATK, le plus faible est détruit et son propriétaire perd la différence (égalité : les deux sont détruits) ;
// ATK contre DEF : la défense est détruite si l'ATK est plus forte, sinon l'attaquant perd la différence.
function gcFight(side, from, to, noTrap = false) {
  const os = side === 'p' ? 'e' : 'p';
  const A = gcD.field[side][from];
  if(!A) return;
  if(A.xa === gcD.turn && !A.xaUsed){ A.xaUsed = true; A.attacked = false; } else A.attacked = true;
  const tr = noTrap ? {} : gcTrapCheck(os, to < 0 ? ['oppattack', 'oppdirect'] : ['oppattack'], { attacker: { side, i: from } });
  if(gcD.over) return;
  if(tr.negated){ gcLog('L’attaque de ' + A.u.c.name + ' est annulée.'); return; }
  if(gcD.field[side][from] !== A) return;
  gcFxUnit(side, from, 'attack');
  if(gcD.over || gcD.field[side][from] !== A) return;
  if(to >= 0 && !gcD.field[os][to]) return;
  const aa = gcAtk(side, A);
  if(to < 0){
    gcLog(A.u.c.name + ' attaque directement !');
    gcDmg(os, aa);
    return;
  }
  const D = gcD.field[os][to];
  if(!D) return;
  if(D.down){
    D.down = false;
    gcLog('La carte face cachée est révélée : ' + D.u.c.name + ' (DEF ' + gcDef(os, D) + ').');
    gcD.fx.push({ k: 'flip', side: os, i: to });
    gcFxUnit(os, to, 'summon');
    if(gcD.over || gcD.field[os][to] !== D || gcD.field[side][from] !== A) return;
  }
  if(D.pos === 'a'){
    const da = gcAtk(os, D);
    if(aa > da){ gcKill(os, to); gcLog(A.u.c.name + ' détruit ' + D.u.c.name + '.'); gcDmg(os, aa - da); }
    else if(aa < da){ gcKill(side, from); gcLog(D.u.c.name + ' repousse ' + A.u.c.name + '.'); gcDmg(side, da - aa); }
    else { gcKill(side, from); gcKill(os, to); gcLog(A.u.c.name + ' et ' + D.u.c.name + ' se détruisent mutuellement.'); }
  } else {
    const dd = gcDef(os, D);
    if(aa > dd){ gcKill(os, to); gcLog(A.u.c.name + ' brise la défense de ' + D.u.c.name + '.'); }
    else if(aa < dd){ gcLog(D.u.c.name + ' tient bon.'); gcDmg(side, dd - aa); }
    else gcLog('Rien ne se passe : ATK et DEF sont égales.');
  }
}

function gcDuelHand(i) {
  const D = gcD;
  if(!D || D.over || gcDBusy || D.who !== 'p' || D.phase !== 'main' || D.sel >= 0 || D.eqSel >= 0) return;
  const u = D.hand.p[i];
  if(u.k === 'magie'){
    if(gcPlayMagie('p', i)) gaSfx('equip');
    gcDuelRender();
    return;
  }
  if(u.k === 'piege'){
    if(gcFreeS('p') < 0){ gcToast('Tes zones magie sont pleines.'); return; }
    if(gcSetTrap('p', i)) gaSfx('flip');
    gcDuelRender();
    return;
  }
  if(u.eq){
    if(!gcCount('p')){ gcToast('Il te faut une unité sur ton terrain à équiper.'); return; }
    if(gcFreeS('p') < 0){ gcToast('Tes zones magie sont pleines.'); return; }
    D.eqSel = i;
    gaSfx('select');
    gcDuelRender();
    return;
  }
  if(D.summoned){ gcToast('Une seule invocation par tour.'); return; }
  const t = gcNeed('p', u);
  if(gcCount('p') + gcFoeAvail('p', u) < t){ gcToast(gcIsDivineU(u) ? `Monstre oxirien : il faut ${t} sacrifice${t > 1 ? 's' : ''}${gcFoeTribOk('p', u) ? ' (dont 1 monstre adverse possible)' : ''} — tu n’as que ${gcCount('p') + gcFoeAvail('p', u)} carte${gcCount('p') + gcFoeAvail('p', u) > 1 ? 's' : ''} à sacrifier.` : `Niveau ${u.lv} : il faut ${t} carte${t > 1 ? 's' : ''} sur ton terrain à sacrifier.`); return; }
  if(t === 0 && gcFree('p') < 0){ gcToast('Ton terrain est plein.'); return; }
  D.sel = i;
  D.need = t;
  D.trib = [];
  gaSfx('select');
  gcDuelRender();
}

// Confirmation du changement de position (évite les clics malheureux).
function gcDuelFlip(ok) {
  const D = gcD;
  if(!D) return;
  const i = D.flip;
  D.flip = -1;
  const s = i >= 0 ? D.field.p[i] : null;
  if(ok && s && D.who === 'p' && !D.over && D.phase === 'main' && !s.changed && s.sT !== D.turn){
    s.pos = s.pos === 'a' ? 'd' : 'a';
    s.changed = true;
    if(s.pos === 'a' && s.down){ s.down = false; gcD.fx.push({ k: 'flip', side: 'p', i }); gcFxUnit('p', i, 'summon'); }
    gcLog(s.u.c.name + (s.pos === 'a' ? ' passe en attaque.' : ' passe en défense.'));
    gaSfx('flip');
  } else gaSfx('cancel');
  gcDuelRender();
}

function gcDuelCancel() {
  if(!gcD) return;
  gcD.flip = -1;
  gcD.sel = -1;
  gcD.trib = [];
  gcD.need = 0;
  gcD.atk = -1;
  gcD.eqSel = -1;
  gaSfx('cancel');
  gcDuelRender();
}

function gcDuelPos(pos) {
  const D = gcD;
  if(!D || D.sel < 0 || D.trib.length < D.need) return;
  gcPlace('p', D.sel, D.trib, pos);
  D.sel = -1;
  D.trib = [];
  D.need = 0;
  gcDuelRender();
}

function gcDuelSlot(side, i) {
  const D = gcD;
  if(!D || D.over || gcDBusy || D.who !== 'p') return;
  const s = D.field[side][i];
  if(side === 'p' && D.eqSel >= 0){
    if(!s) return;
    gcEquip('p', D.eqSel, i);
    D.eqSel = -1;
    gcDuelRender();
    return;
  }
  if(side === 'e' && D.sel >= 0 && s && gcFoeTribOk('p', D.hand.p[D.sel]) && !gcImmune('e', i, 'p')){
    const key = -i - 1;
    const kk = D.trib.indexOf(key);
    if(kk >= 0) D.trib.splice(kk, 1);
    else if(D.trib.length < D.need && !D.trib.some((x) => x < 0)) D.trib.push(key);
    gaSfx('tick');
    gcDuelRender();
    return;
  }
  if(side === 'p' && D.sel >= 0 && D.trib.length < D.need){
    if(!s) return;
    const k = D.trib.indexOf(i);
    if(k >= 0) D.trib.splice(k, 1); else D.trib.push(i);
    gaSfx('tick');
    gcDuelRender();
    return;
  }
  if(side === 'p' && D.phase === 'main' && D.sel < 0 && s){
    if(s.sT === D.turn){ gcToast('Une carte ne change pas de position le tour où elle est invoquée.'); return; }
    if(s.changed){ gcToast('Position déjà changée ce tour-ci.'); return; }
    D.flip = i;
    gaSfx('select');
    gcDuelRender();
    return;
  }
  if(side === 'p' && D.phase === 'battle' && s){
    if(s.pos !== 'a' || s.attacked) return;
    D.atk = D.atk === i ? -1 : i;
    gaSfx('select');
    gcDuelRender();
    return;
  }
  if(side === 'e' && D.phase === 'battle' && D.atk >= 0 && s){
    const from = D.atk;
    D.atk = -1;
    gcAttack('p', from, i, () => gcDuelRender());
  }
}

function gcDuelDirect() {
  const D = gcD;
  if(!D || D.atk < 0 || gcCount('e')) return;
  const from = D.atk;
  D.atk = -1;
  gcAttack('p', from, -1, () => gcDuelRender());
}

function gcDuelBattle() {
  if(!gcD || gcD.turn <= 1 || gcD.who !== 'p') return;
  if((gcD.peace || 0) > gcD.turn){ gcToast('Trêve : aucune attaque possible pour l’instant.'); return; }
  gcD.phase = 'battle';
  gcD.atk = -1;
  gcD.eqSel = -1;
  gcD.flip = -1;
  gaSfx('phase');
  gcDuelRender();
}

function gcDuelEnd() {
  const D = gcD;
  if(!D || D.over || gcDBusy || D.who !== 'p') return;
  D.sel = -1;
  D.atk = -1;
  D.eqSel = -1;
  D.flip = -1;
  if(gcPv) gcPvPass(); else gcAiTurn();
}

function gcResetFlags(side) {
  gcD.field[side].forEach((s) => { if(s){ s.attacked = false; s.changed = false; } });
}

// Tour de l'ordinateur : pioche, invocation (avec sacrifices si ça vaut le coup), équipements, positions, puis attaques une par une.
function gcAiTurn(first = false) {
  const D = gcD;
  D.who = 'e';
  if(!first) D.turn++;
  D.phase = 'main';
  D.summoned = false;
  gcResetFlags('e');
  gcDBusy = true;
  // le joueur qui commence ne pioche pas à son premier tour
  if(!first){
    if(!gcDuelDraw('e', true)){ gcDBusy = false; gcDuelRender(); return; }
    gcLog('L’adversaire pioche.');
  }
  gcTurnStart('e');
  gcDuelRender();
  window.setTimeout(() => {
    if(!gcD || gcD !== D) return;
    gcAiMain();
    gcDuelRender();
    window.setTimeout(() => {
      if(!gcD || gcD !== D) return;
      let eqn = 0;
      while(gcAiEquip() && ++eqn < (D.diff === 'hard' ? 3 : 1)){ /* équipe encore en difficile */ }
      gcAiSpells();
      gcDuelRender();
      if(D.over) return;
      window.setTimeout(() => { D.phase = 'battle'; gcAiBattle(D); }, 900);
    }, 1500);
  }, 800);
}

function gcPMax() {
  return Math.max(0, ...gcD.field.p.filter((s) => s).map((s) => s.pos === 'a' ? gcAtk('p', s) : gcDef('p', s)));
}

function gcAiMain() {
  const D = gcD;
  if(D.diff === 'easy' && Math.random() < 0.35) return;
  const pMax = gcPMax();
  const own = D.field.e.map((s, i) => s ? { s, i } : null).filter((x) => x).sort((a, b) => gcAtk('e', a.s) - gcAtk('e', b.s));
  const cands = D.hand.e.map((u, i) => ({ u, i })).filter((x) => x.u.k === 'unit' || (!x.u.k && !x.u.eq)).sort((a, b) => b.u.atk - a.u.atk);
  for(const c of cands){
    const t = gcNeed('e', c.u);
    const fa = gcFoeAvail('e', c.u);
    if(own.length + fa < t) continue;
    if(t === 0 && gcFree('e') < 0) continue;
    const useFoe = fa > 0 && t > 0;
    const trib = own.slice(0, useFoe ? t - 1 : t);
    const lost = trib.reduce((m, x) => Math.max(m, gcAtk('e', x.s)), 0);
    if(t > 0 && !gcIsDivineU(c.u) && c.u.atk <= lost + 300) continue;
    const pos = c.u.atk >= pMax || c.u.atk >= c.u.def ? 'a' : 'd';
    const ti = trib.map((x) => x.i);
    if(useFoe){
      const fi = D.field.p.map((s, i) => s && !gcImmune('p', i, 'e') ? i : -1).filter((i) => i >= 0).sort((a, b) => gcAtk('p', D.field.p[b]) - gcAtk('p', D.field.p[a]))[0];
      if(fi !== undefined) ti.push(-fi - 1);
    }
    gcPlace('e', c.i, ti, pos);
    break;
  }
  D.field.e.forEach((s) => {
    if(!s || s.sT === D.turn) return;
    const a = gcAtk('e', s);
    if(s.pos === 'd' && a > pMax){ const i = D.field.e.indexOf(s); s.pos = 'a'; s.changed = true; if(s.down){ s.down = false; D.fx.push({ k: 'flip', side: 'e', i }); gcFxUnit('e', i, 'summon'); } gcLog(s.u.c.name + ' passe en attaque.'); }
    else if(s.pos === 'a' && a < pMax && gcDef('e', s) > a){ s.pos = 'd'; s.changed = true; gcLog(s.u.c.name + ' passe en défense.'); }
  });
}

// L'IA équipe sa meilleure unité en attaque (un équipement par tour).
function gcAiEquip() {
  const D = gcD;
  if(D.diff === 'easy' && Math.random() < 0.5) return false;
  const hi = D.hand.e.findIndex((u) => u.eq);
  if(hi < 0 || gcFreeS('e') < 0) return false;
  let best = -1;
  let bv = -1;
  D.field.e.forEach((s, i) => { if(s && gcAtk('e', s) > bv){ best = i; bv = gcAtk('e', s); } });
  if(best < 0) return false;
  gcEquip('e', hi, best);
  return true;
}

function gcAiBattle(D) {
  if(!gcD || gcD !== D || D.over){ gcDBusy = false; gcDuelRender(); return; }
  if(D.ask || D.pick){ window.setTimeout(() => gcAiBattle(D), 400); return; }
  if(D.turn <= 1 || (D.peace || 0) > D.turn){ window.setTimeout(() => gcStartPlayerTurn(D), 500); return; }
  let from = -1;
  let to = -2;
  for(let i = 0; i < 5 && from < 0; i++){
    const s = D.field.e[i];
    if(!s || s.pos !== 'a' || s.attacked) continue;
    if(D.diff === 'easy' && Math.random() < 0.3){ s.attacked = true; continue; }
    if(!gcCount('p')){ from = i; to = -1; break; }
    let best = -1;
    let bestV = -1;
    const a = gcAtk('e', s);
    D.field.p.forEach((t, j) => {
      if(!t) return;
      const v = t.pos === 'a' ? gcAtk('p', t) : t.down ? 1200 : gcDef('p', t);
      if(a > v && v > bestV){ best = j; bestV = v; }
    });
    if(best >= 0){ from = i; to = best; }
    else s.attacked = true;
  }
  if(from < 0){
    window.setTimeout(() => gcStartPlayerTurn(D), 500);
    return;
  }
  gcAttack('e', from, to, () => {
    gcDBusy = true;
    gcDuelRender();
    window.setTimeout(() => gcAiBattle(D), 750);
  });
}

function gcStartPlayerTurn(D) {
  if(!gcD || gcD !== D || D.over){ gcDBusy = false; gcDuelRender(); return; }
  D.who = 'p';
  D.turn++;
  D.phase = 'main';
  D.summoned = false;
  gcResetFlags('p');
  gcDBusy = false;
  if(gcDuelDraw('p', false)) gcLog('À toi de jouer.');
  gcTurnStart('p');
  gcDuelRender();
}

/* ----- Arène de duel en 3D : décor Three.js (plateforme, cristaux flottants, piliers d'énergie, anneaux géants, braises),
   plateau incliné (zones d'unités au centre, zones magie vers les bords), main en éventail, hologramme 3D du personnage invoqué,
   séquence plein écran pour les 5★ et Oxiriens, sons d'ambiance et d'interaction synthétisés. ----- */
const GA_MW = 980;
const GA_MH = 840;
const GA_ZW = 112;
const GA_ZH = 156;
const GA_GAP = 24;
let gaTurnShown = 0;
let gaLp = { p: 8000, e: 8000 };
let gaSeen = {};
let gaInfo = null;
let gaEnvCtl = null;

function gaZonePos(side, i, row) {
  const x0 = (GA_MW - (5 * GA_ZW + 4 * GA_GAP)) / 2;
  const y = side === 'e' ? (row === 's' ? 34 : 206) : (row === 's' ? GA_MH - 34 - GA_ZH : GA_MH - 206 - GA_ZH);
  return [x0 + i * (GA_ZW + GA_GAP), y];
}

/* --- sons (Web Audio, générés à la volée : aucun fichier) --- */
let gaAC = null;
let gaOut = null;
let gaAmb = null;
let gaMuted = false;
try { gaMuted = localStorage.getItem('akiDuelMute') === '1'; } catch(e){ gaMuted = false; }
let gaLastTick = 0;

function gaAudio() {
  if(gaMuted) return null;
  if(!gaAC){
    const AC = (window).AudioContext || (window).webkitAudioContext;
    if(!AC) return null;
    gaAC = new AC();
    gaOut = gaAC.createGain();
    gaOut.gain.value = 0.64 * gaSfxVol() / 100;
    const comp = gaAC.createDynamicsCompressor();
    gaOut.connect(comp);
    comp.connect(gaAC.destination);
    const len = Math.floor(gaAC.sampleRate * 2.6);
    const ir = gaAC.createBuffer(2, len, gaAC.sampleRate);
    for(let ch = 0; ch < 2; ch++){
      const d = ir.getChannelData(ch);
      for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    const conv = gaAC.createConvolver();
    conv.buffer = ir;
    const wet = gaAC.createGain();
    wet.gain.value = 0.07;
    gaOut.connect(conv);
    conv.connect(wet);
    wet.connect(comp);
    window.setTimeout(gaLoadSfx, 0);
  }
  if(gaAC.state === 'suspended') gaAC.resume();
  return gaAC;
}

function gaTone(freq, dur, type, vol, slide, delay) {
  const ac = gaAudio();
  if(!ac) return;
  const t = ac.currentTime + (delay || 0);
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(gaOut);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function gaNoise(dur, vol, f0, f1, type, delay) {
  const ac = gaAudio();
  if(!ac) return;
  const t = ac.currentTime + (delay || 0);
  const n = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, n, ac.sampleRate);
  const d = buf.getChannelData(0);
  for(let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(gaOut);
  src.start(t);
}

// Sons doux pré-mixés (cartes, carillons, sorts, cloches ; packs CC0, dossier assets/sfx), joués à volume modéré.
const GA_SFX = ['hover', 'click', 'select', 'cancel', 'draw', 'shuffle', 'flip', 'phase', 'turn', 'tick', 'summon', 'summonbig', 'equip', 'attack', 'hit', 'shatter', 'win', 'lose', 'portal', 'gate', 'arrive', 'mater', 'tier3', 'tier4', 'tier5', 'tiero', 'rupture', 'ruptureo', 'quote', 'word', 'splash5', 'splasho', 'arc', 'col', 'best', 'wind'];
const gaBuf = {};
let gaSfxLoading = false;

function gaLoadSfx() {
  const ac = gaAudio();
  if(!ac || gaSfxLoading) return;
  gaSfxLoading = true;
  GA_SFX.forEach(n => {
    fetch('assets/sfx/' + n + '.ogg').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(buf => { gaBuf[n] = buf; }).catch(() => { /* son indisponible */ });
  });
}

function gaPlay(n, vol, rate, delay) {
  const ac = gaAudio();
  if(!ac) return null;
  const buf = gaBuf[n];
  if(!buf){ gaLoadSfx(); return null; }
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = (rate || 1) * (0.97 + Math.random() * 0.06);
  const g = ac.createGain();
  g.gain.value = vol;
  src.connect(g);
  g.connect(gaOut);
  src.start(ac.currentTime + (delay || 0));
  return { src, g };
}

// Volume de chaque effet (0 à 1).
const GA_VOL = { hover: 0.12, click: 0.3, select: 0.35, cancel: 0.3, draw: 0.4, shuffle: 0.35, flip: 0.4, phase: 0.35, turn: 0.4, tick: 0.14, summon: 0.55, summonbig: 0.6, equip: 0.45, attack: 0.45, hit: 0.5, shatter: 0.45, win: 0.55, lose: 0.5 };

function gaSfx(name) {
  if(gaMuted) return;
  if(name === 'hover' || name === 'tick'){
    const now = performance.now();
    if(now - gaLastTick < 80) return;
    gaLastTick = now;
  }
  if(name === 'damage'){
    for(let i = 0; i < 8; i++) gaPlay('tick', 0.1, 1.2, i * 0.07);
    return;
  }
  const key = name === 'summonBig' ? 'summonbig' : name;
  if(GA_VOL[key] === undefined) return;
  gaPlay(key, GA_VOL[key], 1, 0);
}

// Pas de bourdon d'ambiance : l'arène reste calme, sauf si une musique de combat est choisie.
function gaAmbStart() { /* volontairement silencieux */ }

function gaAmbStop() { gaAmb = null; }

/* --- musique de combat choisie par le joueur : fichier audio (mp3/ogg), SoundCloud ou YouTube --- */
let gaMusic = null;
let gaSiteWasPlaying = false;

function gaMusicStart(over = '') {
  const st = gcLoad();
  if(musicPlaying && musicAudio){ gaSiteWasPlaying = true; musicAudio.pause(); }
  if((st.dmusicOff && !over) || gaMusic) return;
  gcIdbGet('duel').then(rec => {
    if(gaMusic) return;
    if(rec && rec.blob && (!over || over === '*')){ gaMusicPlay(URL.createObjectURL(rec.blob)); return; }
    const url = (over && over !== '*' ? over : st.dmusic || '').trim();
    if(url) gaMusicPlay(url);
  });
}

function gaMusicPlay(url) {
  const st = gcLoad();
  const vol = Math.max(0, Math.min(100, typeof st.dmusicVol === 'number' ? st.dmusicVol : 60));
  const host = document.createElement('div');
  host.className = 'gd3-music';
  const yt = url.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
  if(yt){
    host.innerHTML = `<iframe allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/${yt[1]}?autoplay=1&loop=1&playlist=${yt[1]}&controls=0&enablejsapi=1"></iframe>`;
    document.body.appendChild(host);
    gaMusic = { host, kind: 'yt' };
  } else if(/soundcloud\.com/i.test(url)){
    host.innerHTML = `<iframe allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=true&show_artwork=false"></iframe>`;
    document.body.appendChild(host);
    gaMusic = { host, kind: 'sc' };
    const SCw = (window).SC;
    const fr = host.querySelector('iframe');
    if(SCw && SCw.Widget && fr){
      const w = SCw.Widget(fr);
      w.bind(SCw.Widget.Events.READY, () => { w.setVolume(vol); w.play(); });
      w.bind(SCw.Widget.Events.FINISH, () => { w.seekTo(0); w.play(); });
      gaMusic.w = w;
    }
  } else {
    const a = new Audio(url);
    a.loop = true;
    a.volume = vol / 100;
    a.play().catch(() => gcToast('Musique de combat illisible : vérifie le lien.'));
    gaMusic = { audio: a, kind: 'audio' };
  }
}

function gaMusicStop() {
  if(gaMusic){
    if(gaMusic.audio){ gaMusic.audio.pause(); gaMusic.audio.src = ''; }
    if(gaMusic.host) gaMusic.host.remove();
    gaMusic = null;
  }
}

function gaToggleMusic() {
  const st = gcLoad();
  st.dmusicOff = !st.dmusicOff;
  gcSave();
  if(st.dmusicOff) gaMusicStop(); else gaMusicStart();
  const b = document.getElementById('gaMusicBtn');
  if(b) b.classList.toggle('off', !!st.dmusicOff);
}

function gcSaveDuelMusic() {
  const st = gcLoad();
  const u = ((document.getElementById('gdMusicIn'))?.value || '').trim();
  const v = parseInt((document.getElementById('gdMusicVol'))?.value || '60', 10);
  st.dmusic = u;
  st.dmusicVol = isFinite(v) ? v : 60;
  st.dmusicOff = false;
  gcSave();
  gcToast(u ? 'Musique de combat enregistrée' : 'Musique de combat retirée');
  gcRenderView();
}

function gcTestDuelMusic() {
  if(gaMusic){ gaMusicStop(); gcToast('Écoute arrêtée'); return; }
  const st = gcLoad();
  const before = st.dmusic;
  const u = ((document.getElementById('gdMusicIn'))?.value || '').trim();
  if(!u && !st.dfile){ gcToast('Importe un fichier ou colle d\u2019abord un lien.'); return; }
  gaMusicStart(u || '*');
  st.dmusic = before;
  gcToast('Écoute… reclique sur « Écouter » pour arrêter');
}

function gaToggleMute() {
  gaMuted = !gaMuted;
  try { localStorage.setItem('akiDuelMute', gaMuted ? '1' : '0'); } catch(e){ /* stockage indisponible */ }
  if(gaMuted) gaAmbStop(); else if(document.getElementById('gd3')) gaAmbStart();
  if(gaMusic && gaMusic.audio) gaMusic.audio.muted = gaMuted;
  document.querySelectorAll('#gaMute, [data-mute]').forEach(b => { b.textContent = gaMuted ? '🔇' : '🔊'; });
}

/* --- décor 3D (Three.js) --- */
function gaEnv(canvas) {
  if(gLite()) return;
  gcThree().then(L => {
    if(!canvas.isConnected) return;
    const T = L.T;
    const R = gcRenderer(L, canvas, false, 0.9);
    R.bloom.threshold = 0.2;
    const scene = R.scene;
    const cam = R.cam;
    const glow = gcGlowTex(T);
    const CY = '#6fe7ff';
    const RD = '#ff3b5c';
    scene.background = new T.Color(0x03060a);
    scene.fog = new T.FogExp2(0x04080d, 0.019);
    cam.fov = 50;
    cam.position.set(0, 9, 15);
    cam.lookAt(0, 3.6, -4);
    scene.add(new T.AmbientLight(0x1c2c3c, 1.0));
    const lC = new T.PointLight(0x6fe7ff, 55, 40, 1.6);
    lC.position.set(-9, 7, -4);
    scene.add(lC);
    const lR = new T.PointLight(0xff3b5c, 45, 40, 1.6);
    lR.position.set(9, 6, -6);
    scene.add(lR);
    const lT = new T.PointLight(0xbfe9ff, 22, 40, 1.6);
    lT.position.set(0, 9, 9);
    scene.add(lT);
    const flash = new T.PointLight(0xffffff, 0, 50, 1.4);
    flash.position.set(0, 4, 0);
    scene.add(flash);
    // sol de verre noir quadrillé
    const floor = new T.Mesh(new T.PlaneGeometry(220, 220), new T.MeshStandardMaterial({ color: 0x05080c, metalness: 0.85, roughness: 0.38 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.12;
    scene.add(floor);
    const grid = new T.GridHelper(180, 90, 0x6fe7ff, 0x16404f);
    grid.position.y = -1.08;
    grid.material.transparent = true;
    grid.material.opacity = 0.32;
    grid.material.depthWrite = false;
    scene.add(grid);
    // socle octogonal et anneaux octogonaux
    const plat = new T.Mesh(new T.CylinderGeometry(10.6, 11.4, 0.8, 8), new T.MeshStandardMaterial({ color: 0x0a1018, metalness: 0.8, roughness: 0.3 }));
    plat.rotation.y = Math.PI / 8;
    plat.position.y = -0.6;
    scene.add(plat);
    [[11.0, CY, 1.6, 0.06], [11.9, RD, 1.2, 0.035], [13.0, CY, 0.9, 0.025]].forEach((d, i) => {
      const ring = new T.Mesh(new T.TorusGeometry(d[0], d[3], 4, 8), gcAdd(T, new T.Color(d[1]).multiplyScalar(d[2]), i === 2 ? 0.4 : 0.85, null));
      ring.rotation.x = Math.PI / 2;
      ring.rotation.z = Math.PI / 8;
      ring.position.y = -0.18 - i * 0.16;
      ring.userData.sp = (i % 2 ? -1 : 1) * 0.04;
      scene.add(ring);
    });
    const under = new T.Sprite(new T.SpriteMaterial({ map: glow, color: new T.Color('#1d7f9f'), transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false }));
    under.scale.set(34, 34, 1);
    under.position.set(0, -2.5, -2);
    scene.add(under);
    // ville d'Oxiri au loin : tours sombres à arêtes lumineuses et fenêtres
    const box = new T.BoxGeometry(1, 1, 1);
    const edges = new T.EdgesGeometry(box);
    const towerMat = new T.MeshStandardMaterial({ color: 0x060a10, metalness: 0.6, roughness: 0.5 });
    const edgeMat = new T.LineBasicMaterial({ color: new T.Color(CY).multiplyScalar(0.8), transparent: true, opacity: 0.32, blending: T.AdditiveBlending, depthWrite: false });
    const wp = [];
    const wc = [];
    function tower(x, z, w, h, d) {
      const m = new T.Mesh(box, towerMat);
      m.scale.set(w, h, d);
      m.position.set(x, h / 2 - 1.1, z);
      m.add(new T.LineSegments(edges, edgeMat));
      scene.add(m);
      const nw = Math.round(h * 0.6);
      for(let k = 0; k < nw; k++){
        wp.push(x + (Math.random() - 0.5) * w * 0.85, Math.random() * h * 0.92 - 1, z + d / 2 + 0.05);
        const r = Math.random();
        const c = new T.Color(r < 0.62 ? CY : r < 0.8 ? '#ffffff' : r < 0.93 ? RD : '#ffcf6e');
        wc.push(c.r, c.g, c.b);
      }
    }
    for(let i = 0; i < 64; i++){
      const x = (Math.random() - 0.5) * 150;
      const z = -34 - Math.random() * 55;
      tower(x, z, 2 + Math.random() * 4.5, 8 + Math.random() * (Math.abs(x) < 25 ? 18 : 34), 2 + Math.random() * 4);
    }
    for(let i = 0; i < 18; i++){
      const sd = i % 2 ? 1 : -1;
      tower(sd * (30 + Math.random() * 30), -6 - Math.random() * 26, 2.5 + Math.random() * 4, 10 + Math.random() * 30, 2.5 + Math.random() * 4);
    }
    const wg = new T.BufferGeometry();
    wg.setAttribute('position', new T.Float32BufferAttribute(wp, 3));
    wg.setAttribute('color', new T.Float32BufferAttribute(wc, 3));
    const winMat = new T.PointsMaterial({ size: 0.22, map: glow, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: T.AdditiveBlending });
    scene.add(new T.Points(wg, winMat));
    // blason holographique d'Oxiri au-dessus de la ville
    const crest = new T.Group();
    crest.position.set(0, 11.5, -46);
    const oct = new T.OctahedronGeometry(1, 0);
    const outer = new T.LineSegments(new T.EdgesGeometry(oct), new T.LineBasicMaterial({ color: new T.Color(CY).multiplyScalar(1.6), transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false }));
    outer.scale.set(5, 8.5, 5);
    crest.add(outer);
    const core = new T.Mesh(oct, new T.MeshStandardMaterial({ color: 0x400818, emissive: 0xff3b5c, emissiveIntensity: 0.9, transparent: true, opacity: 0.55, flatShading: true, metalness: 0.2, roughness: 0.2 }));
    core.scale.set(2.2, 3.8, 2.2);
    crest.add(core);
    const cRings = [];
    [[9.5, 0.07, CY, 1.25], [12, 0.04, RD, 1.45]].forEach((d) => {
      const r = new T.Mesh(new T.TorusGeometry(d[0], d[1], 6, 160), gcAdd(T, new T.Color(d[2]).multiplyScalar(1.3), 0.6, null));
      r.rotation.x = d[3];
      crest.add(r);
      cRings.push(r);
    });
    const cg = new T.Sprite(new T.SpriteMaterial({ map: glow, color: new T.Color(RD), transparent: true, opacity: 0.3, blending: T.AdditiveBlending, depthWrite: false }));
    cg.scale.set(30, 30, 1);
    crest.add(cg);
    scene.add(crest);
    [[CY, -30, 10, -50, 46], [RD, 30, 8, -46, 40]].forEach((n) => {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: glow, color: new T.Color(n[0]), transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false }));
      sp.position.set(n[1], n[2], n[3]);
      sp.scale.set(n[4], n[4], 1);
      scene.add(sp);
    });
    // colonnes de données aux quatre coins (cadres carrés qui montent)
    const pillars = [];
    [[-12.5, -6.5], [12.5, -6.5], [-13, 4.5], [13, 4.5]].forEach((p, i) => {
      const col = new T.Color(i % 2 ? RD : CY);
      const beam = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 40, 6, 1, true), gcAdd(T, col.clone().multiplyScalar(1.15), 0.55, null));
      beam.position.set(p[0], 18, p[1]);
      scene.add(beam);
      const halo = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 40, 4, 1, true), gcAdd(T, col.clone(), 0.04, null));
      halo.position.copy(beam.position);
      halo.rotation.y = Math.PI / 4;
      scene.add(halo);
      const rings = [];
      for(let k = 0; k < 3; k++){
        const r = new T.Mesh(new T.TorusGeometry(0.9, 0.03, 4, 4), gcAdd(T, col.clone().multiplyScalar(1.4), 0.8, null));
        r.rotation.x = Math.PI / 2;
        r.position.set(p[0], k * 4, p[1]);
        scene.add(r);
        rings.push(r);
      }
      const base = new T.Mesh(new T.CylinderGeometry(1.1, 1.4, 0.6, 4), new T.MeshStandardMaterial({ color: 0x0a1018, metalness: 0.8, roughness: 0.3, emissive: col.clone().multiplyScalar(0.15) }));
      base.rotation.y = Math.PI / 4;
      base.position.set(p[0], -0.8, p[1]);
      scene.add(base);
      pillars.push({ rings });
    });
    // onde de balayage qui parcourt le sol
    const scan = new T.Mesh(new T.RingGeometry(0.97, 1, 8, 1), new T.MeshBasicMaterial({ color: new T.Color(CY).multiplyScalar(1.4), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    scan.rotation.x = -Math.PI / 2;
    scan.rotation.z = Math.PI / 8;
    scan.position.y = -1.0;
    scene.add(scan);
    // poussière de données qui monte
    const NE = 600;
    const ep = [];
    const ec = [];
    for(let i = 0; i < NE; i++){
      ep.push((Math.random() - 0.5) * 60, Math.random() * 22 - 2, -Math.random() * 40 + 10);
      const r = Math.random();
      const c = new T.Color(r < 0.6 ? CY : r < 0.85 ? '#ffffff' : RD);
      ec.push(c.r, c.g, c.b);
    }
    const eg = new T.BufferGeometry();
    const eAttr = new T.Float32BufferAttribute(ep, 3);
    eg.setAttribute('position', eAttr);
    eg.setAttribute('color', new T.Float32BufferAttribute(ec, 3));
    scene.add(new T.Points(eg, new T.PointsMaterial({ size: 0.13, map: glow, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending })));
    // faisceaux de lumière froide
    const shaftTex = (() => {
      const c = document.createElement('canvas');
      c.width = 8;
      c.height = 128;
      const g = c.getContext('2d');
      if(g){
        const gr = g.createLinearGradient(0, 0, 0, 128);
        gr.addColorStop(0, 'rgba(255,255,255,0.9)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 8, 128);
      }
      return new T.CanvasTexture(c);
    })();
    const shafts = [];
    [[-7, CY], [2, '#ffffff'], [8, RD]].forEach((s, i) => {
      const m = new T.Mesh(new T.PlaneGeometry(2.4, 34), new T.MeshBasicMaterial({ map: shaftTex, color: new T.Color(s[1]), transparent: true, opacity: 0.08, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
      m.position.set(s[0], 14, -10);
      m.rotation.z = 0.22 - i * 0.16;
      scene.add(m);
      shafts.push(m);
    });
    function fit() { R.size(window.innerWidth, window.innerHeight); }
    fit();
    window.addEventListener('resize', fit);
    let t = 0;
    let last = performance.now();
    let pulse = 0;
    const pulseCol = new T.Color('#ffffff');
    gaEnvCtl = {
      pulse: (col, k) => { pulseCol.set(col); pulse = Math.max(pulse, k); },
    };
    function loop() {
      if(!canvas.isConnected){ window.removeEventListener('resize', fit); gcDispose(scene); R.composer.dispose && R.composer.dispose(); R.renderer.dispose(); R.renderer.forceContextLoss(); gaEnvCtl = null; return; }
      requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if(document.hidden) return;
      t += dt;
      scene.children.forEach((o) => { if(o.userData && o.userData.sp && o.geometry && o.geometry.type === 'TorusGeometry') o.rotation.z += dt * o.userData.sp; });
      pillars.forEach(p => p.rings.forEach((r, k) => { r.position.y = ((t * 2 + k * 4) % 12) - 0.5; r.material.opacity = 0.8 * (1 - r.position.y / 12); }));
      crest.rotation.y += dt * 0.18;
      crest.position.y = 11.5 + Math.sin(t * 0.5) * 0.5;
      cRings[0].rotation.z += dt * 0.25;
      cRings[1].rotation.z -= dt * 0.16;
      winMat.opacity = 0.75 + 0.1 * Math.sin(t * 1.3);
      const sc = (t % 7) / 7;
      scan.scale.set(12 + sc * 70, 12 + sc * 70, 1);
      scan.material.opacity = 0.55 * (1 - sc);
      for(let i = 0; i < NE; i++){
        let y = eAttr.getY(i) + dt * (0.35 + (i % 5) * 0.12);
        if(y > 20) y = -2;
        eAttr.setY(i, y);
      }
      eAttr.needsUpdate = true;
      shafts.forEach((s, i) => { s.material.opacity = 0.06 + 0.04 * Math.sin(t * 0.7 + i * 2); });
      flash.color.copy(pulseCol);
      flash.intensity = pulse * 160;
      R.bloom.strength = 0.8 + pulse * 1.2;
      pulse *= Math.pow(0.05, dt);
      cam.position.x = Math.sin(t * 0.08) * 0.6;
      cam.lookAt(0, 3.6, -4);
      R.composer.render();
    }
    loop();
  }).catch(err => console.warn('Décor 3D indisponible', err));
}

/* --- animations --- */
// Attaque : la carte se charge d'énergie, une traînée lumineuse file vers la cible, la carte s'élance ;
// à l'impact : entaille en X, gerbe d'étincelles, onde de choc, secousse et éclair dans le décor.
function gcAnimFight(side, from, to, cb) {
  gcDBusy = true;
  const os = side === 'p' ? 'e' : 'p';
  const a = document.querySelector(`.gd3-z[data-s="${side}"][data-r="m"][data-i="${from}"] .gd3-card`);
  const P = gaZonePos(side, from, 'm');
  const Q = to >= 0 ? gaZonePos(os, to, 'm') : [GA_MW / 2 - GA_ZW / 2, os === 'e' ? -300 : GA_MH + 140];
  const dx = Q[0] - P[0];
  const dy = (Q[1] - P[1]) * 0.86;
  const col = side === 'p' ? '#ffd27a' : '#ff4a6e';
  if(a){ a.classList.add('charge'); a.style.setProperty('--ac', col); }
  const aura = gaFxAt('gd3-aura', P[0], P[1], 1000);
  if(aura) aura.style.setProperty('--ac', col);
  window.setTimeout(() => {
    gaSfx('attack');
    const tr = gaFxAt('gd3-trail', P[0] + GA_ZW / 2, P[1] + GA_ZH / 2, 900);
    if(tr){
      const tq = to >= 0 ? Q : [Q[0], os === 'e' ? -120 : GA_MH + 60];
      const ddx = tq[0] - P[0];
      const ddy = tq[1] - P[1];
      tr.style.width = Math.hypot(ddx, ddy) + 'px';
      tr.style.transform = `rotate(${Math.atan2(ddy, ddx)}rad)`;
      tr.style.setProperty('--ac', col);
    }
  }, 250);
  if(a && a.animate){
    a.style.zIndex = '60';
    a.animate([
      { transform: 'translateZ(0) scale(1)' },
      { transform: 'translateZ(40px) scale(1.06) rotateX(-6deg)', offset: 0.25 },
      { transform: 'translateZ(130px) scale(1.16) rotateX(-14deg)', offset: 0.45 },
      { transform: `translate3d(${dx}px, ${dy}px, 50px) scale(1.12) rotateZ(${dx > 0 ? 6 : -6}deg)`, offset: 0.72 },
      { transform: `translate3d(${dx * 0.85}px, ${dy * 0.85}px, 60px) scale(1.1)`, offset: 0.8 },
      { transform: 'translateZ(0) scale(1)' },
    ], { duration: 1150, easing: 'cubic-bezier(.45,0,.25,1)' });
  }
  window.setTimeout(() => {
    gaSfx('hit');
    if(gaEnvCtl) gaEnvCtl.pulse(col, 1);
    const ar = document.querySelector('.gd3-arena');
    if(ar){ ar.classList.remove('shake'); void (ar).offsetWidth; ar.classList.add('shake'); }
    const q = to >= 0 ? Q : [GA_MW / 2 - GA_ZW / 2, os === 'e' ? -230 : GA_MH + 80];
    gaFxAt('gd3-boom', q[0], q[1], 900);
    const sl = gaFxAt('gd3-slash', q[0], q[1], 800);
    if(sl) sl.style.setProperty('--ac', col);
    const sp = gaFxAt('gd3-sparks', q[0], q[1], 1000);
    if(sp){
      sp.style.setProperty('--ac', col);
      let h = '';
      for(let k = 0; k < 16; k++){
        const an = Math.random() * 360;
        const d = 60 + Math.random() * 110;
        h += `<i style="--an:${an.toFixed(0)}deg;--d:${d.toFixed(0)}px;--z:${(20 + Math.random() * 90).toFixed(0)}px;animation-delay:${(Math.random() * 0.06).toFixed(2)}s"></i>`;
      }
      sp.innerHTML = h;
    }
    const tc = to >= 0 ? document.querySelector(`.gd3-z[data-s="${os}"][data-r="m"][data-i="${to}"] .gd3-card`) : null;
    if(tc) tc.classList.add('hit');
    if(to < 0){
      const f = document.querySelector('.gd3-redflash');
      if(f){ f.classList.remove('on'); void (f).offsetWidth; f.classList.add('on'); }
      const l = document.getElementById('gaCut');
      if(l){
        const b = document.createElement('div');
        b.className = 'gd3-bigslash' + (side === 'e' ? ' foe' : '');
        l.appendChild(b);
        window.setTimeout(() => b.remove(), 900);
      }
    }
  }, 830);
  window.setTimeout(() => { if(a) a.classList.remove('charge'); gcDBusy = false; cb(); }, 1180);
}

// Effet posé sur le plateau (couche persistante, non effacée par les re-rendus).
function gaFxAt(cls, x, y, ms) {
  const l = document.getElementById('gaFx');
  if(!l) return null;
  const e = document.createElement('div');
  e.className = cls;
  e.style.left = x + 'px';
  e.style.top = y + 'px';
  l.appendChild(e);
  window.setTimeout(() => e.remove(), ms);
  return e;
}

// Invocation : colonne de lumière, anneau, et le personnage qui se dresse en hologramme 3D au-dessus de sa zone.
function gaSummonFx(side, i) {
  const s = gcD.field[side][i];
  if(!s) return;
  if(s.down){
    const pd = gaZonePos(side, i, 'm');
    gaSfx('flip');
    const rg = gaFxAt('gd3-ring', pd[0], pd[1], 1000);
    if(rg) rg.style.setProperty('--rc', '#6fe7ff');
    return;
  }
  const c = s.u.c;
  const p = gaZonePos(side, i, 'm');
  const big = c.r === '5' || c.r === 'o';
  const col = c.r === 'o' ? '#ff2850' : c.r === '5' ? '#ffc85a' : c.r === '4' ? '#b878ff' : '#6ebeff';
  if(c.r === 'o'){ gaOxSummon(s, side, i); return; }
  gaSfx(big ? 'summonBig' : 'summon');
  if(gaEnvCtl) gaEnvCtl.pulse(col, big ? 1.2 : 0.6);
  const ring = gaFxAt('gd3-ring', p[0], p[1], 1000);
  if(ring) ring.style.setProperty('--rc', col);
  const pil = gaFxAt('gd3-pillar', p[0], p[1], 1300);
  if(pil) pil.style.setProperty('--rc', col);
  if(c.img){
    const fig = gaFxAt('gd3-fig' + (side === 'e' ? ' e' : ''), p[0], p[1], 2600);
    if(fig){
      fig.style.setProperty('--rc', col);
      fig.innerHTML = `<div class="gd3-fig-in"><i style="background-image:url('${escAttr(c.img)}')"></i><b>${esc(c.name)}</b></div>`;
    }
  }
  if(big) gaCutIn(c, col);
}

// Invocation Oxirienne : le plateau tremble et s'assombrit, alerte glitchée, une fente rouge s'ouvre en diagonale sur
// l'illustration (aberration chromatique, lent zoom), nom en lettres qui tombent, citation, puis éclair et ondes de choc
// sur la zone ; l'hologramme du personnage se dresse ensuite sur le terrain.
function gaOxSummon(s, side, i) {
  const c = s.u.c;
  const p = gaZonePos(side, i, 'm');
  const l = document.getElementById('gaCut');
  const ar = document.querySelector('.gd3-arena');
  function shake() { if(ar){ ar.classList.remove('shake'); void (ar).offsetWidth; ar.classList.add('shake'); } }
  gaSfx('summonBig');
  shake();
  if(gaEnvCtl) gaEnvCtl.pulse('#ff2850', 2);
  const rf = document.querySelector('.gd3-redflash');
  if(rf){ rf.classList.remove('on'); void (rf).offsetWidth; rf.classList.add('on'); }
  if(l){
    let li = 0;
    const letters = c.name.split(' ').map((w) => `<span class="w">${Array.from(w).map(ch => `<span style="--l:${li++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
    const q = gcQuoteOf(c);
    const qs = q.length > 120 ? q.slice(0, 117) + '…' : q;
    const art = c.img ? `<i class="c" style="background-image:url('${escAttr(c.img)}')"></i><i class="r" style="background-image:url('${escAttr(c.img)}')"></i><i style="background-image:url('${escAttr(c.img)}')"></i>` : '';
    const e = document.createElement('div');
    e.className = 'gd3-ox' + (side === 'e' ? ' foe' : '');
    e.innerHTML = `<div class="gd3-ox-dim"></div><div class="gd3-ox-scan"></div>
      <div class="gd3-ox-alert">ANOMALIE OXIRIENNE<small>${side === 'e' ? 'SIGNATURE ADVERSE DÉTECTÉE' : 'SIGNATURE DÉTECTÉE'}</small></div>
      <div class="gd3-ox-cut"><div class="gd3-ox-art">${art}</div><div class="gd3-ox-shade"></div><div class="gd3-ox-glitch"></div></div>
      <i class="gd3-ox-sl a"></i><i class="gd3-ox-sl b"></i>
      <div class="gd3-ox-txt"><em><i></i>${side === 'e' ? 'INVOCATION OXIRIENNE ADVERSE' : 'INVOCATION OXIRIENNE'}</em><h3>${letters}</h3><div class="gd3-ox-stars"><b>OXIRIEN</b><span>◆◆◆◆◆◆</span></div>${qs ? `<p>« ${esc(qs)} »</p>` : ''}</div>
      <div class="gd3-ox-flash"></div>`;
    l.appendChild(e);
    window.setTimeout(() => e.remove(), 3500);
  }
  // impact final : éclair, secousse, ondes de choc et fissures sur la zone, puis l'hologramme se dresse
  window.setTimeout(() => {
    if(!document.getElementById('gd3')) return;
    gaSfx('hit');
    shake();
    if(gaEnvCtl) gaEnvCtl.pulse('#ff2850', 2.2);
    const w = gaFxAt('gd3-oxring', p[0], p[1], 1800);
    if(w) w.innerHTML = '<i></i><i></i><i></i>' + Array.from({ length: 10 }, (_v, k) => `<b style="--a:${(k * 36 + Math.random() * 20).toFixed(0)}deg;--h:${(70 + Math.random() * 90).toFixed(0)}px"></b>`).join('');
    const pil = gaFxAt('gd3-pillar', p[0], p[1], 1300);
    if(pil) pil.style.setProperty('--rc', '#ff2850');
    const ring = gaFxAt('gd3-ring', p[0], p[1], 1000);
    if(ring) ring.style.setProperty('--rc', '#ff2850');
    if(c.img){
      const fig = gaFxAt('gd3-fig' + (side === 'e' ? ' e' : ''), p[0], p[1], 2600);
      if(fig){
        fig.style.setProperty('--rc', '#ff2850');
        fig.innerHTML = `<div class="gd3-fig-in"><i style="background-image:url('${escAttr(c.img)}')"></i><b>${esc(c.name)}</b></div>`;
      }
    }
  }, 2900);
}

// Séquence plein écran pour les invocations 5★.
function gaCutIn(c, col) {
  const l = document.getElementById('gaCut');
  if(!l) return;
  const e = document.createElement('div');
  e.className = 'gd3-cut' + (c.r === 'o' ? ' ox' : '');
  e.style.setProperty('--rc', col);
  e.innerHTML = `<div class="gd3-cut-band"></div>${c.img ? `<div class="gd3-cut-art" style="background-image:url('${escAttr(c.img)}')"></div>` : ''}<div class="gd3-cut-txt"><em>${c.r === 'o' ? 'INVOCATION OXIRIENNE' : 'INVOCATION ★★★★★'}</em><b>${esc(c.name)}</b></div>`;
  l.appendChild(e);
  window.setTimeout(() => e.remove(), 1900);
}

function gaEquipFx(side, k, mi) {
  const a = gaZonePos(side, k, 's');
  const b = gaZonePos(side, mi, 'm');
  gaSfx('equip');
  if(gaEnvCtl) gaEnvCtl.pulse('#1fd1a1', 0.5);
  const beam = gaFxAt('gd3-eqbeam', a[0] + GA_ZW / 2, a[1] + GA_ZH / 2, 1100);
  if(beam){
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    beam.style.width = Math.hypot(dx, dy) + 'px';
    beam.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
  }
  gaFxAt('gd3-eqglow', b[0], b[1], 1100);
}

// Pile de cartes en relief : une couche par paire de cartes (14 au plus), la carte du dessus porte le compte.
function gaPile(side, kind, n) {
  const L = n ? Math.min(14, Math.ceil(n / 2)) : 0;
  let h = '';
  for(let k = 0; k < L; k++) h += `<i style="--z:${k}"></i>`;
  return `<div class="gd3-pile ${side} ${kind}${n ? '' : ' empty'}">${h}<div class="gd3-pile-top" style="--z:${L}">${n ? gcCrest() : ''}<b>${n}</b><span>${kind === 'deck' ? 'DECK' : 'CIMET.'}</span></div></div>`;
}

function gaCardHtml(s, side, i, cls) {
  const u = s.u;
  const c = u.c;
  if(s.down){
    // face cachée : l'adversaire ne voit que le dos ; le propriétaire devine sa carte en transparence
    const mine = side === 'p';
    return `<div class="gd3-card down pos-d${mine ? ' r-' + c.r : ''}${cls}" onmouseenter="gaHover('f', '${side}', ${i})">
      ${mine && c.img ? `<div class="gd3-art gd3-ghostart" style="background-image:url('${escAttr(c.img)}')"></div>` : ''}
      <div class="gd3-back">${gcCrest()}</div>
      ${mine ? `<div class="gd3-down-tag">FACE CACHÉE · DEF ${u.def + gcBonus(side, s)[1]}</div>` : ''}
    </div>`;
  }
  const bo = gcBonus(side, s);
  const atk = u.atk + bo[0];
  const def = u.def + bo[1];
  return `<div class="gd3-card r-${c.r} pos-${s.pos}${cls}" onmouseenter="gaHover('f', '${side}', ${i})">
    <div class="gd3-art"${c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}>${c.img ? '' : `<span>${esc(gcInitials(c.name))}</span>`}</div>
    <div class="gd3-lv">${'<i></i>'.repeat(Math.min(10, u.lv))}</div>
    <div class="gd3-name">${esc(c.name)}</div>
    <div class="gd3-ad"><b class="${s.pos === 'a' ? 'on' : ''}${bo[0] ? ' up' : ''}">${atk}</b><em>/</em><b class="${s.pos === 'd' ? 'on' : ''}${bo[1] ? ' up' : ''}">${def}</b></div>
  </div>`;
}

function gaSpellHtml(e, side, k) {
  const c = e.u.c;
  if(e.set){
    const mine = side === 'p';
    return `<div class="gd3-card down trap" onmouseenter="gaHover('s', '${side}', ${k})">
      ${mine && c.img ? `<div class="gd3-art gd3-ghostart" style="background-image:url('${escAttr(c.img)}')"></div>` : ''}
      <div class="gd3-back">${gcCrest()}</div>
      ${mine ? `<div class="gd3-down-tag">PIÈGE · ${esc(c.name)}</div>` : ''}
    </div>`;
  }
  if(e.cont){
    const can = side === 'p' && gcFilUsable('p', k);
    return `<div class="gd3-card spell cont magie r-${c.r}${can ? ' can' : ''}" onmouseenter="gaHover('s', '${side}', ${k})">
      <div class="gd3-art"${c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}>${c.img ? '' : `<span>${esc(gcInitials(c.name))}</span>`}</div>
      <div class="gd3-sp-k magie">MAGIE CONTINUE</div>
      <div class="gd3-name">${esc(c.name)}</div>
      ${can ? '<div class="gd3-ad sp"><small>Clique pour activer</small></div>' : ''}
    </div>`;
  }
  return `<div class="gd3-card spell r-${c.r}" onmouseenter="gaHover('s', '${side}', ${k})">
    <div class="gd3-art"${c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}>${c.img ? '' : `<span>${esc(gcInitials(c.name))}</span>`}</div>
    <div class="gd3-sp-k">MAGIE · ÉQUIP.</div>
    <div class="gd3-name">${esc(c.name)}</div>
    <div class="gd3-ad eq"><b>+${e.u.atk}</b><em>/</em><b>+${e.u.def}</b></div>
  </div>`;
}

function gaHover(kind, side, i) {
  if(!gcD) return;
  if(kind === 'h'){ gaInfo = gcD.hand.p[i] ? { u: gcD.hand.p[i], pos: '' } : null; gaSfx('hover'); }
  else if(kind === 's'){ const e = gcD.spell[side][i]; gaInfo = e ? { u: e.u, pos: '', side, hidden: !!e.set && side === 'e', trapSet: !!e.set } : null; }
  else { const s = gcD.field[side][i]; gaInfo = s ? { u: s.u, pos: s.pos, side, bo: gcBonus(side, s), hidden: !!s.down && side === 'e', down: !!s.down } : null; }
  const el = document.getElementById('gaInfo');
  if(el) el.innerHTML = gaInfoHtml();
}

function gaInfoHtml() {
  if(!gaInfo) return '<div class="gd3-info-empty">Survole une carte pour voir ses détails.</div>';
  if(gaInfo.hidden) return `<div class="gd3-info-card gd3-info-back">${gcCrest()}</div><div class="gd3-info-body"><div class="gd3-info-k">CARTE ADVERSE · FACE CACHÉE</div><b>Carte inconnue</b><p>${gaInfo.trapSet ? 'Une carte posée dans sa zone magie : sans doute un piège.' : 'Posée en défense. Elle sera révélée si tu l\'attaques.'}</p></div>`;
  if(gaInfo.u.k === 'magie' || gaInfo.u.k === 'piege'){
    const cc = gaInfo.u.c;
    return `<div class="gd3-info-card ${gaInfo.u.k}"><div class="gd3-info-art"${cc.img ? ` style="background-image:url('${escAttr(cc.img)}')"` : ''}>${cc.img ? '' : `<span>${esc(gcInitials(cc.name))}</span>`}</div></div>
    <div class="gd3-info-body"><div class="gd3-info-k">${gaInfo.u.k === 'magie' ? 'CARTE MAGIE' : 'CARTE PIÈGE'}${gaInfo.trapSet ? ' · POSÉE' : ''}</div><b>${esc(cc.name)}</b><p class="gd3-info-fx">${esc(gcFxText(gcFxOf(cc.id)) || 'Cette carte n’a pas encore d’effet (onglet Modification).')}</p>${cc.sub ? `<small>${esc(cc.sub)}</small>` : ''}</div>`;
  }
  const u = gaInfo.u;
  const c = u.c;
  const t = gcTrib(u.lv);
  const bo = gaInfo.bo || [0, 0];
  return `<div class="gd3-info-card r-${c.r}${u.eq ? ' spell' : ''}">
      <div class="gd3-info-art"${c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}>${c.img ? '' : `<span>${esc(gcInitials(c.name))}</span>`}</div>
    </div>
    <div class="gd3-info-body">
      <div class="gd3-info-k">${u.eq ? 'MAGIE D’ÉQUIPEMENT · ' : ''}${esc(GC_KINDS[c.kind] || '')} · ${c.r === 'o' ? 'OXIRIEN' : '★'.repeat(Number(c.r))}${gaInfo.side === 'e' ? ' · ADVERSE' : ''}</div>
      <b>${esc(c.name)}</b>
      ${u.eq ? `<div class="gd3-info-ad eq"><span>ATK <b>+${u.atk}</b></span><span>DEF <b>+${u.def}</b></span></div><p>Équipe une de tes unités : elle gagne ces bonus tant qu'elle reste sur le terrain.</p>`
        : `<div class="gd3-info-lv">${'<i></i>'.repeat(Math.min(10, u.lv))}<span>NIV ${u.lv}</span></div>
      <div class="gd3-info-ad"><span>ATK <b>${u.atk + bo[0]}</b>${bo[0] ? `<em>+${bo[0]}</em>` : ''}</span><span>DEF <b>${u.def + bo[1]}</b>${bo[1] ? `<em>+${bo[1]}</em>` : ''}</span></div>
      <p>${gcIsDivineU(u) ? `Invocation : <b>${gcD ? gcNeed('p', u) : 3} sacrifice${(gcD ? gcNeed('p', u) : 3) > 1 ? 's' : ''}</b> (monstre divin)` : t ? `Invocation : <b>${t} sacrifice${t > 1 ? 's' : ''}</b>` : 'Invocation sans sacrifice'}${gaInfo.pos ? ` · en ${gaInfo.pos === 'a' ? 'attaque' : 'défense'}${gaInfo.down ? ', face cachée' : ''}` : ''}</p>`}
      ${gcIsIsolde(u) ? `<p class="gd3-info-fx div">✦ ${esc(GC_ISOLDE_TXT)}</p>` : ''}
      ${gcIsAelys(u) ? `<p class="gd3-info-fx div">✦ ${esc(GC_AELYS_TXT)}</p>` : ''}
      ${gcIsDivineU(u) ? '<p class="gd3-info-fx div">◆ Divin Oxirien : 3 sacrifices (moins avec les magies de soutien), jamais face cachée ni invoqué spécialement, insensible aux effets adverses.</p>' : ''}
      ${!u.eq && gcFxOf(c.id) && gcFxOf(c.id).what ? `<p class="gd3-info-fx">✦ ${esc(gcFxText(gcFxOf(c.id)))}</p>` : ''}
      ${c.sub ? `<small>${esc(c.sub)}</small>` : ''}
    </div>`;
}

// Le tableau « Duel » de la page : présentation, règles, bilan, et bouton pour entrer dans l'arène.
function gcDuelHtml() {
  const st = gcLoad();
  const live = gcD && !gcD.over;
  const dg = st.diff || 'normal';
  const DIFF = [['easy', 'Facile', 'IA distraite, 6 000 LP, deck faible'], ['normal', 'Normal', 'IA réfléchie, deck équilibré'], ['hard', 'Difficile', 'IA agressive, deck fort, une carte de plus']];
  const units = gcDeckOwned().filter(c => !gcIsSupport(c)).length;
  return `<section class="gd-intro">
      <div class="gd-intro-in">
        <div class="gc-bn-k">MODE DUEL · CONTRE L'ORDINATEUR</div>
        <h2>Duel d'Oxiri</h2>
        <p>Ton deck : 40 à 50 cartes tirées de ta collection (3 exemplaires maximum par carte). Bilan : <b>${st.duel.w}</b> victoire${st.duel.w > 1 ? 's' : ''} · <b>${st.duel.l}</b> défaite${st.duel.l > 1 ? 's' : ''}.</p>
        ${units < 15 && !(st.deck && st.deck.length && !gcDeckCheck(st.deck)) ? `<p class="gd-warn">Il te faut au moins 15 unités pour jouer (tu en as ${units}). ${st.starter ? 'Fais quelques invocations pour compléter ton deck.' : '<button type="button" class="gc-btn" onclick="gcCheckStarter()">Récupérer le deck de départ</button>'}</p>` : ''}
        <div class="gd-opt gd-pvp"><span>Duel en ligne</span><div class="gd-pvp-list" id="gdPvp">${gcPvListHtml()}</div></div>
        <div class="gd-opt"><span>Mon deck</span><div class="gd-deckline"><b>${st.deck && st.deck.length && !gcDeckCheck(st.deck) ? st.deck.length + ' cartes choisies' : 'Deck automatique'}</b><small>${st.deck && st.deck.length && gcDeckCheck(st.deck) ? 'Ton deck enregistré n\u2019est plus valable : ' + esc(gcDeckCheck(st.deck)) : 'Choisis toi-même les cartes que tu emmènes en duel.'}</small><button type="button" class="gc-btn" onclick="gcOpenDeck()">Éditeur de deck</button></div></div>
        <div class="gd-opt"><span>Difficulté de l'IA</span><div class="gd-diff">${DIFF.map(d => `<button type="button" class="${dg === d[0] ? 'on' : ''}" onclick="gcSetDiff('${d[0]}')"><b>${d[1]}</b><small>${d[2]}</small></button>`).join('')}</div></div>
        <div class="gd-opt"><span>Volume</span><div class="gd-vols">${gaVolHtml()}</div></div>
        <div class="gd-opt"><span>Musique de combat</span>
          <div class="gd-music"><input id="gdMusicIn" type="text" placeholder="Lien d'un fichier mp3, d'une piste SoundCloud ou d'une vidéo YouTube" value="${escAttr(st.dmusic || '')}">
          <label class="gd-vol">Volume <input id="gdMusicVol" type="range" min="0" max="100" value="${typeof st.dmusicVol === 'number' ? st.dmusicVol : 60}"></label>
          <label class="gc-btn ghost gd-file">📁 Importer un fichier<input type="file" accept="audio/*" hidden onchange="gcMusicFile('duel', this)"></label>
          <button type="button" class="gc-btn ghost" onclick="gcTestDuelMusic()">Écouter</button><button type="button" class="gc-btn" onclick="gcSaveDuelMusic()">Enregistrer</button></div>
          ${st.dfile ? `<div class="gd-filed">📁 ${esc(st.dfile)} <small>(gardé dans ce navigateur, prioritaire sur le lien)</small> <button type="button" class="gc-btn ghost danger" onclick="gcMusicDrop('duel')">Retirer</button></div>` : ''}
          <small class="gd-hint">${st.dmusic || st.dfile ? 'Elle se lance à l\u2019entrée dans l\u2019arène (le bouton ♪ de l\u2019arène la coupe). Laisse vide et enregistre pour revenir au grondement d\u2019ambiance.' : 'Sans musique, l\u2019arène joue un grondement d\u2019ambiance. Le volume ne s\u2019applique pas aux vidéos YouTube.'}</small>
        </div>
        <details class="gd-rules-d"><summary>Règles du duel</summary><ul class="gd-rules">
          <li><b>8 000 points de vie</b> chacun, 5 cartes en main au départ, une pioche par tour.</li>
          <li><b>Unités</b> (personnages, lieux, créatures) : <b>une invocation par tour</b>, en attaque ou en défense. Niveau 1 à 4 : sans sacrifice · 5-6 : <b>1 sacrifice</b> · 7-8 : <b>2</b> · 9-10 : <b>3</b>.</li>
          <li><b>Magies d'équipement</b> (armes, artefacts, objets) : autant que tu veux par tour, sur une de tes unités, qui gagne leurs bonus d'ATK et de DEF. Si l'unité quitte le terrain, l'équipement part avec elle.</li>
          <li><b>ATK contre ATK</b> : la plus faible est détruite, son propriétaire perd la différence. Égalité : les deux sont détruites.</li>
          <li><b>ATK contre DEF</b> : la défense est détruite si l'ATK est plus forte (sans dégâts), sinon l'attaquant perd la différence.</li>
          <li>Pas d'adversaire sur le terrain : <b>attaque directe</b>. Personne n'attaque au tout premier tour.</li>
          <li>Victoire : les points de vie adverses tombent à 0, ou l'adversaire ne peut plus piocher.</li>
        </ul></details>
        <div class="gd-intro-act">
          ${live ? '<button type="button" class="gc-sbtn4 big" onclick="gaOpen()"><span>Reprendre le duel</span><small>partie en cours</small></button>' : ''}
          <button type="button" class="gc-sbtn4${live ? '' : ' big'}" onclick="gcDuelStart()"><span>${live ? 'Nouveau duel' : 'Entrer dans l\u2019arène'}</span><small>contre l'IA · ${(DIFF.find(d => d[0] === dg) || DIFF[1])[1].toLowerCase()}</small></button>
        </div>
      </div>
    </section>`;
}

function gcSetDiff(d) {
  const st = gcLoad();
  st.diff = d;
  gcSave();
  gaSfx('select');
  gcRenderView();
}

// Deck de départ : offert à la première visite de l'onglet Duel (et de nouveau après une remise à zéro).
function gcCheckStarter() {
  const st = gcLoad();
  if(st.starter) return;
  const pool = gcPool();
  const low = gcShuffle(pool.filter(c => !gcIsEquip(c) && (c.r === '3' || c.r === '4') && gcStats(c).lv <= 4));
  const mid = gcShuffle(pool.filter(c => !gcIsEquip(c) && c.r !== 'o' && gcStats(c).lv >= 5 && gcStats(c).lv <= 6));
  const eq = gcShuffle(pool.filter(c => gcIsEquip(c) && (c.r === '3' || c.r === '4')));
  const pick = [];
  function take(list, n) {
    for(let i = 0; i < n && list.length; i++) pick.push(list[i % list.length]);
  }
  take(low, 12);
  take(mid.length ? mid : low, 3);
  take(eq, 5);
  if(!pick.length) return;
  pick.forEach(c => { st.coll[c.id] = (st.coll[c.id] || 0) + 1; });
  st.starter = true;
  gcSave();
  gcModal(`<h3>Deck de départ</h3><p class="gc-note" style="margin:0 0 14px">${pick.length} cartes ajoutées à ta collection pour tes premiers duels : des unités faciles à invoquer et quelques équipements.</p>
    <div class="gc-grid gc-starter">${pick.map((c, i) => gcCardHtml(c, { i })).join('')}</div>
    <div class="gc-m-act" style="margin-top:16px"><button type="button" class="gc-btn" onclick="gcCloseModal()">C'est parti</button></div>`, 'gc-m-starter');
  gaSfx('shuffle');
  gcRenderView();
}

// Repartir de zéro : collection, historique, pity, cristaux, bilan et deck de départ remis à neuf
// (la bannière, les citations, les raretés et stats modifiées sont conservées).
function gcResetAll() {
  if(!isAki()) return;
  if(!confirm('Repartir de zéro ?\n\nToutes tes cartes, ton historique d\u2019invocations, ton pity, tes cristaux et ton bilan de duels seront effacés. Ta bannière et tes réglages de cartes sont conservés.\n\nCette action est définitive.')) return;
  const st = gcLoad();
  st.coll = {};
  st.hist = [];
  st.pO = 0;
  st.p4 = 0;
  st.total = 0;
  st.cur = GC_START;
  st.daily = '';
  st.duel = { w: 0, l: 0 };
  st.starter = false;
  st.deck = [];
  st.epoch = (st.epoch || 0) + 1;
  gcD = null;
  gcSave();
  gcToast('Collection remise à zéro');
  gcRenderView();
  gcUpdateHud();
}

// Pile ou face animé au début du duel : la pièce est lancée, tourne et retombe sur le côté du joueur qui commence.
function gaCoin(first) {
  const l = document.getElementById('gaCut');
  if(!l) return;
  const meI = esc((gcMe() || 'a').charAt(0).toUpperCase());
  const opI = gcPv ? esc(gcPvN('e').charAt(0)) : 'IA';
  const e = document.createElement('div');
  e.className = 'gd3-coin';
  e.innerHTML = `<div class="gd3-coin-in"><b>PILE OU FACE</b><div class="gd3-coin-c ${first}"><i class="f p"><span>${meI}</span><small>TOI</small></i><i class="f e"><span>${opI}</span><small>${gcPv ? esc(gcPvN('e').toUpperCase()) : 'ADVERSAIRE'}</small></i></div><em class="${first}">${first === 'p' ? 'TU COMMENCES' : (gcPv ? esc(gcPvN('e').toUpperCase()) + ' COMMENCE' : 'L\u2019ADVERSAIRE COMMENCE')}</em></div>`;
  l.appendChild(e);
  gaSfx('shuffle');
  window.setTimeout(() => gaSfx('flip'), 1850);
  window.setTimeout(() => e.remove(), 2900);
}

function gaOpen() {
  gcBgStop(false);
  gcFxFrozen = gcPv && gcPv.fxs ? gcPv.fxs : gcD && gcD.fxs ? gcD.fxs : null;
  let ov = document.getElementById('gd3');
  if(!ov){
    ov = document.createElement('div');
    ov.id = 'gd3';
    ov.className = 'gd3';
    ov.innerHTML = `<div class="gd3-arena">
      <div class="gd3-sky" aria-hidden="true"><i></i><i></i></div>
      <canvas class="gd3-env" id="gaEnv"></canvas>
      <div class="gd3-redflash"></div>
      <div class="gd3-table" style="--mw:${GA_MW}px;--mh:${GA_MH}px">
        <div class="gd3-mat">
          <div class="gd3-flow" aria-hidden="true"><i></i><i></i></div>
          <div class="gd3-sigil" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
          <div class="gd3-line" aria-hidden="true"></div>
          <div class="gd3-rowlbl e">MAGIE</div><div class="gd3-rowlbl p">MAGIE</div>
          <div class="gd3-dyn" id="gaDyn"></div>
          <div class="gd3-fxl" id="gaFx"></div>
        </div>
      </div>
      <div class="gd3-ui" id="gaUi"></div>
      <div class="gd3-floats" id="gaFloats"></div>
      <div class="gd3-cutl" id="gaCut"></div>
      <div class="gd3-volp" id="gaVolP" hidden></div>
    </div>`;
    document.body.appendChild(ov);
    const cv = document.getElementById('gaEnv');
    if(cv) gaEnv(cv);
    ov.addEventListener('pointerdown', gaDragDown);
    ov.addEventListener('click', e => { if(gaDragJust){ e.stopPropagation(); e.preventDefault(); } }, true);
  }
  document.body.style.overflow = 'hidden';
  gaTurnShown = 0;
  gaLp = { p: gcD ? gcD.lp.p : 8000, e: gcD ? gcD.lp.e : 8000 };
  gaSeen = {};
  gaMusicStart();
  gaApplyVol();
  gaAmbStart();
  gaSfx('shuffle');
  const coinNow = !!(gcD && gcD.coin && gcD.turn === 1);
  if(coinNow) gaTurnShown = 1;
  gcDuelRender();
  if(coinNow){
    gaCoin(gcD.coin);
    window.setTimeout(() => { if(gcD && !gcD.over && document.getElementById('gd3')) gaBanner('DUEL !', 'duel'); }, 2950);
    if(gcPv){ gcDBusy = true; window.setTimeout(() => { gcDBusy = false; gcDuelRender(); if(gcPvQueue && gcPv){ const q = gcPvQueue; gcPvQueue = null; if(q.mid === gcPv.mid && q.rev > gcPv.rev) gcPvApply(q); } }, 2900); }
  }
}

function gaClose() {
  gcFxFrozen = null;
  if(gcPv && (gcPv.done || !gcD)) gcPv = null;
  const ov = document.getElementById('gd3');
  if(ov) ov.remove();
  gaAmbStop();
  gaMusicStop();
  if(gaSiteWasPlaying && musicAudio){ musicAudio.play().catch(() => { /* lecture bloquée */ }); }
  gaSiteWasPlaying = false;
  document.body.style.overflow = '';
  gcRenderView();
  gcBgStart();
}

function gaFit() {
  const s = Math.min(1.05, Math.max(0.45, Math.min(window.innerWidth / 1340, window.innerHeight / 960)));
  const ov = document.getElementById('gd3');
  if(ov) ov.style.setProperty('--gs', s.toFixed(3));
}

function gaBanner(txt, cls) {
  const l = document.getElementById('gaCut');
  if(!l) return;
  const b = document.createElement('div');
  b.className = 'gd3-banner ' + cls;
  b.innerHTML = `<i></i><b>${esc(txt)}</b><i></i>`;
  l.appendChild(b);
  gaSfx('turn');
  window.setTimeout(() => b.remove(), 1700);
}

function gaCountLp(side, to) {
  const el = document.querySelector(`.gd3-lp[data-s="${side}"] b`);
  const from = gaLp[side];
  gaLp[side] = to;
  if(!el || from === to){ if(el) el.textContent = String(to); return; }
  const t0 = performance.now();
  function step() {
    const k = Math.min(1, (performance.now() - t0) / 700);
    if(el) el.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
    if(k < 1) requestAnimationFrame(step);
  }
  el.textContent = String(from);
  requestAnimationFrame(step);
}

function gcDuelRender() {
  const ov = document.getElementById('gd3');
  if(!ov){ if(gcTab === 'duel') gcRenderView(); return; }
  if(!gcD){ gaClose(); return; }
  const D = gcD;
  if(gcPv) gcPvPush(false);
  gaFit();
  const myTurn = D.who === 'p' && !D.over;
  let prompt = '';
  if(D.over) prompt = D.over === 'p' ? 'Victoire !' : 'Défaite…';
  else if(!myTurn) prompt = gcPv ? 'Tour de ' + gcPvN('e') + '…' : 'L’adversaire réfléchit…';
  else if(D.eqSel >= 0) prompt = 'Choisis l’unité à équiper';
  else if(D.sel >= 0 && D.trib.length < D.need) prompt = `Choisis ${D.need - D.trib.length} carte${D.need - D.trib.length > 1 ? 's' : ''} à sacrifier sur ton terrain`;
  else if(D.phase === 'main') prompt = D.summoned ? 'Tu peux équiper tes unités (clique ou glisse l’équipement sur l’unité), changer une position (clique sur la carte), ou passer au combat.' : 'Invoque une unité ou joue un équipement : clique sur la carte ou fais-la glisser sur le terrain.';
  else prompt = D.atk >= 0 ? (gcCount('e') ? 'Choisis la cible de l’attaque' : 'Le terrain adverse est vide : attaque directe !') : 'Choisis une de tes cartes en attaque, ou fais-la glisser sur sa cible';
  function zones(side) {
    const m = D.field[side].map((s, i) => {
      const pos = gaZonePos(side, i, 'm');
      let cls = '';
      if(s && myTurn){
        if(side === 'p' && D.eqSel >= 0) cls = ' equip';
        else if(side === 'p' && D.sel >= 0 && D.trib.length < D.need) cls = D.trib.indexOf(i) >= 0 ? ' picked' : ' pick';
        else if(side === 'p' && D.phase === 'battle' && s.pos === 'a' && !s.attacked) cls = D.atk === i ? ' sel' : ' can';
        else if(side === 'e' && D.atk >= 0) cls = ' tgt';
        else if(side === 'e' && D.sel >= 0 && gcFoeTribOk('p', D.hand.p[D.sel]) && !gcImmune('e', i, 'p')) cls = D.trib.indexOf(-i - 1) >= 0 ? ' picked' : D.trib.length < D.need ? ' pick' : '';
        else if(side === 'p' && D.phase === 'main' && D.sel < 0 && s.sT !== D.turn && !s.changed) cls = ' turnable';
      }
      return `<div class="gd3-z ${side}" data-s="${side}" data-r="m" data-i="${i}" style="left:${pos[0]}px;top:${pos[1]}px" onclick="gcDuelSlot('${side}', ${i})"><i class="gd3-z-fr"></i>${s ? gaCardHtml(s, side, i, cls) : ''}</div>`;
    }).join('');
    const sp = D.spell[side].map((e, k) => {
      const pos = gaZonePos(side, k, 's');
      return `<div class="gd3-z sz ${side}" data-s="${side}" data-r="s" data-i="${k}" style="left:${pos[0]}px;top:${pos[1]}px"${side === 'p' ? ` onclick="gcDuelSpellZone(${k})"` : ''}><i class="gd3-z-fr"></i>${e ? gaSpellHtml(e, side, k) : ''}</div>`;
    }).join('');
    return m + sp;
  }
  const dyn = document.getElementById('gaDyn');
  if(dyn){
    dyn.innerHTML = zones('e') + zones('p')
      + gaPile('e', 'deck', D.deck.e.length) + gaPile('e', 'gy', D.gy.e)
      + gaPile('p', 'deck', D.deck.p.length) + gaPile('p', 'gy', D.gy.p);
  }
  const n = D.hand.p.length;
  const hand = D.hand.p.map((u, i) => {
    const c = u.c;
    let ok = false;
    if(myTurn && D.phase === 'main' && D.sel < 0 && D.eqSel < 0){
      if(u.k === 'magie') ok = gcFxCanPlay('p', gcFxOf(c.id));
      else if(u.k === 'piege') ok = gcFreeS('p') >= 0 && !!gcFxOf(c.id);
      else if(u.eq) ok = gcCount('p') > 0 && gcFreeS('p') >= 0;
      else { const t = gcNeed('p', u); ok = !D.summoned && gcCount('p') + gcFoeAvail('p', u) >= t && (t > 0 || gcFree('p') >= 0); }
    }
    const k = i - (n - 1) / 2;
    const fresh = !gaSeen[u.uid];
    gaSeen[u.uid] = true;
    const t = gcNeed('p', u);
    const sp = u.k === 'magie' || u.k === 'piege';
    return `<div class="gd3-hc r-${c.r}${u.eq ? ' spell' : ''}${sp ? ' ' + u.k : ''}${ok ? ' ok' : ''}${D.sel === i || D.eqSel === i ? ' sel' : ''}${fresh ? ' fresh' : ''}" style="--k:${k.toFixed(2)};--z:${i}" data-i="${i}" onclick="gcDuelHand(${i})" onmouseenter="gaHover('h', 'p', ${i})">
      <div class="gd3-art"${c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}>${c.img ? '' : `<span>${esc(gcInitials(c.name))}</span>`}</div>
      ${sp ? `<div class="gd3-sp-k ${u.k}">${u.k === 'magie' ? 'MAGIE' : 'PIÈGE'}</div>` : u.eq ? '<div class="gd3-sp-k">MAGIE · ÉQUIPEMENT</div>' : `<div class="gd3-lv">${'<i></i>'.repeat(Math.min(10, u.lv))}</div>`}
      <div class="gd3-name">${esc(c.name)}</div>
      ${!u.eq && !sp && t ? `<em class="gd3-trib">${t} SACRIFICE${t > 1 ? 'S' : ''}</em>` : ''}
      ${!sp && gcFxOf(c.id) && gcFxOf(c.id).what ? '<em class="gd3-fxb">✦ EFFET</em>' : ''}
      ${gcIsDivineU(u) ? '<em class="gd3-divb">◆ DIVIN</em>' : ''}
      ${sp ? `<div class="gd3-ad sp"><small>${esc((gcFxText(gcFxOf(c.id)) || 'Sans effet').slice(0, 60))}</small></div>` : `<div class="gd3-ad${u.eq ? ' eq' : ''}"><b>${u.eq ? '+' : ''}${u.atk}</b><em>/</em><b>${u.eq ? '+' : ''}${u.def}</b></div>`}
    </div>`;
  }).join('');
  const ne = D.hand.e.length;
  const ehand = D.hand.e.map((_u, i) => `<i style="--k:${(i - (ne - 1) / 2).toFixed(2)}"></i>`).join('');
  const av = getAvatar();
  const choosing = myTurn && D.sel >= 0 && D.trib.length >= D.need;
  const selU = D.sel >= 0 ? D.hand.p[D.sel] : null;
  const fs = D.flip >= 0 && myTurn && D.phase === 'main' ? D.field.p[D.flip] : null;
  const ui = document.getElementById('gaUi');
  if(ui) ui.innerHTML = `
    <div class="gd3-ehand">${ehand}</div>
    <div class="gd3-lp e" data-s="e"><div class="gd3-av e">${D.foe && D.foe.img ? `<img src="${escAttr(D.foe.img)}" alt="">` : (gcPv ? esc(gcPvN('e').charAt(0)) : 'IA')}</div><div><small>${D.foe ? esc(D.foe.name.toUpperCase()) : 'ADVERSAIRE · IA D\u2019OXIRI'}</small><span>LP</span><b>${gaLp.e}</b><i style="--p:${(D.lp.e / D.lpMax.e).toFixed(3)}"></i></div></div>
    <div class="gd3-lp p" data-s="p"><div class="gd3-av">${av ? `<img src="${av}" alt="">` : esc((gcMe() || 'a').charAt(0).toUpperCase())}</div><div><small>${esc((gcMe() || 'aki').toUpperCase())}</small><span>LP</span><b>${gaLp.p}</b><i style="--p:${(D.lp.p / D.lpMax.p).toFixed(3)}"></i></div></div>
    <aside class="gd3-info" id="gaInfo">${gaInfoHtml()}</aside>
    <div class="gd3-side">
      ${(D.peace || 0) > D.turn ? `<div class="gd3-peace">TRÊVE · encore ${Math.ceil((D.peace - D.turn) / 2)} tour${Math.ceil((D.peace - D.turn) / 2) > 1 ? 's' : ''} sans attaque</div>` : ''}
      <div class="gd3-turn"><em>TOUR ${D.turn}</em><b>${myTurn ? 'TON TOUR' : D.over ? 'FIN' : 'ADVERSAIRE'}</b></div>
      <div class="gd3-ph${myTurn && D.phase === 'main' ? ' on' : ''}">PHASE PRINCIPALE</div>
      <div class="gd3-ph${myTurn && D.phase === 'battle' ? ' on' : ''}">PHASE DE COMBAT</div>
      ${myTurn && D.phase === 'main' && D.sel < 0 && D.eqSel < 0 && D.turn > 1 && !((D.peace || 0) > D.turn) ? '<button type="button" class="gd3-btn" onclick="gcDuelBattle()">⚔ Combat</button>' : ''}
      ${myTurn && D.phase === 'battle' && D.atk >= 0 && !gcCount('e') ? '<button type="button" class="gd3-btn hot" onclick="gcDuelDirect()">Attaque directe</button>' : ''}
      ${myTurn && (D.atk >= 0 || D.eqSel >= 0 || (D.sel >= 0 && !choosing)) ? '<button type="button" class="gd3-btn ghost" onclick="gcDuelCancel()">Annuler</button>' : ''}
      ${myTurn && D.sel < 0 && D.eqSel < 0 ? '<button type="button" class="gd3-btn end" onclick="gcDuelEnd()">Fin du tour</button>' : ''}
      <div class="gd3-log">${D.log.slice(0, 4).map((l, i) => `<p style="opacity:${(1 - i * 0.2).toFixed(2)}">${esc(l)}</p>`).join('')}</div>
    </div>
    <div class="gd3-prompt">${esc(prompt)}</div>
    <div class="gd3-hand" style="--n:${n}">${hand}</div>
    <div class="gd3-top"><button type="button" class="gd3-quit" onclick="${D.over ? 'gaClose()' : 'gcDuelQuit()'}">${D.over ? '← Quitter l’arène' : '✕ Abandonner'}</button><button type="button" class="gd3-quit" id="gaMute" onclick="gaToggleMute()" title="Couper les effets">${gaMuted ? '🔇' : '🔊'}</button><button type="button" class="gd3-quit" onclick="gaToggleVolPanel()" title="Volume">🎚 Volume</button>${gcLoad().dmusic || gcLoad().dfile ? `<button type="button" class="gd3-quit${gcLoad().dmusicOff ? ' off' : ''}" id="gaMusicBtn" onclick="gaToggleMusic()" title="Musique de combat">♪</button>` : ''}<span class="gd3-diff">${gcPv ? 'EN LIGNE' : ({ easy: 'FACILE', normal: 'NORMAL', hard: 'DIFFICILE' })[D.diff] || 'NORMAL'}</span></div>
    ${D.ask ? gaAskHtml(D) : ''}
    ${D.pick && myTurn ? gaPickHtml(D) : ''}
    ${D.spPick && myTurn ? `<div class="gd3-choose"><div class="gd3-choose-in"><b>Invocation spéciale · niveau ${D.spPick.lv} ou moins</b><div class="gd3-choose-row sp">${gcSpList('p', { v: D.spPick.lv }).map(hi => { const su = D.hand.p[hi]; return `<button type="button" onclick="gcDuelSpecial(${hi})"><i class="gd3-mini a"${su.c.img ? ` style="background-image:url('${escAttr(su.c.img)}')"` : ''}></i><span>${esc(su.c.name)}</span><em>NIV ${su.lv} · ATK ${su.atk}</em></button>`; }).join('')}</div><button type="button" class="gd3-btn ghost" onclick="gcDuelSpecial(-1)">Ne rien invoquer</button></div></div>` : ''}
    ${choosing && selU ? `<div class="gd3-choose"><div class="gd3-choose-in"><b>Invoquer ${esc(selU.c.name)}</b><div class="gd3-choose-row">
      <button type="button" onclick="gcDuelPos('a')"><i class="gd3-mini a"${selU.c.img ? ` style="background-image:url('${escAttr(selU.c.img)}')"` : ''}></i><span>EN ATTAQUE</span><em>ATK ${selU.atk}</em></button>
      <button type="button" onclick="gcDuelPos('d')"><i class="gd3-mini d"${selU.c.img ? ` style="background-image:url('${escAttr(selU.c.img)}')"` : ''}></i><span>EN DÉFENSE</span><em>DEF ${selU.def}</em></button>
    </div><button type="button" class="gd3-btn ghost" onclick="gcDuelCancel()">Annuler</button></div></div>` : ''}
    ${fs ? `<div class="gd3-choose" onclick="if(event.target === this) gcDuelFlip(false)"><div class="gd3-choose-in"><b>Changer la position de ${esc(fs.u.c.name)} ?</b><div class="gd3-choose-row">
      <button type="button" onclick="gcDuelFlip(true)"><i class="gd3-mini ${fs.pos === 'a' ? 'd' : 'a'}"${fs.u.c.img ? ` style="background-image:url('${escAttr(fs.u.c.img)}')"` : ''}></i><span>${fs.pos === 'a' ? 'PASSER EN DÉFENSE' : 'PASSER EN ATTAQUE'}</span><em>${fs.pos === 'a' ? 'DEF ' + gcDef('p', fs) : 'ATK ' + gcAtk('p', fs)}</em></button>
    </div><button type="button" class="gd3-btn ghost" onclick="gcDuelFlip(false)">Annuler</button></div></div>` : ''}
    ${D.over ? `<div class="gd3-end ${D.over === 'p' ? 'win' : 'lose'}"><b>${D.over === 'p' ? 'VICTOIRE' : 'DÉFAITE'}</b>${D.foe && D.storyLine ? `<p class="gd3-end-line"><i style="background-image:url('${escAttr(D.foe.img)}')"></i>« ${esc(D.storyLine)} »</p>` : ''}${D.reward ? `<p class="gd3-reward">+${gcFmt(D.reward)} cristaux d\u2019Essence${D.unlocked ? ' · chapitre suivant débloqué : ' + esc(D.unlocked) : ''}</p>` : ''}<div>${gcPv ? '' : `<button type="button" class="gd3-btn" onclick="gcDuelStart(${D.story})">Rejouer</button>`}<button type="button" class="gd3-btn ghost" onclick="gaClose()">Quitter l’arène</button></div></div>` : ''}`;
  gaCountLp('p', D.lp.p);
  gaCountLp('e', D.lp.e);
  const fx = D.fx || [];
  D.fx = [];
  let efxN = 0;
  fx.forEach((f) => {
    if(f.k === 'lp'){
      const l = document.getElementById('gaFloats');
      if(l){
        const m = document.createElement('em');
        m.className = 'gd3-dmg ' + f.side;
        m.textContent = f.txt;
        l.appendChild(m);
        window.setTimeout(() => m.remove(), 1500);
      }
      const el = document.querySelector(`.gd3-lp[data-s="${f.side}"]`);
      if(el) el.classList.add('hurt');
      gaSfx('damage');
    } else if(f.k === 'in'){
      const z = document.querySelector(`.gd3-z[data-s="${f.side}"][data-r="m"][data-i="${f.i}"]`);
      if(z) z.classList.add('summon');
      gaSummonFx(f.side, f.i);
    } else if(f.k === 'eq'){
      const z = document.querySelector(`.gd3-z[data-s="${f.side}"][data-r="s"][data-i="${f.i}"]`);
      if(z) z.classList.add('summon');
      gaEquipFx(f.side, f.i, f.mi);
    } else if(f.k === 'efx'){
      gaEfx(f, efxN++);
    } else if(f.k === 'set' || f.k === 'bounce'){
      gaSfx('flip');
    } else if(f.k === 'flip'){
      const fc = document.querySelector(`.gd3-z[data-s="${f.side}"][data-r="m"][data-i="${f.i}"] .gd3-card`);
      if(fc) fc.classList.add('reveal');
      gaSfx('flip');
    } else if(f.k === 'die'){
      const p = gaZonePos(f.side, f.i, f.row || 'm');
      const sh = gaFxAt('gd3-shatter', p[0], p[1], 1700);
      if(sh){
        const shapes = ['0 0,38% 0,30% 28%,0 22%', '38% 0,72% 0,55% 32%,30% 28%', '72% 0,100% 0,100% 30%,55% 32%', '0 22%,30% 28%,24% 55%,0 52%', '30% 28%,55% 32%,62% 58%,24% 55%', '55% 32%,100% 30%,100% 60%,62% 58%', '0 52%,24% 55%,32% 80%,0 82%', '24% 55%,62% 58%,58% 84%,32% 80%', '62% 58%,100% 60%,100% 85%,58% 84%', '0 82%,32% 80%,40% 100%,0 100%', '32% 80%,58% 84%,70% 100%,40% 100%', '58% 84%,100% 85%,100% 100%,70% 100%'];
        const bg = f.img ? `background-image:url('${escAttr(f.img)}');` : '';
        sh.innerHTML = `<b class="gd3-cracked" style="${bg}"><svg viewBox="0 0 100 140" preserveAspectRatio="none"><path d="M50 70 L30 28 L38 0 M50 70 L72 0 M50 70 L100 30 M50 70 L100 85 M50 70 L58 140 M50 70 L32 140 M50 70 L0 52 M50 70 L0 22"/></svg></b>`
          + shapes.map((pg, k) => `<i style="clip-path:polygon(${pg});--a:${Math.round(Math.random() * 360)}deg;--d:${(80 + Math.random() * 90).toFixed(0)}px;--r:${Math.round((Math.random() - 0.5) * 540)}deg;${bg}"></i>`).join('')
          + Array.from({ length: 14 }, () => `<u style="--x:${(Math.random() * 100).toFixed(0)}%;--d:${(0.5 + Math.random() * 0.6).toFixed(2)}s;--h:${(60 + Math.random() * 120).toFixed(0)}px"></u>`).join('')
          + (f.row === 's' ? '' : '<em>DÉTRUIT</em>');
      }
      window.setTimeout(() => {
        const gy = document.querySelector('.gd3-pile.' + f.side + '.gy');
        if(gy){ gy.classList.remove('pulse'); void (gy).offsetWidth; gy.classList.add('pulse'); }
      }, 700);
      window.setTimeout(() => gaSfx('shatter'), 200);
    }
  });
  if(D.weave && (D.weave.p || D.weave.e)) window.setTimeout(gcWeaveCheck, 60);
  if(!D.over && D.turn !== gaTurnShown){
    gaTurnShown = D.turn;
    gaBanner(D.turn === 1 ? 'DUEL !' : myTurn ? 'TON TOUR' : 'TOUR ADVERSE', D.turn === 1 ? 'duel' : myTurn ? 'me' : 'foe');
  }
}

window.addEventListener('resize', () => { if(document.getElementById('gd3')) gaFit(); });

/* ----- Bande-son de l'invocation (synthèse Web Audio, même moteur que l'arène) : montée du portail, souffle de la plongée
   qui suit la vitesse, passage des portes, « braam » d'arrivée, scintillement de matérialisation, carillons de rareté
   (le palier Oxirien est grave, dissonant et glitché), rupture, citation, révélation et apparition des panneaux. ----- */
function gaPad(freq, dur, type, vol, delay, attack, lp) {
  const ac = gaAudio();
  if(!ac) return;
  const t = ac.currentTime + (delay || 0);
  const o = ac.createOscillator();
  const f = ac.createBiquadFilter();
  const g = ac.createGain();
  o.type = type;
  o.frequency.value = freq;
  f.type = 'lowpass';
  f.frequency.value = lp || 4000;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + Math.max(0.01, attack));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f);
  f.connect(g);
  g.connect(gaOut);
  o.start(t);
  o.stop(t + dur + 0.1);
}

// Souffle continu de la plongée : bruit filtré dont la hauteur et le volume suivent la vitesse de la caméra.
/* ----- Bande-son de l'invocation : souffle doux qui suit la vitesse de la plongée, cloches et carillons de rareté
   (gong grave et lent pour l'Oxirien), sorts cristallins à la matérialisation et à la rupture, cartes qui se posent. ----- */
function gcWind() {
  return null;
}

// Les invocations n'ont plus d'effets sonores : seule la musique d'ambiance choisie par le joueur les accompagne.
function gcSnd(_name) { /* silencieux */ }

/* ----- Éditeur de deck : 40 à 50 cartes, 3 exemplaires au plus par carte (et pas plus que dans la collection),
   autant d’unités et de cartes de soutien que voulu. Sans deck enregistré, le duel compose un deck automatiquement. ----- */
let gcDeckDraft = null;
let gcDeckFilt = 'all';

function gcDeckCheck(ids) {
  const st = gcLoad();
  const pool = gcPool();
  const cnt = {};
  let units = 0;
  let eqs = 0;
  for(const id of ids){
    const c = pool.find(x => x.id === id);
    if(!c) return 'Une carte du deck n’existe plus.';
    cnt[id] = (cnt[id] || 0) + 1;
    if(cnt[id] > 3) return '3 exemplaires au maximum de « ' + c.name + ' ».';
    if(cnt[id] > Math.min(3, st.coll[id] || 0)) return 'Tu n’as pas assez d’exemplaires de « ' + c.name + ' ».';
    if(gcIsSupport(c)) eqs++; else units++;
  }
  if(ids.length < 40) return 'Il faut au moins 40 cartes (' + ids.length + ' pour l’instant).';
  if(ids.length > 50) return '50 cartes au maximum.';
  return '';
}

// Deck utilisé en duel : le deck enregistré s'il est toujours valable, sinon un deck automatique.
function gcDuelDeck() {
  const st = gcLoad();
  const pool = gcPool();
  const saved = st.deck;
  if(saved && saved.length && !gcDeckCheck(saved)){
    return gcShuffle(saved.map(id => pool.find(c => c.id === id))).map(gcUnit);
  }
  const mine = gcDeckOwned();
  if(mine.filter(c => !gcIsSupport(c)).length < 15) return null;
  return gcBuildDeck(mine);
}

function gcOpenDeck() {
  const st = gcLoad();
  const saved = st.deck;
  gcDeckDraft = saved && saved.length ? saved.slice() : [];
  gcTab = 'deck';
  gcRenderView();
}

function gcDeckAuto() {
  const mine = gcDeckOwned();
  const u = gcShuffle(mine.filter(c => !gcIsSupport(c))).sort((a, b) => gcStats(b).atk - gcStats(a).atk);
  const e = gcShuffle(mine.filter(c => gcIsSupport(c))).sort((a, b) => gcStats(b).atk - gcStats(a).atk);
  // les plus fortes, mais avec assez de cartes faciles à invoquer
  const low = u.filter(c => gcStats(c).lv <= 4).slice(0, 12);
  const ne = Math.min(12, e.length);
  const rest = u.filter(c => low.indexOf(c) < 0).slice(0, 45 - low.length - ne);
  gcDeckDraft = low.concat(rest).concat(e.slice(0, ne)).slice(0, 50).map(c => c.id);
  if(gcDeckDraft.length < 40) gcToast('Ta collection ne permet que ' + gcDeckDraft.length + ' cartes : il en faut 40 pour un deck enregistré.');
  gaSfx('shuffle');
  gcRenderView();
}

function gcDeckClear() {
  gcDeckDraft = [];
  gaSfx('cancel');
  gcRenderView();
}

function gcDeckAdd(id) {
  if(!gcDeckDraft) return;
  const st = gcLoad();
  const c = gcFind(id);
  if(!c) return;
  const n = gcDeckDraft.filter(x => x === id).length;
  if(gcDeckDraft.length >= 50){ gcToast('Le deck est plein (50 cartes).'); return; }
  if(n >= Math.min(3, st.coll[id] || 0)){ gcToast(n >= 3 ? '3 exemplaires au maximum.' : 'Tu n’as pas d’autre exemplaire.'); return; }
  gcDeckDraft.push(id);
  gaSfx('draw');
  gcRenderView();
}

function gcDeckRemove(id) {
  if(!gcDeckDraft) return;
  const k = gcDeckDraft.lastIndexOf(id);
  if(k >= 0) gcDeckDraft.splice(k, 1);
  gaSfx('tick');
  gcRenderView();
}

function gcDeckSave() {
  if(!gcDeckDraft) return;
  const err = gcDeckCheck(gcDeckDraft);
  if(err){ gcToast(err); return; }
  const st = gcLoad();
  st.deck = gcDeckDraft.slice();
  gcSave();
  gaPlay('confirm', 0.55, 1, 0);
  gcToast('Deck enregistré (' + gcDeckDraft.length + ' cartes)');
}

function gcDeckReset() {
  const st = gcLoad();
  st.deck = [];
  gcSave();
  gcDeckDraft = [];
  gcToast('Deck automatique rétabli');
  gcRenderView();
}

function gcDeckFilter(f) {
  gcDeckFilt = f;
  gcRenderView();
}

function gcDeckHtml() {
  const st = gcLoad();
  if(!gcDeckDraft) gcDeckDraft = (st.deck || []).slice();
  const draft = gcDeckDraft;
  const pool = gcPool();
  const owned = pool.filter(c => st.coll[c.id]);
  const inDeck = {};
  draft.forEach(id => { inDeck[id] = (inDeck[id] || 0) + 1; });
  let units = 0;
  let eqs = 0;
  draft.forEach(id => { const c = gcFind(id); if(c){ if(gcIsSupport(c)) eqs++; else units++; } });
  const err = gcDeckCheck(draft);
  const list = owned.filter(c => gcDeckFilt === 'all' || (gcDeckFilt === 'eq' ? gcIsSupport(c) : !gcIsSupport(c)))
    .sort((a, b) => Number(gcIsSupport(a)) - Number(gcIsSupport(b)) || gcStats(a).lv - gcStats(b).lv || 'o543'.indexOf(a.r) - 'o543'.indexOf(b.r));
  const rows = Object.keys(inDeck).map(id => gcFind(id)).filter(c => c)
    .sort((a, b) => Number(gcIsSupport(a)) - Number(gcIsSupport(b)) || gcStats(a).lv - gcStats(b).lv || a.name.localeCompare(b.name));
  const saved = st.deck || [];
  return `<section class="gk">
    <div class="gk-head">
      <button type="button" class="gc-btn ghost" onclick="gcSetTab('duel')">← Duel</button>
      <h2>Éditeur de deck</h2>
      <div class="gk-count"><b class="${draft.length >= 40 && draft.length <= 50 ? 'ok' : 'bad'}">${draft.length}</b> cartes (40 à 50) · <b>${units}</b> unités · <b>${eqs}</b> soutien</div>
      <div class="gk-act"><button type="button" class="gc-btn ghost" onclick="gcDeckAuto()">Remplir auto</button><button type="button" class="gc-btn ghost" onclick="gcDeckClear()">Vider</button>${saved.length ? '<button type="button" class="gc-btn ghost" onclick="gcDeckReset()">Deck automatique</button>' : ''}<button type="button" class="gc-btn" onclick="gcDeckSave()">Enregistrer</button></div>
    </div>
    <p class="gk-state ${err ? 'bad' : 'ok'}">${err ? esc(err) : saved.length && saved.join() === draft.join() ? '✓ Deck enregistré : il sera utilisé en duel.' : '✓ Deck valide — pense à l’enregistrer.'}${!saved.length ? ' Pour l’instant, le duel compose ton deck automatiquement.' : ''}</p>
    <div class="gk-body">
      <div class="gk-coll">
        <div class="gc-filt">${[['all', 'Tout'], ['unit', 'Unités'], ['eq', 'Soutien']].map(f => `<button type="button" class="${gcDeckFilt === f[0] ? 'on' : ''}" onclick="gcDeckFilter('${f[0]}')">${f[1]}</button>`).join('')}<span class="gk-tip">Clique une carte pour l'ajouter</span></div>
        <div class="gc-grid gk-grid">${list.map((c, i) => {
          const max = Math.min(3, st.coll[c.id] || 0);
          const n = inDeck[c.id] || 0;
          return `<div class="gk-cell${n >= max ? ' full' : ''}" onmouseenter="gcDeckPeek('${escAttr(c.id)}')">${gcCardHtml(c, { i: Math.min(i, 20), click: `gcDeckAdd('${escAttr(c.id)}')` })}<em class="gk-n">${n}/${max}</em></div>`;
        }).join('') || '<p class="gc-empty">Ta collection est vide.</p>'}</div>
      </div>
      <aside class="gk-deck">
        <div class="gk-peek" id="gkPeek"><p class="gk-peek-empty">Survole une carte pour lire son effet.</p></div>
        <div class="gk-deck-h">MON DECK <span>clique pour retirer</span></div>
        ${rows.map(c => {
          const sv = gcStats(c);
          return `<button type="button" class="gk-row r-${c.r}${sv.eq ? ' eq' : ''}" onclick="gcDeckRemove('${escAttr(c.id)}')" onmouseenter="gcDeckPeek('${escAttr(c.id)}')"><i${c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}></i><span><b>${esc(c.name)}</b><small>${gcCType(c) === 'magie' ? 'MAGIE' : gcCType(c) === 'piege' ? 'PIÈGE' : sv.eq ? `ÉQUIP. · +${sv.atk} / +${sv.def}` : `NIV ${sv.lv} · ${sv.atk} / ${sv.def}`}${gcFxOf(c.id) && gcFxOf(c.id).what ? ' · ✦' : ''}</small></span><em>×${inDeck[c.id]}</em></button>`;
        }).join('') || '<p class="gc-empty">Deck vide : ajoute des cartes depuis ta collection.</p>'}
      </aside>
    </div>
  </section>`;
}

/* ----- Volume en jeu : effets sonores et musique de combat, réglables depuis l'arène (et l'onglet Duel). ----- */
function gaSfxVol() {
  const v = gcLoad().sfxVol;
  return typeof v === 'number' ? v : 70;
}

function gaApplyVol() {
  if(gaOut) gaOut.gain.value = 0.64 * gaSfxVol() / 100;
  const st = gcLoad();
  const mv = typeof st.dmusicVol === 'number' ? st.dmusicVol : 60;
  if(gaMusic){
    if(gaMusic.audio) gaMusic.audio.volume = mv / 100;
    if(gaMusic.w) gaMusic.w.setVolume(mv);
    if(gaMusic.kind === 'yt'){
      const fr = gaMusic.host.querySelector('iframe');
      if(fr && fr.contentWindow) fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [mv] }), '*');
    }
  }
}

function gaSetVol(kind, v) {
  const st = gcLoad();
  const n = Math.max(0, Math.min(100, parseInt(v, 10) || 0));
  if(kind === 'sfx') st.sfxVol = n; else st.dmusicVol = n;
  gaApplyVol();
  document.querySelectorAll(`[data-volv="${kind}"]`).forEach(e => { e.textContent = n + ' %'; });
  clearTimeout(gaVolSave);
  gaVolSave = window.setTimeout(() => gcSave(), 600);
  if(kind === 'sfx') gaSfx('tick');
}
let gaVolSave = 0;

function gaVolHtml() {
  const st = gcLoad();
  const sv = gaSfxVol();
  const mv = typeof st.dmusicVol === 'number' ? st.dmusicVol : 60;
  return `<label><span>Effets</span><input type="range" min="0" max="100" value="${sv}" oninput="gaSetVol('sfx', this.value)"><b data-volv="sfx">${sv} %</b></label>
    <label><span>Musique</span><input type="range" min="0" max="100" value="${mv}" oninput="gaSetVol('music', this.value)"><b data-volv="music">${mv} %</b></label>
    ${st.dmusic ? '' : '<small>Aucune musique de combat choisie (onglet Duel).</small>'}`;
}

function gaToggleVolPanel() {
  const p = document.getElementById('gaVolP');
  if(!p) return;
  if(p.hasAttribute('hidden')){ p.innerHTML = gaVolHtml(); p.removeAttribute('hidden'); } else p.setAttribute('hidden', '');
}

/* ----- Cristaux à zéro (pour tester) ----- */
function gcZeroCur() {
  if(!isAki()) return;
  if(!confirm('Mettre tes cristaux d’Essence à 0 ?')) return;
  const st = gcLoad();
  st.cur = 0;
  gcSave();
  gcUpdateHud();
  gcToast('Cristaux remis à 0');
}

/* ----- Cartes personnalisées : on choisit nom, type, rareté, image et statistiques. ----- */
function gcCustomForm(id) {
  if(!gcAllowed() || (!id && !isAki())) return;
  const st = gcLoad();
  const cu = id ? (st.custom || []).find((x) => x.id === id) : null;
  const base = id && !cu ? gcFind(id) : null;
  const co = base && st.cardOv ? st.cardOv[id] : null;
  const c = cu || (base ? { ...base, img: co && typeof co.img === 'string' ? co.img : base.img, nopull: !!base.nopull } : null);
  const cf = c ? gcFxOf(c.id) : null;
  const k = cf && cf.what === 'isolde' ? 'magiec' : cf && ['magie', 'magiec', 'piege'].indexOf(cf.type) >= 0 ? cf.type : c ? c.kind : 'perso';
  const r = c ? c.r : '4';
  const sv = c ? gcStats(c) : { lv: 4, atk: 1500, def: 1200 };
  const fx0 = cf || {};
  gcFxEmb = true;
  gcFxDraft = { id: c ? c.id : '', type: gcCfFxType(k), when: fx0.when || '', what: fx0.what || '', who: fx0.who || 'strong', v: fx0.v || '', txt: fx0.txt || '', card: fx0.card || (cf ? gcFxTarget(cf) : '') || '' };
  const KINDS = [['perso', 'Personnage (unité)'], ['bete', 'Créature (unité)'], ['lieu', 'Lieu (unité)'], ['arme', 'Arme (magie d’équipement)'], ['artefact', 'Artefact (magie d’équipement)'], ['objet', 'Objet (magie d’équipement)'], ['magie', 'Magie normale'], ['magiec', 'Magie continue'], ['piege', 'Piège']];
  gcModal(`<h3>${c ? 'Modifier la carte' : 'Créer une carte'}</h3>
    <div class="gc-cform">
      <label class="gc-f"><span>Nom</span><input id="gcCfName" type="text" value="${escAttr(c ? c.name : '')}" placeholder="Nom de la carte"></label>
      <label class="gc-f"><span>Sous-titre</span><input id="gcCfSub" type="text" value="${escAttr(c ? c.sub : '')}" placeholder="Ex. : Hybride de rang B"></label>
      <div class="gc-cf2">
        <label class="gc-f"><span>Type</span><select id="gcCfKind" onchange="gcCfKind()">${KINDS.map(o => `<option value="${o[0]}"${o[0] === k ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label>
        <label class="gc-f"><span>Rareté</span><select id="gcCfR">${[['3', '★★★'], ['4', '★★★★'], ['5', '★★★★★'], ['o', 'Oxirien']].map(o => `<option value="${o[0]}"${o[0] === r ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label>
      </div>
      <div class="gc-f"><span>Image de la carte</span>${gcUpHtml('gcCfImg', c ? c.img : '', 'JPG, PNG, WebP… L\u2019image est redimensionnée et compressée automatiquement.')}</div>
      <div class="gc-dstats"><label id="gcCfLvW"><span>Niveau</span><input id="gcCfLv" type="number" min="1" max="10" value="${sv.lv || 4}"></label><label><span id="gcCfAtkL">ATK</span><input id="gcCfAtk" type="number" min="0" max="9999" step="50" value="${sv.atk}"></label><label><span id="gcCfDefL">DEF</span><input id="gcCfDef" type="number" min="0" max="9999" step="50" value="${sv.def}"></label></div>
      <div class="gc-cf-fx"><div class="gc-cf-fx-h"><b>Effet de la carte</b><small>Optionnel pour les unités · les magies et pièges ont besoin d’un effet pour servir en duel. Les cibles sont choisies automatiquement.</small></div><div id="gcCfFx"></div></div>
      <label class="gc-f"><span>Citation (affichée avant la révélation si la carte est Oxirienne)</span><input id="gcCfQ" type="text" value="${escAttr(c ? c.q || '' : '')}"></label>
      <label class="gc-chk"><input id="gcCfPull" type="checkbox"${!c || !c.nopull ? ' checked' : ''}> Peut sortir dans les invocations</label>
      ${c ? '' : '<label class="gc-chk"><input id="gcCfGive" type="checkbox" checked> Ajouter un exemplaire à ma collection</label>'}
    </div>
    ${base ? '<p class="gc-note" style="margin:0 0 10px">Carte tirée du site : tes modifications ne valent que pour le gacha, la fiche du site ne change pas.</p>' : ''}
    <div class="gc-m-act">${c ? `<button type="button" class="gc-btn ghost danger" onclick="${cu ? 'gcCustomDelete' : 'gcCardRemove'}('${escAttr(c.id)}')">Supprimer la carte</button>` : ''}${base && (co || st.stats[id]) ? `<button type="button" class="gc-btn ghost" onclick="gcCardRestore('${escAttr(id)}')">Rétablir l'original</button>` : ''}<button type="button" class="gc-btn" onclick="gcCustomSave('${c ? escAttr(c.id) : ''}')">${c ? 'Enregistrer' : 'Créer la carte'}</button></div>`, 'gc-m-form');
  gcCfKind();
}

function gcCfFxType(k) {
  return k === 'magie' || k === 'magiec' || k === 'piege' ? k : k === 'arme' || k === 'artefact' || k === 'objet' ? 'equip' : 'unit';
}

function gcCfKind(keep = false) {
  const k = (document.getElementById('gcCfKind'))?.value || 'perso';
  if(gcFxEmb && gcFxDraft){
    const nt = gcCfFxType(k);
    if(nt !== gcFxDraft.type){
      gcFxDraft.type = nt;
      if(!keep){ gcFxDraft.when = ''; if(nt === 'equip') gcFxDraft.what = ''; }
    }
    gcFxForm();
  }
  const eq = k === 'arme' || k === 'artefact' || k === 'objet';
  const sp = k === 'magie' || k === 'magiec' || k === 'piege';
  const st0 = document.querySelector('.gc-cform .gc-dstats');
  if(st0) st0.style.display = sp ? 'none' : '';
  const w = document.getElementById('gcCfLvW');
  if(w) w.style.display = eq ? 'none' : '';
  const a = document.getElementById('gcCfAtkL');
  if(a) a.textContent = eq ? 'Bonus ATK' : 'ATK';
  const d = document.getElementById('gcCfDefL');
  if(d) d.textContent = eq ? 'Bonus DEF' : 'DEF';
}

function gcCustomSave(id) {
  if(!gcAllowed() || (!id && !isAki())) return;
  const st = gcLoad();
  const nb = gcCardSnap(id || '');
  function val(i) { return ((document.getElementById(i))?.value || '').trim(); }
  const name = val('gcCfName');
  if(!name){ gcToast('Donne un nom à la carte.'); return; }
  if(!st.custom) st.custom = [];
  if(id && !(st.custom || []).some((x) => x.id === id)){ gcCardOvSave(id); return; }
  const nid = id || 'c:' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  const old = id ? (st.custom || []).find((x) => x.id === id) : null;
  const img = gcUpCommit('gcCfImg', nid);
  if(old && old.img && old.img !== img) gcUpDelete(old.img);
  const sel = val('gcCfKind') || 'perso';
  const card = { id: nid, kind: gcCfApplyType(nid, sel), name, sub: val('gcCfSub'), img, r: val('gcCfR') || '4', q: val('gcCfQ'), nopull: !(document.getElementById('gcCfPull'))?.checked };
  const k = st.custom.findIndex((x) => x.id === nid);
  if(k >= 0) st.custom[k] = card; else st.custom.push(card);
  gcCfFxCommit(nid, sel);
  const lv = parseInt(val('gcCfLv'), 10);
  const atk = parseInt(val('gcCfAtk'), 10);
  const def = parseInt(val('gcCfDef'), 10);
  st.stats[nid] = { lv: lv >= 1 && lv <= 10 ? lv : 4, atk: atk >= 0 ? atk : 0, def: def >= 0 ? def : 0 };
  if(!id && (document.getElementById('gcCfGive'))?.checked) st.coll[nid] = (st.coll[nid] || 0) + 1;
  gcSave();
  gcNoteDiff(nid, nb, id ? 'Carte modifiée' : 'Nouvelle carte');
  gcCloseModal();
  gcToast(id ? 'Carte modifiée' : 'Carte créée');
  gcRenderView();
  gcCfAfter(nid, sel);
}

function gcCustomDelete(id) {
  if(!gcAllowed()) return;
  if(!confirm('Supprimer définitivement cette carte (et ses exemplaires) ?')) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  const old = (st.custom || []).find((x) => x.id === id);
  if(old) gcUpDelete(old.img);
  st.custom = (st.custom || []).filter((x) => x.id !== id);
  delete st.coll[id];
  delete st.stats[id];
  if(st.deck) st.deck = st.deck.filter(x => x !== id);
  gcSave();
  gcNoteDiff(id, nb, 'Carte supprimée');
  gcCloseModal();
  gcRenderView();
}

/* ----- Mode Histoire : 8 adversaires tirés du lore, de plus en plus forts ; une victoire rapporte des cristaux
   (gros gain la première fois, petit gain ensuite) et débloque le chapitre suivant. ----- */
const GC_CHAP = ['Premier signal', 'Les ruelles de Novelance', 'Sous le regard de Halcyon', 'Échos souterrains', 'La frontière brisée', 'Le prix de l’Aube', 'Cœur d’Essence', 'Anomalie Oxirienne'];
const GC_DIFFU = { easy: 'FACILE', normal: 'NORMAL', hard: 'DIFFICILE' };
const GC_REWARD = [800, 1200, 1600, 2000, 2600, 3200, 4000, 6400];
const GC_WIN = ['Pas mal… tu as du potentiel.', 'Je m’en souviendrai. La prochaine fois, je ne retiendrai rien.', 'Tu es plus coriace que tu en as l’air.', 'Va. Le portail te reconnaît, maintenant.', 'Hm. Oxiri t’a choisi, on dirait.'];
const GC_LOSE = ['Reviens quand tu seras prêt.', 'C’est tout ? L’Essence attendait mieux.', 'Tu as encore beaucoup à apprendre.', 'Relève-toi. Le duel n’est jamais vraiment fini.'];

function gcStoryChapters() {
  const st = gcLoad();
  const pool = gcPool().filter(c => c.kind === 'perso' && c.img && c.id.indexOf('c:') !== 0 && ENTRIES.some(e => 'p:' + e.id === c.id && e.cat === 'personnages'));
  if(!pool.length) return [];
  const sorted = pool.slice().sort((a, b) => (gcStats(a).atk + gcStats(a).def) - (gcStats(b).atk + gcStats(b).def) || a.id.localeCompare(b.id));
  const star = gcPool().find(c => c.id === gcStarId() && !!c.img) || sorted[sorted.length - 1];
  const rest = sorted.filter(c => c.id !== star.id);
  const foes = [];
  for(let k = 0; k < 7 && rest.length; k++) foes.push(rest[Math.round(k * (rest.length - 1) / 6)]);
  foes.push(star);
  return foes.map((f, i) => ({
    i, foe: f, title: GC_CHAP[i] || 'Chapitre ' + (i + 1), diff: i < 2 ? 'easy' : i < 5 ? 'normal' : 'hard',
    lp: Math.min(8000, 4000 + i * 600), reward: GC_REWARD[i] || 2000,
    intro: gcQuoteOf(f), win: GC_WIN[i % GC_WIN.length], lose: GC_LOSE[i % GC_LOSE.length],
  }));
}

function gcStoryDeck(ch) {
  const pool = gcPool();
  const by = { '3': [], '4': [], '5': [], 'o': [] };
  pool.forEach(c => by[c.r].push(c));
  const k = ch.i / 7;
  const W = [0.02 * k, 0.04 + 0.3 * k, 0.5 + 0.3 * k];
  const out = [ch.foe, ch.foe];
  for(let i = 0; i < 43; i++){
    const x = Math.random();
    const r = x < W[0] && by.o.length ? 'o' : x < W[1] && by['5'].length ? '5' : x < W[2] && by['4'].length ? '4' : '3';
    const arr = by[r].length ? by[r] : pool;
    out.push(arr[Math.floor(Math.random() * arr.length)]);
  }
  return out;
}

function gcStoryHtml() {
  const st = gcLoad();
  const chs = gcStoryChapters();
  const cl = (st.story && st.story.cleared) || {};
  const done = chs.filter(c => cl[c.i]).length;
  return `<section class="gs">
    <div class="gs-head"><div><div class="gc-bn-k">MODE HISTOIRE</div><h2>Les duels d'Oxiri</h2><p>Affronte les figures du monde, l'une après l'autre. Chaque victoire rapporte des cristaux d'Essence (beaucoup la première fois, un peu ensuite) et ouvre le chapitre suivant. Ton deck et le réglage du son sont ceux de l'onglet Duel.</p></div><div class="gs-prog"><b>${done}</b>/${chs.length}<small>chapitres terminés</small></div></div>
    <div class="gs-path">${chs.map(c => {
      const open = c.i === 0 || !!cl[c.i - 1];
      const won = cl[c.i] || 0;
      return `<button type="button" class="gs-ch${open ? '' : ' locked'}${won ? ' won' : ''}${c.i === chs.length - 1 ? ' boss' : ''}" ${open ? `onclick="gcStoryOpen(${c.i})"` : 'disabled'}>
        <i style="background-image:url('${escAttr(c.foe.img)}')"></i>
        <span class="gs-n">CHAPITRE ${c.i + 1}</span>
        <b>${esc(c.title)}</b>
        <small>${open ? esc(c.foe.name) : '???'}</small>
        <em>${won ? `✓ Gagné ×${won} · rejouer : +${Math.round(c.reward / 4)} ◆` : `+${c.reward} ◆`}</em>
        <u>${GC_DIFFU[c.diff]}</u>
      </button>`;
    }).join('') || '<p class="gc-empty">Aucun personnage avec image pour composer les chapitres.</p>'}</div>
  </section>`;
}

function gcStoryOpen(i) {
  const ch = gcStoryChapters()[i];
  if(!ch) return;
  const st = gcLoad();
  const won = st.story && st.story.cleared && st.story.cleared[i];
  gcModal(`<div class="gs-talk">
      <i class="gs-talk-img" style="background-image:url('${escAttr(ch.foe.img)}')"></i>
      <div class="gs-talk-txt">
        <div class="gc-bn-k">CHAPITRE ${i + 1} · ${esc(ch.title.toUpperCase())}</div>
        <b>${esc(ch.foe.name)}</b>
        <p class="gs-line">« ${esc(ch.intro)} »</p>
        <div class="gs-meta"><span>Adversaire : ${ch.lp} LP · ${GC_DIFFU[ch.diff].toLowerCase()}</span><span>Récompense : <b>+${won ? Math.round(ch.reward / 4) : ch.reward}</b> ◆</span></div>
        <div class="gc-m-act"><button type="button" class="gc-btn ghost" onclick="gcCloseModal()">Plus tard</button><button type="button" class="gc-btn" onclick="gcCloseModal(); gcDuelStart(${i})">⚔ Combattre</button></div>
      </div>
    </div>`, 'gc-m-story');
  gaSfx('turn');
}

// Récompense d'histoire, appelée quand un duel d'histoire se termine.
function gcStoryResult(win) {
  const D = gcD;
  if(!D || D.story < 0) return;
  const ch = gcStoryChapters()[D.story];
  if(!ch) return;
  const st = gcLoad();
  if(!st.story) st.story = { cleared: {} };
  if(!st.story.cleared) st.story.cleared = {};
  D.storyLine = win ? ch.win : ch.lose;
  if(win){
    const first = !st.story.cleared[D.story];
    const r = first ? ch.reward : Math.round(ch.reward / 4);
    st.story.cleared[D.story] = (st.story.cleared[D.story] || 0) + 1;
    st.cur += r;
    D.reward = r;
    D.unlocked = first && D.story + 1 < gcStoryChapters().length ? gcStoryChapters()[D.story + 1].title : '';
    gcUpdateHud();
  }
}

/* ----- Musiques importées : un fichier audio choisi sur l'ordinateur est gardé dans le navigateur (IndexedDB, sur cet appareil) ;
   un lien reste possible et, lui, suit le compte. Sert à la musique d'ambiance des invocations et à la musique de combat. ----- */
function gcIdb() {
  return new Promise((res, rej) => {
    if(!window.indexedDB){ rej(new Error('IndexedDB indisponible')); return; }
    const r = indexedDB.open('akiGacha', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('files'); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

function gcIdbGet(key) {
  return gcIdb().then(db => new Promise(res => {
    const q = db.transaction('files', 'readonly').objectStore('files').get(key);
    q.onsuccess = () => res(q.result || null);
    q.onerror = () => res(null);
  })).catch(() => null);
}

function gcIdbPut(key, val) {
  return gcIdb().then(db => new Promise((res, rej) => {
    const tx = db.transaction('files', 'readwrite');
    if(val === null) tx.objectStore('files').delete(key); else tx.objectStore('files').put(val, key);
    tx.oncomplete = () => res(true);
    tx.onerror = () => rej(tx.error);
  }));
}

function gcMusicFile(kind, input) {
  const f = input.files && input.files[0];
  if(!f) return;
  if(f.size > 60 * 1024 * 1024){ gcToast('Fichier trop lourd (60 Mo maximum).'); return; }
  gcIdbPut(kind, { blob: f, name: f.name }).then(() => {
    const st = gcLoad();
    if(kind === 'duel') st.dfile = f.name; else st.sfile = f.name;
    gcSave();
    gcToast('Musique importée : ' + f.name);
    if(kind === 'summon'){ gcOpenSumMusic(); gcBgStop(false); gcBgStart(); } else gcRenderView();
  }).catch(() => gcToast('Impossible d’enregistrer ce fichier dans le navigateur.'));
}

function gcMusicDrop(kind) {
  gcIdbPut(kind, null).then(() => {
    const st = gcLoad();
    if(kind === 'duel') st.dfile = ''; else st.sfile = '';
    gcSave();
    gcToast('Fichier retiré');
    if(kind === 'summon'){ gcOpenSumMusic(); gcBgStop(false); gcBgStart(); } else gcRenderView();
  });
}

/* --- Musique de fond du gacha : fichier importé, lien audio, piste SoundCloud ou vidéo YouTube. Elle joue sur toutes les
   pages du gacha (invocations comprises), se coupe pendant les duels au profit de la musique de combat, reprend à la sortie
   de l'arène et s'arrête quand on quitte le gacha (la musique du site reprend alors si elle jouait). --- */
let gcSm = null;
let gcSmSite = false;
let gcSmTry = false;

function gcSumMusicStart() { gcBgStart(); }

function gcSumMusicStop() { /* la musique de fond continue après une invocation */ }

function gcBgVol() {
  const st = gcLoad();
  return Math.max(0, Math.min(100, typeof st.smusicVol === 'number' ? st.smusicVol : 60));
}

function gcBgStart() {
  if(!gcAllowed()) return;
  const st = gcLoad();
  if(st.smusicOff || gcSm || document.getElementById('gd3') || !document.getElementById('gcPage')) return;
  const token = { pending: true };
  gcSm = token;
  gcIdbGet('summon').then(rec => {
    if(gcSm !== token) return;
    const url = rec && rec.blob ? URL.createObjectURL(rec.blob) : (st.smusic || '').trim();
    if(!url || !document.getElementById('gcPage') || document.getElementById('gd3')){ gcSm = null; return; }
    if(musicPlaying && musicAudio){ gcSmSite = true; musicAudio.pause(); }
    gcSm = gcBgPlay(url, !!(rec && rec.blob));
  }).catch(() => { if(gcSm === token) gcSm = null; });
}

function gcBgPlay(url, blob) {
  const vol = gcBgVol();
  const yt = url.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
  if(yt || /soundcloud\.com/i.test(url)){
    const host = document.createElement('div');
    host.className = 'gd3-music';
    document.body.appendChild(host);
    const m = { host, kind: yt ? 'yt' : 'sc', url, blob };
    if(yt){
      host.innerHTML = `<iframe allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/${yt[1]}?autoplay=1&loop=1&playlist=${yt[1]}&controls=0&enablejsapi=1"></iframe>`;
      const fr = host.querySelector('iframe');
      if(fr) fr.addEventListener('load', () => { window.setTimeout(() => gcBgSetVol(gcBgVol()), 600); });
    } else {
      host.innerHTML = `<iframe allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=true&show_artwork=false"></iframe>`;
      const SCw = (window).SC;
      const fr = host.querySelector('iframe');
      if(SCw && SCw.Widget && fr){
        const w = SCw.Widget(fr);
        w.bind(SCw.Widget.Events.READY, () => { w.setVolume(vol); w.play(); });
        w.bind(SCw.Widget.Events.FINISH, () => { w.seekTo(0); w.play(); });
        m.w = w;
      }
    }
    return m;
  }
  const a = new Audio(url);
  a.loop = true;
  a.volume = 0;
  const m = { a, kind: 'audio', url, blob, v: vol / 100 };
  a.addEventListener('error', () => { if(gcSm === m) gcToast('Musique de fond illisible : vérifie le lien ou le fichier.'); });
  function go() {
    a.play().then(() => {
      let k = 0;
      const f = window.setInterval(() => { k++; if(gcSm === m) a.volume = Math.min(m.v, m.v * k / 10); if(k >= 10) window.clearInterval(f); }, 60);
    }).catch(() => {
      // lecture bloquée tant qu'on n'a pas cliqué sur la page : on réessaie au premier clic
      if(gcSmTry) return;
      gcSmTry = true;
      document.addEventListener('pointerdown', () => { gcSmTry = false; if(gcSm === m) go(); }, { once: true });
    });
  }
  go();
  return m;
}

function gcBgStop(resumeSite) {
  const m = gcSm;
  gcSm = null;
  if(m && m.a){
    let k = 10;
    const f = window.setInterval(() => {
      k--;
      m.a.volume = Math.max(0, m.v * k / 10);
      if(k <= 0){ window.clearInterval(f); m.a.pause(); if(m.blob) URL.revokeObjectURL(m.url); }
    }, 50);
  } else if(m && m.host) m.host.remove();
  if(resumeSite){
    if(gcSmSite && musicAudio) musicAudio.play().catch(() => { /* lecture bloquée */ });
    gcSmSite = false;
  }
}

function gcBgSetVol(v) {
  const m = gcSm;
  if(!m) return;
  if(m.a){ m.v = v / 100; m.a.volume = m.v; }
  if(m.w) m.w.setVolume(v);
  if(m.kind === 'yt'){
    const fr = m.host.querySelector('iframe');
    if(fr && fr.contentWindow) fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [v] }), '*');
  }
}

// On quitte le gacha : la musique de fond s'arrête.
window.addEventListener('hashchange', () => {
  window.setTimeout(() => { if(gcSm && !document.getElementById('gcPage')) gcBgStop(true); }, 120);
});

function gcToggleSumMusic() {
  const st = gcLoad();
  st.smusicOff = !st.smusicOff;
  gcSave();
  if(st.smusicOff) gcBgStop(true); else gcBgStart();
  document.querySelectorAll('[data-smusic]').forEach(b => { b.classList.toggle('off', !!st.smusicOff); });
}

function gcOpenSumMusic() {
  const st = gcLoad();
  gcIdbGet('summon').then(rec => {
    const v = gcBgVol();
    gcModal(`<h3>Musique de fond du gacha</h3>
      <p class="gc-note" style="margin:0 0 14px">Elle joue sur toutes les pages du gacha (bannière, collection, invocations…). Pendant un duel, elle se coupe et laisse la place à la musique de combat, puis reprend à la sortie de l'arène.</p>
      <div class="gc-dl"><span>Musique actuelle</span><b>${rec && rec.blob ? '📁 ' + esc(rec.name || 'fichier importé') : st.smusic ? (/soundcloud\.com/i.test(st.smusic) ? '☁ SoundCloud' : /youtu/i.test(st.smusic) ? '▶ YouTube' : '🔗 lien') : 'aucune'}</b></div>
      <label class="gc-f"><span>Importer un fichier audio (mp3, ogg, wav… — gardé dans ce navigateur, sur cet appareil)</span><input type="file" accept="audio/*" onchange="gcMusicFile('summon', this)"></label>
      ${rec && rec.blob ? '<div class="gc-m-act" style="margin:-6px 0 12px"><button type="button" class="gc-btn ghost danger" onclick="gcMusicDrop(\'summon\')">Retirer le fichier</button></div>' : ''}
      <label class="gc-f"><span>…ou un lien : piste SoundCloud, vidéo YouTube ou fichier audio (suit ton compte sur tous tes appareils)</span><input id="gcSmUrl" type="text" value="${escAttr(st.smusic || '')}" placeholder="https://soundcloud.com/… ou https://youtu.be/… ou https://…/musique.mp3"></label>
      <label class="gc-f"><span>Volume : <b id="gcSmVolV">${v} %</b></span><input id="gcSmVol" type="range" min="0" max="100" value="${v}" oninput="document.getElementById('gcSmVolV').textContent = this.value + ' %'; gcBgSetVol(+this.value)"></label>
      <small class="gc-note">Un fichier importé passe avant le lien. Le volume ne s'applique pas toujours aux vidéos YouTube.</small>
      <div class="gc-m-act"><button type="button" class="gc-btn ghost" data-smusic onclick="gcToggleSumMusic(); this.textContent = gcLoad().smusicOff ? 'Activer la musique' : 'Couper la musique'">${st.smusicOff ? 'Activer la musique' : 'Couper la musique'}</button><button type="button" class="gc-btn" onclick="gcSaveSumMusic()">Enregistrer</button></div>`, 'gc-m-form');
  });
}

function gcSaveSumMusic() {
  const st = gcLoad();
  st.smusic = ((document.getElementById('gcSmUrl'))?.value || '').trim();
  const v = parseInt((document.getElementById('gcSmVol'))?.value || '60', 10);
  st.smusicVol = isFinite(v) ? v : 60;
  st.smusicOff = false;
  gcSave();
  gcCloseModal();
  gcBgStop(false);
  gcBgStart();
  gcToast('Musique de fond enregistrée');
}

/* ----- Images envoyées depuis l'ordinateur (cartes personnalisées, bannière) : compressées en JPEG puis rangées
   chacune dans son propre document (cityPages/gcimg-…), pour ne pas alourdir la sauvegarde du gacha. ----- */
const gcUpData = {};

function gcImgOf(ref) {
  if(ref && ref.indexOf('gcimg:') === 0){
    const d = (cityPagesCache)['gcimg-' + ref.slice(6)];
    return (d && d.img) || '';
  }
  return ref || '';
}

function gcSlug(id) {
  return id.replace(/[^a-zA-Z0-9_-]/g, '-');
}

function gcUpHtml(hid, ref, hint) {
  const cur = gcImgOf(ref);
  return `<div class="gc-up">
      <div class="gc-up-prev" id="${hid}Prev"${cur ? ` style="background-image:url('${escAttr(cur)}')"` : ''}>${cur ? '' : '<em>Aucune image</em>'}</div>
      <div class="gc-up-act">
        <label class="gc-btn">📁 Choisir une image<input type="file" accept="image/*" hidden onchange="gcUpFile(this, '${hid}')"></label>
        <button type="button" class="gc-btn ghost" onclick="gcUpClear('${hid}')">Retirer</button>
        <small>${hint}</small>
      </div>
      <input id="${hid}" type="hidden" value="${escAttr(ref || '')}">
    </div>`;
}

function gcUpFile(input, hid) {
  const f = input.files && input.files[0];
  if(!f) return;
  const prev = document.getElementById(hid + 'Prev');
  if(prev) prev.innerHTML = '<em>Compression…</em>';
  nvCompressImage(f).then(data => {
    gcUpData[hid] = data;
    const h = document.getElementById(hid);
    if(h) h.value = '__new__';
    if(prev){ prev.style.backgroundImage = `url('${data}')`; prev.innerHTML = ''; }
  }).catch(() => {
    gcToast('Image illisible.');
    if(prev) prev.innerHTML = '<em>Aucune image</em>';
  });
}

function gcUpClear(hid) {
  delete gcUpData[hid];
  const h = document.getElementById(hid);
  if(h) h.value = '';
  const prev = document.getElementById(hid + 'Prev');
  if(prev){ prev.style.backgroundImage = ''; prev.innerHTML = '<em>Aucune image</em>'; }
}

// Renvoie la référence d'image à enregistrer (et envoie l'image si elle vient d'être choisie).
function gcUpCommit(hid, slug) {
  const h = document.getElementById(hid);
  const v = h ? h.value : '';
  if(v !== '__new__') return v;
  const data = gcUpData[hid];
  if(!data) return '';
  const key = 'gcimg-' + gcSlug(slug);
  (cityPagesCache)[key] = { img: data };
  writeCityPatch(key, { img: data }).catch(err => { console.error('Gacha : image non enregistrée', err); gcToast('L\u2019image n\u2019a pas pu être enregistrée en ligne.'); });
  delete gcUpData[hid];
  return 'gcimg:' + gcSlug(slug);
}

function gcUpDelete(ref) {
  if(!ref || ref.indexOf('gcimg:') !== 0) return;
  const db = getFirestoreDb();
  const key = 'gcimg-' + ref.slice(6);
  delete (cityPagesCache)[key];
  if(db && isLoggedIn()) db.collection('cityPages').doc(key).delete().catch(() => { /* déjà supprimé */ });
}

// Détail de la bannière : toutes les cartes qu'elle peut donner, par rareté (la vedette en premier).
function gcRatesPoolHtml() {
  const st = gcLoad();
  const pool = gcPool().filter(c => !c.nopull);
  const sid = gcStarId();
  const G = [['o', 'Oxirien'], ['5', '★★★★★'], ['4', '★★★★'], ['3', '★★★']];
  return `<h4 class="gc-rp-h">Cartes disponibles dans cette bannière <small>${pool.length} cartes</small></h4>` + G.map(g => {
    const list = pool.filter(c => c.r === g[0]).sort((a, b) => (a.id === sid ? -1 : 0) - (b.id === sid ? -1 : 0) || a.name.localeCompare(b.name));
    if(!list.length) return '';
    return `<div class="gc-rp-g"><div class="gc-rp-t c${g[0]}">${g[1]} <small>${list.length} carte${list.length > 1 ? 's' : ''}</small></div><div class="gc-rp-list">${list.map(c => `<button type="button" class="gc-rp-c r-${c.r}${c.id === sid ? ' star' : ''}${st.coll[c.id] ? ' own' : ''}" onclick="gcOpenCard('${escAttr(c.id)}')">${c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph">${esc(gcInitials(c.name))}</i>`}<span><b>${esc(c.name)}</b><small>${c.id === sid ? 'VEDETTE · ' : ''}${esc(GC_KINDS[c.kind] || '')}${st.coll[c.id] ? ' · ×' + st.coll[c.id] : ''}</small></span></button>`).join('')}</div></div>`;
  }).join('');
}

/* ----- Modifier ou retirer les cartes tirées du site (persos, armes, lieux…) : les changements ne valent que pour le gacha. ----- */
function gcCardOvSave(id) {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  function val(i) { return ((document.getElementById(i))?.value || '').trim(); }
  if(!st.cardOv) st.cardOv = {};
  const old = st.cardOv[id] || {};
  const img0 = gcUpCommit('gcCfImg', id);
  if(old.img && old.img !== img0) gcUpDelete(old.img);
  // image inchangée (celle du site) : on ne la recopie pas, la carte garde l'image du site
  const img = img0 && img0 === gcBaseImgs[id] ? undefined : img0;
  const q = val('gcCfQ');
  const sel = val('gcCfKind') || 'perso';
  st.cardOv[id] = { name: val('gcCfName'), sub: val('gcCfSub'), kind: gcCfApplyType(id, sel), img, r: val('gcCfR') || '4', q, nopull: !(document.getElementById('gcCfPull'))?.checked };
  gcCfFxCommit(id, sel);
  delete st.rar[id];
  if(q) st.quotes[id] = q; else delete st.quotes[id];
  const lv = parseInt(val('gcCfLv'), 10);
  const atk = parseInt(val('gcCfAtk'), 10);
  const def = parseInt(val('gcCfDef'), 10);
  st.stats[id] = { lv: lv >= 1 && lv <= 10 ? lv : 4, atk: atk >= 0 ? atk : 0, def: def >= 0 ? def : 0 };
  gcSave();
  gcNoteDiff(id, nb, 'Carte modifiée');
  gcCloseModal();
  gcToast('Carte modifiée');
  gcRenderView();
  gcCfAfter(id, sel);
}

function gcCardRestore(id) {
  if(!gcAllowed()) return;
  if(!confirm('Rétablir cette carte telle qu\u2019elle est sur le site (nom, image, rareté, stats) ?')) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  const old = st.cardOv ? st.cardOv[id] : null;
  if(old && old.img) gcUpDelete(old.img);
  if(st.cardOv) delete st.cardOv[id];
  delete st.stats[id];
  delete st.rar[id];
  delete st.quotes[id];
  gcSave();
  gcNoteDiff(id, nb, 'Carte rétablie (version du site)');
  gcCloseModal();
  gcToast('Carte rétablie');
  gcRenderView();
}

function gcCardRemove(id) {
  if(!gcAllowed()) return;
  if(!confirm('Supprimer cette carte du gacha ?\n\nElle ne sortira plus en invocation et ses exemplaires quittent ta collection et ton deck. La fiche du site n\u2019est pas touchée, et tu pourras la remettre depuis « Cartes retirées ».')) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  if(!st.hidden) st.hidden = {};
  st.hidden[id] = true;
  delete st.coll[id];
  if(st.deck) st.deck = st.deck.filter(x => x !== id);
  gcSave();
  gcNoteDiff(id, nb, 'Carte retirée du gacha');
  gcCloseModal();
  gcToast('Carte retirée du gacha');
  gcRenderView();
}

function gcOpenHidden() {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const list = gcPool(true).filter(c => st.hidden && st.hidden[c.id]);
  gcModal(`<h3>Cartes retirées du gacha</h3>
    <div class="gc-rp-list">${list.map(c => `<div class="gc-rp-c r-${c.r}">${c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph">${esc(gcInitials(c.name))}</i>`}<span><b>${esc(c.name)}</b><small>${esc(GC_KINDS[c.kind] || '')}</small></span><button type="button" class="gc-btn ghost" onclick="gcCardUnhide('${escAttr(c.id)}')">Remettre</button></div>`).join('') || '<p class="gc-empty">Aucune carte retirée.</p>'}</div>`, 'gc-m-rates');
}

function gcCardUnhide(id) {
  if(!gcAllowed()) return;
  const st = gcLoad();
  const nb = gcCardSnap(id);
  if(st.hidden) delete st.hidden[id];
  gcSave();
  gcNoteDiff(id, nb, 'Carte remise dans le gacha');
  gcToast('Carte remise dans le gacha');
  gcRenderView();
  if(document.querySelector('.gc-m-rates')) gcOpenHidden();
}

/* ----- Duel en ligne (JcJ en temps réel) entre les joueurs du gacha.
   Un document par paire de joueurs : cityPages/gcpvp-<a>-<b>. Celui qui défie est l'hôte : il construit la partie (son deck +
   le deck envoyé par l'invité). Ensuite, c'est le joueur dont c'est le tour qui fait foi : il joue avec le même moteur que
   contre l'IA et publie l'état complet (dans le repère de l'hôte) après chaque action ; l'autre l'applique en retournant le
   plateau, et rejoue l'animation d'attaque reçue. Présence : cityPages/gcpres (dernier signe de vie de chaque joueur). ----- */
let gcPv = null;
let gcPvAnim = null;
let gcPvLast = '';
let gcPvQueue = null;
let gcPvPrompted = '';
let gcPvBeatOn = false;
let gcPvWaitTimer = 0;

function gcPvKey(a, b) {
  return 'gcpvp-' + [a, b].sort().join('-');
}

function gcPvN(side) {
  return gcPv ? gcName(side === 'p' ? gcPv.me : gcPv.opp) : '';
}

function gcPvSerU(u) {
  return u ? { uid: u.uid, c: u.c.id, lv: u.lv, atk: u.atk, def: u.def, eq: !!u.eq, k: u.k || '' } : null;
}

function gcPvDeU(o, map) {
  if(!o) return null;
  const c = map[o.c] || { id: o.c, kind: 'perso', name: 'Carte inconnue', sub: '', img: '', r: '3', link: '', no: 0 };
  return { uid: o.uid, c, lv: o.lv, atk: o.atk, def: o.def, eq: !!o.eq, k: o.k || (map[o.c] ? gcCType(c) : 'unit') };
}

// Passe de mon repère (p = moi) au repère de l'hôte, ou l'inverse : la même permutation dans les deux sens.
function gcPvSw(s, flip) {
  if(!flip) return s;
  return s === 'p' ? 'e' : s === 'e' ? 'p' : s;
}

function gcPvSer(D, flip) {
  const P = flip ? 'e' : 'p';
  const E = flip ? 'p' : 'e';
  const fld = (arr) => arr.map((s) => s ? { u: gcPvSerU(s.u), pos: s.pos, sT: s.sT, attacked: !!s.attacked, changed: !!s.changed, down: !!s.down, ba: s.ba || 0, bd: s.bd || 0, xa: s.xa || 0, xaUsed: !!s.xaUsed } : null);
  const spl = (arr) => arr.map((s) => s ? { u: gcPvSerU(s.u), host: s.host, set: !!s.set, cont: !!s.cont } : null);
  return {
    turn: D.turn, peace: D.peace || 0, coin: gcPvSw(D.coin || '', flip),
    tb: { p: ((D.tb || {})[P]) || null, e: ((D.tb || {})[E]) || null }, rit: { p: ((D.rit || {})[P]) || 0, e: ((D.rit || {})[E]) || 0 }, opt: { p: ((D.opt || {})[P]) || {}, e: ((D.opt || {})[E]) || {} },
    tbc: { p: ((D.tbc || {})[P]) || null, e: ((D.tbc || {})[E]) || null }, ftr: { p: ((D.ftr || {})[P]) || null, e: ((D.ftr || {})[E]) || null },
    aelysG: D.aelysG ? { side: gcPvSw(D.aelysG.side, flip), uid: D.aelysG.uid, t: D.aelysG.t } : null, aelysUsed: { p: !!((D.aelysUsed || {})[P]), e: !!((D.aelysUsed || {})[E]) },
    decree: D.decree ? { side: gcPvSw(D.decree.side, flip), t: D.decree.t } : null, decUsed: { p: !!((D.decUsed || {})[P]), e: !!((D.decUsed || {})[E]) }, weave: { p: ((D.weave || {})[P]) || 0, e: ((D.weave || {})[E]) || 0 },
    ask: D.ask ? { ...D.ask, decider: gcPvSw(D.ask.decider, flip) } : null, ans: D.ans || null, who: gcPvSw(D.who, flip), phase: D.phase, over: gcPvSw(D.over || '', flip), summoned: !!D.summoned,
    lp: { p: D.lp[P], e: D.lp[E] }, lpMax: { p: D.lpMax[P], e: D.lpMax[E] }, gy: { p: D.gy[P], e: D.gy[E] },
    gyc: { p: (D.gyc[P] || []).map(gcPvSerU), e: (D.gyc[E] || []).map(gcPvSerU) },
    deck: { p: D.deck[P].map(gcPvSerU), e: D.deck[E].map(gcPvSerU) },
    hand: { p: D.hand[P].map(gcPvSerU), e: D.hand[E].map(gcPvSerU) },
    field: { p: fld(D.field[P]), e: fld(D.field[E]) },
    spell: { p: spl(D.spell[P]), e: spl(D.spell[E]) },
    log: D.log.slice(0, 7),
    fx: (D.fx || []).map((f) => ({ ...f, side: gcPvSw(f.side, flip), img: f.img && String(f.img).indexOf('data:') === 0 ? '' : (f.img || '') })),
  };
}

function gcPvDe(o, flip) {
  if(gcPv && !gcPv.cmap){ const m0 = {}; gcPool(true).forEach(c => { m0[c.id] = c; }); gcPv.cmap = m0; }
  const map = gcPv && gcPv.cmap ? gcPv.cmap : {};
  if(!gcPv) gcPool(true).forEach(c => { map[c.id] = c; });
  const P = flip ? 'e' : 'p';
  const E = flip ? 'p' : 'e';
  const U = (u) => gcPvDeU(u, map);
  const fld = (arr) => arr.map((s) => s ? { u: U(s.u), pos: s.pos, sT: s.sT, attacked: !!s.attacked, changed: !!s.changed, down: !!s.down, ba: s.ba || 0, bd: s.bd || 0, xa: s.xa || 0, xaUsed: !!s.xaUsed } : null);
  const spl = (arr) => arr.map((s) => s ? { u: U(s.u), host: s.host, set: !!s.set, cont: !!s.cont } : null);
  return {
    turn: o.turn, peace: o.peace || 0, coin: gcPvSw(o.coin || '', flip), who: gcPvSw(o.who, flip), phase: o.phase, over: gcPvSw(o.over || '', flip), summoned: !!o.summoned,
    lp: { p: o.lp[P], e: o.lp[E] }, lpMax: { p: o.lpMax[P], e: o.lpMax[E] }, gy: { p: o.gy[P], e: o.gy[E] },
    gyc: { p: ((o.gyc || {})[P] || []).map(U), e: ((o.gyc || {})[E] || []).map(U) },
    deck: { p: o.deck[P].map(U), e: o.deck[E].map(U) },
    hand: { p: o.hand[P].map(U), e: o.hand[E].map(U) },
    field: { p: fld(o.field[P]), e: fld(o.field[E]) },
    spell: { p: spl(o.spell[P]), e: spl(o.spell[E]) },
    log: (o.log || []).slice(),
    fx: (o.fx || []).map((f) => ({ ...f, side: gcPvSw(f.side, flip) })),
    diff: 'normal', story: -1, foe: { name: gcPvN('e'), img: '' }, reward: 0, storyLine: '', unlocked: '',
    sel: -1, need: 0, trib: [], eqSel: -1, atk: -1, flip: -1,
    tb: { p: ((o.tb || {})[P]) || null, e: ((o.tb || {})[E]) || null }, rit: { p: ((o.rit || {})[P]) || 0, e: ((o.rit || {})[E]) || 0 }, opt: { p: ((o.opt || {})[P]) || {}, e: ((o.opt || {})[E]) || {} },
    tbc: { p: ((o.tbc || {})[P]) || null, e: ((o.tbc || {})[E]) || null }, ftr: { p: ((o.ftr || {})[P]) || null, e: ((o.ftr || {})[E]) || null },
    aelysG: o.aelysG ? { side: gcPvSw(o.aelysG.side, flip), uid: o.aelysG.uid, t: o.aelysG.t } : null, aelysUsed: { p: !!((o.aelysUsed || {})[P]), e: !!((o.aelysUsed || {})[E]) },
    decree: o.decree ? { side: gcPvSw(o.decree.side, flip), t: o.decree.t } : null, decUsed: { p: !!((o.decUsed || {})[P]), e: !!((o.decUsed || {})[E]) }, weave: { p: ((o.weave || {})[P]) || 0, e: ((o.weave || {})[E]) || 0 },
    ask: o.ask ? { ...o.ask, decider: gcPvSw(o.ask.decider, flip) } : null, ans: null,
  };
}

function gcPvSig(s) {
  return JSON.stringify({ ...s, fx: [] });
}

// Publie l'état si c'est à moi de faire foi (mon tour), ou de force (fin de tour, abandon).
function gcPvPush(force) {
  if(!gcPv || !gcD || gcPv.wait) return;
  if(!force && !gcPv.auth) return;
  const s = gcPvSer(gcD, !gcPv.host);
  const sig = gcPvSig(s);
  if(!force && sig === gcPvLast && !gcPvAnim) return;
  gcPvLast = sig;
  gcPv.rev++;
  const anim = gcPvAnim ? { from: gcPvAnim.from, to: gcPvAnim.to, n: gcPv.rev } : null;
  gcPvAnim = null;
  writeCityPatch(gcPv.key, { ...(gcPv.rev === 1 && gcPv.host ? { fxs: JSON.stringify(gcPv.fxs || {}) } : {}), st: gcD.over ? 'end' : 'play', host: gcPv.host ? gcPv.me : gcPv.opp, guest: gcPv.host ? gcPv.opp : gcPv.me, mid: gcPv.mid, rev: gcPv.rev, by: gcPv.me, s: JSON.stringify(s), anim, t: Date.now() })
    .catch(err => { console.error('Duel en ligne : envoi impossible', err); gcToast('Connexion au duel perdue : action non envoyée.'); });
}

// Fin de mon tour : je pioche pour l'adversaire, je lui passe la main et je publie.
function gcPvPass() {
  const D = gcD;
  if(!D || !gcPv) return;
  D.who = 'e';
  D.turn++;
  D.phase = 'main';
  D.summoned = false;
  gcResetFlags('e');
  if(gcDuelDraw('e', true)) gcLog('À ' + gcPvN('e') + ' de jouer.');
  gcTurnStart('e');
  gcPvPush(true);
  gcPv.auth = false;
  gaSfx('turn');
  gcDuelRender();
}

function gcPvApply(d) {
  if(!gcPv) return;
  if(gcAskId){
    let ra = null;
    try { ra = JSON.parse(d.s); } catch(e){ ra = null; }
    if(ra && ra.ans && ra.ans.id === gcAskId){
      gcPv.rev = d.rev;
      const cb = gcAskCb;
      gcAskCb = null;
      gcAskId = '';
      if(gcD) gcD.ask = null;
      gcDBusy = false;
      if(cb) cb(ra.ans.choice);
      gcDuelRender();
      return;
    }
  }
  if(gcDBusy){ gcPvQueue = d; return; }
  const fresh = !document.getElementById('gd3');
  const go = () => {
    if(!gcPv || gcPv.mid !== d.mid) return;
    let raw = null;
    try { raw = JSON.parse(d.s); } catch(e){ raw = null; }
    if(!raw) return;
    gcPv.rev = d.rev;
    gcPv.wait = false;
    gcPvLast = gcPvSig(raw);
    if(!gcPv.fxs && d.fxs){ try { gcPv.fxs = JSON.parse(d.fxs); } catch(e){ gcPv.fxs = null; } }
    if(gcPv.fxs) gcFxFrozen = gcPv.fxs;
    const nd = gcPvDe(raw, !gcPv.host);
    gcD = nd;
    gcPv.auth = nd.who === 'p' && !nd.over;
    if(nd.over && !gcPv.done){
      gcPv.done = true;
      const st = gcLoad();
      st.pvp = st.pvp || { w: 0, l: 0 };
      if(nd.over === 'p') st.pvp.w++; else st.pvp.l++;
      gcSave();
      window.setTimeout(() => gaSfx(nd.over === 'p' ? 'win' : 'lose'), 300);
    }
    if(fresh){
      gcCloseModal();
      gcDBusy = false;
      gaInfo = null;
      gaOpen();
    } else gcDuelRender();
    if(gcPvQueue){
      const q = gcPvQueue;
      gcPvQueue = null;
      if(q.mid === gcPv.mid && q.rev > gcPv.rev) gcPvApply(q);
    }
  };
  if(!fresh && d.anim && d.anim.n === d.rev && gcD) gcAnimFight('e', d.anim.from, d.anim.to, go);
  else go();
}

// Appelé à chaque synchro de cityPages : défis reçus, réponses, coups de l'adversaire, présence.
function gcPvSync() {
  try {
    if(!gcAllowed()) return;
    if(!gcPvBeatOn){
      gcPvBeatOn = true;
      gcPvBeat();
      window.setInterval(gcPvBeat, 60000);
    }
    const me = gcMe();
    const docs = cityPagesCache;
    Object.keys(docs).forEach(id => {
      if(id.indexOf('gcpvp-') !== 0) return;
      const d = docs[id];
      if(!d || d.by === me || (d.host !== me && d.guest !== me)) return;
      const opp = d.host === me ? d.guest : d.host;
      if(d.st === 'invite' && d.guest === me){
        if(gcPvPrompted === d.mid || Date.now() - (d.t || 0) > 90000 || (gcPv && !gcPv.done)) return;
        gcPvPrompted = d.mid;
        gcPvShowInvite(id, d.mid, opp);
      } else if(d.st === 'cancel' && d.guest === me){
        if(gcPvPrompted === d.mid && document.querySelector('.gc-m-pvp')){ gcCloseModal(); gcToast(gcName(opp) + ' a retiré son défi.'); }
        if(gcPv && gcPv.mid === d.mid && gcPv.wait){ gcPv = null; gcCloseModal(); }
      } else if(d.st === 'accept' && d.host === me){
        if(gcPv && gcPv.mid === d.mid && gcPv.wait) gcPvStartHost(d);
      } else if(d.st === 'refuse' && d.host === me){
        if(gcPv && gcPv.mid === d.mid && gcPv.wait){ gcPv = null; clearTimeout(gcPvWaitTimer); gcCloseModal(); gcToast(gcName(opp) + ' refuse le duel.'); }
      } else if(d.st === 'play' || d.st === 'end'){
        if(gcPv && gcPv.mid === d.mid && d.rev > gcPv.rev) gcPvApply(d);
      }
    });
    const el = document.getElementById('gdPvp');
    if(el) el.innerHTML = gcPvListHtml();
  } catch(e){ console.error('Duel en ligne :', e); }
}

function gcPvBeat() {
  if(!gcAllowed() || document.visibilityState === 'hidden') return;
  const o = {};
  o[gcMe()] = Date.now();
  writeCityPatch('gcpres', o).catch(() => { /* présence non critique */ });
}

function gcPvOnline(u) {
  const p = (cityPagesCache)['gcpres'];
  return !!(p && p[u] && Date.now() - p[u] < 150000);
}

function gcPvListHtml() {
  const me = gcMe();
  const st = gcLoad();
  const pv = st.pvp || { w: 0, l: 0 };
  const others = GC_PLAYERS.filter(u => u !== me);
  return others.map(u => {
    const on = gcPvOnline(u);
    return `<div class="gd-pvp-p${on ? ' on' : ''}"><i></i><b>${esc(gcName(u))}</b><small>${on ? 'en ligne' : 'hors ligne'}</small><button type="button" class="gc-btn" onclick="gcPvInvite('${escAttr(u)}')">⚔ Défier</button></div>`;
  }).join('') + `<small class="gd-hint">Bilan en ligne : <b>${pv.w}</b> victoire${pv.w > 1 ? 's' : ''} · <b>${pv.l}</b> défaite${pv.l > 1 ? 's' : ''}. Ton adversaire reçoit le défi s'il a le site ouvert (connecté à son compte). Chacun joue avec son propre deck.</small>`;
}

function gcPvInvite(opp) {
  const me = gcMe();
  if(!gcAllowed() || opp === me) return;
  if(gcPv && !gcPv.done && !gcPv.wait){ gcToast('Un duel en ligne est déjà en cours.'); return; }
  if(!gcDuelDeck()){ gcToast('Il te faut au moins 15 unités dans ta collection (ou un deck valide) pour jouer.'); return; }
  const key = gcPvKey(me, opp);
  const mid = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  gcPv = { key, mid, me, opp, host: true, rev: 0, auth: true, wait: true, done: false };
  writeCityPatch(key, { st: 'invite', host: me, guest: opp, by: me, mid, t: Date.now(), rev: 0, s: '', anim: null, gdeck: [] })
    .catch(err => { console.error(err); gcToast('Impossible d’envoyer le défi.'); gcPv = null; gcCloseModal(); });
  gcModal(`<div class="gd-pvp-wait"><div class="gc-bn-k">DUEL EN LIGNE</div><h3>Défi envoyé à ${esc(gcName(opp))}</h3><p>En attente de sa réponse… Le défi expire au bout d'une minute et demie.</p><i class="gd-pvp-spin"></i><div class="gc-m-act"><button type="button" class="gc-btn ghost" onclick="gcPvCancel()">Annuler le défi</button></div></div>`, 'gc-m-pvp');
  clearTimeout(gcPvWaitTimer);
  gcPvWaitTimer = window.setTimeout(() => { if(gcPv && gcPv.mid === mid && gcPv.wait){ gcPvCancel(); gcToast(gcName(opp) + ' n’a pas répondu.'); } }, 90000);
}

function gcPvCancel() {
  if(gcPv && gcPv.wait && gcPv.host){
    writeCityPatch(gcPv.key, { st: 'cancel', host: gcPv.me, guest: gcPv.opp, by: gcPv.me, mid: gcPv.mid, t: Date.now() }).catch(() => { /* rien */ });
  }
  clearTimeout(gcPvWaitTimer);
  gcPv = null;
  gcCloseModal();
}

function gcPvShowInvite(key, mid, from) {
  gaSfx('select');
  gcModal(`<div class="gd-pvp-wait"><div class="gc-bn-k">DUEL EN LIGNE</div><h3>${esc(gcName(from))} te défie !</h3><p>Accepte pour entrer dans l'arène avec ton deck.</p><div class="gc-m-act"><button type="button" class="gc-btn ghost" onclick="gcPvRefuse('${escAttr(key)}', '${escAttr(mid)}')">Refuser</button><button type="button" class="gc-btn" onclick="gcPvAccept('${escAttr(key)}', '${escAttr(mid)}', '${escAttr(from)}')">⚔ Accepter</button></div></div>`, 'gc-m-pvp');
}

function gcPvRefuse(key, mid) {
  const d = (cityPagesCache)[key] || {};
  writeCityPatch(key, { st: 'refuse', host: d.host || '', guest: gcMe(), by: gcMe(), mid, t: Date.now() }).catch(() => { /* rien */ });
  gcCloseModal();
}

function gcPvAccept(key, mid, from) {
  const deck = gcDuelDeck();
  if(!deck){ gcToast('Il te faut au moins 15 unités dans ta collection (ou un deck valide) pour jouer.'); gcPvRefuse(key, mid); return; }
  const d = (cityPagesCache)[key];
  if(!d || d.mid !== mid || d.st !== 'invite'){ gcCloseModal(); gcToast('Ce défi n’est plus valable.'); return; }
  gcPv = { key, mid, me: gcMe(), opp: from, host: false, rev: 0, auth: false, wait: true, done: false };
  writeCityPatch(key, { st: 'accept', host: from, guest: gcMe(), by: gcMe(), mid, gdeck: deck.map(u => u.c.id), t: Date.now() })
    .catch(err => { console.error(err); gcToast('Impossible de rejoindre le duel.'); gcPv = null; });
  gcModal(`<div class="gd-pvp-wait"><div class="gc-bn-k">DUEL EN LIGNE</div><h3>Connexion à l'arène…</h3><p>${esc(gcName(from))} prépare le plateau.</p><i class="gd-pvp-spin"></i></div>`, 'gc-m-pvp');
}

// L'hôte construit la partie avec son deck et celui de l'invité, puis ouvre l'arène (le premier rendu publie l'état).
function gcPvStartHost(d) {
  gcFxFrozen = null;
  gcPv.fxs = JSON.parse(JSON.stringify(gcLoad().fx || {}));
  const map = {};
  gcPool(true).forEach(c => { map[c.id] = c; });
  gcPv.cmap = map;
  const mine = gcDuelDeck();
  const theirs = (d.gdeck || []).map((id) => map[id]).filter((c) => c).map(gcUnit);
  clearTimeout(gcPvWaitTimer);
  if(!mine || theirs.length < 15){ gcToast('Impossible de lancer le duel : deck invalide.'); gcPvCancel(); return; }
  const me = gcPv.me;
  const opp = gcPv.opp;
  const first = Math.random() < 0.5 ? 'p' : 'e';
  gcD = {
    turn: 1, who: first, coin: first, phase: 'main', diff: 'normal', lp: { p: 8000, e: 8000 }, lpMax: { p: 8000, e: 8000 },
    story: -1, foe: { name: gcName(opp), img: '' }, reward: 0, storyLine: '', unlocked: '',
    deck: { p: mine, e: theirs }, hand: { p: [], e: [] }, field: { p: [null, null, null, null, null], e: [null, null, null, null, null] },
    spell: { p: [null, null, null, null, null], e: [null, null, null, null, null] }, gy: { p: 0, e: 0 }, gyc: { p: [], e: [] },
    summoned: false, sel: -1, need: 0, trib: [], eqSel: -1, atk: -1, fx: [], log: ['Duel en ligne : ' + gcName(me) + ' contre ' + gcName(opp) + '. Pile ou face : ' + gcName(first === 'p' ? me : opp) + ' commence.'], over: '',
  };
  for(let i = 0; i < 5; i++){ gcDuelDraw('p', true); gcDuelDraw('e', true); }
  gcPv.wait = false;
  gcPv.auth = true;
  gcPv.rev = 0;
  gcPvLast = '';
  gcCloseModal();
  gcDBusy = false;
  gaInfo = null;
  const old = document.getElementById('gd3');
  if(old) old.remove();
  gaOpen();
  // l'état de départ est publié ; si l'invité commence, c'est lui qui fait foi ensuite
  if(first === 'e') gcPv.auth = false;
}

/* ----- Onglet « Modification » : toutes les cartes du gacha (obtenues ou non), pour les modifier ou les supprimer.
   Ouvert à tous les joueurs du gacha ; les changements vont dans les réglages communs (gacha-cfg). ----- */
let gcEditQ = '';
let gcEditK = 'all';

function gcEditGridHtml() {
  const st = gcLoad();
  const hid = st.hidden || {};
  const q = gcNorm(gcEditQ.trim());
  const list = gcPool(true).filter(c => (gcEditK === 'all' || (gcEditK === 'off' ? hid[c.id] : c.kind === gcEditK && !hid[c.id])) && (!q || gcNorm(c.name).indexOf(q) >= 0));
  if(!list.length) return '<p class="gc-empty">Aucune carte ne correspond.</p>';
  return list.map(c => {
    const off = !!hid[c.id];
    const cu = c.id.indexOf('c:') === 0;
    return `<div class="gc-ed-c${off ? ' off' : ''}">${gcCardHtml(c, { count: st.coll[c.id] || 0 })}
      <div class="gc-ed-act">${off
        ? `<button type="button" class="gc-btn ghost" onclick="gcCardUnhide('${escAttr(c.id)}')">↺ Remettre</button>`
        : `<button type="button" class="gc-btn ghost" onclick="gcCustomForm('${escAttr(c.id)}')">✎ Modifier</button><button type="button" class="gc-btn ghost fxb${gcFxOf(c.id) ? ' on' : ''}" title="Type et effet de la carte (magie, piège, effet)" onclick="gcOpenFx('${escAttr(c.id)}')">✨</button><button type="button" class="gc-btn ghost danger" title="Supprimer" onclick="${cu ? 'gcCustomDelete' : 'gcCardRemove'}('${escAttr(c.id)}')">🗑</button>`}</div>
    </div>`;
  }).join('');
}

function gcEditHtml() {
  const st = gcLoad();
  const nOff = Object.keys(st.hidden || {}).filter(k => (st.hidden || {})[k]).length;
  const K = [['all', 'Toutes']].concat(Object.keys(GC_KINDS).map(k => [k, GC_KINDS[k]])).concat([['off', 'Retirées (' + nOff + ')']]);
  return `<section class="gc-edit">
    <div class="gc-edit-head">
      <div><div class="gc-bn-k">MODIFICATION DES CARTES</div><p>Toutes les cartes du gacha, même celles que tu n'as pas encore. Les changements s'appliquent pour tous les joueurs.</p></div>
      <div class="gc-edit-tools"><input type="search" id="gcEditQ" placeholder="Chercher une carte…" value="${escAttr(gcEditQ)}" oninput="gcEditSearch(this.value)">${isAki() ? `<button type="button" class="gc-btn" onclick="gcCustomForm('')">+ Créer une carte</button>` : ''}</div>
    </div>
    <div class="gc-filt">${K.map(k => `<button type="button" class="${gcEditK === k[0] ? 'on' : ''}" onclick="gcEditKind('${k[0]}')">${esc(k[1])}</button>`).join('')}</div>
    <div class="gc-edit-grid" id="gcEditGrid">${gcEditGridHtml()}</div>
  </section>`;
}

function gcEditSearch(v) {
  gcEditQ = v;
  const g = document.getElementById('gcEditGrid');
  if(g) g.innerHTML = gcEditGridHtml();
}

function gcEditKind(k) {
  gcEditK = k;
  gcRenderView();
}

/* ----- Mode léger : pour les ordinateurs modestes. Coupe les flous d'arrière-plan et les animations en boucle,
   abaisse la résolution des effets 3D et des canevas, retire le décor 3D de l'arène et l'intro animée.
   Activé à la main depuis le menu, ou tout seul si le site tourne au ralenti au premier chargement. ----- */
function gLite() {
  return document.documentElement.classList.contains('lite');
}

function liteDpr(max) {
  return gLite() ? 1 : Math.min(max, window.devicePixelRatio || 1);
}

function liteSet(on, save) {
  document.documentElement.classList.toggle('lite', on);
  if(save){ try { localStorage.setItem('oxLite', on ? '1' : '0'); } catch(e){ /* stockage indisponible */ } }
  const l = document.getElementById('liteNavState');
  if(l) l.textContent = on ? 'activé' : 'désactivé';
}

function toggleLite() {
  const on = !gLite();
  liteSet(on, true);
  gcToast(on ? 'Mode léger activé : effets allégés pour les petites configurations.' : 'Mode léger désactivé.');
}

(function liteInit(){
  let v = null;
  try { v = localStorage.getItem('oxLite'); } catch(e){ v = null; }
  if(v === '1'){ liteSet(true, false); return; }
  if(v === '0') return;
  const nav = navigator;
  if((nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || (nav.deviceMemory && nav.deviceMemory <= 2)){ liteSet(true, false); return; }
  // sinon, on mesure la fluidité une fois l'intro passée : sous 28 images par seconde, on allège tout seul
  window.setTimeout(() => {
    if(document.visibilityState !== 'visible') return;
    let n = 0;
    const t0 = performance.now();
    function f() {
      n++;
      if(performance.now() - t0 < 2000){ requestAnimationFrame(f); return; }
      const fps = n * 1000 / (performance.now() - t0);
      let saved = null;
      try { saved = localStorage.getItem('oxLite'); } catch(e){ saved = null; }
      if(fps < 28 && saved === null && document.visibilityState === 'visible' && document.hasFocus() && !gLite()){
        liteSet(true, true);
        gcToast('Le site tournait au ralenti : mode léger activé. Tu peux le couper dans le menu.');
      }
    }
    requestAnimationFrame(f);
  }, 7000);
})();

/* ----- Glisser-déposer dans l'arène (en plus du clic, au choix) : une carte de la main glissée sur le terrain l'invoque
   (ou l'équipe sur l'unité visée), une unité glissée sur une carte adverse l'attaque, sur le côté adverse vide : attaque directe. ----- */
let gaDrag = null;
let gaDragJust = false;

function gaDragDown(e) {
  const D = gcD;
  if(!D || D.over || gcDBusy || D.who !== 'p' || e.button > 0) return;
  const t = e.target;
  if(!t || !t.closest) return;
  if(t.closest('.gd3-choose, .gd3-side, .gd3-top, .gd3-end, .gd3-volp')) return;
  let kind = '';
  let i = -1;
  let img = '';
  const hc = t.closest('.gd3-hc');
  if(hc){
    if(D.phase !== 'main' || D.sel >= 0 || D.eqSel >= 0) return;
    i = parseInt(hc.dataset.i || '-1', 10);
    const u = D.hand.p[i];
    if(!u) return;
    kind = u.k === 'magie' || u.k === 'piege' ? 'spell' : u.eq ? 'eq' : 'unit';
    img = u.c.img || '';
  } else {
    const z = t.closest('.gd3-z');
    if(!z || z.dataset.s !== 'p' || z.dataset.r !== 'm' || D.phase !== 'battle') return;
    i = parseInt(z.dataset.i || '-1', 10);
    const s = D.field.p[i];
    if(!s || s.pos !== 'a' || s.attacked) return;
    kind = 'atk';
    img = s.u.c.img || '';
  }
  gaDrag = { kind, i, img, x0: e.clientX, y0: e.clientY, on: false, ghost: null, id: e.pointerId };
  window.addEventListener('pointermove', gaDragMove);
  window.addEventListener('pointerup', gaDragUp);
  window.addEventListener('pointercancel', gaDragEnd);
}

function gaDragTargets(on) {
  const D = gcD;
  document.querySelectorAll('.gd3-drop').forEach(el => el.classList.remove('gd3-drop'));
  const ar = document.querySelector('.gd3-arena');
  if(ar) ar.classList.toggle('dragging', on);
  if(!on || !D || !gaDrag) return;
  const mark = (sel) => document.querySelectorAll(sel).forEach(el => el.classList.add('gd3-drop'));
  if(gaDrag.kind === 'unit') mark('.gd3-z.p[data-r="m"]');
  else if(gaDrag.kind === 'spell') mark('.gd3-z.p');
  else if(gaDrag.kind === 'eq') D.field.p.forEach((s, k) => { if(s) mark(`.gd3-z.p[data-r="m"][data-i="${k}"]`); });
  else if(gcCount('e')) D.field.e.forEach((s, k) => { if(s) mark(`.gd3-z.e[data-r="m"][data-i="${k}"]`); });
  else mark('.gd3-z.e[data-r="m"], .gd3-lp.e');
}

function gaDragMove(e) {
  const g = gaDrag;
  if(!g || e.pointerId !== g.id) return;
  if(!g.on){
    if(Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 10) return;
    g.on = true;
    const el = document.createElement('div');
    el.className = 'gd3-ghost ' + g.kind;
    if(g.img) el.style.backgroundImage = `url('${g.img.replace(/'/g, '%27')}')`;
    document.body.appendChild(el);
    g.ghost = el;
    gaDragTargets(true);
    gaSfx('select');
  }
  g.ghost.style.left = e.clientX + 'px';
  g.ghost.style.top = e.clientY + 'px';
  const over = gaDragHit(e.clientX, e.clientY);
  document.querySelectorAll('.gd3-drop.hot').forEach(el => el.classList.remove('hot'));
  if(over && over.classList.contains('gd3-drop')) over.classList.add('hot');
}

// Élément visé sous le pointeur : un emplacement du plateau, ou le panneau de points de vie adverse.
function gaDragHit(x, y) {
  const g = gaDrag;
  if(g && g.ghost) g.ghost.style.display = 'none';
  const el = document.elementFromPoint(x, y);
  if(g && g.ghost) g.ghost.style.display = '';
  if(!el || !el.closest) return null;
  return el.closest('.gd3-z, .gd3-lp.e');
}

function gaDragUp(e) {
  const g = gaDrag;
  if(!g || e.pointerId !== g.id) return;
  const hit = g.on ? gaDragHit(e.clientX, e.clientY) : null;
  const was = g.on;
  gaDragEnd();
  if(!was) return;
  gaDragJust = true;
  window.setTimeout(() => { gaDragJust = false; }, 0);
  const D = gcD;
  if(!D || D.over || gcDBusy || D.who !== 'p' || !hit) return;
  const side = hit.classList.contains('gd3-lp') ? 'e' : hit.dataset.s;
  const row = hit.dataset.r;
  const k = parseInt(hit.dataset.i || '-1', 10);
  if(g.kind === 'spell' && side === 'p'){
    gcDuelHand(g.i);
  } else if(g.kind === 'unit' && side === 'p' && row === 'm'){
    gcDuelHand(g.i);
  } else if(g.kind === 'eq' && side === 'p' && row === 'm' && D.field.p[k]){
    gcDuelHand(g.i);
    if(gcD && gcD.eqSel === g.i) gcDuelSlot('p', k);
  } else if(g.kind === 'atk' && side === 'e'){
    if(D.phase !== 'battle') return;
    if(gcCount('e')){
      if(row !== 'm' || !D.field.e[k]) return;
      D.atk = g.i;
      gcDuelSlot('e', k);
    } else {
      D.atk = g.i;
      gcDuelDirect();
    }
  }
}

function gaDragEnd() {
  const g = gaDrag;
  gaDrag = null;
  window.removeEventListener('pointermove', gaDragMove);
  window.removeEventListener('pointerup', gaDragUp);
  window.removeEventListener('pointercancel', gaDragEnd);
  if(g && g.ghost) g.ghost.remove();
  document.querySelectorAll('.gd3-drop.hot').forEach(el => el.classList.remove('hot'));
  gaDragTargets(false);
}

/* ----- Onglet « Joueurs » : la fiche de chaque joueur du gacha (invocations, collection, raretés obtenues,
   derniers tirages, duels contre l'IA et en ligne, mode Histoire), lue dans sa sauvegarde. ----- */
function gcPlayerStats(u) {
  const d = u === gcMe() ? gcLoad() : gcDocState(u);
  if(!d) return null;
  const pool = gcPool(true);
  const map = {};
  pool.forEach(c => { map[c.id] = c; });
  const coll = d.coll || {};
  const by = { o: 0, '5': 0, '4': 0, '3': 0 };
  const uniq = { o: 0, '5': 0, '4': 0, '3': 0 };
  let copies = 0;
  let unique = 0;
  const ox = [];
  Object.keys(coll).forEach(id => {
    const n = coll[id] || 0;
    const c = map[id];
    if(!n || !c) return;
    copies += n;
    unique++;
    by[c.r] = (by[c.r] || 0) + n;
    uniq[c.r] = (uniq[c.r] || 0) + 1;
    if(c.r === 'o') ox.push(c);
  });
  const hist = (d.hist || []).slice(0, 8).map((h) => { const p = h.split('|'); return { c: map[p[0]], r: p[1], t: Number(p[2]) || 0 }; }).filter((x) => x.c);
  const oxPulls = (d.hist || []).filter((h) => h.split('|')[1] === 'o').length;
  const duel = d.duel || { w: 0, l: 0 };
  const pvp = d.pvp || { w: 0, l: 0 };
  const cleared = d.story && d.story.cleared ? Object.keys(d.story.cleared).filter(k => d.story.cleared[k]).length : 0;
  return { total: d.total || 0, cur: d.cur || 0, copies, unique, poolN: pool.filter(c => !c.nopull).length, by, uniq, ox, hist, oxPulls, duel, pvp, cleared, chapters: gcStoryChapters().length, pO: d.pO || 0 };
}

function gcPlayersHtml() {
  const me = gcMe();
  const order = [me].concat(GC_PLAYERS.filter(u => u !== me));
  return `<section class="gc-players">
    <div class="gc-bn-k">JOUEURS DU PORTAIL</div>
    <div class="gc-pl-grid">${order.map(u => gcPlayerCardHtml(u, u === me)).join('')}</div>
  </section>`;
}

function gcPlayerCardHtml(u, mine) {
  const S = gcPlayerStats(u);
  const on = mine || gcPvOnline(u);
  const head = `<div class="gc-pl-head"><i class="gc-pl-av">${esc(gcName(u).charAt(0))}</i><div><b>${esc(gcName(u))}</b><small class="${on ? 'on' : ''}">${mine ? 'C\u2019EST TOI' : on ? 'EN LIGNE' : 'HORS LIGNE'}</small></div>${!mine ? `<button type="button" class="gc-btn ghost" onclick="gcPvInvite('${escAttr(u)}')">⚔ Défier</button>` : ''}</div>`;
  if(!S) return `<article class="gc-pl${mine ? ' me' : ''}">${head}<p class="gc-empty">Pas encore entré dans le portail.</p></article>`;
  const pct = S.poolN ? Math.min(100, Math.round(S.unique / S.poolN * 100)) : 0;
  const ratio = (w, l) => w + l ? Math.round(w / (w + l) * 100) + ' %' : '—';
  const R = [['o', 'OXIRIEN'], ['5', '★★★★★'], ['4', '★★★★'], ['3', '★★★']];
  const luck = S.oxPulls && S.total ? 'environ 1 Oxirien tous les ' + Math.round(Math.min(S.total, 150) / S.oxPulls) + ' tirages (150 derniers)' : '';
  return `<article class="gc-pl${mine ? ' me' : ''}">
    ${head}
    <div class="gc-pl-big">
      <div><b>${gcFmt(S.total)}</b><span>invocations</span></div>
      <div><b>${gcFmt(S.copies)}</b><span>cartes obtenues</span></div>
      <div><b>${gcFmt(S.cur)}</b><span>cristaux</span></div>
    </div>
    <div class="gc-pl-coll"><div class="gc-pl-row"><span>Collection</span><b>${S.unique} / ${S.poolN} <small>(${pct} %)</small></b></div><i style="--p:${pct}%"></i></div>
    <div class="gc-pl-rar">${R.map(r => `<div class="r-${r[0]}"><em>${r[1]}</em><b>${S.by[r[0]] || 0}</b><small>${S.uniq[r[0]] || 0} différente${(S.uniq[r[0]] || 0) > 1 ? 's' : ''}</small></div>`).join('')}</div>
    ${S.ox.length ? `<div class="gc-pl-sec"><span>Oxiriens obtenus</span><div class="gc-pl-ox">${S.ox.map((c) => `<button type="button" onclick="gcOpenCard('${escAttr(c.id)}')" title="${escAttr(c.name)}">${c.img ? `<i style="background-image:url('${escAttr(c.img)}')"></i>` : `<i class="ph">${esc(gcInitials(c.name))}</i>`}<b>${esc(c.name)}</b></button>`).join('')}</div>${luck ? `<small class="gc-pl-luck">${luck}</small>` : ''}</div>` : ''}
    ${S.hist.length ? `<div class="gc-pl-sec"><span>Derniers tirages</span><div class="gc-pl-hist">${S.hist.map((h) => `<button type="button" class="r-${h.r}" onclick="gcOpenCard('${escAttr(h.c.id)}')" title="${escAttr(h.c.name)}">${h.c.img ? `<i style="background-image:url('${escAttr(h.c.img)}')"></i>` : `<i class="ph">${esc(gcInitials(h.c.name))}</i>`}</button>`).join('')}</div></div>` : ''}
    <div class="gc-pl-duels">
      <div><span>Duels contre l'IA</span><b>${S.duel.w} V · ${S.duel.l} D</b><small>${ratio(S.duel.w, S.duel.l)} de victoires</small></div>
      <div><span>Duels en ligne</span><b>${S.pvp.w} V · ${S.pvp.l} D</b><small>${ratio(S.pvp.w, S.pvp.l)} de victoires</small></div>
      <div><span>Mode Histoire</span><b>${S.cleared} / ${S.chapters}</b><small>chapitres gagnés</small></div>
    </div>
    <div class="gc-pl-pity"><span>Pity Oxirien</span><b>${80 - S.pO}</b><small>tirages avant l'Oxirien garanti</small></div>
  </article>`;
}

// Bandeau d'effet : la carte qui s'active, son type (effet, magie, piège) et son texte.
function gaEfx(f, n) {
  window.setTimeout(() => {
    const l = document.getElementById('gaCut');
    if(!l) return;
    const e = document.createElement('div');
    e.className = 'gd3-efx t-' + (f.t || 'unit') + ' ' + f.side;
    const lab = f.t === 'magie' ? 'MAGIE ACTIVÉE' : f.t === 'piege' ? 'PIÈGE ACTIVÉ' : f.t === 'reveal' ? 'CARTE RÉVÉLÉE' : f.t === 'hand' ? 'AJOUTÉE À LA MAIN' : 'EFFET';
    const card = f.cid ? gcCardById(f.cid) : null;
    if(card) e.classList.add('big');
    e.innerHTML = `${card ? `<div class="gd3-efx-card">${gcCardHtml(card, {})}</div>` : f.img ? `<i style="background-image:url('${escAttr(f.img)}')"></i>` : '<i class="ph"></i>'}<div><em>${f.side === 'e' ? (gcPv ? esc(gcPvN('e').toUpperCase()) : 'L’ADVERSAIRE') + ' · ' : ''}${lab}</em><b>${esc(f.name || '')}</b><p>${esc(f.txt || '')}</p></div>`;
    l.appendChild(e);
    gaSfx(f.t === 'piege' ? 'hit' : 'equip');
    if(gaEnvCtl) gaEnvCtl.pulse(f.t === 'piege' ? '#ff4fa3' : f.t === 'magie' ? '#3fa9ff' : '#6fe7ff', 0.7);
    window.setTimeout(() => e.remove(), card ? 3200 : 2300);
  }, n * (900));
}

/* ----- Effets de cartes : unités à effet, cartes Magie et cartes Piège, montés depuis l'onglet « Modification ».
   Un effet = quand (déclencheur) + quoi (action) + sur qui (cible) + valeur, plus un texte libre facultatif.
   Les cibles sont choisies automatiquement (la plus forte, la plus faible, au hasard…) et les pièges se déclenchent tout
   seuls : rien n'attend la réponse de l'autre joueur, ce qui marche aussi contre l'IA et en duel en ligne. ----- */
const GC_CTYPES = [['auto', 'Automatique (unité, ou équipement pour les armes, artefacts et objets)'], ['unit', 'Unité'], ['equip', 'Magie d’équipement'], ['magie', 'Magie normale (effet immédiat)'], ['magiec', 'Magie continue (reste sur le terrain)'], ['piege', 'Piège (posé face cachée)']];
const GC_FX_WHEN = {
  unit: [['', 'Aucun effet'], ['summon', 'À son invocation (ou quand elle est retournée)'], ['destroyed', 'Quand elle est détruite'], ['attack', 'Quand elle attaque'], ['turn', 'Au début de chacun de tes tours'], ['cont', 'En continu, tant qu’elle est sur le terrain']],
  magie: [['play', 'Quand tu la joues']],
  magiec: [['cont', 'En continu : bonus ou malus tant qu’elle est sur le terrain'], ['turn', 'Au début de chacun de tes tours']],
  piege: [['oppattack', 'Quand l’adversaire attaque'], ['oppdirect', 'Quand l’adversaire attaque directement'], ['oppsummon', 'Quand l’adversaire invoque une unité'], ['oppspell', 'Quand l’adversaire active une magie']],
};
const GC_FX_DO = [['dmg', 'Infliger des dégâts à l’adversaire'], ['heal', 'Te soigner'], ['draw', 'Piocher des cartes'], ['destroy', 'Détruire une unité adverse'], ['destroyall', 'Détruire toutes les unités adverses'], ['nuke', 'Détruire toutes les unités sur le terrain (les tiennes aussi)'], ['peace', 'Empêcher toute attaque pendant X tours'], ['bounce', 'Renvoyer une unité adverse dans la main'], ['buff', 'Augmenter l’ATK de tes unités'], ['debuff', 'Baisser l’ATK des unités adverses'], ['negate', 'Annuler l’attaque ou la magie adverse (piège)'], ['revive', 'Reprendre la meilleure unité de ton cimetière'], ['search', 'Chercher une carte précise dans ton deck'], ['special', 'Invoquer spécialement une unité normale depuis ta main'], ['prep', 'Soutien oxirien : chercher une unité ou une magie (1 fois par tour)'], ['tribut', 'Soutien oxirien : sacrifice qui compte double'], ['ancients', 'Soutien oxirien : reprendre un Oxirien du cimetière, puis défausser'], ['ritual', 'Soutien oxirien : un Oxirien ne demande que 2 sacrifices ce tour'], ['altar', 'Invoquer spécialement depuis le deck une unité en défense'], ['isolde', 'Magie continue : un monstre de la main compte comme sacrifice pour une carte (1 fois par tour)'], ['aelys', 'Sacrifier 2 ou 3 monstres : chercher une carte (invoquée tout de suite si 3)'], ['edne', 'Envoyer un monstre de la main : la carte visée demande 1 sacrifice de moins, et un monstre adverse peut servir de sacrifice']];
const GC_FX_WHO = [['strong', 'la plus forte'], ['weak', 'la plus faible'], ['rand', 'au hasard'], ['attacker', 'l’unité qui attaque (piège)'], ['summoned', 'l’unité qui vient d’être invoquée (piège)'], ['self', 'cette unité'], ['mine', 'toutes tes unités'], ['all', 'toutes les unités adverses']];

function gcFxCardName(id) {
  const c = id ? gcPool(true).find(x => x.id === id) : null;
  return c ? c.name : '?';
}

// Unités normales (sans effet) de la main, du niveau voulu ou moins, pour une invocation spéciale.
function gcSpList(side, f) {
  const D = gcD;
  const max = Number(f && f.v) || 4;
  const out = [];
  D.hand[side].forEach((u, i) => {
    const ef = gcFxOf(u.c.id);
    if((u.k || 'unit') === 'unit' && !u.eq && u.lv <= max && !(ef && ef.what)) out.push(i);
  });
  return out;
}

// Invocation spéciale : en attaque, face visible ; ne compte pas comme l'invocation normale du tour.
function gcSpecial(side, hi) {
  const D = gcD;
  const u = D.hand[side][hi];
  const slot = gcFree(side);
  if(!u || slot < 0) return;
  D.hand[side].splice(hi, 1);
  D.field[side][slot] = { u, pos: 'a', sT: D.turn, attacked: false, changed: false, down: false };
  D.fx.push({ k: 'in', side, i: slot });
  gcLog((gcPv ? gcPvN(side) + ' invoque spécialement ' : side === 'p' ? 'Tu invoques spécialement ' : 'L’adversaire invoque spécialement ') + u.c.name + ' en attaque.');
  gcTrapCheck(side === 'p' ? 'e' : 'p', ['oppsummon'], { summoned: { side, i: slot } });
}

function gcDuelSpecial(hi) {
  const D = gcD;
  if(!D || !D.spPick) return;
  const ok = gcSpList('p', { v: D.spPick.lv }).indexOf(hi) >= 0;
  D.spPick = null;
  if(ok) gcSpecial('p', hi);
  gcDuelRender();
}

// Pendant un duel, on lit les effets figés au début de la partie (les modifications ne valent que pour les duels suivants).
let gcFxFrozen = null;

function gcFxOf(id) {
  if(gcFxFrozen) return gcFxFrozen[id] || GC_BUILTIN_FX[id] || null;
  const st = gcLoad();
  return st.fx && st.fx[id] ? st.fx[id] : (GC_BUILTIN_FX[id] || null);
}

function gcCType(c) {
  const f = gcFxOf(c.id);
  if(f && f.type === 'magiec') return 'magie';
  if(f && f.type && f.type !== 'auto') return f.type;
  return c.kind === 'arme' || c.kind === 'artefact' || c.kind === 'objet' ? 'equip' : 'unit';
}

function gcIsSupport(c) {
  return gcCType(c) !== 'unit';
}

function gcFxLabel(list, k) {
  const x = list.find((e) => e[0] === k);
  return x ? x[1] : '';
}

// Texte d'effet généré à partir des menus (ou le texte libre s'il y en a un).
function gcFxText(f) {
  if(!f || !f.what) return '';
  if(f.txt) return f.txt;
  const v = Number(f.v) || 0;
  const W = { summon: 'À son invocation', destroyed: 'Quand elle est détruite', attack: 'Quand elle attaque', turn: 'Au début de chacun de tes tours', cont: 'Tant qu’elle est sur le terrain', play: 'Effet', oppattack: 'Quand l’adversaire attaque', oppdirect: 'Quand l’adversaire attaque directement', oppsummon: 'Quand l’adversaire invoque une unité', oppspell: 'Quand l’adversaire active une magie' };
  const who = f.who || 'strong';
  const tg = who === 'attacker' ? 'l’unité qui attaque' : who === 'summoned' ? 'l’unité invoquée' : who === 'weak' ? 'l’unité adverse la plus faible' : who === 'rand' ? 'une unité adverse au hasard' : who === 'all' ? 'toutes les unités adverses' : 'l’unité adverse la plus forte';
  const mine = who === 'self' ? 'cette unité gagne' : who === 'mine' ? (f.when === 'cont' && f.type !== 'magiec' ? 'tes autres unités gagnent' : 'toutes tes unités gagnent') : 'ta meilleure unité gagne';
  const D = {
    dmg: `inflige ${v || 500} dégâts à l’adversaire`,
    heal: `tu regagnes ${v || 500} LP`,
    draw: `pioche ${v || 1} carte${(v || 1) > 1 ? 's' : ''}`,
    destroy: `détruit ${tg}`,
    destroyall: 'détruit toutes les unités adverses',
    nuke: 'détruit toutes les cartes du terrain (unités, magies et pièges posés), les tiennes comprises',
    peace: `aucun joueur ne peut attaquer pendant ${v || 2} tour${(v || 2) > 1 ? 's' : ''}`,
    bounce: `renvoie ${tg} dans la main de son propriétaire`,
    buff: `${mine} ${v || 300} ATK`,
    debuff: `${who === 'all' ? 'toutes les unités adverses perdent' : tg + ' perd'} ${v || 300} ATK`,
    negate: f.when === 'oppspell' ? 'annule cette magie et la détruit' : 'annule l’attaque',
    revive: 'reprends en main la meilleure unité de ton cimetière',
    search: `ajoute « ${gcFxCardName(f.card)} » de ton deck à ta main, puis mélange ton deck`,
    isolde: `magie continue — une fois par tour, envoie un monstre de ta main au cimetière : il compte comme un sacrifice pour l’invocation de « ${gcFxCardName(gcFxTarget(f))} ». Si cette carte va au cimetière, pioche une carte`,
    aelys: `sacrifie deux monstres que tu contrôles : ajoute « ${gcFxCardName(gcFxTarget(f))} » de ton deck à ta main. Si tu en as sacrifié trois, invoque-la immédiatement`,
    edne: `envoie un monstre de ta main au cimetière et révèle « ${gcFxCardName(gcFxTarget(f))} » : ce tour, son invocation ne demande que 2 sacrifices au lieu de 3, et un monstre adverse peut servir de sacrifice`,
    prep: 'révèle un monstre oxirien de ta main : ajoute à ta main une unité ou une magie de ton deck (une seule fois par tour)',
    tribut: 'sacrifie une de tes unités : pour l’invocation d’un monstre oxirien ce tour, ce sacrifice compte double',
    ancients: 'ajoute un monstre oxirien de ton cimetière à ta main, puis défausse une carte',
    ritual: 'ce tour, un monstre oxirien ne demande que 2 sacrifices',
    altar: `invoque spécialement depuis ton deck une unité de niveau ${v || 4} ou moins en défense ; elle ne peut pas attaquer ce tour`,
    special: `invoque spécialement depuis ta main une unité normale (sans effet) de niveau ${v || 4} ou moins — tu peux encore faire ton invocation normale`,
  };
  return (W[f.when] || 'Effet') + ' : ' + (D[f.what] || '') + '.';
}

// Choix automatique d'une cible sur un côté du terrain.
function gcFxPick(sd, who, ctx) {
  const D = gcD;
  if(who === 'attacker' && ctx.attacker && ctx.attacker.side === sd) return D.field[sd][ctx.attacker.i] && !gcImmune(sd, ctx.attacker.i, ctx.src) ? ctx.attacker.i : -1;
  if(who === 'summoned' && ctx.summoned && ctx.summoned.side === sd) return D.field[sd][ctx.summoned.i] && !gcImmune(sd, ctx.summoned.i, ctx.src) ? ctx.summoned.i : -1;
  if(who === 'self' && ctx.self && ctx.self.side === sd) return D.field[sd][ctx.self.i] ? ctx.self.i : -1;
  const list = D.field[sd].map((s, i) => s && !gcImmune(sd, i, ctx.src) ? { s, i } : null).filter((x) => x);
  if(!list.length) return -1;
  const val = (x) => x.s.pos === 'a' ? gcAtk(sd, x.s) : gcDef(sd, x.s);
  if(who === 'weak') return list.sort((a, b) => val(a) - val(b))[0].i;
  if(who === 'rand') return list[Math.floor(Math.random() * list.length)].i;
  return list.sort((a, b) => val(b) - val(a))[0].i;
}

// Une carte qui quitte le terrain pour la main (ses équipements partent au cimetière).
function gcBounce(sd, i) {
  const D = gcD;
  const s = D.field[sd][i];
  if(!s) return;
  D.field[sd][i] = null;
  D.spell[sd].forEach((e, k) => { if(e && !e.set && e.host === s.u.uid){ D.spell[sd][k] = null; D.gy[sd]++; D.gyc[sd].push(e.u); } });
  D.hand[sd].push(s.u);
  D.fx.push({ k: 'bounce', side: sd, i });
}

// Peut-on jouer cette magie maintenant (une cible existe) ?
function gcFxCanPlay(side, f) {
  const D = gcD;
  if(!f || !f.what) return false;
  if(f.type === 'magiec') return gcFreeS(side) >= 0;
  const os = side === 'p' ? 'e' : 'p';
  if(['destroy', 'destroyall', 'bounce', 'debuff'].indexOf(f.what) >= 0) return gcCount(os) > 0;
  if(f.what === 'nuke') return gcCount(os) + gcCount(side) > 0;
  if(f.what === 'buff') return gcCount(side) > 0;
  if(f.what === 'revive') return (D.gyc[side] || []).some((u) => u.k === 'unit');
  if(['prep', 'tribut', 'ancients', 'ritual', 'altar'].indexOf(f.what) >= 0) return gcFxDivineCan(side, f);
  if(['isolde', 'aelys', 'edne'].indexOf(f.what) >= 0) return gcFxCharCan(side, f);
  if(f.what === 'search') return !!f.card && D.deck[side].some((u) => u.c.id === f.card);
  if(f.what === 'special') return gcFree(side) >= 0 && gcSpList(side, f).length > 0;
  if(f.what === 'negate') return false;
  return true;
}

// Applique un effet. Retourne { negated } si une attaque est annulée.
function gcFxRun(side, c, f, ctx) {
  const D = gcD;
  const res = {};
  if(!D || D.over || !f || !f.what) return res;
  if(gcDecreeActive(side)){ gcLog('L’effet de ' + c.name + ' est annulé (Décret de l’immortelle).'); return res; }
  const os = side === 'p' ? 'e' : 'p';
  const v = Math.max(0, Number(f.v) || 0);
  const who = f.who || 'strong';
  ctx = { ...ctx, src: side };
  D.fx.push({ k: 'efx', side, name: c.name, cid: c.id, img: c.img && String(c.img).indexOf('data:') === 0 ? '' : c.img, txt: gcFxText(f), t: ctx.type || 'unit' });
  gcLog('✦ ' + c.name + ' — ' + gcFxText(f));
  if(f.what === 'dmg') gcDmg(os, v || 500);
  else if(f.what === 'heal'){
    const n = v || 500;
    D.lp[side] = Math.min(99999, D.lp[side] + n);
    D.fx.push({ k: 'lp', side, txt: '+' + n });
  } else if(f.what === 'draw'){
    for(let n = 0; n < Math.max(1, Math.min(5, v || 1)); n++){ if(!D.deck[side].length) break; D.hand[side].push(D.deck[side].pop()); }
  } else if(f.what === 'destroy'){
    const t = gcFxPick(os, who, ctx);
    if(t >= 0) gcKill(os, t);
  } else if(f.what === 'destroyall'){
    D.field[os].forEach((s, i) => { if(s && !gcImmune(os, i, side)) gcKill(os, i); });
  } else if(f.what === 'nuke'){
    D.field[os].forEach((s, i) => { if(s && !gcImmune(os, i, side)) gcKill(os, i); });
    D.field[side].forEach((s, i) => { if(s) gcKill(side, i); });
    [os, side].forEach(sd => D.spell[sd].forEach((e, k) => {
      if(!e) return;
      D.spell[sd][k] = null;
      D.gy[sd]++;
      D.gyc[sd].push(e.u);
      D.fx.push({ k: 'die', side: sd, row: 's', i: k, img: '' });
      gcSpellGone(sd, e);
      gcWeaveMark(sd);
    }));
  } else if(f.what === 'peace'){
    // la trêve couvre X tours de chaque joueur (le tour en cours compris)
    D.peace = Math.max(D.peace || 0, D.turn + 2 * Math.max(1, Math.min(5, v || 2)));
  } else if(f.what === 'bounce'){
    const t = gcFxPick(os, who, ctx);
    if(t >= 0) gcBounce(os, t);
  } else if(f.what === 'buff'){
    const n = v || 300;
    const tg = who === 'mine' ? D.field[side].map((s, i) => s ? i : -1).filter((i) => i >= 0) : [who === 'self' && ctx.self ? ctx.self.i : gcFxPick(side, 'strong', ctx)];
    tg.forEach((i) => { const s = D.field[side][i]; if(s) s.ba = (s.ba || 0) + n; });
  } else if(f.what === 'debuff'){
    const n = v || 300;
    const tg = who === 'all' ? D.field[os].map((s, i) => s && !gcImmune(os, i, side) ? i : -1).filter((i) => i >= 0) : [gcFxPick(os, who, ctx)];
    tg.forEach((i) => { const s = i >= 0 ? D.field[os][i] : null; if(s) s.ba = (s.ba || 0) - n; });
  } else if(f.what === 'negate'){
    // une attaque d'un monstre divin ne peut pas être annulée par l'adversaire
    if(!(ctx.attacker && gcImmune(ctx.attacker.side, ctx.attacker.i, side))) res.negated = true;
    else gcLog('Le monstre divin ignore l’effet.');
  } else if(['prep', 'tribut', 'ancients', 'ritual', 'altar'].indexOf(f.what) >= 0){
    gcFxDivine(side, f);
  } else if(f.what === 'aelys' || f.what === 'edne'){
    gcFxChar(side, f);
  } else if(f.what === 'search'){
    const k = D.deck[side].findIndex((u) => u.c.id === f.card);
    if(k >= 0){
      const u = D.deck[side].splice(k, 1)[0];
      D.hand[side].push(u);
      gcShuffle(D.deck[side]);
      gcLog((gcPv ? gcPvN(side) + ' ajoute ' : side === 'p' ? 'Tu ajoutes ' : 'L’adversaire ajoute ') + u.c.name + (side === 'p' && !gcPv ? ' à ta main, puis mélanges ton deck.' : ' à sa main, puis mélange son deck.'));
      gaSfx('shuffle');
    }
  } else if(f.what === 'special'){
    const L = gcSpList(side, f);
    if(L.length && gcFree(side) >= 0){
      // le joueur choisit l'unité (s'il y en a plusieurs) ; l'IA prend la plus forte
      if(side === 'p' && L.length > 1) D.spPick = { lv: Number(f.v) || 4 };
      else gcSpecial(side, L.sort((a, b) => D.hand[side][b].atk - D.hand[side][a].atk)[0]);
    }
  } else if(f.what === 'revive'){
    const g = D.gyc[side] || [];
    let best = -1;
    g.forEach((u, k) => { if(u.k === 'unit' && (best < 0 || u.atk > g[best].atk)) best = k; });
    if(best >= 0){ D.hand[side].push(g.splice(best, 1)[0]); D.gy[side] = Math.max(0, D.gy[side] - 1); }
  }
  return res;
}

// Effet d'une unité sur le terrain pour un déclencheur donné.
function gcFxUnit(side, i, when) {
  const s = gcD && gcD.field[side][i];
  if(!s || s.down) return {};
  const f = gcFxOf(s.u.c.id);
  if(!f || f.when !== when || gcCType(s.u.c) !== 'unit') return {};
  if(gcRoyaume(side)){ gcLog('L’effet de ' + s.u.c.name + ' est étouffé par le Royaume de l’éternité.'); return {}; }
  return gcFxRun(side, s.u.c, f, { self: { side, i }, type: 'unit' });
}

// Pièges posés par « owner » qui répondent à un événement : le premier qui correspond se déclenche.
function gcTrapCheck(owner, whens, ctx) {
  const D = gcD;
  if(!D || D.over || gcDecreeActive(owner)) return {};
  for(let k = 0; k < 5; k++){
    const e = D.spell[owner][k];
    if(!e || !e.set) continue;
    const f = gcFxOf(e.u.c.id);
    if(!f || whens.indexOf(f.when) < 0) continue;
    D.spell[owner][k] = null;
    D.gy[owner]++;
    D.gyc[owner].push(e.u);
    D.fx.push({ k: 'die', side: owner, row: 's', i: k, img: '' });
    return gcFxRun(owner, e.u.c, f, { ...ctx, type: 'piege' });
  }
  return {};
}

// Début de tour : effets « au début de chacun de tes tours ».
function gcTurnStart(side) {
  if(!gcD) return;
  gcD.field[side].forEach((s, i) => { if(s) gcFxUnit(side, i, 'turn'); });
  gcD.spell[side].forEach((e) => {
    if(!e || !e.cont) return;
    const f = gcFxOf(e.u.c.id);
    if(f && f.type === 'magiec' && f.when === 'turn' && f.what) gcFxRun(side, e.u.c, f, { type: 'magie' });
  });
}

// Bonus d'ATK/DEF venant des effets continus des autres unités face visible.
function gcAura(side, s) {
  const D = gcD;
  let a = 0;
  const os = side === 'p' ? 'e' : 'p';
  D.field[side].forEach((x) => { if(x && x !== s && !x.down){ const f = gcFxOf(x.u.c.id); if(f && f.when === 'cont' && f.what === 'buff' && (f.who || 'mine') === 'mine') a += Number(f.v) || 300; } });
  if(!(gcIsDivineU(s.u) && !s.down)) D.field[os].forEach((x) => { if(x && !x.down){ const f = gcFxOf(x.u.c.id); if(f && f.when === 'cont' && f.what === 'debuff') a -= Number(f.v) || 300; } });
  // magies continues posées : bonus pour mes unités, malus pour celles d'en face (sauf monstre divin)
  D.spell[side].forEach((e) => { if(e && e.cont){ const f = gcFxOf(e.u.c.id); if(f && f.type === 'magiec' && f.when === 'cont' && f.what === 'buff') a += Number(f.v) || 300; } });
  if(!(gcIsDivineU(s.u) && !s.down)) D.spell[os].forEach((e) => { if(e && e.cont){ const f = gcFxOf(e.u.c.id); if(f && f.type === 'magiec' && f.when === 'cont' && f.what === 'debuff') a -= Number(f.v) || 300; } });
  if(!(gcIsDivineU(s.u) && !s.down) && gcIsoldeOn(os)) a -= 500;
  return a;
}

// Jouer une magie depuis la main : effet immédiat, puis cimetière.
function gcPlayMagie(side, hi) {
  const D = gcD;
  const u = D.hand[side][hi];
  if(!u) return false;
  const f = gcFxOf(u.c.id);
  if(!gcFxCanPlay(side, f)){
    if(side === 'p') gcToast(f && f.what ? 'Pas de cible possible pour cette magie maintenant.' : 'Cette magie n’a pas encore d’effet (onglet Modification).');
    return false;
  }
  if(f.what === 'isolde' || f.type === 'magiec'){
    const k = gcFreeS(side);
    D.hand[side].splice(hi, 1);
    gcLog((gcPv ? gcPvN(side) + ' active ' : side === 'p' ? 'Tu actives ' : 'L’adversaire active ') + 'la magie continue ' + u.c.name + '.');
    const tr0 = gcTrapCheck(side === 'p' ? 'e' : 'p', ['oppspell'], { spell: true });
    if(D.over) return true;
    if(tr0.negated){
      D.gy[side]++;
      D.gyc[side].push(u);
      gcLog('La magie ' + u.c.name + ' est annulée et détruite.');
      gcSpellGone(side, { u });
      return true;
    }
    D.spell[side][k] = { u, host: 0, cont: true };
    D.fx.push({ k: 'efx', side, name: u.c.name, img: u.c.img && String(u.c.img).indexOf('data:') === 0 ? '' : u.c.img, txt: gcFxText(f), t: 'magie' });
    return true;
  }
  D.hand[side].splice(hi, 1);
  D.gy[side]++;
  D.gyc[side].push(u);
  gcLog((gcPv ? gcPvN(side) + ' joue ' : side === 'p' ? 'Tu joues ' : 'L’adversaire joue ') + 'la magie ' + u.c.name + '.');
  const tr = gcTrapCheck(side === 'p' ? 'e' : 'p', ['oppspell'], { spell: true });
  if(D.over) return true;
  if(tr.negated){
    gcLog('La magie ' + u.c.name + ' est annulée et détruite.');
    D.fx.push({ k: 'efx', side, name: u.c.name, img: u.c.img && String(u.c.img).indexOf('data:') === 0 ? '' : u.c.img, txt: 'Magie annulée et détruite.', t: 'magie' });
    return true;
  }
  if(gcDecreeActive(side)){ gcLog('La magie ' + u.c.name + ' est annulée (Décret de l’immortelle).'); return true; }
  const iso = side === 'p' ? 'e' : 'p';
  if(gcIsoldeOn(iso) && !(D.decUsed && D.decUsed[iso])){
    const harm = ['dmg', 'destroy', 'destroyall', 'nuke', 'bounce', 'debuff', 'peace'].indexOf(f.what) >= 0;
    gcAsk(iso, { kind: 'decree', what: u.c.name, cid: u.c.id, harm }, (yes) => {
      if(yes){ gcDecreeUse(iso); gcLog('La magie ' + u.c.name + ' est annulée.'); }
      else gcFxRun(side, u.c, f, { type: 'magie' });
      gcDuelRender();
    });
    return true;
  }
  gcFxRun(side, u.c, f, { type: 'magie' });
  return true;
}

// Poser un piège face cachée dans une zone magie.
function gcSetTrap(side, hi) {
  const D = gcD;
  const k = gcFreeS(side);
  const u = D.hand[side][hi];
  if(k < 0 || !u) return false;
  D.hand[side].splice(hi, 1);
  D.spell[side][k] = { u, host: 0, set: true };
  D.fx.push({ k: 'set', side, i: k });
  gcLog((gcPv ? gcPvN(side) + ' pose' : side === 'p' ? 'Tu poses ' + u.c.name + ',' : 'L’adversaire pose') + ' une carte piège face cachée.');
  return true;
}

// L'IA joue ses magies utiles et pose un piège par tour.
function gcAiSpells() {
  const D = gcD;
  for(let n = 0; n < 4; n++){
    const hi = D.hand.e.findIndex((u) => {
      if(u.k !== 'magie') return false;
      const f = gcFxOf(u.c.id);
      if(!gcFxCanPlay('e', f)) return false;
      if(f.what === 'nuke' || f.what === 'peace') return gcCount('p') > gcCount('e');
      if(f.what === 'tribut' || f.what === 'ritual') return gcHasDivineInHand('e') && gcCount('e') >= 2 && !D.summoned;
      if(f.what === 'aelys') return !D.summoned;
      if(f.what === 'edne') return !D.summoned && gcCount('p') > 0;
      return true;
    });
    if(hi < 0) break;
    gcPlayMagie('e', hi);
    if(D.over || D.ask) return;
  }
  if(D.ask) return;
  gcAiFil();
  const ti = D.hand.e.findIndex((u) => u.k === 'piege' && gcFxOf(u.c.id));
  if(ti >= 0 && gcFreeS('e') >= 0 && !(D.diff === 'easy' && Math.random() < 0.5)) gcSetTrap('e', ti);
}

/* --- éditeur d'effet (onglet Modification et fiche de carte) --- */
let gcFxDraft = null;
const GC_FX_TPL = [
  ['', '— Partir d’un modèle (facultatif) —', null],
  ['nuke', 'Magie · Effondrement : détruit toutes les unités du terrain', { type: 'magie', when: 'play', what: 'nuke' }],
  ['draw2', 'Magie · Réserve d’Essence : pioche 2 cartes', { type: 'magie', when: 'play', what: 'draw', v: 2 }],
  ['peace', 'Magie · Trêve de l’Aube : aucune attaque pendant 2 tours', { type: 'magie', when: 'play', what: 'peace', v: 2 }],
  ['tnuke', 'Piège · Onde de rupture : quand l’adversaire attaque, détruit toutes les unités du terrain', { type: 'piege', when: 'oppattack', what: 'nuke' }],
  ['tall', 'Piège · Miroir d’Oxiri : quand l’adversaire attaque, détruit toutes ses unités', { type: 'piege', when: 'oppattack', what: 'destroyall' }],
  ['tatk', 'Piège · Riposte d’acier : détruit uniquement l’unité qui attaque', { type: 'piege', when: 'oppattack', what: 'destroy', who: 'attacker' }],
  ['tspell', 'Piège · Sceau du silence : annule une magie adverse et la détruit', { type: 'piege', when: 'oppspell', what: 'negate' }],
  ['search', 'Magie · Appel d’archive : ajoute une carte précise de ton deck à ta main (à choisir)', { type: 'magie', when: 'play', what: 'search' }],
  ['special', 'Magie · Renfort d’Oxiri : invocation spéciale d’une unité normale niveau 4 ou moins', { type: 'magie', when: 'play', what: 'special', v: 4 }],
  ['tneg', 'Piège · Voile d’Essence : annule une attaque', { type: 'piege', when: 'oppattack', what: 'negate' }],
];

function gcFxTpl(k) {
  const t = GC_FX_TPL.find((x) => x[0] === k);
  if(!t || !t[2] || !gcFxDraft) return;
  gcFxDraft.type = t[2].type;
  gcFxDraft.when = t[2].when;
  gcFxDraft.what = t[2].what;
  gcFxDraft.who = t[2].who || 'strong';
  gcFxDraft.v = t[2].v || '';
  if(gcFxEmb){
    const ks = document.getElementById('gcCfKind');
    if(ks){
      const cur = ks.value;
      const isEq = cur === 'arme' || cur === 'artefact' || cur === 'objet';
      const isSp = cur === 'magie' || cur === 'magiec' || cur === 'piege';
      const nt = t[2].type;
      if(nt === 'magie' || nt === 'magiec' || nt === 'piege') ks.value = nt;
      else if(nt === 'equip' && !isEq) ks.value = 'arme';
      else if(nt === 'unit' && (isEq || isSp)) ks.value = 'perso';
      gcCfKind(true);
      return;
    }
  }
  gcFxForm();
}

function gcOpenFx(id) {
  if(!gcAllowed()) return;
  gcFxEmb = false;
  const c = gcPool(true).find(x => x.id === id);
  if(!c) return;
  const cur = gcFxOf(id) || {};
  gcFxDraft = { id, type: cur.type || 'auto', when: cur.when || '', what: cur.what || '', who: cur.who || 'strong', v: cur.v || '', txt: cur.txt || '', card: cur.card || gcFxTarget(cur) || '' };
  gcFxForm();
}

// Vrai quand l'éditeur d'effet est intégré au formulaire de création ou de modification d'une carte.
let gcFxEmb = false;

function gcFxForm() {
  const d = gcFxDraft;
  if(!d) return;
  const c = d.id ? gcPool(true).find(x => x.id === d.id) : null;
  if(!c && !gcFxEmb) return;
  const autoT = c && (c.kind === 'arme' || c.kind === 'artefact' || c.kind === 'objet') ? 'equip' : 'unit';
  const t = d.type === 'auto' ? autoT : d.type;
  const whens = GC_FX_WHEN[t] || [];
  if(whens.length && !whens.some((w) => w[0] === d.when)) d.when = whens[0][0];
  const showFx = t !== 'equip' && !!d.when;
  const opt = (list, v) => list.map((o) => `<option value="${escAttr(o[0])}"${o[0] === v ? ' selected' : ''}>${esc(o[1])}</option>`).join('');
  const preview = showFx && d.what ? gcFxText({ ...d, txt: '' }) : '';
  const body = `<label class="gc-f"><span>Modèle</span><select onchange="gcFxTpl(this.value)">${GC_FX_TPL.map((x) => `<option value="${x[0]}">${esc(x[1])}</option>`).join('')}</select></label>
    ${gcFxEmb ? '' : `<label class="gc-f"><span>Type de carte</span><select onchange="gcFxDraft.type = this.value; gcFxForm()">${opt(GC_CTYPES, d.type)}</select></label>`}
    ${t === 'equip' ? '<p class="gc-note">Une magie d’équipement donne ses bonus d’ATK et de DEF (réglables dans la fiche de la carte) à l’unité équipée.</p>' : `
    <label class="gc-f"><span>Quand</span><select onchange="gcFxDraft.when = this.value; gcFxForm()">${opt(whens, d.when)}</select></label>
    ${showFx ? `<label class="gc-f"><span>Quoi</span><select onchange="gcFxDraft.what = this.value; gcFxDraft.v = ''; if((gcFxDraft.when === 'oppattack' || gcFxDraft.when === 'oppdirect') && ['destroy', 'bounce', 'debuff'].indexOf(this.value) >= 0) gcFxDraft.who = 'attacker'; gcFxForm()"><option value="">—</option>${opt(GC_FX_DO, d.what)}</select></label>
    ${['destroy', 'bounce', 'debuff', 'buff'].indexOf(d.what) >= 0 ? `<label class="gc-f"><span>Sur qui</span><select onchange="gcFxDraft.who = this.value; gcFxForm()">${opt(GC_FX_WHO.filter((o) => d.what === 'buff' ? ['self', 'mine', 'strong'].indexOf(o[0]) >= 0 : ['self', 'mine'].indexOf(o[0]) < 0 && (d.what === 'debuff' || o[0] !== 'all')), d.who)}</select></label>` : ''}
    ${['search', 'isolde', 'aelys', 'edne'].indexOf(d.what) >= 0 ? `<label class="gc-f"><span>${d.what === 'search' ? 'Carte à chercher dans le deck' : 'Carte concernée'}</span><select onchange="gcFxDraft.card = this.value; gcFxForm()"><option value="">— choisis une carte —</option>${gcPool(true).slice().sort((a, b) => a.name.localeCompare(b.name)).map(x => `<option value="${escAttr(x.id)}"${x.id === d.card ? ' selected' : ''}>${esc(x.name)} (${esc(GC_KINDS[x.kind] || '')})</option>`).join('')}</select></label>` : ''}
    ${['dmg', 'heal', 'draw', 'buff', 'debuff', 'peace', 'special', 'altar'].indexOf(d.what) >= 0 ? `<label class="gc-f"><span>Valeur ${d.what === 'draw' ? '(nombre de cartes, 5 au plus)' : d.what === 'peace' ? '(nombre de tours, 5 au plus)' : d.what === 'special' || d.what === 'altar' ? '(niveau maximum)' : '(points)'}</span><input type="number" min="1" step="${d.what === 'draw' || d.what === 'peace' || d.what === 'special' ? 1 : 100}" value="${escAttr(String(d.v || ''))}" placeholder="${d.what === 'draw' ? 1 : d.what === 'peace' ? 2 : d.what === 'special' ? 4 : d.what === 'buff' || d.what === 'debuff' ? 300 : 500}" oninput="gcFxDraft.v = this.value; document.getElementById('gcFxPrev').textContent = gcFxText({ ...gcFxDraft, txt: '' })"></label>` : ''}
    <label class="gc-f"><span>Texte de la carte (facultatif — sinon le texte automatique ci-dessous)</span><textarea rows="2" oninput="gcFxDraft.txt = this.value" placeholder="${escAttr(preview)}">${esc(d.txt || '')}</textarea></label>
    <div class="gc-fx-prev"><span>Texte automatique</span><b id="gcFxPrev">${esc(preview || '—')}</b></div>` : ''}`}`;
  if(gcFxEmb){
    const el = document.getElementById('gcCfFx');
    if(el) el.innerHTML = body;
    return;
  }
  if(!c) return;
  gcModal(`<h3>Effet · ${esc(c.name)}</h3>
    <p class="gc-note" style="margin:0 0 14px">Les effets s'appliquent pour tous les joueurs, en duel contre l'IA comme en ligne. Les cibles sont choisies automatiquement et les pièges se déclenchent tout seuls.</p>
    ${body}
    <div class="gc-m-act">${gcFxOf(d.id) ? `<button type="button" class="gc-btn ghost danger" onclick="gcSaveFx(true)">Retirer l’effet</button>` : ''}<button type="button" class="gc-btn" onclick="gcSaveFx(false)">Enregistrer</button></div>`, 'gc-m-form');
}

function gcSaveFx(clear) {
  if(!gcAllowed() || !gcFxDraft) return;
  const st = gcLoad();
  const d = gcFxDraft;
  const nb = gcCardSnap(d.id);
  if(!st.fx) st.fx = {};
  if(clear || (d.type === 'auto' && !d.what)) delete st.fx[d.id];
  else st.fx[d.id] = { type: d.type, when: d.when, what: d.what, who: d.who, v: Number(d.v) || 0, txt: (d.txt || '').trim(), card: ['search', 'isolde', 'aelys', 'edne'].indexOf(d.what) >= 0 ? (d.card || '') : '', cardName: !d.card && gcFxOf(d.id) ? (gcFxOf(d.id).cardName || '') : '' };
  gcFxDraft = null;
  gcSave();
  gcNoteDiff(d.id, nb, clear ? 'Effet retiré' : 'Effet modifié');
  gcCloseModal();
  gcToast(clear ? 'Effet retiré' : 'Effet enregistré');
  gcRenderView();
}

/* ----- Monstres Oxiriens « divins » : 3 sacrifices obligatoires (quel que soit le niveau), jamais posés face cachée ni
   invoqués spécialement, insensibles aux effets adverses (ne tombent qu'au combat). Cinq magies de soutien réduisent les
   contraintes sans jamais les rendre gratuits. Les cartes de soutien sont intégrées au gacha (modifiables comme les autres). ----- */
const GC_BUILTIN = [
  { id: 'b:sacre', name: 'Préparatifs du sacre', r: '4' },
  { id: 'b:tribut', name: 'Tribut des élus', r: '4' },
  { id: 'b:anciens', name: 'Appel des anciens', r: '4' },
  { id: 'b:ascension', name: 'Rituel d’ascension', r: '5' },
  { id: 'b:autel', name: 'Autel de l’éveil', r: '4' },
  { id: 'b:fil', name: 'Le Fil du Destin', r: '5' },
  { id: 'b:trone', name: 'Le Trône des Sacrifices', r: '5' },
  { id: 'b:fracture', name: 'Fracture de la Réalité', r: '5' },
];
const GC_BUILTIN_FX = {
  'b:sacre': { type: 'magie', when: 'play', what: 'prep', who: 'strong', v: 0, txt: 'Révèle un monstre oxirien de ta main. Ajoute à ta main une carte Monstre ou Magie nécessaire à son invocation depuis ton Deck. Tu ne peux activer qu’une seule « Préparatifs du sacre » par tour.' },
  'b:tribut': { type: 'magie', when: 'play', what: 'tribut', who: 'strong', v: 0, txt: 'Sacrifie un monstre que tu contrôles. Pour l’invocation d’un monstre oxirien, ce sacrifice compte comme deux sacrifices.' },
  'b:anciens': { type: 'magie', when: 'play', what: 'ancients', who: 'strong', v: 0, txt: 'Ajoute un monstre oxirien depuis ton Cimetière à ta main. Tu dois ensuite défausser une carte de ta main.' },
  'b:ascension': { type: 'magie', when: 'play', what: 'ritual', who: 'strong', v: 0, txt: 'Ce tour, tu peux invoquer normalement un monstre oxirien en ignorant une condition de sacrifice. Tu dois néanmoins sacrifier au moins deux monstres.' },
  'b:autel': { type: 'magie', when: 'play', what: 'altar', who: 'strong', v: 4, txt: 'Invoque spécialement un monstre de niveau 4 ou moins depuis ton Deck en position de défense. Ce monstre ne peut pas attaquer ce tour.' },
  'b:fil': { type: 'magie', when: 'play', what: 'isolde', who: 'strong', v: 0, cardName: 'isolde', txt: 'Magie continue. Une fois par tour, tu peux envoyer un monstre de ta main au Cimetière : il est considéré comme un sacrifice pour l’invocation d’Isolde. Si cette carte est envoyée au Cimetière, pioche une carte.' },
  'b:trone': { type: 'magie', when: 'play', what: 'aelys', who: 'strong', v: 0, cardName: 'aelys', txt: 'Sacrifie deux monstres que tu contrôles. Ajoute Aelys depuis ton Deck à ta main. Si tu as sacrifié trois monstres, tu peux immédiatement procéder à son invocation normale.' },
  'b:fracture': { type: 'magie', when: 'play', what: 'edne', who: 'strong', v: 0, cardName: 'edne', txt: 'Envoie un monstre de ta main au Cimetière, puis révèle Edne Gelal depuis ta main. Ce tour, son invocation ne demande que 2 sacrifices au lieu de 3, et tu peux utiliser un monstre adverse comme sacrifice.' },
};

function gcIsDivineU(u) {
  return !!u && u.c && u.c.r === 'o' && (u.k || 'unit') === 'unit' && !u.eq;
}

// Sacrifices demandés pour une invocation normale (règle divine + magies de soutien du tour).
function gcNeed(side, u) {
  if(!gcIsDivineU(u)) return gcTrib(u.lv);
  const D = gcD;
  const tb = D.tb && D.tb[side] && D.tb[side].t === D.turn ? D.tb[side].n : 0;
  const rit = !!(D.rit && D.rit[side] === D.turn);
  const fil = D.tbc && D.tbc[side] && D.tbc[side].t === D.turn && D.tbc[side].target === u.c.id ? D.tbc[side].n : 0;
  const fra = D.ftr && D.ftr[side] && D.ftr[side].t === D.turn && D.ftr[side].target === u.c.id ? (D.ftr[side].n || 0) : 0;
  return Math.max(0, (rit ? Math.max(0, 2 - tb) : Math.max(0, 3 - 2 * tb)) - fil - fra);
}

// Un monstre divin n'est pas touché par les effets de l'adversaire.
function gcImmune(sd, i, src) {
  const s = gcD && gcD.field[sd][i];
  return !!s && !!src && src !== sd && gcIsDivineU(s.u) && !s.down;
}

function gcHasDivineInHand(side) {
  return gcD.hand[side].some((u) => gcIsDivineU(u));
}

function gcPickResolve(side, mode, i) {
  const D = gcD;
  if(mode === 'prep'){
    const u = D.deck[side][i];
    if(!u) return;
    D.deck[side].splice(i, 1);
    D.hand[side].push(u);
    gcShuffle(D.deck[side]);
    gcLog((gcPv ? gcPvN(side) + ' ajoute ' : side === 'p' ? 'Tu ajoutes ' : 'L’adversaire ajoute ') + u.c.name + (side === 'p' && !gcPv ? ' à ta main, puis mélanges ton deck.' : ' à sa main, puis mélange son deck.'));
    gaSfx('shuffle');
  } else if(mode === 'tribut'){
    const s = D.field[side][i];
    if(!s) return;
    gcRemove(side, i, true);
    D.tb = D.tb || {};
    const prev = D.tb[side] && D.tb[side].t === D.turn ? D.tb[side].n : 0;
    D.tb[side] = { t: D.turn, n: prev + 1 };
    gcLog(s.u.c.name + ' est sacrifié : il compte double pour l’invocation d’un monstre oxirien ce tour.');
    gcSummonHint(side, '');
  } else if(mode === 'discard'){
    const u = D.hand[side][i];
    if(!u) return;
    D.hand[side].splice(i, 1);
    D.gy[side]++;
    D.gyc[side].push(u);
    gcLog((gcPv ? gcPvN(side) + ' défausse ' : side === 'p' ? 'Tu défausses ' : 'L’adversaire défausse ') + u.c.name + '.');
  } else if(mode === 'altar'){
    const u = D.deck[side][i];
    const slot = gcFree(side);
    if(!u || slot < 0) return;
    D.deck[side].splice(i, 1);
    gcShuffle(D.deck[side]);
    D.field[side][slot] = { u, pos: 'd', sT: D.turn, attacked: true, changed: false, down: false };
    D.fx.push({ k: 'in', side, i: slot });
    gcLog((gcPv ? gcPvN(side) + ' invoque spécialement ' : side === 'p' ? 'Tu invoques spécialement ' : 'L’adversaire invoque spécialement ') + u.c.name + ' en défense depuis son deck.');
    gcTrapCheck(side === 'p' ? 'e' : 'p', ['oppsummon'], { summoned: { side, i: slot } });
  }
}

// Effets des magies de soutien oxiriennes (appelé par gcFxRun).
function gcFxDivine(side, f) {
  const D = gcD;
  const human = side === 'p';
  if(f.what === 'prep'){
    D.opt = D.opt || { p: {}, e: {} };
    D.opt[side] = D.opt[side] || {};
    D.opt[side].prep = D.turn;
    const shown = D.hand[side].find((u) => gcIsDivineU(u));
    if(shown){ gcLog((gcPv ? gcPvN(side) + ' révèle ' : human ? 'Tu révèles ' : 'L’adversaire révèle ') + shown.c.name + '.'); gcShowCard(side, shown.c.id, 'reveal', 'Révélé pour les Préparatifs du sacre.'); }
    const ids = [];
    D.deck[side].forEach((u, i) => { if(u.k === 'unit' || u.k === 'magie') ids.push(i); });
    if(!ids.length) return;
    if(human){ D.pick = { mode: 'prep', src: 'deck', ids, title: 'Préparatifs du sacre : choisis une unité ou une magie de ton deck' }; return; }
    const pref = ids.find(i => { const ef = gcFxOf(D.deck[side][i].c.id); return ef && ['tribut', 'ritual'].indexOf(ef.what) >= 0; });
    const best = ids.filter(i => D.deck[side][i].k === 'unit' && gcTrib(D.deck[side][i].lv) === 0).sort((a, b) => D.deck[side][b].atk - D.deck[side][a].atk)[0];
    gcPickResolve(side, 'prep', pref !== undefined ? pref : best !== undefined ? best : ids[0]);
  } else if(f.what === 'tribut'){
    const ids = [];
    D.field[side].forEach((s, i) => { if(s) ids.push(i); });
    if(!ids.length) return;
    if(human && ids.length > 1){ D.pick = { mode: 'tribut', src: 'field', ids, title: 'Tribut des élus : choisis l’unité à sacrifier' }; return; }
    gcPickResolve(side, 'tribut', ids.sort((a, b) => gcAtk(side, D.field[side][a]) - gcAtk(side, D.field[side][b]))[0]);
  } else if(f.what === 'ancients'){
    const g = D.gyc[side] || [];
    let best = -1;
    g.forEach((u, k) => { if(gcIsDivineU(u) && (best < 0 || u.atk > g[best].atk)) best = k; });
    if(best < 0) return;
    const u = g.splice(best, 1)[0];
    D.gy[side] = Math.max(0, D.gy[side] - 1);
    D.hand[side].push(u);
    gcLog((gcPv ? gcPvN(side) + ' reprend ' : human ? 'Tu reprends ' : 'L’adversaire reprend ') + u.c.name + ' depuis le cimetière.');
    const ids = D.hand[side].map((_u, i) => i);
    if(human){ D.pick = { mode: 'discard', src: 'hand', ids, title: 'Appel des anciens : choisis une carte à défausser', noCancel: true }; return; }
    const w = ids.filter(i => !gcIsDivineU(D.hand[side][i])).sort((a, b) => D.hand[side][a].atk - D.hand[side][b].atk)[0];
    gcPickResolve(side, 'discard', w !== undefined ? w : ids[0]);
  } else if(f.what === 'ritual'){
    D.rit = D.rit || {};
    D.rit[side] = D.turn;
    gcLog('Rituel d’ascension : ce tour, un monstre oxirien ne demande que 2 sacrifices.');
    gcSummonHint(side, '');
  } else if(f.what === 'altar'){
    const max = Number(f.v) || 4;
    const ids = [];
    D.deck[side].forEach((u, i) => { if(u.k === 'unit' && !gcIsDivineU(u) && u.lv <= max) ids.push(i); });
    if(!ids.length || gcFree(side) < 0) return;
    if(human){ D.pick = { mode: 'altar', src: 'deck', ids, title: 'Autel de l’éveil : choisis l’unité à invoquer en défense' }; return; }
    gcPickResolve(side, 'altar', ids.sort((a, b) => D.deck[side][b].def - D.deck[side][a].def)[0]);
  }
}

function gcFxDivineCan(side, f) {
  const D = gcD;
  if(f.what === 'prep') return !(D.opt && D.opt[side] && D.opt[side].prep === D.turn) && gcHasDivineInHand(side) && D.deck[side].some((u) => u.k === 'unit' || u.k === 'magie');
  if(f.what === 'tribut') return gcCount(side) > 0;
  if(f.what === 'ancients') return (D.gyc[side] || []).some((u) => gcIsDivineU(u));
  if(f.what === 'ritual') return gcHasDivineInHand(side);
  if(f.what === 'altar') return gcFree(side) >= 0 && D.deck[side].some((u) => u.k === 'unit' && !gcIsDivineU(u) && u.lv <= (Number(f.v) || 4));
  return false;
}

// Choix du joueur (carte du deck, de la main ou du terrain) demandé par une magie.
function gcDuelPick(i) {
  const D = gcD;
  if(!D || !D.pick) return;
  const P = D.pick;
  if(i < 0 && P.noCancel) return;
  D.pick = null;
  if(i >= 0 && P.ids.indexOf(i) >= 0){
    if(P.mode === 'fil') gcCharResolve('p', 'fil', [i], P);
    else gcPickResolve('p', P.mode, i);
  }
  gcDuelRender();
}

function gaPickHtml(D) {
  const P = D.pick;
  const items = P.ids.map((i) => {
    if(P.src === 'efield'){
      const x = i >= 10 ? D.spell.e[i - 10] : D.field.e[i];
      if(!x) return '';
      const hid = !!(x.set || x.down);
      const nm = x.set ? 'Carte posée (face cachée)' : x.down ? 'Monstre face cachée' : x.u.c.name;
      const sub = i >= 10 ? 'ZONE MAGIE' : 'ATK ' + gcAtk('e', x);
      return `<button type="button" class="${P.sel.indexOf(i) >= 0 ? 'on' : ''}" onclick="gcDuelPickToggle(${i})"><i class="gd3-mini a"${!hid && x.u.c.img ? ` style="background-image:url('${escAttr(x.u.c.img)}')"` : ''}></i><span>${esc(nm)}</span><em>${sub}</em></button>`;
    }
    const u = P.src === 'deck' ? D.deck.p[i] : P.src === 'hand' ? D.hand.p[i] : D.field.p[i] ? D.field.p[i].u : null;
    if(!u) return '';
    const sub = u.k === 'magie' ? 'MAGIE' : u.k === 'piege' ? 'PIÈGE' : u.eq ? 'ÉQUIPEMENT' : `NIV ${u.lv} · ATK ${u.atk}`;
    if(P.multi) return `<button type="button" class="${P.sel.indexOf(i) >= 0 ? 'on' : ''}" onclick="gcDuelPickToggle(${i})"><i class="gd3-mini a"${u.c.img ? ` style="background-image:url('${escAttr(u.c.img)}')"` : ''}></i><span>${esc(u.c.name)}</span><em>${sub}</em></button>`;
    return `<button type="button" onclick="gcDuelPick(${i})"><i class="gd3-mini a"${u.c.img ? ` style="background-image:url('${escAttr(u.c.img)}')"` : ''}></i><span>${esc(u.c.name)}</span><em>${sub}</em></button>`;
  }).join('');
  return `<div class="gd3-choose"><div class="gd3-choose-in"><b>${esc(P.title)}</b><div class="gd3-choose-row sp pick">${items}</div>${P.multi ? `<button type="button" class="gd3-btn end"${P.sel.length < P.multi.min ? ' disabled' : ''} onclick="gcDuelPickOk()">Valider · ${P.sel.length} carte${P.sel.length > 1 ? 's' : ''} choisie${P.sel.length > 1 ? 's' : ''}</button>` : ''}${P.noCancel ? '' : '<button type="button" class="gd3-btn ghost" onclick="gcDuelPick(-1)">Annuler</button>'}</div></div>`;
}

/* ----- Tests (Aki) : débloquer toutes les cartes de la collection (3 exemplaires de chacune), avec retour possible. ----- */
function gcUnlockAll() {
  if(!isAki()) return;
  if(!confirm('Débloquer toutes les cartes ?\n\nTa collection reçoit 3 exemplaires de chaque carte du gacha (pour construire des decks de test). Tu pourras revenir à ta collection actuelle avec « Annuler le déblocage ».')) return;
  const st = gcLoad();
  if(!st.collBak) st.collBak = { ...st.coll };
  gcPool().forEach(c => { st.coll[c.id] = Math.max(st.coll[c.id] || 0, 3); });
  gcSave();
  gcToast('Toutes les cartes sont débloquées (3 exemplaires chacune).');
  gcRenderView();
}

function gcUnlockUndo() {
  if(!isAki()) return;
  const st = gcLoad();
  if(!st.collBak) return;
  if(!confirm('Revenir à ta collection d’avant le déblocage ?')) return;
  st.coll = { ...st.collBak };
  delete st.collBak;
  if(st.deck && st.deck.length && gcDeckCheck(st.deck)) st.deck = [];
  gcSave();
  gcToast('Collection rétablie.');
  gcRenderView();
}

/* ----- Magies propres à chaque personnage Oxirien : Le Fil du Destin (Isolde, magie continue), Le Trône des Sacrifices (Aelys),
   Fracture de la Réalité (Edne). La carte visée se règle dans l'éditeur d'effet ; par défaut elle est trouvée par son nom. ----- */
function gcFxTarget(f) {
  if(!f) return '';
  if(f.card) return f.card;
  if(f.cardName){
    const c = gcPool(true).find(x => gcNorm(x.name).indexOf(f.cardName) >= 0);
    return c ? c.id : '';
  }
  return '';
}

// Un monstre adverse peut-il servir de sacrifice pour cette unité (Fracture de la Réalité) ?
function gcFoeTribOk(side, u) {
  const D = gcD;
  return !!(u && D && D.ftr && D.ftr[side] && D.ftr[side].t === D.turn && u.c.id === D.ftr[side].target);
}

function gcFoeAvail(side, u) {
  if(!gcFoeTribOk(side, u)) return 0;
  const os = side === 'p' ? 'e' : 'p';
  return gcD.field[os].some((s, i) => s && !gcImmune(os, i, side)) ? 1 : 0;
}

// Le Fil du Destin envoyé au cimetière : on pioche une carte.
function gcSpellGone(sd, e) {
  const D = gcD;
  const f = e && gcFxOf(e.u.c.id);
  if(f && f.what === 'isolde' && D.deck[sd].length){
    D.hand[sd].push(D.deck[sd].pop());
    gcLog(e.u.c.name + ' part au cimetière : ' + (gcPv ? gcPvN(sd) + ' pioche' : sd === 'p' ? 'tu pioches' : 'l’adversaire pioche') + ' une carte.');
  }
}

function gcFilUsable(side, k) {
  const D = gcD;
  const e = D.spell[side][k];
  if(!e || !e.cont) return false;
  const f = gcFxOf(e.u.c.id);
  if(!f || f.what !== 'isolde') return false;
  if(D.who !== side || D.phase !== 'main' || D.over) return false;
  if(D.opt && D.opt[side] && D.opt[side]['fil' + e.u.uid] === D.turn) return false;
  const tg = gcFxTarget(f);
  return D.hand[side].some((u) => (u.k || 'unit') === 'unit' && !u.eq && u.c.id !== tg);
}

// Clic sur une de mes zones magie : activer Le Fil du Destin.
function gcDuelSpellZone(k) {
  const D = gcD;
  if(!D || gcDBusy || D.who !== 'p' || D.sel >= 0 || D.eqSel >= 0) return;
  if(!gcFilUsable('p', k)){ const e = D.spell.p[k]; if(e && e.cont) gcToast('Pas utilisable pour l’instant (une fois par tour, il faut un monstre en main).'); return; }
  const e = D.spell.p[k];
  const tg = gcFxTarget(gcFxOf(e.u.c.id));
  const ids = [];
  D.hand.p.forEach((u, i) => { if((u.k || 'unit') === 'unit' && !u.eq && u.c.id !== tg) ids.push(i); });
  D.pick = { mode: 'fil', src: 'hand', ids, title: e.u.c.name + ' : choisis le monstre de ta main à envoyer au cimetière', key: 'fil' + e.u.uid, target: tg };
  gcDuelRender();
}

function gcCharResolve(side, mode, sel, P) {
  const D = gcD;
  const os = side === 'p' ? 'e' : 'p';
  D.opt = D.opt || { p: {}, e: {} };
  D.opt[side] = D.opt[side] || {};
  if(mode === 'aelysI'){ gcAelysDestroy(side, sel); return; }
  if(mode === 'fil'){
    const i = sel[0];
    const u = D.hand[side][i];
    if(!u) return;
    D.hand[side].splice(i, 1);
    D.gy[side]++;
    D.gyc[side].push(u);
    D.opt[side][P.key] = D.turn;
    D.tbc = D.tbc || {};
    const prev = D.tbc[side] && D.tbc[side].t === D.turn ? D.tbc[side].n : 0;
    D.tbc[side] = { t: D.turn, n: prev + 1, target: P.target };
    gcLog(u.c.name + ' est envoyé au cimetière : il compte comme un sacrifice pour l’invocation de ' + gcFxCardName(P.target) + ' ce tour.');
    gcSummonHint(side, P.target);
    gaSfx('flip');
  } else if(mode === 'trone'){
    const n = sel.length;
    sel.slice().sort((a, b) => b - a).forEach(i => { if(D.field[side][i]) gcRemove(side, i, true); });
    const k = D.deck[side].findIndex((u) => u.c.id === P.target);
    if(k < 0) return;
    const u = D.deck[side].splice(k, 1)[0];
    gcShuffle(D.deck[side]);
    D.hand[side].push(u);
    gcLog(n + ' monstres sacrifiés : ' + u.c.name + ' rejoint la main' + (n >= 3 && !D.summoned ? ' et répond immédiatement à l’appel.' : '.'));
    if(!(n >= 3 && !D.summoned)){ gcShowCard(side, u.c.id, 'hand', 'Ajoutée à la main depuis le deck.'); gcSummonHint(side, u.c.id); }
    if(n >= 3 && !D.summoned && gcFree(side) >= 0) gcPlace(side, D.hand[side].length - 1, [], 'a');
  } else if(mode === 'fracture'){
    sel.slice().sort((a, b) => b - a).forEach(i => {
      const u = D.hand[side][i];
      if(!u) return;
      D.hand[side].splice(i, 1);
      D.gy[side]++;
      D.gyc[side].push(u);
    });
    D.ftr = D.ftr || {};
    D.ftr[side] = { t: D.turn, target: P.target, n: 1 };
    gcLog((gcPv ? gcPvN(side) + ' révèle ' : side === 'p' ? 'Tu révèles ' : 'L’adversaire révèle ') + gcFxCardName(P.target) + ' : ce tour, elle ne demande que 2 sacrifices et un monstre adverse peut servir de sacrifice.');
    gcShowCard(side, P.target, 'reveal', 'Ce tour, Edne ne demande que 2 sacrifices, et un monstre adverse peut servir de sacrifice.');
    gcSummonHint(side, P.target);
    void os;
  }
}

// Effets à l'activation (appelés par gcFxRun).
function gcFxChar(side, f) {
  const D = gcD;
  const human = side === 'p';
  const tg = gcFxTarget(f);
  if(f.what === 'aelys'){
    const ids = [];
    D.field[side].forEach((s, i) => { if(s) ids.push(i); });
    if(ids.length < 2) return;
    if(human){ D.pick = { mode: 'trone', src: 'field', ids, multi: { min: 2, max: Math.min(3, ids.length) }, sel: [], target: tg, noCancel: true, title: 'Le Trône des Sacrifices : choisis 2 monstres à sacrifier (3 pour l’invoquer tout de suite)' }; return; }
    const order = ids.sort((a, b) => gcAtk(side, D.field[side][a]) - gcAtk(side, D.field[side][b]));
    gcCharResolve(side, 'trone', order.slice(0, ids.length >= 3 && !D.summoned ? 3 : 2), { target: tg });
  } else if(f.what === 'edne'){
    const ids = [];
    D.hand[side].forEach((u, i) => { if(u.c.id !== tg && (u.k || 'unit') === 'unit' && !u.eq) ids.push(i); });
    if(!ids.length) return;
    if(human){ D.pick = { mode: 'fracture', src: 'hand', ids, multi: { min: 1, max: 1 }, sel: [], target: tg, noCancel: true, title: 'Fracture de la Réalité : choisis le monstre de ta main à envoyer au cimetière' }; return; }
    const order = ids.sort((a, b) => (D.hand[side][a].atk || 0) - (D.hand[side][b].atk || 0));
    gcCharResolve(side, 'fracture', order.slice(0, 1), { target: tg });
  }
}

function gcFxCharCan(side, f) {
  const D = gcD;
  const tg = gcFxTarget(f);
  if(!tg) return false;
  if(f.what === 'isolde') return gcFreeS(side) >= 0;
  if(f.what === 'aelys') return gcCount(side) >= 2 && D.deck[side].some((u) => u.c.id === tg);
  if(f.what === 'edne') return D.hand[side].some((u) => u.c.id === tg) && D.hand[side].some((u) => u.c.id !== tg && (u.k || 'unit') === 'unit' && !u.eq);
  return false;
}

// Sélection multiple dans la fenêtre de choix (Trône, Fracture).
function gcDuelPickToggle(i) {
  const D = gcD;
  if(!D || !D.pick || !D.pick.multi) return;
  const P = D.pick;
  const k = P.sel.indexOf(i);
  if(k >= 0) P.sel.splice(k, 1);
  else if(P.sel.length < P.multi.max) P.sel.push(i);
  gaSfx('tick');
  gcDuelRender();
}

function gcDuelPickOk() {
  const D = gcD;
  if(!D || !D.pick || !D.pick.multi) return;
  const P = D.pick;
  if(P.sel.length < P.multi.min) return;
  D.pick = null;
  gcCharResolve('p', P.mode, P.sel.slice(), P);
  gcDuelRender();
}

// L'IA active Le Fil du Destin si elle a Isolde en main.
function gcAiFil() {
  const D = gcD;
  D.spell.e.forEach((e, k) => {
    if(!e || !e.cont || !gcFilUsable('e', k)) return;
    const tg = gcFxTarget(gcFxOf(e.u.c.id));
    if(!D.hand.e.some((u) => u.c.id === tg)) return;
    const ids = [];
    D.hand.e.forEach((u, i) => { if((u.k || 'unit') === 'unit' && !u.eq && u.c.id !== tg) ids.push(i); });
    if(!ids.length) return;
    const w = ids.sort((a, b) => D.hand.e[a].atk - D.hand.e[b].atk)[0];
    gcCharResolve('e', 'fil', [w], { key: 'fil' + e.u.uid, target: tg });
  });
}

// Type choisi dans le formulaire de carte : les magies et pièges passent par l'effet (le « genre » de la carte devient Sortilège).
function gcCfApplyType(id, sel) {
  const st = gcLoad();
  if(!st.fx) st.fx = {};
  const cur = st.fx[id] || GC_BUILTIN_FX[id] || null;
  if(sel === 'magie' || sel === 'magiec' || sel === 'piege'){
    const W = { magie: 'play', magiec: 'cont', piege: 'oppattack' };
    const ok = cur && (cur.type === sel || (sel === 'magiec' && cur.what === 'isolde'));
    st.fx[id] = ok ? { ...cur } : { type: sel, when: W[sel], what: '', who: 'strong', v: 0, txt: cur && cur.txt ? cur.txt : '' };
    return 'sort';
  }
  if(cur && ['magie', 'magiec', 'piege'].indexOf(cur.type) >= 0) delete st.fx[id];
  return sel;
}

// L'effet est maintenant réglé directement dans la fiche : on referme simplement l'éditeur intégré.
function gcCfAfter(id, sel) {
  gcFxEmb = false;
  gcFxDraft = null;
}

// Écrit l'effet réglé dans la fiche de la carte (création ou modification).
function gcCfFxCommit(id, sel) {
  const d = gcFxEmb ? gcFxDraft : null;
  if(!d) return;
  const st = gcLoad();
  if(!st.fx) st.fx = {};
  const t = gcCfFxType(sel);
  const prev = st.fx[id] || GC_BUILTIN_FX[id] || null;
  const needCard = ['search', 'isolde', 'aelys', 'edne'].indexOf(d.what) >= 0;
  const has = t !== 'equip' && !!d.when && !!d.what;
  const txt = (d.txt || '').trim();
  if(has || (t !== 'unit' && t !== 'equip')){
    st.fx[id] = { type: t, when: d.when, what: has ? d.what : '', who: d.who, v: Number(d.v) || 0, txt, card: needCard ? (d.card || '') : '', cardName: needCard && !d.card && prev ? (prev.cardName || '') : '' };
  } else if(txt){
    st.fx[id] = { type: t, when: '', what: '', who: 'strong', v: 0, txt, card: '', cardName: '' };
  } else if(GC_BUILTIN_FX[id]){
    st.fx[id] = { type: t, when: '', what: '', who: 'strong', v: 0, txt: '', card: '', cardName: '' };
  } else delete st.fx[id];
}

/* ----- Demandes à un joueur pendant l'action de l'autre : activer un piège quand on est attaqué, Décret de l'immortelle,
   Tisseuse du destin. Contre l'IA, la réponse est immédiate (IA) ou demandée dans l'arène (joueur). En ligne, la question
   part chez l'autre joueur avec l'état du duel ; sa réponse revient et le joueur actif reprend la suite. ----- */
let gcAskId = '';
let gcAskCb = null;

function gcCardById(id) {
  return id ? gcPool(true).find(x => x.id === id) || null : null;
}

function gcAsk(decider, spec, cb) {
  const D = gcD;
  if(!D) return;
  if(decider === 'e' && !gcPv){ cb(gcAiAnswer(spec)); return; }
  const id = 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  D.ask = { ...spec, id, decider };
  gcAskId = id;
  gcAskCb = cb;
  gcDBusy = true;
  if(decider === 'p') gaSfx('select');
  gcDuelRender();
}

function gcAiAnswer(spec) {
  if(spec.kind === 'trap') return spec.traps && spec.traps.length ? spec.traps[0].k : -1;
  if(spec.kind === 'decree') return !!spec.harm;
  if(spec.kind === 'weave'){
    const L = (spec.cards || []).filter((c) => c.unit).sort((a, b) => b.atk - a.atk);
    return L.length ? { i: L[0].i, ban: false } : null;
  }
  return null;
}

function gcAskAnswer(choice) {
  const D = gcD;
  const a = D && D.ask;
  if(!a || a.decider !== 'p') return;
  if(gcPv && gcAskId !== a.id){
    // je réponds à une question posée par l'autre joueur : la réponse repart avec l'état
    D.ans = { id: a.id, choice };
    D.ask = null;
    gcPvPush(true);
    gcDuelRender();
    return;
  }
  D.ask = null;
  const cb = gcAskCb;
  gcAskCb = null;
  gcAskId = '';
  gcDBusy = false;
  if(cb) cb(choice);
  gcDuelRender();
}

function gcAskTrap(k) { gcAskAnswer(k); }
function gcAskYes(v) { gcAskAnswer(!!v); }
function gcAskWeave(i, ban) { gcAskAnswer(i < 0 ? null : { i, ban: !!ban }); }

function gaAskHtml(D) {
  const a = D.ask;
  if(a.decider !== 'p') return `<div class="gd3-wait">En attente de la réponse de ${esc(gcPv ? gcPvN('e') : 'l’adversaire')}…</div>`;
  const art = (cid) => { const c = gcCardById(cid); return c && c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''; };
  if(a.kind === 'trap'){
    return `<div class="gd3-choose ask"><div class="gd3-choose-in"><b>${esc(a.title)}</b><p class="gd3-ask-sub">Activer un piège ?</p><div class="gd3-choose-row sp">${a.traps.map((t) => `<button type="button" onclick="gcAskTrap(${t.k})"><i class="gd3-mini a"${art(t.cid)}></i><span>${esc(t.name)}</span><em class="fx">${esc(t.txt)}</em></button>`).join('')}</div><button type="button" class="gd3-btn ghost" onclick="gcAskTrap(-1)">Ne rien activer</button></div></div>`;
  }
  if(a.kind === 'decree'){
    return `<div class="gd3-choose ask"><div class="gd3-choose-in"><b>${esc(gcPv ? gcPvN('e') : 'L’adversaire')} active « ${esc(a.what)} »</b><p class="gd3-ask-sub">Utiliser le <b>Décret de l’immortelle</b> d’Isolde ? Une seule fois par duel : cette carte et toutes les cartes et effets adverses sont annulés jusqu’à la fin du tour.</p><div class="gd3-ask-row"><button type="button" class="gd3-btn hot" onclick="gcAskYes(true)">Utiliser le Décret</button><button type="button" class="gd3-btn ghost" onclick="gcAskYes(false)">Laisser faire</button></div></div></div>`;
  }
  if(a.kind === 'weave'){
    return `<div class="gd3-choose ask"><div class="gd3-choose-in"><b>Tisseuse du destin</b><p class="gd3-ask-sub">Une de tes cartes vient d’être détruite. Une fois par tour, récupère une carte de ton cimetière dans ta main, ou bannis-la.</p><div class="gd3-wv-list">${a.cards.map((c) => `<div class="gd3-wv"><i${art(c.cid)}></i><span>${esc(c.name)}</span><button type="button" class="gd3-btn" onclick="gcAskWeave(${c.i}, false)">En main</button><button type="button" class="gd3-btn ghost" onclick="gcAskWeave(${c.i}, true)">Bannir</button></div>`).join('')}</div><button type="button" class="gd3-btn ghost" onclick="gcAskWeave(-1, false)">Passer</button></div></div>`;
  }
  return '';
}

/* --- pièges d'attaque : liste, déclenchement, attaque complète --- */
function gcTrapList(owner, whens) {
  const D = gcD;
  if(!D || gcDecreeActive(owner)) return [];
  const out = [];
  D.spell[owner].forEach((e, k) => {
    if(!e || !e.set) return;
    const f = gcFxOf(e.u.c.id);
    if(f && f.what && whens.indexOf(f.when) >= 0) out.push({ k, cid: e.u.c.id, name: e.u.c.name, txt: gcFxText(f) });
  });
  return out;
}

function gcTrapFire(owner, k, ctx) {
  const D = gcD;
  const e = D.spell[owner][k];
  if(!e || !e.set) return {};
  const f = gcFxOf(e.u.c.id);
  D.spell[owner][k] = null;
  D.gy[owner]++;
  D.gyc[owner].push(e.u);
  D.fx.push({ k: 'die', side: owner, row: 's', i: k, img: '' });
  return gcFxRun(owner, e.u.c, f, { ...ctx, type: 'piege' });
}

// Attaque déclarée : le défenseur peut activer un piège, puis animation et combat.
function gcAttack(side, from, to, done) {
  const D = gcD;
  const os = side === 'p' ? 'e' : 'p';
  const A = D.field[side][from];
  if(!A){ done(); return; }
  const go = () => {
    if(!gcD || gcD.over || gcD.field[side][from] !== A){ done(); return; }
    if(to >= 0 && !gcD.field[os][to]){ A.attacked = true; done(); return; }
    if(side === 'p') gcPvAnim = { from, to };
    gcAnimFight(side, from, to, () => { gcFight(side, from, to, true); done(); });
  };
  const traps = gcTrapList(os, to < 0 ? ['oppattack', 'oppdirect'] : ['oppattack']);
  if(!traps.length){ go(); return; }
  const T = to >= 0 ? D.field[os][to] : null;
  const title = A.u.c.name + (to < 0 ? ' attaque directement !' : ' attaque ' + (T && !T.down ? T.u.c.name : 'une carte face cachée') + ' !');
  gcAsk(os, { kind: 'trap', title, traps }, (k) => {
    if(!(typeof k === 'number' && k >= 0 && gcD.spell[os][k] && gcD.spell[os][k].set)){ go(); return; }
    const fire = () => {
      const res = gcTrapFire(os, k, { attacker: { side, i: from } });
      gcDuelRender();
      if(gcD.over){ done(); return; }
      if(res.negated){ A.attacked = true; gcLog('L’attaque de ' + A.u.c.name + ' est annulée.'); done(); return; }
      go();
    };
    // Décret de l'immortelle : celui qui attaque avec Isolde peut annuler le piège
    if(gcIsoldeOn(side) && !(gcD.decUsed && gcD.decUsed[side])){
      const tc = gcD.spell[os][k].u.c;
      gcAsk(side, { kind: 'decree', what: tc.name, cid: tc.id, harm: true }, (yes) => {
        if(yes){
          gcDecreeUse(side);
          const e = gcD.spell[os][k];
          if(e){ gcD.spell[os][k] = null; gcD.gy[os]++; gcD.gyc[os].push(e.u); gcD.fx.push({ k: 'die', side: os, row: 's', i: k, img: '' }); gcLog('Le piège ' + e.u.c.name + ' est annulé par le Décret de l’immortelle.'); }
          gcDuelRender();
          go();
        } else fire();
      });
      return;
    }
    fire();
  });
}

/* --- Isolde : Royaume de l'éternité, Tisseuse du destin, Décret de l'immortelle --- */
function gcIsIsolde(u) {
  return !!u && !!u.c && u.c.r === 'o' && (u.k || 'unit') === 'unit' && gcNorm(u.c.name).indexOf('isolde') >= 0;
}

function gcIsoldeOn(sd) {
  const D = gcD;
  return !!D && D.field[sd].some((s) => s && !s.down && gcIsIsolde(s.u));
}

// Royaume de l'éternité : pendant le tour du joueur d'Isolde, les monstres adverses ne peuvent pas activer d'effet en réponse.
function gcRoyaume(sd) {
  const o = sd === 'p' ? 'e' : 'p';
  return !!gcD && gcD.who === o && gcIsoldeOn(o);
}

function gcDecreeActive(sd) {
  const D = gcD;
  return !!(D && D.decree && D.decree.t === D.turn && D.decree.side !== sd);
}

function gcDecreeUse(owner) {
  const D = gcD;
  D.decUsed = D.decUsed || {};
  D.decUsed[owner] = true;
  D.decree = { side: owner, t: D.turn };
  const iso = D.field[owner].find((s) => s && gcIsIsolde(s.u));
  gcLog('Décret de l’immortelle : toutes les cartes et effets adverses sont annulés jusqu’à la fin du tour.');
  D.fx.push({ k: 'efx', side: owner, name: 'Décret de l’immortelle', cid: iso ? iso.u.c.id : '', img: '', txt: 'Toutes les cartes et effets adverses sont annulés jusqu’à la fin du tour.', t: 'piege' });
}

// Tisseuse du destin : après une destruction, une demande à la fois, par le client qui fait foi.
function gcWeaveCheck() {
  const D = gcD;
  if(!D || D.over || D.ask || D.pick || !D.weave) return;
  if(gcPv && !gcPv.auth) return;
  const sides = ['p', 'e'];
  for(let n = 0; n < 2; n++){
    const sd = sides[n];
    if(!D.weave[sd]) continue;
    D.weave[sd] = 0;
    if(!gcIsoldeOn(sd)) continue;
    if(D.opt && D.opt[sd] && D.opt[sd].weave === D.turn) continue;
    const g = D.gyc[sd] || [];
    if(!g.length) continue;
    const cards = g.map((u, i) => ({ i, cid: u.c.id, name: u.c.name, unit: (u.k || 'unit') === 'unit', atk: u.atk || 0 }));
    gcAsk(sd, { kind: 'weave', cards }, (ch) => {
      if(!ch || !(ch.i >= 0)) return;
      const u = gcD.gyc[sd][ch.i];
      if(!u) return;
      gcD.gyc[sd].splice(ch.i, 1);
      gcD.gy[sd] = Math.max(0, gcD.gy[sd] - 1);
      gcD.opt = gcD.opt || { p: {}, e: {} };
      gcD.opt[sd] = gcD.opt[sd] || {};
      gcD.opt[sd].weave = gcD.turn;
      if(ch.ban) gcLog('Tisseuse du destin : ' + u.c.name + ' est banni.');
      else { gcD.hand[sd].push(u); gcLog('Tisseuse du destin : ' + u.c.name + ' revient en main.'); }
    });
    return;
  }
}

function gcWeaveMark(sd) {
  const D = gcD;
  if(!D || !gcIsoldeOn(sd)) return;
  D.weave = D.weave || {};
  D.weave[sd] = 1;
}

const GC_ISOLDE_TXT = 'Royaume de l’éternité : tant qu’Isolde est sur le terrain, les monstres adverses ne peuvent pas activer d’effet pendant ton tour et perdent 500 ATK. Tisseuse du destin : une fois par tour, quand une de tes cartes est détruite, récupère une carte de ton cimetière (ou bannis-la). Décret de l’immortelle : une fois par duel, quand l’adversaire active une carte, annule toutes ses cartes et ses effets jusqu’à la fin du tour.';

// Montre une carte aux deux joueurs (révélée depuis la main, ajoutée à la main…).
function gcShowCard(side, cid, t, txt) {
  const c = gcCardById(cid);
  if(!c || !gcD) return;
  gcD.fx.push({ k: 'efx', side, name: c.name, cid: c.id, img: '', txt, t });
}

// Après une carte de soutien : si le monstre oxirien visé peut être invoqué maintenant, on ouvre directement le choix des
// sacrifices ; sinon on explique ce qui manque.
function gcSummonHint(side, cid) {
  const D = gcD;
  if(!D || side !== 'p' || D.who !== 'p' || D.over) return;
  const hi = D.hand.p.findIndex((u) => cid ? u.c.id === cid : gcIsDivineU(u));
  if(hi < 0) return;
  const u = D.hand.p[hi];
  const need = gcNeed('p', u);
  const have = gcCount('p') + gcFoeAvail('p', u);
  if(D.summoned){ gcToast(u.c.name + ' : tu as déjà fait ton invocation normale ce tour.'); return; }
  if(have < need){
    gcToast(u.c.name + ' demande encore ' + need + ' sacrifice' + (need > 1 ? 's' : '') + (gcFoeTribOk('p', u) ? ' (dont 1 monstre adverse possible)' : '') + ' : il t’en manque ' + (need - have) + '.');
    return;
  }
  if(need === 0 && gcFree('p') < 0) return;
  window.setTimeout(() => {
    if(!gcD || gcD.who !== 'p' || gcD.sel >= 0 || gcD.pick || gcD.ask || gcD.summoned) return;
    const k = gcD.hand.p.indexOf(u);
    if(k < 0) return;
    gcD.sel = k;
    gcD.need = need;
    gcD.trib = [];
    gcToast(need ? 'Choisis les ' + need + ' sacrifice' + (need > 1 ? 's' : '') + ' de ' + u.c.name + (gcFoeTribOk('p', u) ? ' — tu peux cliquer un monstre adverse.' : '.') : u.c.name + ' peut être invoqué.');
    gcDuelRender();
  }, 400);
}

/* ----- Aelys : Domination du néant, Le prix de la création, Toutes celles qu'il faudra. ----- */
const GC_AELYS_TXT = 'Domination du néant : quand Aelys est invoquée, détruis jusqu’à deux cartes du terrain adverse (rien ne peut l’empêcher, même un monstre divin). Le prix de la création : chaque fois qu’un monstre adverse est détruit, Aelys gagne 500 ATK ; une fois par tour, une carte au hasard de la main adverse est aussi bannie. Toutes celles qu’il faudra : une fois par duel, quand tes PV devraient tomber à 0 ou qu’Aelys devrait être détruite, tous tes autres monstres sont sacrifiés : Aelys ne peut plus être détruite ce tour, ses ATK sont doublées et elle peut attaquer une fois de plus.';

function gcIsAelys(u) {
  return !!u && !!u.c && u.c.r === 'o' && (u.k || 'unit') === 'unit' && gcNorm(u.c.name).indexOf('aelys') >= 0;
}

function gcAelysGuarded(sd, s) {
  const D = gcD;
  return !!(D && s && D.aelysG && D.aelysG.side === sd && D.aelysG.uid === s.u.uid && D.aelysG.t === D.turn);
}

// Domination du néant : à l'invocation, jusqu'à deux cartes adverses détruites (choisies par le joueur, l'IA prend les plus dangereuses).
function gcAelysSummon(side, slot) {
  const D = gcD;
  if(gcDecreeActive(side)){ gcLog('Domination du néant est annulée (Décret de l’immortelle).'); return; }
  const os = side === 'p' ? 'e' : 'p';
  const ids = [];
  D.field[os].forEach((s, i) => { if(s) ids.push(i); });
  D.spell[os].forEach((e, k) => { if(e) ids.push(10 + k); });
  const me = D.field[side][slot];
  if(me) D.fx.push({ k: 'efx', side, name: 'Domination du néant', cid: me.u.c.id, img: '', txt: 'Jusqu’à deux cartes du terrain adverse sont détruites.', t: 'unit' });
  if(!ids.length) return;
  if(side === 'p'){
    D.pick = { mode: 'aelysI', src: 'efield', ids, multi: { min: 0, max: Math.min(2, ids.length) }, sel: [], noCancel: true, title: 'Domination du néant : choisis jusqu’à 2 cartes adverses à détruire' };
    return;
  }
  const units = ids.filter(i => i < 10).sort((a, b) => gcAtk(os, D.field[os][b]) - gcAtk(os, D.field[os][a]));
  const spells = ids.filter(i => i >= 10);
  gcAelysDestroy(side, units.concat(spells).slice(0, 2));
}

function gcAelysDestroy(side, sel) {
  const D = gcD;
  const os = side === 'p' ? 'e' : 'p';
  sel.forEach(id => {
    if(id >= 10){
      const k = id - 10;
      const e = D.spell[os][k];
      if(!e) return;
      D.spell[os][k] = null;
      D.gy[os]++;
      D.gyc[os].push(e.u);
      D.fx.push({ k: 'die', side: os, row: 's', i: k, img: '' });
      gcLog('Domination du néant détruit ' + (e.set ? 'une carte posée' : e.u.c.name) + '.');
      gcSpellGone(os, e);
      gcWeaveMark(os);
    } else {
      const s = D.field[os][id];
      if(!s) return;
      gcLog('Domination du néant détruit ' + (s.down ? 'un monstre face cachée' : s.u.c.name) + '.');
      gcKill(os, id, true);
    }
  });
}

// Le prix de la création : un monstre adverse vient d'être détruit.
function gcAelysOnDestroy(destroyed) {
  const D = gcD;
  const os = destroyed === 'p' ? 'e' : 'p';
  if(gcDecreeActive(os)) return;
  let any = false;
  D.field[os].forEach((s) => {
    if(s && !s.down && gcIsAelys(s.u)){ s.ba = (s.ba || 0) + 500; any = true; gcLog('Le prix de la création : ' + s.u.c.name + ' gagne 500 ATK.'); }
  });
  if(!any) return;
  D.opt = D.opt || { p: {}, e: {} };
  D.opt[os] = D.opt[os] || {};
  if(D.opt[os].aelysBan === D.turn || !D.hand[destroyed].length) return;
  D.opt[os].aelysBan = D.turn;
  const k = Math.floor(Math.random() * D.hand[destroyed].length);
  const u = D.hand[destroyed].splice(k, 1)[0];
  gcLog('Le prix de la création : ' + u.c.name + ' est banni de la main ' + (gcPv ? 'de ' + gcPvN(destroyed) : destroyed === 'p' ? 'de ta main' : 'adverse') + '.');
}

// Toutes celles qu'il faudra : une fois par duel, sauve Aelys (ou les PV) en sacrifiant tous les autres monstres.
function gcAelysIII(side, why) {
  const D = gcD;
  D.aelysUsed = D.aelysUsed || {};
  if(D.aelysUsed[side] || gcDecreeActive(side)) return false;
  const k = D.field[side].findIndex((s) => s && !s.down && gcIsAelys(s.u));
  if(k < 0) return false;
  D.aelysUsed[side] = true;
  const A = D.field[side][k];
  let n = 0;
  D.field[side].forEach((s, i) => { if(s && i !== k){ gcRemove(side, i, true); n++; } });
  D.aelysG = { side, uid: A.u.uid, t: D.turn };
  if(D.who === side){
    if(A.attacked){ A.attacked = false; A.xa = D.turn; A.xaUsed = true; }
    else { A.xa = D.turn; A.xaUsed = false; }
  }
  gcLog('Toutes celles qu’il faudra : ' + n + ' monstre' + (n > 1 ? 's' : '') + ' sacrifié' + (n > 1 ? 's' : '') + ' — ' + A.u.c.name + ' ne peut plus être détruite ce tour, ses ATK sont doublées' + (D.who === side ? ' et elle peut attaquer une fois de plus.' : '.') + (why === 'lp' ? ' Les dégâts sont annulés.' : ''));
  D.fx.push({ k: 'efx', side, name: 'Toutes celles qu’il faudra', cid: A.u.c.id, img: '', txt: 'Aelys ne peut plus être détruite ce tour, ses ATK sont doublées.', t: 'piege' });
  return true;
}

// Éditeur de deck : fiche de la carte survolée (type, stats, effet complet, passifs des Oxiriens).
function gcDeckPeek(id) {
  const el = document.getElementById('gkPeek');
  const c = gcFind(id);
  if(!el || !c) return;
  const sv = gcStats(c);
  const ct = gcCType(c);
  const f = gcFxOf(c.id);
  const fx = f && f.what ? gcFxText(f) : '';
  const fake = { c, k: ct, eq: ct === 'equip', lv: sv.lv, atk: sv.atk, def: sv.def };
  const type = ct === 'magie' ? (f && f.type === 'magiec' ? 'Magie continue' : 'Magie') : ct === 'piege' ? 'Piège' : ct === 'equip' ? 'Magie d’équipement' : (GC_KINDS[c.kind] || 'Unité');
  const stats = ct === 'equip' ? `+${sv.atk} ATK · +${sv.def} DEF` : ct === 'unit' ? `Niveau ${sv.lv} · ${sv.atk} ATK · ${sv.def} DEF · ${gcIsDivineU(fake) ? '3 sacrifices (divin)' : gcTrib(sv.lv) ? gcTrib(sv.lv) + ' sacrifice' + (gcTrib(sv.lv) > 1 ? 's' : '') : 'sans sacrifice'}` : '';
  const extra = gcIsIsolde(fake) ? GC_ISOLDE_TXT : gcIsAelys(fake) ? GC_AELYS_TXT : '';
  el.innerHTML = `<div class="gk-peek-in"><div class="gk-peek-card">${gcCardHtml(c, {})}</div><div class="gk-peek-txt"><small>${esc(type.toUpperCase())} · ${c.r === 'o' ? 'OXIRIEN' : '★'.repeat(Number(c.r))}</small><b>${esc(c.name)}</b>${stats ? `<em>${esc(stats)}</em>` : ''}${fx ? `<p class="fx">✦ ${esc(fx)}</p>` : ''}${extra ? `<p class="fx div">✦ ${esc(extra)}</p>` : ''}${gcIsDivineU(fake) ? '<p class="div">◆ Divin : jamais face cachée ni invoqué spécialement, insensible aux effets adverses.</p>' : ''}${!fx && !extra && c.sub ? `<p>${esc(c.sub)}</p>` : ''}</div></div>`;
}

/* ----- Notes de patch : chaque modification de carte (effet, type, stats, rareté, nom, retrait…) est notée
   automatiquement avec son auteur et le détail avant → après ; tous les joueurs du gacha peuvent les lire. ----- */
function gcCardSnap(id) {
  if(!id) return null;
  const c = gcPool(true).find(x => x.id === id);
  if(!c) return null;
  const st = gcLoad();
  const ct = gcCType(c);
  const f = gcFxOf(id);
  const sv = gcStats(c);
  const type = ct === 'magie' ? (f && f.type === 'magiec' ? 'Magie continue' : 'Magie') : ct === 'piege' ? 'Piège' : ct === 'equip' ? 'Magie d’équipement' : 'Unité (' + (GC_KINDS[c.kind] || '') + ')';
  return { name: c.name, type, r: c.r, lv: ct === 'unit' ? sv.lv : 0, atk: ct === 'unit' || ct === 'equip' ? sv.atk : 0, def: ct === 'unit' || ct === 'equip' ? sv.def : 0, fx: f && f.what ? gcFxText(f) : '', hid: !!(st.hidden && st.hidden[id]) };
}

function gcNoteDiff(id, before, label) {
  const after = gcCardSnap(id);
  const ref = after || before;
  if(!ref) return;
  const RL = { '3': '★★★', '4': '★★★★', '5': '★★★★★', 'o': 'Oxirien' };
  const ch = [];
  if(before && after){
    if(before.name !== after.name) ch.push('Nom : ' + before.name + ' → ' + after.name);
    if(before.type !== after.type) ch.push('Type : ' + before.type + ' → ' + after.type);
    if(before.r !== after.r) ch.push('Rareté : ' + (RL[before.r] || before.r) + ' → ' + (RL[after.r] || after.r));
    const same = before.type === after.type;
    if(same && before.lv !== after.lv && after.lv) ch.push('Niveau : ' + before.lv + ' → ' + after.lv);
    if(same && before.atk !== after.atk) ch.push('ATK : ' + before.atk + ' → ' + after.atk);
    if(same && before.def !== after.def) ch.push('DEF : ' + before.def + ' → ' + after.def);
    if(before.fx !== after.fx) ch.push(!before.fx ? 'Effet ajouté : « ' + after.fx + ' »' : !after.fx ? 'Effet retiré (avant : « ' + before.fx + ' »)' : 'Effet : « ' + before.fx + ' » → « ' + after.fx + ' »');
  } else if(after){
    ch.push(after.type + ' · ' + (RL[after.r] || after.r) + (after.lv ? ' · niveau ' + after.lv : '') + (after.atk || after.def ? ' · ' + after.atk + ' ATK / ' + after.def + ' DEF' : ''));
    if(after.fx) ch.push('Effet : « ' + after.fx + ' »');
  }
  const silent = ['Carte retirée du gacha', 'Carte remise dans le gacha', 'Carte supprimée', 'Nouvelle carte', 'Carte rétablie (version du site)'].indexOf(label) < 0;
  if(silent && !ch.length) return;
  gcNoteAdd({ cid: id, name: ref.name, label, ch });
}

function gcNotesList() {
  const d = (cityPagesCache)['gacha-notes'];
  return (d && gcParse(d.notesj)) || [];
}

function gcNoteAdd(n) {
  if(!gcAllowed()) return;
  const arr = gcNotesList();
  arr.unshift({ ...n, t: Date.now(), by: gcMe() });
  const j = JSON.stringify(arr.slice(0, 400));
  (cityPagesCache)['gacha-notes'] = { ...((cityPagesCache)['gacha-notes'] || {}), notesj: j };
  writeCityPatch('gacha-notes', { notesj: j }).catch(err => console.error('Notes de patch non enregistrées', err));
}

function gcNotesSeenKey() {
  return 'gcNotesSeen-' + gcMe();
}

function gcNotesUnread() {
  const L = gcNotesList();
  if(!L.length) return false;
  let seen = 0;
  try { seen = Number(localStorage.getItem(gcNotesSeenKey()) || 0); } catch(e){ seen = 0; }
  return L.some((n) => n.t > seen && n.by !== gcMe());
}

function gcNotesHtml() {
  const L = gcNotesList();
  try { localStorage.setItem(gcNotesSeenKey(), String(Date.now())); } catch(e){ /* stockage indisponible */ }
  const dot = document.getElementById('gcNotesDot');
  if(dot) dot.hidden = true;
  if(!L.length) return `<section class="gc-notes"><div class="gc-bn-k">NOTES DE PATCH</div><p class="gc-empty">Aucune modification de carte pour l’instant. Chaque changement (effet, type, stats, rareté, retrait…) apparaîtra ici automatiquement.</p></section>`;
  let day = '';
  const out = [];
  L.forEach((n) => {
    const d = new Date(n.t);
    const dk = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    if(dk !== day){ day = dk; out.push(`<h4 class="gc-note-day">${esc(dk)}</h4>`); }
    const c = gcCardById(n.cid);
    out.push(`<article class="gc-note-it"><button type="button" class="gc-note-art" onclick="gcOpenCard('${escAttr(n.cid)}')"${c && c.img ? ` style="background-image:url('${escAttr(c.img)}')"` : ''}>${c && c.img ? '' : esc(gcInitials(n.name || '?'))}</button><div class="gc-note-body"><div class="gc-note-h"><b>${esc(n.name)}</b><em>${esc(n.label)}</em><small>${esc(gcName(n.by))} · ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</small></div>${(n.ch || []).length ? `<ul>${n.ch.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></article>`);
  });
  return `<section class="gc-notes"><div class="gc-bn-k">NOTES DE PATCH</div><p class="gc-notes-sub">Toutes les modifications de cartes, de la plus récente à la plus ancienne. Elles s’appliquent aux duels suivants (un duel en cours garde les réglages de son début).</p>${out.join('')}</section>`;
}
function renderCompte() {
    if (!isLoggedIn()) {
        return `<div class="empty-state">Connecte-toi pour accéder à ton compte.</div>`;
    }
    const avatar = getAvatar();
    const pages = getCustomPagesRaw();
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Mon compte</div>
    <h1 style="font-size:26px; margin-bottom:20px;">Mon compte</h1>

    <div class="account-section">
      <h2 class="account-section-title">Photo de profil</h2>
      <div class="avatar-row">
        <div class="avatar-preview">${avatar ? `<img src="${avatar}" alt="Avatar">` : `<span>A</span>`}</div>
        <div class="avatar-actions">
          <label class="btn btn-ghost avatar-upload-btn">
            Changer la photo
            <input type="file" accept="image/*" style="display:none" onchange="if(this.files && this.files[0]) setAvatarFromFile(this.files[0])">
          </label>
          ${avatar ? `<span class="btn btn-ghost" onclick="removeAvatar()">Retirer</span>` : ''}
        </div>
      </div>
    </div>

    <div class="account-section">
      <h2 class="account-section-title">Demandes de fiche</h2>
      <p style="color:var(--text-dim); font-size:12.5px; margin-bottom:14px;">
        Les fiches de personnage envoyées via « Demande de fiche », en attente de validation. Tant
        qu'une demande n'est pas validée, seul son auteur peut la modifier ou la retirer ; une fois
        validée, elle rejoint la page Personnages.
      </p>
      <div class="account-list">
        ${ficheRequestsCache.length ? ficheRequestsCache.map(r => `
          <div class="account-list-row">
            <span>${esc(r.name)} <span style="color:var(--text-dim); font-size:12px;">— ${esc(r.tagline)}</span></span>
            <span style="display:flex; gap:8px; flex-wrap:wrap;">
              ${isMyFicheRequest(r) ? `
              <span class="btn btn-ghost" onclick="editFicheRequest('${r.id}')">Modifier</span>
              <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cette demande ?')){ deleteFicheRequest('${r.id}'); }">Supprimer</span>` : ''}
              <span class="btn btn-primary" onclick="validateFicheRequest('${r.id}')">Valider</span>
            </span>
          </div>`).join('') : `<div class="empty-state">Aucune demande de fiche en attente.</div>`}
      </div>
    </div>

    <div class="account-section">
      <h2 class="account-section-title">Onglets de navigation personnalisés</h2>
      <p style="color:var(--text-dim); font-size:12.5px; margin-bottom:14px;">
        Crée un nouvel onglet dans la barre de navigation, visible par tous les visiteurs du site (règles du RP, annonces…).
      </p>
      <div class="write-form" style="max-width:520px; margin-bottom:20px;">
        <div class="write-row"><label>Nom de l'onglet</label><input id="cnpLabel" type="text" placeholder="Ex : Règles du RP"></div>
        <div class="write-row">
          <label>Contenu (un paragraphe par bloc de lignes)</label>
          <textarea id="cnpBody" rows="6"></textarea>
          <div class="write-hint">Astuce : les lignes qui se suivent forment un même paragraphe — laisse une ligne vide pour commencer un nouveau paragraphe, ou entoure tout le texte d'un paragraphe de parenthèses <code>( )</code> pour être sûr qu'il reste groupé. Commence une ligne par <code># </code> pour un titre de section, <code>- </code> pour une liste à puces, ou <code>&gt; </code> pour une citation encadrée. Entoure un mot de <code>**</code> pour le mettre en gras. Écris <code>[code]</code> suivi du texte caché puis <code>]</code> pour créer une archive verrouillée déverrouillable avec ce code (ex : <code>[1234]texte secret]</code>).</div>
        </div>
        <div class="write-error" id="cnpError"></div>
        <span class="btn btn-primary" onclick="addCustomNavPage()">Ajouter l'onglet</span>
      </div>
      <div class="account-list">
        ${pages.length ? pages.map(p => `
          <div class="account-list-row">
            <span onclick="navigate('page-${p.id}')" style="cursor:pointer;">${esc(p.label)}</span>
            <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cet onglet ?')){ deleteCustomNavPage('${p.id}'); }">Supprimer</span>
          </div>`).join('') : `<div class="empty-state">Aucun onglet personnalisé pour l'instant.</div>`}
      </div>
    </div>
  `;
}
/* ---------------- FACTIONS (page Personnages façon Wuthering Waves) ---------------- */
const FACTIONS = [
    { id: 'halcyon', name: 'Halcyon', color: '178,58,58',
        desc: "L'organisation qui conçoit et augmente les hybrides de rang, les employant comme armes vivantes sur le champ de bataille.",
        iconPath: '<circle cx="12" cy="12" r="9"/><path d="M8 14l4-4 4 4"/><circle cx="12" cy="9" r="1.3" fill="currentColor" stroke="none"/>' },
    { id: 'bannis', name: 'Les Bannis', color: '196,201,209',
        desc: "D'anciens gardes royaux et soldats en exil, fidèles à un serment que le royaume a trahi.",
        iconPath: '<circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>' },
    { id: 'conclave', name: 'Conclave Ivoire', color: '138,149,166',
        desc: "Un ordre voué à préserver la mémoire de l'âge d'avant la chute et à protéger les ruines sacrées.",
        iconPath: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="5.2" ry="3"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>' },
    { id: 'aurora', name: 'Direction Aurore', color: '112,176,186',
        desc: "Une organisation technologique moderne qui cartographie et exploite les vestiges de l'ancien monde.",
        iconPath: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/><line x1="12" y1="5.5" x2="12" y2="8.4"/><line x1="12" y1="15.6" x2="12" y2="18.5"/><line x1="5.5" y1="12" x2="8.4" y2="12"/><line x1="15.6" y1="12" x2="18.5" y2="12"/>' },
    { id: 'errants', name: 'Les Errants', color: '178,120,90',
        desc: "Marchands, éclaireurs et vagabonds sans allégeance, qui traversent les régions au fil de leurs intérêts.",
        iconPath: '<circle cx="12" cy="12" r="9"/><path d="M15.2 8.8l-2 6.4-6.4 2 2-6.4 6.4-2z"/>' },
];
const SQUADS = [
    { id: 'oracle', name: 'Escadron Oracle', category: "Escadron d'élite",
        desc: "Une unité d'élite de Halcyon commandée par Sariah Frosleaf, vouée à l'annihilation d'Oxiri." },
];
const ORGANISATIONS = [
    { id: 'halcyon', name: 'Halcyon', tag: 'HALCYON', category: "Organisation Oxirienne",
        desc: "L'organisation qui conçoit et augmente les hybrides de rang, les employant comme armes vivantes sur le champ de bataille." },
];
let organisationDocsCache = [];
function getAllOrganisations() {
    const overridesById = {};
    const customList = [];
    organisationDocsCache.forEach(doc => {
        if (ORGANISATIONS.some(o => o.id === doc.id)) overridesById[doc.id] = doc;
        else customList.push({
            id: doc.id, name: doc.name || '', desc: doc.desc || '',
            tag: doc.tag, category: doc.category, image: doc.image, logo: doc.logo, music: doc.music, body: doc.body,
        });
    });
    const merged = ORGANISATIONS.map(o => {
        const ov = overridesById[o.id];
        if (!ov) return o;
        return {
            ...o,
            name: ov.name || o.name,
            desc: ov.desc || o.desc,
            tag: ov.tag !== undefined ? ov.tag : o.tag,
            category: ov.category !== undefined ? ov.category : o.category,
            image: ov.image !== undefined ? ov.image : o.image,
            logo: ov.logo !== undefined ? ov.logo : o.logo,
            music: ov.music !== undefined ? ov.music : o.music,
            body: ov.body !== undefined ? ov.body : o.body,
        };
    });
    return [...merged, ...customList];
}
const HALCYON_HIERARCHY = [
    { id: 'dirigeant', label: 'Dirigeant',
        desc: ["Il y a tout d'abord le dirigeant, celui à la tête de la société. Il est celui qui dirige les opérations et dont la voix porte sur tout le monde. Les théories sont nombreuses sur la puissance et le réel but de cette personne, mais pour le moment il ne fait « qu'avancer le monde vers un avenir meilleur » selon ses dires."],
        memberIds: [] },
    { id: 'bras-droit', label: 'Bras droit',
        desc: ["Il est le second du dirigeant : il peut prendre des décisions importantes et diriger les opérations en son absence, et reste le premier fil conducteur entre la société et celui qui en est à sa tête. Ce rôle exige un lien de confiance très fort avec le dirigeant — même s'il est arrivé d'y voir des personnes… spéciales."],
        memberIds: [] },
    { id: 'rang-s', label: 'Hybrides de rang S',
        desc: ["Généralement les plus puissants, ceux et celles qui ont été couronnés de succès lors de leurs différents combats. Ils sont généralement soit capitaines d'escadrons, soit bras droit de ceux-ci. Il y a très peu d'hybrides de rang S, les personnes capables d'atteindre ce stade étant rares."],
        memberIds: ['sariah-frosleaf'] },
    { id: 'rang-a', label: 'Hybrides de rang A',
        desc: ["Ce sont les plus nombreux : généralement ceux et celles qui ont déjà pas mal d'expérience, qui connaissent bien la dure vie sur le terrain et ce que c'est que de se battre contre Oxiri. Tous ont fini leur processus de formation et se battent pour protéger leur monde… (enfin, normalement)."],
        memberIds: ['alice-alfreya', 'thorne-adell'] },
    { id: 'rang-b', label: 'Hybrides de rang B',
        desc: ["Ce sont celles et ceux qui commencent ou sont en cours de formation ; ils découvrent ce qu'ils vont devoir vivre pour leur futur. Beaucoup abandonnent très tôt et peu restent. C'est un peu la phase de sélection, où certains sont gardés à l'œil car possédant des aptitudes différentes qui leur permettraient d'atteindre les plus hauts sommets."],
        memberIds: ['nyx-sorel', 'vesper-kaine'] },
    { id: 'stagiaire', label: 'Stagiaire',
        desc: ["Ooofff… vous êtes des stagiaires, ici pour observer et apprendre de l'organisation. N'oublie pas de faire signer ta convention !"],
        memberIds: [] },
];
function getAllHierarchyTiers() {
    const baseIds = new Set(HALCYON_HIERARCHY.map(t => t.id));
    const overrides = new Map(halcyonTierDocsCache.map(d => [d.id, d]));
    const merged = HALCYON_HIERARCHY.map((t, i) => {
        const o = overrides.get(t.id);
        const basePosition = i * 10;
        return o ? { ...t, label: o.label ?? t.label, desc: (o.desc && o.desc.length ? o.desc : t.desc), memberIds: o.memberIds ?? t.memberIds, position: o.position ?? basePosition } : { ...t, position: basePosition };
    });
    const customs = halcyonTierDocsCache.filter(d => !baseIds.has(d.id)).map(d => ({
        id: d.id, label: d.label || 'Nouveau palier', desc: (d.desc && d.desc.length ? d.desc : []), memberIds: [],
        position: typeof d.position === 'number' ? d.position : 9999,
    }));
    return [...merged, ...customs].sort((a, b) => a.position - b.position);
}
function factionIconSvg(id, size) {
    const f = FACTIONS.find(x => x.id === id);
    if (!f)
        return '';
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">${f.iconPath}</svg>`;
}
const rosterStates = {};
function getRosterState(rosterId) {
    return rosterStates[rosterId] || null;
}
const ROSTER_STEP_X_DESKTOP = 128;
const ROSTER_STEP_X_MOBILE = 88;
function rosterCard3dHtml(rosterId, e, index) {
    const f = FACTIONS.find(x => x.id === e.faction);
    const fclr = f ? f.color : '196,201,209';
    const visual = e.image
        ? `<img src="${e.image}" alt="${esc(e.name)}" draggable="false">`
        : `<div class="roster-card-glyph">${esc(e.name.charAt(0))}</div>`;
    const pips = e.rarity === 'rare' ? '✦ ✦ ✦' : '✦';
    return `
    <div class="roster-3d-card" data-index="${index}" data-flip="0" style="--fclr:${fclr}" onmouseenter="onRosterCardHoverStart('${rosterId}', ${index})" onmouseleave="onRosterCardHoverEnd('${rosterId}', ${index})">
      <div class="roster-3d-card-inner">
        <div class="roster-card-edge roster-card-edge-r"></div>
        <div class="roster-card-edge roster-card-edge-l"></div>
        <div class="roster-card-face roster-card-front">
          ${visual}
          <div class="roster-card-shine"></div>
          <div class="roster-card-info">
            <div class="roster-card-name">${esc(e.name)}</div>
            <div class="roster-card-tag">${esc(e.tagline)}</div>
          </div>
        </div>
        <div class="roster-card-face roster-card-back">
          <span class="roster-card-back-corner tl">✦</span>
          <span class="roster-card-back-corner tr">✦</span>
          <span class="roster-card-back-corner bl">✦</span>
          <span class="roster-card-back-corner br">✦</span>
          <div class="roster-card-back-emblem">${e.faction === 'halcyon' ? `<img class="roster-card-back-logo" src="${encodeURI(HALCYON_LOGO)}" alt="Halcyon">` : (e.faction ? factionIconSvg(e.faction, 84) : '')}</div>
          <div class="roster-card-back-divider"></div>
          <div class="roster-card-back-name">${esc(e.name)}</div>
          <div class="roster-card-back-pips">${pips}</div>
          <div class="roster-card-back-sheen"></div>
        </div>
      </div>
    </div>`;
}
function rosterBubbleHtml(rosterId, e) {
    const c = CATS[e.cat];
    return `
    <button class="roster-bubble-close" onclick="closeRosterBubble('${rosterId}')" aria-label="Fermer">✕</button>
    <div class="roster-info-eyebrow">${esc(c.label)} · ${e.rarity === 'rare' ? 'Notable' : 'Commun'}</div>
    <div class="roster-info-name">${esc(e.name)}</div>
    ${e.quote ? `<div class="roster-info-quote">${esc(e.quote)}</div>` : ''}
    <div class="roster-info-summary">${esc(e.summary)}</div>
    <span class="btn btn-primary roster-info-link" onclick="navigate('entry-${e.id}')">Plus d'infos →</span>
  `;
}
function factionNameForEntry(e) {
    const f = FACTIONS.find(x => x.id === e.faction);
    return f ? f.name : (e.factionLabel || '');
}
let persoFactionFilter = '';
let persoSearch = '';
function persoFactionKey(e) {
    const n = factionNameForEntry(e).trim();
    return n ? n.toLowerCase() : '__none';
}
function persoNormalize(s) {
    return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
function persoFactionOptions(all) {
    const seen = new Map();
    let hasNone = false;
    all.forEach(e => {
        const k = persoFactionKey(e);
        if (k === '__none') { hasNone = true; return; }
        if (!seen.has(k)) seen.set(k, capitalize(factionNameForEntry(e).trim()));
    });
    const opts = Array.from(seen, ([key, label]) => ({ key, label }));
    opts.sort((a, b) => (a.key === 'halcyon' ? -1 : b.key === 'halcyon' ? 1 : a.label.localeCompare(b.label, 'fr')));
    if (hasNone) opts.push({ key: '__none', label: 'Autre' });
    return opts;
}
function filteredPersonnages(all) {
    const q = persoNormalize(persoSearch.trim());
    return all.filter(e => (!persoFactionFilter || persoFactionKey(e) === persoFactionFilter) &&
        (!q || persoNormalize(e.name).includes(q)));
}
function persoCardHtml(e, index) {
    const factionName = factionNameForEntry(e).trim() || 'Autre';
    return `
    <div class="perso-card" onclick="navigate('entry-${e.id}')">
      <span class="perso-card-bar"></span>
      <div class="perso-card-img">
        ${e.image
          ? `<img src="${encodeURI(e.image)}" alt="${esc(e.name)}" style="${e.imagePos ? `object-position:${e.imagePos}` : ''}">`
          : `<div class="perso-card-noimg">${esc(e.name.charAt(0))}</div>`}
      </div>
      <div class="perso-card-scan"></div>
      <span class="perso-card-num">${String(index + 1).padStart(2, '0')}</span>
      <div class="perso-card-label">
        <span class="perso-card-code">${esc(factionName)}</span>
        <span class="perso-card-name">${esc(e.name)}</span>
      </div>
    </div>`;
}
function persoGridInnerHtml(all) {
    const list = filteredPersonnages(all);
    if (!all.length)
        return `<div class="roster-empty">Aucun personnage recensé pour l'instant.</div>`;
    if (!list.length)
        return `<div class="roster-empty">Aucun personnage ne correspond à ta recherche.</div>`;
    return `<div class="perso-grid">${list.map(e => persoCardHtml(e, all.indexOf(e))).join('')}</div>`;
}
function refreshPersoGrid() {
    const all = ENTRIES.filter(e => e.cat === 'personnages');
    const grid = document.getElementById('persoGrid');
    if (grid)
        grid.innerHTML = persoGridInnerHtml(all);
    const count = document.getElementById('persoCount');
    if (count)
        count.textContent = `${filteredPersonnages(all).length} / ${all.length}`;
    const clear = document.getElementById('persoSearchClear');
    if (clear)
        clear.style.visibility = persoSearch ? 'visible' : 'hidden';
}
function onPersoFilterChange() {
    const sel = document.getElementById('persoFactionSelect');
    persoFactionFilter = sel ? sel.value : '';
    refreshPersoGrid();
}
function onPersoSearchInput() {
    const input = document.getElementById('persoSearchInput');
    persoSearch = input ? input.value : '';
    refreshPersoGrid();
}
function clearPersoSearch() {
    persoSearch = '';
    const input = document.getElementById('persoSearchInput');
    if (input) {
        input.value = '';
        input.focus();
    }
    refreshPersoGrid();
}
function renderPersonnagesRoster() {
    const all = ENTRIES.filter(e => e.cat === 'personnages');
    const options = persoFactionOptions(all);
    if (persoFactionFilter && !options.some(o => o.key === persoFactionFilter))
        persoFactionFilter = '';
    return `
    <div class="perso-page">
      <div class="perso-bg"><div class="perso-bg-scan"></div></div>
      <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Personnages</div>
      <h1 style="font-size:26px; margin-bottom:20px;">Personnages</h1>
      <div class="perso-toolbar">
        <select id="persoFactionSelect" class="perso-select" onchange="onPersoFilterChange()">
          <option value="">Toutes les factions</option>
          ${options.map(o => `<option value="${escAttr(o.key)}" ${o.key === persoFactionFilter ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
        </select>
        <div class="perso-search">
          <input id="persoSearchInput" type="text" placeholder="Chercher par Nom" value="${escAttr(persoSearch)}" oninput="onPersoSearchInput()" autocomplete="off">
          <span id="persoSearchClear" class="perso-search-clear" style="visibility:${persoSearch ? 'visible' : 'hidden'}" onclick="clearPersoSearch()">✕</span>
        </div>
        <div class="perso-count">Personnages <b id="persoCount">${filteredPersonnages(all).length} / ${all.length}</b></div>
      </div>
      <div id="persoGrid">${persoGridInnerHtml(all)}</div>
    </div>
  `;
}
const ROSTER_MAX_VISIBLE = 3;
// Les cartes se répartissent sur toute la largeur du cadre plutôt que de
// rester tassées au centre : le pas horizontal dépend de la largeur réelle
// de la scène, pas d'une valeur fixe pensée pour un site plus étroit.
// Utilisée à la fois pour positionner les cartes et pour déduire, au clic,
// laquelle a été visée — les deux doivent rester en phase.
function rosterStepX(rosterId, isMobile) {
    const stage = document.getElementById('rosterStage-' + rosterId);
    const stageWidth = (stage ? stage.clientWidth : 0) || (isMobile ? 360 : 900);
    const base = isMobile ? ROSTER_STEP_X_MOBILE : ROSTER_STEP_X_DESKTOP;
    const proportional = stageWidth * (isMobile ? 0.16 : 0.19);
    return Math.min(320, Math.max(base, proportional));
}
function layoutRosterStage(rosterId) {
    const state = getRosterState(rosterId);
    if (!state)
        return;
    const stageCards = document.getElementById('rosterStageCards-' + rosterId);
    if (!stageCards)
        return;
    const { selected } = state;
    const isMobile = window.innerWidth < 700;
    const maxVisible = ROSTER_MAX_VISIBLE;
    const stepX = rosterStepX(rosterId, isMobile);
    const stepRotate = 26;
    const stepZ = 140;
    Array.from(stageCards.children).forEach(child => {
        const el = child;
        const idx = Number(el.dataset.index);
        const offset = idx - selected;
        const abs = Math.abs(offset);
        const clamped = Math.max(-maxVisible, Math.min(maxVisible, offset));
        const x = clamped * stepX;
        const rotate = clamped * -stepRotate;
        const z = offset === 0 ? 60 : -abs * stepZ;
        const scale = offset === 0 ? 1.08 : Math.max(0.6, 1 - abs * 0.14);
        const opacity = abs > maxVisible ? 0 : Math.max(0, 1 - abs * 0.28);
        el.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotate}deg) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(100 - abs);
        el.classList.toggle('is-active', offset === 0);
        el.dataset.flip = '0';
        const inner = el.querySelector('.roster-3d-card-inner');
        const shine = el.querySelector('.roster-card-shine');
        if (inner)
            inner.style.transform = '';
        if (shine)
            shine.style.opacity = '0';
    });
}
function openRosterBubble(rosterId, index) {
    const state = getRosterState(rosterId);
    if (!state)
        return;
    const e = state.list[index];
    const bubble = document.getElementById('rosterBubble-' + rosterId);
    if (!bubble || !e)
        return;
    bubble.innerHTML = rosterBubbleHtml(rosterId, e);
    bubble.classList.add('open');
}
function closeRosterBubble(rosterId) {
    const bubble = document.getElementById('rosterBubble-' + rosterId);
    if (bubble)
        bubble.classList.remove('open');
}
// La bulle d'info ne s'ouvre plus au clic : elle apparaît quand la souris
// reste posée quelques instants sur la carte active, et se referme dès
// qu'on la retire (comme une infobulle).
let rosterHoverTimer = null;
function onRosterCardHoverStart(rosterId, index) {
    const state = getRosterState(rosterId);
    if (!state || index !== state.selected)
        return;
    if (rosterDrag.active)
        return;
    if (rosterHoverTimer !== null)
        return;
    rosterHoverTimer = window.setTimeout(() => {
        rosterHoverTimer = null;
        openRosterBubble(rosterId, index);
    }, 650);
}
function onRosterCardHoverEnd(rosterId, _index) {
    if (rosterHoverTimer !== null) {
        clearTimeout(rosterHoverTimer);
        rosterHoverTimer = null;
    }
    closeRosterBubble(rosterId);
}
// Le clic, lui, ouvre la fiche en grand : la carte zoome au centre de
// l'écran avec ses informations qui apparaissent de part et d'autre.
function rosterZoomHtml(e) {
    const c = CATS[e.cat];
    const f = FACTIONS.find(x => x.id === e.faction);
    const fclr = f ? f.color : '196,201,209';
    const visual = e.image
        ? `<img src="${e.image}" alt="${esc(e.name)}">`
        : `<div class="roster-zoom-glyph">${esc(e.name.charAt(0))}</div>`;
    return `
    <div class="roster-zoom-panel roster-zoom-panel-left">
      <div class="roster-info-eyebrow">${esc(c.label)} · ${e.rarity === 'rare' ? 'Notable' : 'Commun'}</div>
      <div class="roster-zoom-name">${esc(e.name)}</div>
      <div class="roster-zoom-tag">${esc(e.tagline)}</div>
      ${e.quote ? `<div class="roster-info-quote">${esc(e.quote)}</div>` : ''}
    </div>
    <div class="roster-zoom-card" style="--fclr:${fclr}">${visual}</div>
    <div class="roster-zoom-panel roster-zoom-panel-right">
      <div class="roster-info-summary">${esc(e.summary)}</div>
      <div class="roster-zoom-facts">
        ${Object.entries(e.info).map(([k, v]) => `<div class="roster-zoom-fact"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('')}
      </div>
      <span class="btn btn-primary roster-info-link" onclick="navigate('entry-${e.id}')">Plus d'infos →</span>
    </div>
  `;
}
function openRosterZoom(rosterId, index) {
    const state = getRosterState(rosterId);
    if (!state)
        return;
    const e = state.list[index];
    if (!e)
        return;
    closeRosterBubble(rosterId);
    let overlay = document.getElementById('rosterZoomOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'rosterZoomOverlay';
        overlay.className = 'roster-zoom-overlay';
        overlay.innerHTML = `<div class="roster-zoom-backdrop" onclick="closeRosterZoom()"></div>
      <button class="roster-zoom-close" onclick="closeRosterZoom()" aria-label="Fermer">✕</button>
      <div class="roster-zoom-stage" id="rosterZoomStage"></div>`;
        document.body.appendChild(overlay);
    }
    const stage = document.getElementById('rosterZoomStage');
    if (stage)
        stage.innerHTML = rosterZoomHtml(e);
    requestAnimationFrame(() => { overlay.classList.add('open'); });
}
function closeRosterZoom() {
    const overlay = document.getElementById('rosterZoomOverlay');
    if (overlay)
        overlay.classList.remove('open');
}
// Les cartes latérales sont fortement inclinées en 3D (rotateY) : leur zone
// réellement cliquable (après transform) est bien plus petite et décalée que
// leur silhouette visible, ce qui les rend quasi impossibles à cliquer avec
// précision. On délègue donc le clic au conteneur (non transformé) et on
// déduit la carte visée à partir de la position horizontale du clic.
function onRosterStageClick(rosterId, ev) {
    if (rosterDrag.moved) {
        rosterDrag.moved = false;
        return;
    }
    const state = getRosterState(rosterId);
    if (!state || !state.list.length)
        return;
    const stage = document.getElementById('rosterStage-' + rosterId);
    if (!stage)
        return;
    const rect = stage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const isMobile = window.innerWidth < 700;
    const stepX = rosterStepX(rosterId, isMobile);
    const offset = Math.round((ev.clientX - centerX) / stepX);
    const target = Math.max(0, Math.min(state.list.length - 1, state.selected + offset));
    state.selected = target;
    layoutRosterStage(rosterId);
    openRosterZoom(rosterId, target);
}
let rosterWheelLock = false;
function onRosterStageWheel(rosterId, ev) {
    const state = getRosterState(rosterId);
    if (!state || !state.list.length)
        return;
    const dir = ev.deltaY > 0 ? 1 : -1;
    const next = state.selected + dir;
    if (next < 0 || next >= state.list.length)
        return;
    ev.preventDefault();
    if (rosterWheelLock)
        return;
    closeRosterBubble(rosterId);
    state.selected = next;
    layoutRosterStage(rosterId);
    rosterWheelLock = true;
    setTimeout(() => { rosterWheelLock = false; }, 380);
}
// Effet "vraie carte à jouer" : la carte active suit la souris (léger tilt
// 3D + reflet façon carte holographique), comme si on la tenait en main.
function onRosterStageMouseMove(rosterId, ev) {
    if (rosterDrag.active)
        return;
    const stage = document.getElementById('rosterStage-' + rosterId);
    const active = stage ? stage.querySelector('.roster-3d-card.is-active') : null;
    const inner = active ? active.querySelector('.roster-3d-card-inner') : null;
    const shine = active ? active.querySelector('.roster-card-shine') : null;
    if (!active || !inner)
        return;
    const flip = Number(active.dataset.flip || '0');
    const rect = active.getBoundingClientRect();
    if (ev.clientX < rect.left || ev.clientX > rect.right || ev.clientY < rect.top || ev.clientY > rect.bottom) {
        inner.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)';
        inner.style.transform = `rotateY(${flip}deg)`;
        if (shine)
            shine.style.opacity = '0';
        return;
    }
    const px = (ev.clientX - rect.left) / rect.width;
    const py = (ev.clientY - rect.top) / rect.height;
    const tiltX = (0.5 - py) * 18;
    const tiltY = (px - 0.5) * 18;
    inner.style.transition = 'transform .08s linear';
    inner.style.transform = `rotateY(${flip}deg) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    if (shine) {
        const isFront = Math.abs(flip % 360) === 0;
        shine.style.opacity = isFront ? '0.55' : '0';
        shine.style.setProperty('--mx', `${px * 100}%`);
        shine.style.setProperty('--my', `${py * 100}%`);
    }
}
function onRosterStageMouseLeave(rosterId) {
    if (rosterDrag.active)
        return;
    const stage = document.getElementById('rosterStage-' + rosterId);
    const active = stage ? stage.querySelector('.roster-3d-card.is-active') : null;
    const inner = active ? active.querySelector('.roster-3d-card-inner') : null;
    const shine = active ? active.querySelector('.roster-card-shine') : null;
    if (inner) {
        const flip = Number((active && active.dataset.flip) || '0');
        inner.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)';
        inner.style.transform = `rotateY(${flip}deg)`;
    }
    if (shine)
        shine.style.opacity = '0';
}
// Manipulation directe : on clique-glisse la carte active pour la faire
// tourner librement (jusqu'à 360° et plus) et voir son dos. Au relâchement,
// elle se cale sur la face la plus proche (recto ou verso).
const rosterDrag = { active: false, moved: false, cardEl: null, innerEl: null, startX: 0, startRotation: 0 };
function onRosterStageMouseDown(rosterId, ev) {
    const stage = document.getElementById('rosterStage-' + rosterId);
    const active = stage ? stage.querySelector('.roster-3d-card.is-active') : null;
    if (!active)
        return;
    const rect = active.getBoundingClientRect();
    if (ev.clientX < rect.left || ev.clientX > rect.right || ev.clientY < rect.top || ev.clientY > rect.bottom)
        return;
    const inner = active.querySelector('.roster-3d-card-inner');
    if (!inner)
        return;
    const shine = active.querySelector('.roster-card-shine');
    if (shine)
        shine.style.opacity = '0';
    if (rosterHoverTimer !== null) {
        clearTimeout(rosterHoverTimer);
        rosterHoverTimer = null;
    }
    closeRosterBubble(rosterId);
    rosterDrag.active = true;
    rosterDrag.moved = false;
    rosterDrag.cardEl = active;
    rosterDrag.innerEl = inner;
    rosterDrag.startX = ev.clientX;
    rosterDrag.startRotation = Number(active.dataset.flip || '0');
    inner.style.transition = 'none';
    ev.preventDefault();
}
function onRosterDragMove(ev) {
    if (!rosterDrag.active || !rosterDrag.cardEl || !rosterDrag.innerEl)
        return;
    const dx = ev.clientX - rosterDrag.startX;
    if (Math.abs(dx) > 4)
        rosterDrag.moved = true;
    const rotation = rosterDrag.startRotation + dx * 0.6;
    rosterDrag.cardEl.dataset.flip = String(rotation);
    rosterDrag.innerEl.style.transform = `rotateY(${rotation}deg)`;
}
function onRosterDragEnd() {
    if (!rosterDrag.active)
        return;
    rosterDrag.active = false;
    const cardEl = rosterDrag.cardEl;
    const inner = rosterDrag.innerEl;
    rosterDrag.cardEl = null;
    rosterDrag.innerEl = null;
    if (!cardEl || !inner)
        return;
    const current = Number(cardEl.dataset.flip || '0');
    const nearest = Math.round(current / 180) * 180;
    cardEl.dataset.flip = String(nearest);
    inner.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)';
    inner.style.transform = `rotateY(${nearest}deg)`;
}
function initRosterStage(rosterId) {
    layoutRosterStage(rosterId);
    const stage = document.getElementById('rosterStage-' + rosterId);
    if (stage) {
        stage.addEventListener('click', (ev) => onRosterStageClick(rosterId, ev));
        stage.addEventListener('wheel', (ev) => onRosterStageWheel(rosterId, ev), { passive: false });
        stage.addEventListener('mousedown', (ev) => onRosterStageMouseDown(rosterId, ev));
        stage.addEventListener('mousemove', (ev) => onRosterStageMouseMove(rosterId, ev));
        stage.addEventListener('mouseleave', () => onRosterStageMouseLeave(rosterId));
    }
}
function selectRosterCard(rosterId, index) {
    const state = getRosterState(rosterId);
    if (!state)
        return;
    if (index < 0 || index >= state.list.length)
        return;
    state.selected = index;
    layoutRosterStage(rosterId);
}
function scrollRoster(rosterId, dir) {
    const state = getRosterState(rosterId);
    if (!state)
        return;
    const next = state.selected + dir;
    if (next < 0 || next >= state.list.length)
        return;
    closeRosterBubble(rosterId);
    state.selected = next;
    layoutRosterStage(rosterId);
}
function renderHome() {
    const counts = Object.keys(CATS).reduce((acc, c) => {
        acc[c] = ENTRIES.filter(e => e.cat === c).length + (c === 'objets' ? arsDocs().length : 0);
        return acc;
    }, {});
    const featured = ENTRIES.filter(e => e.cat === 'personnages').slice(-5);
    const total = Object.keys(counts).reduce((n, k) => n + counts[k], 0);
    return `
    <div class="hero">
      <div class="hero-flora"></div>
      <div class="hero-dust" aria-hidden="true">${homeDustHtml()}</div>
      <div class="hero-frame" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i></div>
      <div class="hero-meta hm-l"><span>Codex</span><b>Vivant</b></div>
      <div class="hero-meta hm-r"><span>Fiches</span><b>${total}</b></div>
      <svg class="hero-sigil" viewBox="0 0 24 24" fill="none" stroke="#c4c9d1" stroke-width="1"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><line x1="12" y1="1" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="1" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="23" y2="12"/></svg>
      <div class="hero-eyebrow">Codex non-officiel</div>
      <h1><span class="h1-l" style="--d:.15s">OXIRI</span><span class="h1-l" style="--d:.45s">LE PRIX DE L'AUBE</span></h1>
      <div class="hero-divider"></div>
      <p>Entre les ruines d'un âge oublié et les flèches de verre d'un présent technologique, un même monde continue de se souvenir. Explore ses régions, ses factions et ceux qui portent encore le poids du passé.</p>
      <div class="hero-actions">
        <span class="btn btn-primary" onclick="navigate('cat-personnages')">Parcourir le codex</span>
        <span class="btn btn-ghost" onclick="navigate('carte')">Voir la carte du monde</span>
      </div>
      <div class="hero-scroll" onclick="document.getElementById('homeStart')?.scrollIntoView({behavior:'smooth'})"><span>Descendre</span><i></i></div>
    </div>

    <div class="stats-row" id="homeStart">
      ${Object.entries(CATS).map(([key, c], i) => `
        <div class="stat" onclick="navigate('${key === 'hybrides' ? 'entry-hybrides' : 'cat-' + key}')" title="Ouvrir : ${escAttr(c.label)}">
          <div class="stat-idx">${String(i + 1).padStart(2, '0')}</div>
          <div class="num">${key === 'hybrides' ? '✚' : counts[key]}</div>
          <div class="lbl">${c.label}</div>
          <span class="stat-go">→</span>
        </div>`).join('')}
    </div>

    <div class="section-title home-title">
      <h2>Dernièrement</h2>
      <a onclick="navigate('cat-personnages')">Voir tout →</a>
    </div>
    <div class="featured-grid">
      ${featuredGridHtml(featured)}
    </div>
    ${homeOrganisationsHtml()}
  `;
}
const ORG_FILE_ROTATIONS = [-2.2, 1.4, -0.8, 2, -1.5, 0.9, -2.6, 1.8];
const ORG_TAPES = [
    { top: 6, rot: -9, h: 54, dark: true, dur: 38, rev: false, text: 'ZONE DANGEREUSE', size: 22 },
    { top: 14, rot: 6, h: 92, dark: false, dur: 55, rev: true, text: 'ACCÈS RESTREINT', size: 54, serif: true },
    { top: 24, rot: -4, h: 40, dark: true, dur: 30, rev: false, text: 'NE PAS FRANCHIR — DO NOT CROSS', size: 16 },
    { top: 34, rot: 11, h: 70, dark: false, dur: 46, rev: false, text: 'CLASSIFIÉ — HALCYON', size: 34 },
    { top: 44, rot: -12, h: 100, dark: true, dur: 62, rev: true, text: 'OXIRI', size: 66, serif: true },
    { top: 54, rot: 3, h: 36, dark: false, dur: 26, rev: false, text: 'AUTORISATION REQUISE', size: 14 },
    { top: 63, rot: -7, h: 80, dark: true, dur: 50, rev: false, text: 'ENTROPY DÉTECTÉE', size: 40 },
    { top: 72, rot: 9, h: 46, dark: false, dur: 34, rev: true, text: 'DANGER — ZONE DE CONFINEMENT', size: 20 },
    { top: 81, rot: -3, h: 96, dark: true, dur: 58, rev: false, text: "LE PRIX DE L'AUBE", size: 58, serif: true },
    { top: 90, rot: 7, h: 42, dark: false, dur: 28, rev: true, text: 'PROTOCOLE OMEGA', size: 18 },
    { top: 97, rot: -10, h: 64, dark: true, dur: 44, rev: false, text: 'ACCÈS INTERDIT', size: 30 },
];
function orgTapesHtml() {
    return ORG_TAPES.map(t => {
        const phrase = t.text + (t.serif ? '   ◆   ' : '   ✕   ');
        const reps = Math.max(4, Math.ceil(4600 / (phrase.length * t.size * 0.72)));
        const unit = `<span>${phrase.repeat(reps)}</span>`;
        return `<div class="org-tape ${t.dark ? 'org-tape-dark' : 'org-tape-light'}${t.serif ? ' org-tape-serif' : ''}" style="top:${t.top}%; --rot:${t.rot}deg; --h:${t.h}px; --fs:${t.size}px; --dur:${t.dur}s;"><div class="org-tape-track${t.rev ? ' rev' : ''}">${unit}${unit}</div></div>`;
    }).join('');
}
function homeOrganisationsHtml() {
    const orgs = getAllOrganisations();
    if (!orgs.length)
        return '';
    return `
    <section class="org-table">
      <div class="org-table-bg"><div class="org-table-tapes">${orgTapesHtml()}</div></div>
      <div class="org-table-inner">
        <div class="org-table-banner"><span>Les</span> Organisations</div>
        <div class="org-table-grid">
          ${orgs.map((o, i) => {
        const route = o.id === 'halcyon' ? 'halcyon' : 'organisation-' + o.id;
        const tag = (o.tag || o.name).toUpperCase();
        const rot = ORG_FILE_ROTATIONS[i % ORG_FILE_ROTATIONS.length];
        return `
            <div class="org-file" style="--rot:${rot}deg" onclick="navigate('${route}')">
              <span class="org-file-tape tape-l"></span>
              <span class="org-file-tape tape-r"></span>
              <div class="org-file-head"><b>Dossier</b><span>ORG-${String(i + 1).padStart(2, '0')}</span></div>
              <div class="org-file-img">
                ${o.image ? `<img src="${escAttr(o.image)}" alt="">` : `<div class="org-file-noimg">${esc(o.name.charAt(0))}</div>`}
                <span class="org-file-tag">${esc(tag)}</span>
                ${o.logo ? `<span class="org-file-logo"><img src="${escAttr(o.logo)}" alt=""></span>` : ''}
              </div>
              <div class="org-file-body">
                ${o.category ? `<div class="org-file-cat">${esc(o.category)}</div>` : ''}
                <div class="org-file-name">${esc(o.name)}</div>
                <p class="org-file-desc">${esc(o.desc)}</p>
              </div>
            </div>`;
    }).join('')}
        </div>
      </div>
    </section>`;
}
function homeDustHtml() {
    const r = tmSeeded(tmHash('home-dust'));
    let out = '';
    for (let i = 0; i < 22; i++) {
        const s = 1.5 + r() * 2.5;
        out += `<i style="left:${(r() * 100).toFixed(1)}%;top:${(40 + r() * 60).toFixed(1)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;--dx:${Math.round((r() - 0.5) * 90)}px;animation-duration:${(14 + r() * 16).toFixed(1)}s;animation-delay:-${(r() * 24).toFixed(1)}s"></i>`;
    }
    return out;
}
function featuredGridHtml(list) {
    return list.map((e, i) => {
        return `
    <div class="featured-card ${i === list.length - 1 ? 'featured-large' : ''}" style="--i:${i}" onclick="showCharacterReveal('${e.id}')">
      ${e.image ? `<img class="featured-img" src="${encodeURI(e.image)}" alt="${esc(e.name)}" style="${e.imagePos ? `object-position:${e.imagePos}` : ''}">` : ''}
      <span class="featured-idx">${String(i + 1).padStart(2, '0')}</span>
      <i class="featured-frame"></i>
      <div class="featured-info">
        <span class="featured-rule"></span>
        <div class="featured-tag">${esc(e.tagline)}</div>
        <div class="featured-name">${esc(e.name)}</div>
      </div>
    </div>`;
    }).join('');
}
let charRevealTimer = null;
function showCharacterReveal(id) {
    const e = findEntry(id);
    if (!e) { navigate('entry-' + id); return; }
    let overlay = document.getElementById('charRevealOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'charRevealOverlay';
        overlay.className = 'char-reveal-overlay';
        document.body.appendChild(overlay);
    }
    const f = e.faction ? FACTIONS.find(x => x.id === e.faction) : undefined;
    const words = e.tagline.split(/\s+/).filter(Boolean);
    const bgWord = (words[words.length - 1] || e.name).toUpperCase();
    overlay.innerHTML = `
    <div class="cr-halftone"></div>
    <div class="cr-slash cr-slash-1"></div>
    <div class="cr-slash-2"></div>
    <div class="cr-bgword">${esc(bgWord)}</div>
    ${e.image ? `<div class="cr-portrait-wrap"><img class="cr-portrait" src="${encodeURI(e.image)}" alt="${esc(e.name)}" style="${e.imagePos ? `object-position:${e.imagePos}` : ''}"></div>` : ''}
    <div class="cr-vignette"></div>
    <div class="cr-topbar">
      <div class="cr-topbar-left">${f ? factionIconSvg(f.id, 18) : ''}<span>${f ? esc(f.name) : 'Codex'}</span></div>
      <div class="cr-topbar-right">${e.rarity === 'rare' ? '★ Notable' : 'Fiche'}</div>
    </div>
    <div class="cr-info">
      <div class="cr-eyebrow">${esc(e.name)} ‹‹‹</div>
      <div class="cr-title-banner"><h2 class="cr-title">${esc(e.tagline)}</h2></div>
      ${e.quote ? `<p class="cr-quote">${esc(e.quote)}</p>` : ''}
    </div>
    <div class="cr-hint">Cliquer pour continuer ▸</div>
  `;
    overlay.onclick = () => finishCharacterReveal(id);
    requestAnimationFrame(() => { overlay.classList.add('open'); });
    if (charRevealTimer) window.clearTimeout(charRevealTimer);
    charRevealTimer = window.setTimeout(() => finishCharacterReveal(id), 3600);
}
function finishCharacterReveal(id) {
    if (charRevealTimer) { window.clearTimeout(charRevealTimer); charRevealTimer = null; }
    const overlay = document.getElementById('charRevealOverlay');
    if (overlay) {
        overlay.onclick = null;
        overlay.classList.remove('open');
    }
    navigate('entry-' + id);
}
function cardHtml(e) {
    return `
    <div class="card" onclick="navigate('entry-${e.id}')">
      <div class="card-top">
        ${iconSvg(e.cat)}
        <span class="tag ${e.rarity}">${e.rarity === 'rare' ? 'Notable' : 'Commun'}</span>
      </div>
      <h3>${esc(e.name)}</h3>
      <p>${esc(e.summary)}</p>
    </div>`;
}
function renderLieuxIndex(list, c) {
    const totalImportant = nvListPois().filter(p => p.important).length;
    const nov = list.find(e => isNovelanceEntry(e));
    const firstImg = (nov ? entryImgs(nov)[0] : undefined) || list.map(e => entryImgs(e)[0]).find(Boolean);
    const logged = isLoggedIn();
    const cards = list.map((e, i) => {
        const img = entryImgs(e)[0];
        return `<div class="pc cv-rv" onclick="navigate('entry-${e.id}')">
      <div class="pc-img">${img ? `<img src="${encodeURI(img.url)}" alt="">` : `<span class="pc-noimg">${esc(e.name.charAt(0).toUpperCase())}</span>`}</div>
      <span class="pc-code">LI-${String(i + 1).padStart(2, '0')}</span>
      <div class="pc-body">
        <h3>${esc(e.name)}</h3>
        <span class="pc-sub">${esc(e.tagline || '')}</span>
        ${e.summary ? `<p class="pc-desc">${esc(e.summary)}</p>` : ''}
        <span class="pc-go">Découvrir →</span>
      </div>
    </div>`;
    }).join('');
    const hero = cityHeroHtml({
        kicker: 'Catalogue', title: c.label, tagline: c.desc, img: firstImg ? encodeURI(firstImg.url) : '', tape: '', music: '',
        facts: [['Lieux', String(list.length)], ['Lieux importants', String(totalImportant)]],
        actions: `<button type="button" class="city-btn" onclick="navigate('carte')">⌖ Carte du monde</button>
      <button type="button" class="city-btn" onclick="navigate('novelance')">⌖ Plan de Novelance</button>
      ${logged ? `<button type="button" class="city-btn" onclick="navigate('ecriture')">+ Écrire un lieu</button>` : ''}`,
    });
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / ${c.label}</div>
    <div class="city lieux-index" style="--acc:${NV_ACCENT_DEFAULT}">
      ${cityBgHtml('lieux-index')}
      ${hero}
      <section class="city-sec lx-sec">
        ${secHead('I', 'Explorer', 'TOUS LES <em>LIEUX</em>', 'Clique sur un lieu pour ouvrir sa fiche.')}
        <div class="pc-grid lx-grid">${cards || '<p class="city-empty">Aucun lieu pour l\'instant.</p>'}</div>
      </section>
    </div>`;
}
/* ----- Page « Objets & armes » : roue de sélection (armes écrites depuis la page) + écran holographique qui s'anime à chaque choix ----- */
let obSel = 0;
let obKeyBound = false;
let arsFormId = '';
let arsFormImage = '';
let arsPendingSel = '';

// Les armes sont de petits documents « ars-… » de la collection cityPages (une arme par document : pas de limite commune de taille).
function arsDocs() {
  return Object.keys(cityPagesCache)
    .filter(k => k.indexOf('ars-') === 0 && cityPagesCache[k] && cityPagesCache[k].ars && cityPagesCache[k].ars.name)
    .map(k => ({ id: k, d: cityPagesCache[k].ars }))
    .sort((a, b) => (a.d.order || 0) - (b.d.order || 0));
}

function obItems() {
  return arsDocs().map((x, i) => ({
    id: x.id, code: 'AR-' + String(i + 1).padStart(2, '0'), name: x.d.name || '', sub: x.d.sub || '', image: x.d.image || '', text: x.d.text || '',
    info: parseStatLines(x.d.info || []).map(s => [s.label, s.value]), tags: (x.d.tags || []).map(t => ['mid', t]), kind: 'arsenal',
  }));
}

function obFinder(x, y) {
  return `<rect x="${x + 0.3}" y="${y + 0.3}" width="2.4" height="2.4" fill="none" stroke="currentColor" stroke-width=".6"/><rect x="${x + 1.1}" y="${y + 1.1}" width=".8" height=".8"/>`;
}

// Petit code QR décoratif (motif propre à chaque élément).
function obQr(seed) {
  const r = tmSeeded(tmHash('qr-' + seed));
  const N = 9;
  let out = '';
  for(let y = 0; y < N; y++){
    for(let x = 0; x < N; x++){
      const finder = (x < 3 && y < 3) || (x >= N - 3 && y < 3) || (x < 3 && y >= N - 3);
      if(!finder && r() > 0.5) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg viewBox="0 0 ${N} ${N}" fill="currentColor" aria-hidden="true">${out}${obFinder(0, 0)}${obFinder(N - 3, 0)}${obFinder(0, N - 3)}</svg>`;
}

function obInfoHtml(it) {
  const rows = it.info.map((r, i) => `<div class="ob-irow" style="--d:${i * 70}ms"><span class="ob-node"></span><div class="ob-itile${i === 0 ? ' hot' : ''}"><small>${esc(r[0])}</small><b>${esc(r[1])}</b></div></div>`);
  if(it.text){
    const paras = it.text.split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
    rows.push(`<div class="ob-irow" style="--d:${rows.length * 70}ms"><span class="ob-node"></span><div class="ob-itile wide"><small>Description</small><div class="ob-desc">${paras}</div></div></div>`);
  }
  if(!rows.length) rows.push(`<div class="ob-irow"><span class="ob-node"></span><div class="ob-itile hot"><small>Désignation</small><b>${esc(it.sub || it.name)}</b></div></div>`);
  return rows.join('');
}

function obScreenHtml(it) {
  const img = it.image ? `<img src="${encodeURI(it.image)}" alt="${escAttr(it.name)}">` : `<span class="ob-noimg">✕</span>`;
  const tags = it.tags.map(t => `<span class="ob-tag ${t[0]}">${esc(t[1])}</span>`).join('');
  const acts = isLoggedIn() ? `<div class="ob-acts hy-d-acts ed-only"><button type="button" class="hy-edit" onclick="openArsEditor('${it.id}')">✎ Modifier</button><button type="button" class="hy-edit hy-del" onclick="deleteArs('${it.id}')">🗑 Supprimer</button></div>` : '';
  return `<div class="ob-wrap">
      <div class="ob-card" id="obCard">
        <div class="ob-card-in">
          <i class="ob-c c1"></i><i class="ob-c c2"></i><i class="ob-c c3"></i><i class="ob-c c4"></i>
          <div class="ob-qr">${obQr(it.id)}</div>
          <div class="ob-vtext">ARSENAL ${esc(it.code)} // HALCYON</div>
          <div class="ob-img">${img}<i class="ob-scan"></i></div>
          <div class="ob-cap"><b>${esc(it.name)}</b><span>${esc(it.sub)}</span></div>
          <svg class="ob-emblem" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="3"/><path d="M20 3v8M20 29v8M3 20h8M29 20h8"/></svg>
          <i class="ob-glare"></i>
        </div>
      </div>
    </div>
    <div class="ob-floor" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="ob-tags">${tags}</div>
    ${acts}`;
}

function obConsoleHtml() {
  const items = obItems();
  if(arsPendingSel){ const k = items.findIndex(x => x.id === arsPendingSel); if(k >= 0) obSel = k; arsPendingSel = ''; }
  if(obSel >= items.length) obSel = Math.max(0, items.length - 1);
  const logged = isLoggedIn();
  const addBtn = logged ? `<div class="ob-addbar hy-d-acts ed-only"><button type="button" class="hy-edit" onclick="openArsEditor('')">+ Ajouter une arme</button></div>` : '';
  const head = `<div class="hy-brackets" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="hy-topbar"><span class="hy-brand">ARSENAL <em>// ARCHIVES D'ÉQUIPEMENT</em></span><span class="hy-barcode">${hyBarcode('ob-top')}</span></div>`;
  if(!items.length){
    return `<div class="ob-console cv-rv">${head}<p class="ob-empty">Aucune arme pour le moment.${logged ? ' Active « Édition » en haut de la page, puis clique sur « + Ajouter une arme ».' : ''}</p>${addBtn}</div>`;
  }
  const tiles = items.map((it, i) => `<div class="ob-tile-wrap${i === obSel ? ' on' : ''}" data-i="${i}" data-far="${Math.abs(i - obSel) > 2 ? 1 : 0}" style="--off:${i - obSel}"><button type="button" class="ob-tile" onclick="obSelect(${i})"><small>${esc(it.code)}</small><b>${esc(it.name)}</b></button></div>`).join('');
  return `<div class="ob-console cv-rv">
    ${head}
    <div class="ob-grid">
      <div class="ob-wheel" id="obWheel">
        <svg class="ob-rings" viewBox="0 0 800 800" fill="none" aria-hidden="true"><g class="r1"><circle cx="400" cy="400" r="390" stroke-dasharray="3 9"/><circle cx="400" cy="400" r="350" stroke-width="2"/></g><g class="r2"><circle cx="400" cy="400" r="250" stroke-dasharray="24 10 4 10"/><circle cx="400" cy="400" r="215"/></g><g class="r3"><circle cx="400" cy="400" r="130" stroke-dasharray="2 6"/></g></svg>
        ${tiles}
        <div class="ob-nav"><button type="button" onclick="obStep(-1)" aria-label="Précédent">▲</button><button type="button" onclick="obStep(1)" aria-label="Suivant">▼</button></div>
      </div>
      <div class="ob-info" id="obInfo">${obInfoHtml(items[obSel])}</div>
      <div class="ob-screen-col" id="obScreen">${obScreenHtml(items[obSel])}</div>
    </div>
    ${addBtn}
  </div>`;
}

function obSelect(i) {
  const items = obItems();
  if(i < 0 || i >= items.length) return;
  obSel = i;
  document.querySelectorAll('.ob-tile-wrap').forEach(w => {
    const k = Number(w.dataset.i);
    w.style.setProperty('--off', String(k - i));
    w.dataset.far = Math.abs(k - i) > 2 ? '1' : '0';
    w.classList.toggle('on', k === i);
  });
  const info = document.getElementById('obInfo');
  const screen = document.getElementById('obScreen');
  if(info) info.innerHTML = obInfoHtml(items[i]);
  if(screen) screen.innerHTML = obScreenHtml(items[i]);
  obBindTilt();
}

function obStep(d) {
  const n = obItems().length;
  obSelect(Math.max(0, Math.min(n - 1, obSel + d)));
}

// Inclinaison 3D de la carte selon la souris + reflet qui suit le curseur.
function obBindTilt() {
  const col = document.getElementById('obScreen');
  const card = document.getElementById('obCard');
  if(!col || !card) return;
  col.onmousemove = ev => {
    const r = card.getBoundingClientRect();
    const px = (ev.clientX - r.left) / r.width - 0.5, py = (ev.clientY - r.top) / r.height - 0.5;
    card.classList.add('tilt');
    card.style.setProperty('--ry', (px * 26).toFixed(1) + 'deg');
    card.style.setProperty('--rx', (-py * 22).toFixed(1) + 'deg');
    card.style.setProperty('--gx', ((px + 0.5) * 100).toFixed(0) + '%');
  };
  col.onmouseleave = () => {
    card.classList.remove('tilt');
    card.style.removeProperty('--ry'); card.style.removeProperty('--rx'); card.style.removeProperty('--gx');
  };
}

function obInit() {
  const wheel = document.getElementById('obWheel');
  if(!wheel) return;
  wheel.onwheel = ev => {
    const n = obItems().length;
    const d = ev.deltaY > 0 ? 1 : -1;
    if((d > 0 && obSel >= n - 1) || (d < 0 && obSel <= 0)) return;
    ev.preventDefault();
    obStep(d);
  };
  let y0 = 0;
  wheel.ontouchstart = ev => { y0 = ev.touches[0].clientY; };
  wheel.ontouchend = ev => { const dy = ev.changedTouches[0].clientY - y0; if(Math.abs(dy) > 40) obStep(dy < 0 ? 1 : -1); };
  obBindTilt();
  if(!obKeyBound){
    obKeyBound = true;
    document.addEventListener('keydown', ev => {
      if(!document.getElementById('obWheel')) return;
      const t = ev.target;
      if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if(ev.key === 'ArrowDown' || ev.key === 'ArrowRight'){ ev.preventDefault(); obStep(1); }
      else if(ev.key === 'ArrowUp' || ev.key === 'ArrowLeft'){ ev.preventDefault(); obStep(-1); }
    });
  }
}

// Ajout (id vide) ou modification d'une arme, directement depuis la page.
function openArsEditor(id) {
  if(!isLoggedIn()) return;
  const cur = id ? arsDocs().find(x => x.id === id) : undefined;
  const d = cur ? cur.d : {};
  nvCloseForm();
  arsFormId = id;
  arsFormImage = d.image || '';
  const box = pageEditHost();
  box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="closeArsEditor()">✕</button>
    <div class="nv-ed-title">${cur ? 'Arme : ' + esc(d.name || '') : 'Nouvelle arme'}</div>
    <label>Nom</label>
    <input id="arsName" type="text" value="${escAttr(d.name || '')}" placeholder="ex : Lame du Crépuscule">
    <label>Type ou sous-titre</label>
    <input id="arsSub" type="text" value="${escAttr(d.sub || '')}" placeholder="ex : Épée légendaire">
    <label>Image <em>(réduite automatiquement)</em></label>
    <div class="ars-prev" id="arsPrev">${arsFormImage ? `<img src="${arsFormImage}" alt=""><button type="button" onclick="arsRemoveImage()">Retirer l'image</button>` : ''}</div>
    <input id="arsFile" type="file" accept="image/*" onchange="arsPickImage(this)">
    <label>Description</label>
    <textarea id="arsText" rows="6" placeholder="Histoire, fonctionnement, particularités…">${esc(d.text || '')}</textarea>
    <label>Caractéristiques <em>(une ligne par caractéristique : « Libellé : valeur »)</em></label>
    <textarea id="arsInfo" rows="5" placeholder="Type : Épée&#10;Rareté : Légendaire&#10;Dégâts : 120&#10;Obtention : Quête finale">${esc((d.info || []).join('\n'))}</textarea>
    <label>Étiquettes <em>(une par ligne, optionnel)</em></label>
    <textarea id="arsTags" rows="2" placeholder="Légendaire&#10;Unique">${esc((d.tags || []).join('\n'))}</textarea>
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="saveArs()">${cur ? 'Enregistrer' : 'Ajouter'}</button>
      <button type="button" onclick="closeArsEditor()">Annuler</button>
      ${cur ? `<button type="button" class="danger" onclick="deleteArs('${id}')">Supprimer</button>` : ''}
    </div>`;
  box.classList.add('open');
}

function closeArsEditor() { arsFormId = ''; arsFormImage = ''; nvCloseForm(); }

function arsRefreshPreview() {
  const el = document.getElementById('arsPrev');
  if(el) el.innerHTML = arsFormImage ? `<img src="${arsFormImage}" alt=""><button type="button" onclick="arsRemoveImage()">Retirer l'image</button>` : '';
}

function arsRemoveImage() { arsFormImage = ''; arsRefreshPreview(); }

function arsPickImage(input) {
  const f = input.files && input.files[0];
  input.value = '';
  if(!f) return;
  nvCompressImage(f).then(url => { arsFormImage = url; arsRefreshPreview(); }).catch(() => alert('Image illisible.'));
}

function saveArs() {
  if(!isLoggedIn()) return;
  const db = getFirestoreDb();
  if(!db){ alert('Base de données indisponible : impossible d\'enregistrer.'); return; }
  const v = (id) => ((document.getElementById(id))?.value || '');
  const name = v('arsName').trim();
  if(!name){ alert('Donne un nom à l\'arme.'); return; }
  const lines = (s) => s.split('\n').map(x => x.trim()).filter(Boolean);
  const docs = arsDocs();
  const cur = arsFormId ? docs.find(x => x.id === arsFormId) : undefined;
  const order = cur ? (cur.d.order || 0) : docs.reduce((m, x) => Math.max(m, x.d.order || 0), 0) + 1;
  const id = arsFormId || 'ars-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const ars = { name, sub: v('arsSub').trim(), image: arsFormImage, text: v('arsText').trim(), info: lines(v('arsInfo')), tags: lines(v('arsTags')), order };
  arsPendingSel = id;
  db.collection('cityPages').doc(id).set({ ars, updated: Date.now() })
    .then(() => closeArsEditor())
    .catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}

function deleteArs(id) {
  if(!isLoggedIn()) return;
  const cur = arsDocs().find(x => x.id === id);
  const db = getFirestoreDb();
  if(!cur || !db) return;
  if(!confirm('Supprimer l\'arme « ' + (cur.d.name || '') + ' » ? Cette action est définitive.')) return;
  if(obSel > 0) obSel -= 1;
  db.collection('cityPages').doc(id).delete()
    .then(() => closeArsEditor())
    .catch((err) => alert('Suppression impossible : ' + (err && err.message ? err.message : err)));
}

// Visionneuse des images ajoutées dans les blocs de la page.
function openPageLightbox(docId, i) {
  const d = cityPagesCache[docId];
  const imgs = (d && d.images) || [];
  openImgLightbox(imgs.map((u, k) => ({ url: u, caption: (d && d.imageCaps && d.imageCaps[k]) || '' })), i);
}

// Apparence de la page : surtitre, titre, accroche, image de fond, couleur et motif d'arrière-plan.
let apImage = '';
let apAccent = '';
let apDoc = 'arsenal';

// Valeurs par défaut de l'apparence de chaque page modifiable (surtitre, titre, accroche, motif, couleur).
function apDefaults(docId) {
  if(docId === 'chronologie') return { kicker: 'Archives temporelles · Oxiri', title: 'Chronologie du monde', tagline: "L'histoire n'est jamais écrite par ceux qui l'ont vécue. Elle est écrite par ceux qui ont survécu.", motif: 'chrono', color: SQ_ACCENTS.chrono };
  if(docId === 'organisations') return { kicker: 'Registre des pouvoirs · Oxiri', title: 'Organisations', tagline: 'Les grandes organisations qui façonnent le monde.', motif: 'org', color: SQ_ACCENTS.org };
  if(docId === 'essence') return { kicker: 'Savoir · Essence', title: "L'Essence", tagline: "L'énergie du monde. Elle vient d'Oxiri, et elle s'en souvient.", motif: 'arm', color: '#8a5cff' };
  if(docId === 'archives') return { kicker: 'Halcyon · Département des Reliques', title: 'Archives des Artefacts Oxiriens', tagline: "Dossiers classifiés sur les artefacts nés de l'énergie d'Oxiri.", motif: 'arc', color: SQ_ACCENTS.arc };
  if(docId.indexOf('arme-') === 0){
    const w = findWeapon(docId.slice(5));
    if(w) return { kicker: 'Dossier ' + w.dossier + ' · Artefact oxirien', title: w.name, tagline: w.info['Type'] || '', motif: 'arc', color: SQ_ACCENTS.arc };
  }
  return { kicker: 'Archives · Arsenal', title: CATS.objets.label, tagline: CATS.objets.desc, motif: 'arm', color: SQ_ACCENTS.arm };
}

// Apparence effective d'une page : réglages enregistrés, sinon valeurs par défaut.
function apOf(docId) {
  const d = cityPagesCache[docId];
  const df = apDefaults(docId);
  return {
    kicker: (d && d.kicker) || df.kicker, title: (d && d.title) || df.title, tagline: (d && d.tagline) || df.tagline,
    img: (d && d.heroImg) || '',
    accent: d && d.accent && /^#[0-9a-fA-F]{6}$/.test(d.accent) ? d.accent : df.color,
    motif: (d && d.motif) || df.motif,
  };
}
const AP_COLORS = ['#35c6ff', '#ff7a45', '#36e0b4', '#5aa9ff', '#b79bff', '#ff4d6d', '#f2e24a', '#e8eef2'];
const AP_MOTIFS = [['arm', 'Grille hexagonale (par défaut)'], ['ops', 'Radar'], ['lab', 'Atome et papier millimétré'], ['law', 'Balance et colonnes'], ['arc', 'Archive (Ω et radar)'], ['chrono', 'Cadran et règle graduée'], ['org', 'Organigramme'], ['none', 'Aucun motif']];

function apRefresh() {
  const el = document.getElementById('apPrev');
  if(el) el.innerHTML = apImage ? `<img src="${apImage}" alt=""><button type="button" onclick="apRemoveImage()">Retirer l'image</button>` : '';
  document.querySelectorAll('.ap-sw').forEach(b => b.classList.toggle('on', (b.dataset.c || '') === apAccent));
  const ci = document.getElementById('apColor');
  if(ci && /^#[0-9a-fA-F]{6}$/.test(apAccent)) ci.value = apAccent;
}

function apRemoveImage() { apImage = ''; apRefresh(); }
function apPickColor(c) { apAccent = c; apRefresh(); }

function apPickImage(input) {
  const f = input.files && input.files[0];
  input.value = '';
  if(!f) return;
  nvCompressImage(f).then(url => { apImage = url; apRefresh(); }).catch(() => alert('Image illisible.'));
}

function openArsPageEditor() { openPageAppearance('arsenal'); }

function openPageAppearance(docId) {
  if(!isLoggedIn()) return;
  const df = apDefaults(docId);
  apDoc = docId;
  const d = cityPagesCache[docId];
  nvCloseForm();
  apImage = (d && d.heroImg) || '';
  apAccent = (d && d.accent) || '';
  const motif = (d && d.motif) || df.motif;
  const box = pageEditHost();
  box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="closeArsEditor()">✕</button>
    <div class="nv-ed-title">Apparence de la page</div>
    <label>Surtitre <em>(petit texte au-dessus du titre)</em></label>
    <input id="apKicker" type="text" value="${escAttr((d && d.kicker) || df.kicker)}">
    <label>Titre</label>
    <input id="apTitle" type="text" value="${escAttr((d && d.title) || df.title)}">
    <label>Accroche <em>(la phrase sous le titre)</em></label>
    <textarea id="apTag" rows="3">${esc((d && d.tagline) || df.tagline)}</textarea>
    <label>Image de fond <em>(bandeau et fond discret de la page, réduite automatiquement)</em></label>
    <div class="ars-prev" id="apPrev">${apImage ? `<img src="${apImage}" alt=""><button type="button" onclick="apRemoveImage()">Retirer l'image</button>` : ''}</div>
    <input id="apFile" type="file" accept="image/*" onchange="apPickImage(this)">
    <label>Couleur d'accent</label>
    <div class="ap-colors">${AP_COLORS.map(c => `<button type="button" class="ap-sw${c === apAccent ? ' on' : ''}" data-c="${c}" style="background:${c}" onclick="apPickColor('${c}')" aria-label="${c}"></button>`).join('')}<input id="apColor" type="color" value="${/^#[0-9a-fA-F]{6}$/.test(apAccent) ? apAccent : '#35c6ff'}" oninput="apPickColor(this.value)" aria-label="Autre couleur"></div>
    <label>Motif d'arrière-plan</label>
    <select id="apMotif">${AP_MOTIFS.map(m => `<option value="${m[0]}"${m[0] === motif ? ' selected' : ''}>${esc(m[1])}</option>`).join('')}</select>
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="savePageAppearance()">Enregistrer</button>
      <button type="button" onclick="closeArsEditor()">Annuler</button>
      <button type="button" class="danger" onclick="savePageAppearance(true)">Rétablir</button>
    </div>`;
  box.classList.add('open');
}

function savePageAppearance(reset) {
  if(!isLoggedIn()) return;
  const v = (id) => ((document.getElementById(id))?.value || '').trim();
  if(!reset){
    const d = cityPagesCache[apDoc];
    const used = ((d && d.images) || []).reduce((a, s) => a + s.length * 0.75, 0) + apImage.length * 0.75;
    if(used > 850 * 1024){ alert('Pas assez de place sur cette page : retire une image des blocs ou prends une image plus légère.'); return; }
  }
  const accent = /^#[0-9a-fA-F]{6}$/.test(apAccent) ? apAccent : null;
  const data = reset
    ? { title: null, tagline: null, kicker: null, heroImg: null, accent: null, motif: null }
    : { title: v('apTitle') || null, tagline: v('apTag') || null, kicker: v('apKicker') || null, heroImg: apImage || null, accent, motif: v('apMotif') || null };
  writeCityPatch(apDoc, data)
    .then(() => closeArsEditor())
    .catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}

function renderObjetsPage() {
  const c = CATS.objets;
  const n = arsDocs().length;
  const logged = isLoggedIn();
  const pd = cityPagesCache['arsenal'];
  const title = (pd && pd.title) || c.label;
  const tagline = (pd && pd.tagline) || c.desc;
  const accent = pd && pd.accent && /^#[0-9a-fA-F]{6}$/.test(pd.accent) ? pd.accent : SQ_ACCENTS.arm;
  const motif = (pd && pd.motif) || 'arm';
  const heroImg = (pd && pd.heroImg) || '';
  const ref = 'page:arsenal';
  const tg = blkTarget(ref);
  const facts = [['Armes', String(n)]];
  const actions = `<button type="button" class="city-btn" onclick="scrollToCity('city-ville')">⌖ Parcourir l'arsenal</button>
    ${logged ? `<button type="button" class="city-btn" onclick="openArsPageEditor()">Modifier</button>` : ''}
    ${logged ? `<button type="button" class="city-btn" onclick="openMusicEditor('page','arsenal')">♪ Musique</button>` : ''}
    ${logged ? `<button type="button" class="city-btn city-edit-btn${cityEdit ? ' on' : ''}" id="cityEditBtn" onclick="toggleCityEdit()">${cityEdit ? '✓ Terminer l\'édition' : '✎ Mise en page'}</button>` : ''}`;
  const hero = cityHeroHtml({ kicker: (pd && pd.kicker) || 'Archives · Arsenal', title, tagline, facts, img: heroImg, tape: '', plaque: 'Arsenal', actions,
    music: cityMusicHtml('arsenal', (pd && pd.music) || '', (pd && pd.musicTitle) || '', 'page', 'arsenal') });
  const hasBlocks = tg.blocks.length > 0;
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Arsenal', g: '+' }];
  if(hasBlocks || logged) rail.push({ id: 'city-obs', t: 'Notes', g: 'i' });
  const blocksSec = (hasBlocks || logged) ? `
      <section class="city-sec${hasBlocks ? '' : ' ed-sec'}" id="city-obs">
        ${secHead('II', 'Informations', 'NOTES SUR L\'<em>ARSENAL</em>')}
        <div class="blk-grid" id="blkGrid" data-ref="${escAttr(ref)}">${tg.blocks.map(b => blockHtml(ref, tg, b)).join('') || '<p class="city-empty">Aucune note pour le moment. Active « Mise en page » pour ajouter des blocs.</p>'}</div>
        ${logged ? `<div class="blk-add ed-only"><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'text')">+ Bloc de texte</button><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'image')">+ Bloc d'image</button></div>` : ''}
      </section>` : '';
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / ${esc(c.label)}</div>
    <div class="city med sq sq-arm${cityEdit ? ' is-edit' : ''}" style="--acc:${accent}">
      ${sqBgHtml(motif, 'objets', heroImg)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Arsenal', 'L\'<em>ARSENAL</em>', 'Fais tourner la roue (molette, flèches ou clic) pour parcourir les armes.')}
        ${obConsoleHtml()}
      </section>${blocksSec}
    </div>`;
}

/* ---------------- Page « Essence » : un cristal de verre sombre flotte (l'Essence vient d'Oxiri : son cœur et ses veines sont rouges) ;
   un clic l'écrase, le noir se fait, puis il éclate en morceaux de verre et en fragments brisés façon éidolons, qui ouvrent chacun leur fiche.
   Rendu 3D maison sur canvas (verre qui reflète la nébuleuse, arêtes lumineuses, éclats en étoile, petits cristaux en orbite), habillage HUD.
   Fragments, fond, couleur, titre et musique modifiables. ---------------- */

const ES_DEFAULTS = [
  { id: 'd1', t: 'Origine', s: "Elle vient d'Oxiri", img: '', order: 1,
    body: "L'Essence n'est pas née du monde : elle vient d'Oxiri. Les premières civilisations l'ont appelée mana, éther, flux, souffle, sans savoir à qui elle appartenait.\n\nElle irrigue tout ce qui vit, mais elle garde quelque chose de sa source : une part d'ombre, une volonté qui n'est pas la nôtre.\n\n> Texte provisoire : réécris ce fragment avec la véritable origine de l'Essence." },
  { id: 'd2', t: 'Nature', s: "Ce qu'elle est vraiment", img: '', order: 2,
    body: "Une énergie diffuse qui circule dans la terre, l'eau, les êtres vivants et les cristaux. Elle réagit aux émotions, aux souvenirs, à l'âme de celui qui la touche. Et parfois, elle répond.\n\nTexte provisoire : décris comment l'Essence se manifeste, ce qu'on peut en voir et en ressentir." },
  { id: 'd3', t: 'Usages', s: "Une énergie qu'on croit maîtriser", img: '', order: 3,
    body: "On ne la crée pas : on la canalise. Des cristaux éclairent les rues, des trains à Essence relient les continents, des laboratoires l'étudient et des armes la combinent à la technologie.\n\nTexte provisoire." },
  { id: 'd4', t: "L'empreinte d'Oxiri", s: 'Plus ancienne, plus dangereuse', img: '', order: 4,
    body: "Plus on remonte vers sa source, plus l'Essence devient dense, sombre et instable. C'est cette Essence brute, presque intacte, qui a donné naissance aux artefacts oxiriens, puis aux hybrides.\n\nTexte provisoire." },
  { id: 'd5', t: 'Corruption', s: 'Quand les cristaux deviennent noirs', img: '', order: 5,
    body: "À la Chute, les cristaux d'Essence sont devenus noirs et les océans ont commencé à se vider de leur énergie. Puis sont apparues les Entropy.\n\nTexte provisoire : explique ici ce qu'est la corruption de l'Essence et ce qu'elle provoque." },
  { id: 'd6', t: 'Limites', s: "Ce qu'elle coûte", img: '', order: 6,
    body: "Toute utilisation de l'Essence a un prix. Ceux qui en prennent trop finissent par entendre quelque chose qui n'est pas leur propre voix.\n\nTexte provisoire : les limites, les risques, le rejet." },
];

let esMode = 'crystal';
let esOpenId = '';
let esImg = '';
let esEditId = '';
let esModeT = 0;
let esG = null;
let esBooted = false;

// Fragments : les 6 fragments d'origine (modifiables ou supprimables) + ceux ajoutés depuis le site, stockés un par document « esf-<id> ».
function esFrags() {
  const docs = {};
  const pf = esPrefix();
  Object.keys(cityPagesCache).forEach(k => { if(k.indexOf(pf) === 0) docs[k.slice(pf.length)] = cityPagesCache[k]; });
  const out = [];
  esDefaults().forEach(d => {
    const o = docs[d.id];
    if(o && o.deleted) return;
    out.push({
      id: d.id, t: (o && o.t) || d.t, s: o && o.s !== undefined && o.s !== null ? o.s : d.s,
      img: (o && o.img) || d.img, body: (o && o.body) || d.body, order: o && typeof o.order === 'number' ? o.order : d.order,
    });
  });
  Object.keys(docs).forEach(id => {
    if(esDefaults().some(d => d.id === id)) return;
    const o = docs[id];
    if(!o || o.deleted) return;
    out.push({ id, t: o.t || 'Fragment', s: o.s || '', img: o.img || '', body: o.body || '', order: typeof o.order === 'number' ? o.order : 100 });
  });
  out.sort((a, b) => a.order - b.order);
  return out;
}

function esShardHtml(f, i, n) {
  const num = String(i + 1);
  const hue = Math.round((248 + i * (90 / Math.max(n, 1))) % 360);
  const code = ('0000' + (tmHash(f.id + 'es') % 65536).toString(16).toUpperCase()).slice(-4);
  return `<div class="es-shard" data-id="${escAttr(f.id)}" style="--i:${i};--rev:${n - i};--h:${hue}">
    <div class="es-shard-float" style="--d:${(0.4 + (i % 3) * 0.3).toFixed(2)};animation-duration:${(5 + (i % 4) * 1.3).toFixed(1)}s;animation-delay:-${(i * 1.7).toFixed(1)}s">
      <div class="es-shard-in" onclick="esOpen('${escAttr(f.id)}')">
        <div class="es-img"${f.img ? ` style="background-image:url('${escAttr(f.img)}')"` : ''}><b class="es-wm">${num}</b></div>
        <div class="es-shade"></div>
        <div class="es-scan"></div>
      </div>
      <svg class="es-edge" aria-hidden="true"><polygon class="e2" points=""/><polygon class="e1" points=""/><polygon class="e3" points=""/></svg>
      <div class="es-label"><i class="es-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.4 8.1 8.1 2.4-8.1 2.4L12 22.5l-2.4-8.1L1.5 12l8.1-2.4z"/></svg></i><span><em>${num}</em>${esc(f.t)}<small>ESS // 0x${code}</small></span></div>
    </div>
  </div>`;
}

function esConfettiHtml() {
  const r = tmSeeded(2718);
  let out = '';
  for(let i = 0; i < 18; i++){
    const x = 4 + r() * 92;
    const y = 8 + r() * 84;
    if(x > 26 && x < 74 && y > 14 && y < 86) continue;
    if(x < 44 && y < 26) continue;
    const k = Math.floor(r() * 5);
    const txt = k === 0 ? '0x' + Math.floor(r() * 65535).toString(16).toUpperCase() : k === 1 ? 'ΔX ' + (r() * 90).toFixed(1) : k === 2 ? 'ALT ' + Math.floor(1000 + r() * 8000) : k === 3 ? 'LAT ' + (r() * 90).toFixed(3) : 'SYS ' + (r() > 0.2 ? 'OK' : 'WARN');
    out += `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;animation-delay:-${(r() * 6).toFixed(1)}s;animation-duration:${(3 + r() * 5).toFixed(1)}s">${txt}</i>`;
  }
  return out;
}

function esGaugeHtml(id, label, v) {
  return `<div class="es-g"><svg viewBox="0 0 60 60"><circle class="bg" cx="30" cy="30" r="24"/><circle class="fg" id="${id}" cx="30" cy="30" r="24" stroke-dasharray="${(v * 1.508).toFixed(1)} 151"/></svg><b id="${id}t">${v}</b><small>${label}</small></div>`;
}

function esBootHtml() {
  if(esBooted) return '';
  const lines = ["INITIALISATION DU NOYAU D'ESSENCE… OK", 'CALIBRAGE DES CAPTEURS… OK', "SIGNATURE D'OXIRI : DÉTECTÉE", 'CRISTAL VERROUILLÉ — EN ATTENTE'];
  return `<div class="es-boot" aria-hidden="true">${lines.map((l, i) => `<div style="animation-delay:${(0.3 + i * 0.42).toFixed(2)}s">&gt; ${l}</div>`).join('')}</div>`;
}

function esHexLine() {
  let s = '';
  for(let i = 0; i < 40; i++) s += ('0' + Math.floor(Math.random() * 256).toString(16).toUpperCase()).slice(-2) + ' ';
  return s;
}

function renderEssencePage() {
  const ap = apOf(esDoc());
  const logged = isLoggedIn();
  const frags = esFrags();
  const pd = cityPagesCache['essence'];
  const music = pd && pd.music ? musicBarHtml('essence', pd.music) : '';
  const tools = `
    <button type="button" class="es-btn es-reform" onclick="esReform()">↺ Recomposer</button>
    ${logged ? `<button type="button" class="es-btn" onclick="openPageAppearance(esDoc())">Modifier la page</button>
    <button type="button" class="es-btn" onclick="esOpenEditor('')">+ Fragment</button>
    <button type="button" class="es-btn" onclick="openMusicEditor('page','essence')">♪ Musique</button>` : ''}`;
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Essence</div>
    <div class="es-page" style="--es:${ap.accent};--acc:${ap.accent}">
      <div class="es-stage" id="esStage" data-mode="${esMode}" data-acc="${escAttr(ap.accent)}">
        ${ap.img ? `<div class="es-bgimg" style="background-image:url('${escAttr(ap.img)}')"></div>` : ''}
        <div class="es-nebula"></div>
        <canvas class="es-bg" id="esBg"></canvas>
        <div class="es-vig"></div>
        <div class="es-hud" aria-hidden="true">
          <i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
          <span class="rl l"></span><span class="rl r"></span>
          <div class="es-hud-top"><span>ESSENCE // ANALYSE</span><span id="esBars">▮▮▮▮▯</span><span id="esClock">00:00:00</span></div>
          <div class="es-ticker"><span>${esHexLine()}${esHexLine()}</span><span>${esHexLine()}${esHexLine()}</span></div>
        </div>
        <header class="es-title">
          <span class="es-kicker">${esc(ap.kicker)}</span>
          <h1>${esc(ap.title)}</h1>
          <p>${esc(ap.tagline)}</p>
        </header>
        <div class="es-calls" aria-hidden="true">
          <div class="es-call l" style="--cx:-270;--cy:-10"><small>Noyau</small><b id="esC1">0x7F3A · STABLE</b></div>
          <div class="es-call r" style="--cx:250;--cy:-110"><small>Fréquence</small><b id="esC2">432.7 THz</b></div>
          <div class="es-call l" style="--cx:-260;--cy:130"><small>Flux d'essence</small><b id="esC3">0.87 ± 0.03</b></div>
          <div class="es-call r" style="--cx:255;--cy:160"><small>Intégrité</small><b id="esC4">▮▮▮▮▯ 87 %</b></div>
        </div>
        <div class="es-target" aria-hidden="true"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><b>TARGET</b><span>ESS-CORE // LOCK <em id="esLock">97</em> %</span></div>
        <div class="es-nav a l" aria-hidden="true"><span>NAV ACTIVE</span><i></i></div>
        <div class="es-nav a r" aria-hidden="true"><i></i><span>ALT HOLD</span></div>
        <div class="es-nav b l" aria-hidden="true"><span>SYNC 0.97</span><i></i></div>
        <div class="es-nav b r" aria-hidden="true"><i></i><span>FLUX Δ</span></div>
        <div class="es-conf" aria-hidden="true">${esConfettiHtml()}</div>
        <div class="es-gauges" aria-hidden="true">${esGaugeHtml('esG1', 'Stabilité', 87)}${esGaugeHtml('esG2', 'Flux', 64)}${esGaugeHtml('esG3', 'Résonance', 92)}</div>
        ${esBootHtml()}
        <button type="button" class="es-hit" onclick="esBurst()" aria-label="Briser le cristal"></button>
        <div class="es-shards" id="esShards"><svg class="es-minis" aria-hidden="true"></svg>${frags.map((f, i) => esShardHtml(f, i, frags.length)).join('')}</div>
        <canvas class="es-fx" id="esFx"></canvas>
        <div class="es-flash"></div>
        <div class="es-ring r1"></div><div class="es-ring r2"></div>
        ${frags.length ? '' : '<p class="es-none">Aucun fragment : ajoute-en un depuis « + Fragment ».</p>'}
        <div class="es-hint"><span class="h-c">Touche le cristal</span><span class="h-s">Choisis un fragment</span></div>
        <div class="es-tools">${tools}</div>
        ${music ? `<div class="es-music">${music}</div>` : ''}
        <div class="es-detail" id="esDetail"></div>
      </div>
    </div>`;
}

/* ---- mise en page des fragments : cellules de Voronoï autour du centre, rétrécies pour laisser un joint sombre ---- */
function esClip(poly, nx, ny, c) {
  const out = [];
  for(let i = 0; i < poly.length; i++){
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    const dp = nx * p[0] + ny * p[1] - c;
    const dq = nx * q[0] + ny * q[1] - c;
    if(dp <= 0) out.push(p);
    if((dp < 0 && dq > 0) || (dp > 0 && dq < 0)){
      const t = dp / (dp - dq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  }
  return out;
}

function esLayout() {
  const st = document.getElementById('esStage');
  if(!st) return;
  const W = st.clientWidth;
  const H = st.clientHeight;
  const els = Array.from(st.querySelectorAll('.es-shard'));
  const n = els.length;
  if(!W || !H) return;
  const k = Math.max(0.62, Math.min(1.5, Math.min(W, H) / 640));
  st.style.setProperty('--k', k.toFixed(3));
  if(!n) return;
  const r = tmSeeded(5309 + n);
  const cx = W / 2;
  const cy = H / 2;
  const seeds = [];
  for(let i = 0; i < n; i++){
    const a = (i / n) * Math.PI * 2 - Math.PI / 2 + (r() - 0.5) * (Math.PI / n) * 0.7;
    const rad = 0.26 + r() * 0.1;
    seeds.push([cx + Math.cos(a) * W * rad * 1.15, cy + Math.sin(a) * H * rad * 1.25]);
  }
  const ell = [];
  for(let q = 0; q < 28; q++){
    const an = q / 28 * Math.PI * 2;
    ell.push([cx + Math.cos(an) * W * 0.48, cy + Math.sin(an) * H * 0.47]);
  }
  els.forEach((el, i) => {
    let poly = ell.map(p => [p[0], p[1]]);
    for(let j = 0; j < n; j++){
      if(j === i) continue;
      const nx = seeds[j][0] - seeds[i][0];
      const ny = seeds[j][1] - seeds[i][1];
      const c = nx * (seeds[i][0] + seeds[j][0]) / 2 + ny * (seeds[i][1] + seeds[j][1]) / 2;
      poly = esClip(poly, nx, ny, c);
      if(poly.length < 3) break;
    }
    if(poly.length < 3) return;
    let gx = 0;
    let gy = 0;
    poly.forEach(p => { gx += p[0]; gy += p[1]; });
    gx /= poly.length;
    gy /= poly.length;
    const f = 0.86;
    poly = poly.map(p => [gx + (p[0] - gx) * f, gy + (p[1] - gy) * f]);
    // verre brisé : sommets décalés, une pointe tirée vers l'extérieur, parfois un angle en moins
    const rj = tmSeeded(77 + i * 13);
    let md = 0;
    poly.forEach(p => { md += Math.hypot(p[0] - gx, p[1] - gy); });
    md /= poly.length;
    poly = poly.map(p => [p[0] + (rj() - 0.5) * md * 0.14, p[1] + (rj() - 0.5) * md * 0.14]);
    const spk = Math.floor(rj() * poly.length);
    poly[spk] = [gx + (poly[spk][0] - gx) * 1.18, gy + (poly[spk][1] - gy) * 1.18];
    if(poly.length > 5 && rj() < 0.6) poly.splice((spk + 2) % poly.length, 1);
    let x0 = 1e9;
    let y0 = 1e9;
    let x1 = -1e9;
    let y1 = -1e9;
    poly.forEach(p => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    const bw = x1 - x0;
    const bh = y1 - y0;
    const pts = poly.map(p => (p[0] - x0).toFixed(1) + ',' + (p[1] - y0).toFixed(1));
    const pts2 = poly.map(p => (gx + (p[0] - gx) * 0.94 - x0).toFixed(1) + ',' + (gy + (p[1] - gy) * 0.94 - y0).toFixed(1));
    const ox = gx - x0;
    const oy = gy - y0;
    const rr = tmSeeded(911 + i * 17);
    el.style.left = x0 + 'px';
    el.style.top = y0 + 'px';
    el.style.width = bw + 'px';
    el.style.height = bh + 'px';
    el.style.transformOrigin = ox.toFixed(1) + 'px ' + oy.toFixed(1) + 'px';
    el.style.setProperty('--ix', (cx - gx).toFixed(1) + 'px');
    el.style.setProperty('--iy', (cy - gy).toFixed(1) + 'px');
    el.style.setProperty('--ir', Math.round((rr() - 0.5) * 540) + 'deg');
    el.style.setProperty('--dx', ((rr() - 0.5) * 10).toFixed(1) + 'px');
    el.style.setProperty('--dy', ((rr() - 0.5) * 10).toFixed(1) + 'px');
    el.style.setProperty('--dr', ((rr() - 0.5) * 9).toFixed(2) + 'deg');
    el.style.setProperty('--tx', ((rr() - 0.5) * 22).toFixed(1) + 'deg');
    el.style.setProperty('--ty', ((rr() - 0.5) * 26).toFixed(1) + 'deg');
    const inner = el.querySelector('.es-shard-in');
    if(inner) inner.style.clipPath = 'polygon(' + pts.map(p => p.replace(',', 'px ') + 'px').join(',') + ')';
    const svg = el.querySelector('.es-edge');
    if(svg){
      svg.setAttribute('width', String(bw));
      svg.setAttribute('height', String(bh));
      svg.querySelectorAll('polygon').forEach(pg => pg.setAttribute('points', (pg.getAttribute('class') === 'e3' ? pts2 : pts).join(' ')));
    }
    const lab = el.querySelector('.es-label');
    let blv = poly[0];
    poly.forEach(p => { if(p[1] - p[0] > blv[1] - blv[0]) blv = p; });
    if(lab){ lab.style.left = (gx + (blv[0] - gx) * 0.5 - x0).toFixed(1) + 'px'; lab.style.top = (gy + (blv[1] - gy) * 0.5 - y0).toFixed(1) + 'px'; }
  });
  // petits éclats de verre qui flottent entre les fragments
  const mini = st.querySelector('.es-minis');
  if(mini){
    const rm = tmSeeded(4242);
    let html = '';
    for(let q = 0; q < 14; q++){
      const an = rm() * 6.283;
      const rad = q < 3 ? rm() * 0.04 : 0.47 + rm() * 0.09;
      const px = cx + Math.cos(an) * W * rad;
      const py = cy + Math.sin(an) * H * rad;
      const sz = 5 + rm() * (q < 3 ? 8 : 22);
      const nv = 3 + Math.floor(rm() * 2);
      let pp = '';
      for(let v = 0; v < nv; v++){
        const a2 = v / nv * 6.283 + rm() * 1.2;
        const rr2 = sz * (0.5 + rm() * 0.6);
        pp += (px + Math.cos(a2) * rr2).toFixed(1) + ',' + (py + Math.sin(a2) * rr2 * 1.3).toFixed(1) + ' ';
      }
      html += `<polygon points="${pp}" style="animation-delay:-${(rm() * 6).toFixed(1)}s;animation-duration:${(5 + rm() * 5).toFixed(1)}s"/>`;
    }
    mini.innerHTML = html;
    mini.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  }
}

/* ---- moteur 3D sur canvas : cristal de 36 faces en verre, fils néon, anneau d'énergie, noyau ---- */
function esHexRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  const v = parseInt(m ? m[1] : '8a5cff', 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function esMix(a, b, t) {
  return Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t);
}

function esRot(v, rx, ry, rz) {
  let x = v[0];
  let y = v[1];
  let z = v[2];
  let c = Math.cos(rz);
  let s = Math.sin(rz);
  let t = x * c - y * s;
  y = x * s + y * c;
  x = t;
  c = Math.cos(ry);
  s = Math.sin(ry);
  t = x * c + z * s;
  z = -x * s + z * c;
  x = t;
  c = Math.cos(rx);
  s = Math.sin(rx);
  t = y * c - z * s;
  z = y * s + z * c;
  y = t;
  return [x, y, z];
}

function esProj(v, cx, cy, sc) {
  const f = 4.4 / (4.4 + v[2]);
  return [cx + v[0] * sc * f, cy + v[1] * sc * f, f];
}

/* ---- bruit, textures procédurales, maillage du cristal taillé ---- */
function esMixArr(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function esHash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function esVN(x, y, s) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const a = esHash(xi * 57.3 + yi * 131.7 + s);
  const b = esHash((xi + 1) * 57.3 + yi * 131.7 + s);
  const c = esHash(xi * 57.3 + (yi + 1) * 131.7 + s);
  const d = esHash((xi + 1) * 57.3 + (yi + 1) * 131.7 + s);
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function esFbm(x, y, s) {
  let v = 0;
  let a = 0.5;
  let f = 1;
  for(let i = 0; i < 5; i++){
    v += a * esVN(x * f, y * f, s + i * 17);
    f *= 2;
    a *= 0.5;
  }
  return v;
}

// Nuage volumétrique (bruit fractal) : couleur c1 -> c2, opacité entre les seuils lo et hi.
function esNoiseCanvas(w, h, seed, c1, c2, lo, hi) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d');
  if(!g) return cv;
  const img = g.createImageData(w, h);
  for(let y = 0; y < h; y++){
    for(let x = 0; x < w; x++){
      const n = esFbm(x / w * 4.2, y / h * 3.2, seed);
      const m = esFbm(x / w * 3 + 9, y / h * 2.4 + 4, seed + 50);
      let al = (n - lo) / (hi - lo);
      al = al < 0 ? 0 : al > 1 ? 1 : al * al * (3 - 2 * al);
      const k = (y * w + x) * 4;
      img.data[k] = c1[0] + (c2[0] - c1[0]) * m;
      img.data[k + 1] = c1[1] + (c2[1] - c1[1]) * m;
      img.data[k + 2] = c1[2] + (c2[2] - c1[2]) * m;
      img.data[k + 3] = al * 230;
    }
  }
  g.putImageData(img, 0, 0);
  return cv;
}

// Maillage d'un cristal : pointe haute, anneaux de N sommets (légèrement irréguliers), pointe basse. Arêtes « dures » uniquement (pas les diagonales).
function esCrystalMesh(tipT, tipB, rings, N, seed, jit) {
  const r = tmSeeded(seed);
  const v = [[(r() - 0.5) * jit, tipT, (r() - 0.5) * jit]];
  rings.forEach(p => {
    for(let j = 0; j < N; j++){
      const an = j * Math.PI * 2 / N + (r() - 0.5) * jit * 0.8;
      const rad = p[1] * (1 + (r() - 0.5) * jit);
      v.push([Math.cos(an) * rad, p[0] + (r() - 0.5) * jit * 0.3, Math.sin(an) * rad]);
    }
  });
  v.push([(r() - 0.5) * jit, tipB, (r() - 0.5) * jit]);
  const f = [];
  const e = [];
  for(let j = 0; j < N; j++){
    f.push([0, 1 + j, 1 + (j + 1) % N]);
    e.push([0, 1 + j]);
  }
  for(let k = 0; k < rings.length; k++){
    for(let j = 0; j < N; j++) e.push([1 + k * N + j, 1 + k * N + (j + 1) % N]);
  }
  for(let k = 0; k < rings.length - 1; k++){
    for(let j = 0; j < N; j++){
      const j2 = (j + 1) % N;
      const a = 1 + k * N + j;
      const a2 = 1 + k * N + j2;
      const b = 1 + (k + 1) * N + j;
      const b2 = 1 + (k + 1) * N + j2;
      f.push([a, b, a2]);
      f.push([a2, b, b2]);
      e.push([a, b]);
    }
  }
  const last = v.length - 1;
  const base = 1 + (rings.length - 1) * N;
  for(let j = 0; j < N; j++){
    f.push([last, base + j, base + (j + 1) % N]);
    e.push([last, base + j]);
  }
  return { v, f, e };
}

// Le grand cristal : gemme taillée (couronne, ceinture, culasse), 7 anneaux de 8 sommets décalés d'un demi-pas -> 112 facettes.
function esBuildMesh() {
  const N = 8;
  const prof = [[-1.2, 0.4], [-0.82, 0.8], [-0.42, 1.02], [0, 1.1], [0.42, 0.96], [0.86, 0.68], [1.24, 0.36]];
  const v = [[0, -1.62, 0]];
  prof.forEach((p, k) => {
    for(let j = 0; j < N; j++){
      const an = j * Math.PI * 2 / N + (k % 2) * Math.PI / N;
      v.push([Math.cos(an) * p[1], p[0], Math.sin(an) * p[1]]);
    }
  });
  v.push([0, 1.62, 0]);
  const f = [];
  for(let j = 0; j < N; j++) f.push([0, 1 + j, 1 + (j + 1) % N]);
  for(let k = 0; k < prof.length - 1; k++){
    for(let j = 0; j < N; j++){
      const j2 = (j + 1) % N;
      const a = 1 + k * N + j;
      const a2 = 1 + k * N + j2;
      const b = 1 + (k + 1) * N + j;
      const b2 = 1 + (k + 1) * N + j2;
      f.push([a, b, a2]);
      f.push([a2, b, b2]);
    }
  }
  const last = v.length - 1;
  const base = 1 + (prof.length - 1) * N;
  for(let j = 0; j < N; j++) f.push([last, base + j, base + (j + 1) % N]);
  const seen = {};
  const e = [];
  f.forEach(t => {
    for(let q = 0; q < 3; q++){
      const a = t[q];
      const b = t[(q + 1) % 3];
      const key = Math.min(a, b) + '-' + Math.max(a, b);
      if(!seen[key]){ seen[key] = true; e.push([a, b]); }
    }
  });
  return { v, f, e };
}

// Petit éclat de cristal qui gravite autour.
function esBuildShard(seed) {
  return esCrystalMesh(-1, 0.9, [[-0.25, 0.42], [0.3, 0.36]], 4 + (seed % 2), seed, 0.25);
}

// « Environnement » reflété par le verre : nébuleuse violette + quelques sources de lumière (blanche, lavande, rouge).
function esMakeEnv() {
  const cv = esNoiseCanvas(256, 256, 97, [40, 20, 110], [110, 70, 230], 0.28, 0.8);
  const g = cv.getContext('2d');
  if(!g) return cv;
  g.globalCompositeOperation = 'lighter';
  const blobs = [[70, 60, 60, '255,255,255', 0.85], [190, 90, 70, '190,170,255', 0.6], [120, 200, 80, '255,60,110', 0.45], [210, 210, 40, '255,255,255', 0.5]];
  blobs.forEach(b => {
    const gr = g.createRadialGradient(Number(b[0]), Number(b[1]), 0, Number(b[0]), Number(b[1]), Number(b[2]));
    gr.addColorStop(0, 'rgba(' + b[3] + ',' + b[4] + ')');
    gr.addColorStop(1, 'rgba(' + b[3] + ',0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  });
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(-20, 190);
  g.lineTo(276, 40);
  g.stroke();
  return cv;
}

// Matière « verre sombre » : faces arrière teintées, cœur et veines rouges à l'intérieur, faces avant (dégradé éclairé,
// reflet de la nébuleuse, spéculaire, liseré de Fresnel), arêtes blanches lumineuses et éclats en étoile aux sommets.
function esDrawGlass(g, mesh, cx, cy, sc, rot, pos, ms, a, t, env, main, veins, charge) {
  const pv = mesh.v.map((p) => {
    const r = esRot([p[0] * ms, p[1] * ms, p[2] * ms], rot[0], rot[1], rot[2]);
    const w = [r[0] + pos[0], r[1] + pos[1], r[2] + pos[2]];
    return { r, w, p: esProj(w, cx, cy, sc) };
  });
  const ll = Math.sqrt(0.42 * 0.42 + 0.68 * 0.68 + 0.6 * 0.6);
  const L = [-0.42 / ll, -0.68 / ll, -0.6 / ll];
  const hx = L[0];
  const hy = L[1];
  const hz = L[2] - 1;
  const hl = Math.sqrt(hx * hx + hy * hy + hz * hz);
  const faces = mesh.f.map((tr) => {
    const A = pv[tr[0]].r;
    const B = pv[tr[1]].r;
    const C = pv[tr[2]].r;
    const ux = B[0] - A[0];
    const uy = B[1] - A[1];
    const uz = B[2] - A[2];
    const vx = C[0] - A[0];
    const vy = C[1] - A[1];
    const vz = C[2] - A[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const mx = (A[0] + B[0] + C[0]) / 3;
    const my = (A[1] + B[1] + C[1]) / 3;
    const mz = (A[2] + B[2] + C[2]) / 3;
    if(nx * mx + ny * my + nz * mz < 0){ nx = -nx; ny = -ny; nz = -nz; }
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    return { tr, z: mz + pos[2], nx: nx / len, ny: ny / len, nz: nz / len };
  });
  faces.sort((q, w) => w.z - q.z);
  const pc = esProj(pos, cx, cy, sc);
  function path(f) {
    const A = pv[f.tr[0]].p;
    const B = pv[f.tr[1]].p;
    const C = pv[f.tr[2]].p;
    g.beginPath();
    g.moveTo(A[0], A[1]);
    g.lineTo(B[0], B[1]);
    g.lineTo(C[0], C[1]);
    g.closePath();
  }
  g.save();
  g.lineJoin = 'round';
  // 1) faces arrière : l'intérieur teinté du cristal
  g.globalCompositeOperation = 'source-over';
  faces.forEach((f) => {
    if(f.nz <= 0) return;
    path(f);
    g.fillStyle = 'rgba(16,8,38,' + (0.5 * a).toFixed(3) + ')';
    g.fill();
    g.strokeStyle = 'rgba(160,140,255,' + (0.16 * a).toFixed(3) + ')';
    g.lineWidth = 0.8;
    g.stroke();
  });
  // 2) cœur et veines rouges, vus à travers le verre
  if(main){
    g.globalCompositeOperation = 'lighter';
    const cr = sc * ms * (0.6 + 0.08 * Math.sin(t * 2.6) + charge * 0.7);
    const cg = g.createRadialGradient(pc[0], pc[1], 0, pc[0], pc[1], cr);
    cg.addColorStop(0, 'rgba(255,215,235,' + (0.85 * a).toFixed(3) + ')');
    cg.addColorStop(0.25, 'rgba(255,60,115,' + (0.5 * a).toFixed(3) + ')');
    cg.addColorStop(0.6, 'rgba(120,40,220,' + (0.22 * a).toFixed(3) + ')');
    cg.addColorStop(1, 'rgba(120,40,220,0)');
    g.fillStyle = cg;
    g.beginPath();
    g.arc(pc[0], pc[1], cr, 0, 6.2832);
    g.fill();
    veins.forEach((vn, i) => {
      const pts = vn.map(p => {
        const r = esRot([p[0] * ms, p[1] * ms, p[2] * ms], rot[0], rot[1], rot[2]);
        return esProj([r[0] + pos[0], r[1] + pos[1], r[2] + pos[2]], cx, cy, sc);
      });
      const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i * 1.3));
      for(let pass = 0; pass < 2; pass++){
        g.strokeStyle = 'rgba(255,' + (pass ? 70 : 30) + ',' + (pass ? 110 : 80) + ',' + ((pass ? 0.75 : 0.22) * pulse * a).toFixed(3) + ')';
        g.lineWidth = pass ? 1.1 : 3.4;
        g.beginPath();
        pts.forEach((p, k) => { if(k === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); });
        g.stroke();
      }
    });
  }
  // 3) faces avant : verre éclairé qui reflète la nébuleuse
  const es = sc * ms * 3.4;
  faces.forEach((f) => {
    if(f.nz > 0) return;
    const A = pv[f.tr[0]].p;
    const C = pv[f.tr[2]].p;
    const fres = Math.pow(1 - Math.abs(f.nz), 1.6);
    const lit = Math.max(0, f.nx * L[0] + f.ny * L[1] + f.nz * L[2]);
    const spec = Math.pow(Math.max(0, (f.nx * hx + f.ny * hy + f.nz * hz) / hl), 26);
    g.save();
    path(f);
    g.clip();
    g.globalCompositeOperation = 'source-over';
    const gr = g.createLinearGradient(A[0], A[1], C[0], C[1]);
    gr.addColorStop(0, 'rgba(' + Math.round(34 + 70 * lit) + ',' + Math.round(18 + 46 * lit) + ',' + Math.round(80 + 120 * lit) + ',' + (0.5 * a).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(10,5,26,' + (0.42 * a).toFixed(3) + ')');
    g.fillStyle = gr;
    g.fill();
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = (0.22 + 0.5 * fres) * a;
    g.drawImage(env, pc[0] - es / 2 - f.nx * es * 0.45 + Math.sin(t * 0.15) * es * 0.05, pc[1] - es / 2 - f.ny * es * 0.45, es, es);
    g.globalAlpha = 1;
    if(spec > 0.02){
      const B = pv[f.tr[1]].p;
      const sg = g.createLinearGradient(A[0], A[1], (B[0] + C[0]) / 2, (B[1] + C[1]) / 2);
      sg.addColorStop(0, 'rgba(255,250,255,' + (spec * 0.55 * a).toFixed(3) + ')');
      sg.addColorStop(0.6, 'rgba(255,250,255,' + (spec * 0.12 * a).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,250,255,0)');
      g.fillStyle = sg;
      g.fill();
    }
    g.fillStyle = 'rgba(200,185,255,' + (0.12 * fres * a).toFixed(3) + ')';
    g.fill();
    g.restore();
  });
  // 4) arêtes : blanches et lumineuses à l'avant, discrètes à l'arrière
  const front = {};
  faces.forEach((f) => {
    if(f.nz > 0) return;
    for(let q = 0; q < 3; q++){
      const x = f.tr[q];
      const y = f.tr[(q + 1) % 3];
      front[Math.min(x, y) + '-' + Math.max(x, y)] = true;
    }
  });
  g.globalCompositeOperation = 'lighter';
  for(let pass = 0; pass < 2; pass++){
    mesh.e.forEach((ed) => {
      const isF = front[Math.min(ed[0], ed[1]) + '-' + Math.max(ed[0], ed[1])];
      if(pass === 0 && !isF) return;
      const A = pv[ed[0]].p;
      const B = pv[ed[1]].p;
      g.strokeStyle = pass === 0 ? 'rgba(190,170,255,' + (0.16 * a).toFixed(3) + ')' : isF ? 'rgba(246,242,255,' + (0.88 * a).toFixed(3) + ')' : 'rgba(170,150,255,' + (0.2 * a).toFixed(3) + ')';
      g.lineWidth = pass === 0 ? 4 : isF ? 1.3 : 0.8;
      g.beginPath();
      g.moveTo(A[0], A[1]);
      g.lineTo(B[0], B[1]);
      g.stroke();
    });
  }
  // 5) éclats en étoile qui scintillent aux sommets
  if(main){
    pv.forEach((q, i) => {
      const tw = Math.sin(t * 2.2 + i * 1.7);
      if(tw < 0.55 || q.w[2] > pos[2]) return;
      const s = (6 + 14 * (tw - 0.55) / 0.45) * (sc / 120);
      const al = ((tw - 0.55) / 0.45 * a).toFixed(3);
      const sg = g.createLinearGradient(q.p[0] - s, q.p[1], q.p[0] + s, q.p[1]);
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(0.5, 'rgba(255,255,255,' + al + ')');
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = sg;
      g.fillRect(q.p[0] - s, q.p[1] - 0.8, s * 2, 1.6);
      const sv = g.createLinearGradient(q.p[0], q.p[1] - s, q.p[0], q.p[1] + s);
      sv.addColorStop(0, 'rgba(255,255,255,0)');
      sv.addColorStop(0.5, 'rgba(255,255,255,' + al + ')');
      sv.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = sv;
      g.fillRect(q.p[0] - 0.8, q.p[1] - s, 1.6, s * 2);
    });
  }
  g.restore();
}

// Sol en perspective : quadrillage qui défile vers l'observateur, points lumineux de couleur, onde de balayage circulaire.
function esDrawFloor(g, W, H, t, a, P, S, cx, floorY) {
  const f = W * 0.55;
  const fy = H * 0.57;
  const camH = 1.15;
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.lineWidth = 1;
  for(let i = -14; i <= 14; i++){
    const aa = (0.1 + 0.05 * (i % 4 === 0 ? 1 : 0)) * a;
    g.strokeStyle = 'rgba(' + S[0] + ',' + S[1] + ',' + S[2] + ',' + aa.toFixed(3) + ')';
    g.beginPath();
    g.moveTo(cx + i * 28, fy);
    g.lineTo(cx + i * f / 2.2, fy + camH * f / 2.2);
    g.stroke();
  }
  const off = (t * 0.7) % 1;
  for(let j = 0; j < 22; j++){
    const z = 2.2 + j + (1 - off) - 1;
    if(z < 2.2) continue;
    const y = fy + camH * f / z;
    if(y > H + 4) continue;
    const aa = Math.min(0.28, 0.9 / z) * a;
    g.strokeStyle = 'rgba(' + S[0] + ',' + S[1] + ',' + S[2] + ',' + aa.toFixed(3) + ')';
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  const r = tmSeeded(404);
  for(let i = 0; i < 46; i++){
    const gx = Math.floor(r() * 25) - 12;
    const gz = 2.6 + Math.floor(r() * 18);
    const z = gz - off;
    if(z < 2.2) continue;
    const sx = cx + gx * f / z;
    const sy = fy + camH * f / z;
    if(sy > H || sx < 0 || sx > W) continue;
    const k = Math.floor(r() * 7);
    const col = k < 3 ? '120,255,190' : k < 5 ? '255,220,110' : k < 6 ? '255,80,90' : '120,220,255';
    const rr = Math.max(1, 6 / z + 0.6);
    g.fillStyle = 'rgba(' + col + ',' + ((0.5 + 0.5 * Math.sin(t * 3 + i)) * a).toFixed(2) + ')';
    g.beginPath();
    g.arc(sx, sy, rr, 0, 6.2832);
    g.fill();
  }
  // onde de balayage sous le cristal
  for(let k = 0; k < 2; k++){
    const ph = ((t * 0.28 + k * 0.5) % 1);
    g.strokeStyle = 'rgba(' + P[0] + ',' + P[1] + ',' + P[2] + ',' + ((1 - ph) * 0.5 * a).toFixed(3) + ')';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(cx, floorY, 40 + ph * W * 0.42, (40 + ph * W * 0.42) * 0.22, 0, 0, 6.2832);
    g.stroke();
  }
  g.restore();
}

let esMeshCache = null;

// Réticule HUD autour du cristal : anneaux gradués, arcs épais, repères.
function esDrawReticle(g, cx, cy, R, t, a, S, P) {
  g.save();
  g.translate(cx, cy);
  g.globalCompositeOperation = 'lighter';
  g.strokeStyle = 'rgba(' + S[0] + ',' + S[1] + ',' + S[2] + ',' + (0.3 * a).toFixed(3) + ')';
  g.lineWidth = 1;
  g.beginPath();
  g.arc(0, 0, R, 0, 6.2832);
  g.stroke();
  g.rotate(t * 0.08);
  for(let i = 0; i < 90; i++){
    const an = i / 90 * Math.PI * 2;
    const l = i % 6 === 0 ? 14 : 6;
    g.beginPath();
    g.moveTo(Math.cos(an) * R, Math.sin(an) * R);
    g.lineTo(Math.cos(an) * (R + l), Math.sin(an) * (R + l));
    g.stroke();
  }
  g.rotate(-t * 0.18);
  g.setLineDash([5, 9]);
  g.beginPath();
  g.arc(0, 0, R * 1.22, 0, 6.2832);
  g.stroke();
  g.setLineDash([]);
  g.strokeStyle = 'rgba(' + P[0] + ',' + P[1] + ',' + P[2] + ',' + (0.55 * a).toFixed(3) + ')';
  g.lineWidth = 3;
  for(let i = 0; i < 3; i++){
    g.beginPath();
    g.arc(0, 0, R * 0.86, i * 2.0944 + t * 0.35, i * 2.0944 + t * 0.35 + 0.7);
    g.stroke();
  }
  g.restore();
}

/* ---- éclats de verre, lignes de vitesse, étincelles, ondes de choc ---- */
function esSpawnBurst(G, implode) {
  const W = G.W;
  const H = G.H;
  const cx = W / 2;
  const cy = H / 2;
  if(implode){
    for(let i = 0; i < 260; i++){
      const an = Math.random() * Math.PI * 2;
      const dist = 140 + Math.random() * Math.min(W, H) * 0.7;
      G.sparks.push({ x: cx + Math.cos(an) * dist, y: cy + Math.sin(an) * dist, vx: -Math.cos(an) * (6 + Math.random() * 12), vy: -Math.sin(an) * (6 + Math.random() * 12), life: 0, max: 36 + Math.random() * 30, w: 1 + Math.random() * 1.6 });
    }
    return;
  }
  const mesh = esMeshCache;
  const sc = G.sc * 0.35;
  G.shards = [];
  mesh.f.forEach((tr) => {
    const vs = tr.map((i) => mesh.v[i]);
    const ctr = [(vs[0][0] + vs[1][0] + vs[2][0]) / 3 + (Math.random() - 0.5) * 0.2, (vs[0][1] + vs[1][1] + vs[2][1]) / 3 + (Math.random() - 0.5) * 0.2, (vs[0][2] + vs[1][2] + vs[2][2]) / 3 + (Math.random() - 0.5) * 0.2];
    for(let q = 0; q < 3; q++){
      const a = vs[q];
      const b = vs[(q + 1) % 3];
      const m = [(a[0] + b[0] + ctr[0]) / 3, (a[1] + b[1] + ctr[1]) / 3, (a[2] + b[2] + ctr[2]) / 3];
      const rel = [[a[0] - m[0], a[1] - m[1], a[2] - m[2]], [b[0] - m[0], b[1] - m[1], b[2] - m[2]], [ctr[0] - m[0], ctr[1] - m[1], ctr[2] - m[2]]];
      const len = Math.sqrt(m[0] * m[0] + m[1] * m[1] + m[2] * m[2]) || 1;
      const sp = 0.06 + Math.random() * 0.11;
      const sw = 0.07 + Math.random() * 0.05;
      G.shards.push({
        p: [m[0] * 0.35, m[1] * 0.35, m[2] * 0.35], rel,
        v: [m[0] / len * sp + (Math.random() - 0.5) * 0.04 - m[2] * sw, m[1] / len * sp + (Math.random() - 0.5) * 0.04, m[2] / len * sp + (Math.random() - 0.5) * 0.04 + m[0] * sw],
        r: [Math.random() * 6, Math.random() * 6, Math.random() * 6], vr: [(Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22],
        life: 0, max: 120 + Math.random() * 70, glint: Math.random() < 0.25,
      });
    }
  });
  G.shardSc = sc * 2.9;
  for(let i = 0; i < 260; i++){
    const an = Math.random() * Math.PI * 2;
    G.lines.push({ an, r: 10 + Math.random() * 40, v: 38 + Math.random() * 60, len: 90 + Math.random() * 300, life: 0, max: 22 + Math.random() * 26, w: 0.8 + Math.random() * 2 });
  }
  for(let i = 0; i < 160; i++){
    const an = Math.random() * Math.PI * 2;
    const sp = 6 + Math.random() * 20;
    G.sparks.push({ x: cx, y: cy, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, life: 0, max: 40 + Math.random() * 60, w: 1 + Math.random() * 1.8 });
  }
  G.waves.push({ r: 10, a: 1, v: 30, w: 4 });
  G.waves.push({ r: 4, a: 0.8, v: 18, w: 8 });
  G.flash = 1;
  G.shake = 1;
}

/* ---- fond : dalles sombres et données qui glitchent, nuages ---- */
// Fond du mode corrompu : dalles sombres et barres de données rouges / blanches qui se décalent par rangées.
function esDrawCity(g, W, H, t, a, G) {
  g.save();
  g.globalCompositeOperation = 'source-over';
  G.blocks.forEach((b) => {
    g.fillStyle = 'rgba(' + b[4] + ',' + b[4] + ',' + (b[4] + 6) + ',' + (0.55 * a).toFixed(2) + ')';
    g.fillRect(b[0] * W, b[1] * H, b[2] * W, b[3] * H);
    g.strokeStyle = 'rgba(255,255,255,' + (0.05 * a).toFixed(3) + ')';
    g.strokeRect(b[0] * W + 0.5, b[1] * H + 0.5, b[2] * W, b[3] * H);
  });
  g.globalCompositeOperation = 'lighter';
  if(Math.random() < 0.35) G.rowOff[Math.floor(Math.random() * G.rowOff.length)] = (Math.random() - 0.5) * 180;
  for(let i = 0; i < G.rowOff.length; i++) G.rowOff[i] *= 0.9;
  G.bars.forEach((b) => {
    const row = Math.floor(b[1] * G.rowOff.length);
    const x = b[0] * W + G.rowOff[row];
    const y = b[1] * H;
    const bl = 0.55 + 0.45 * Math.abs(Math.sin(t * b[5] + b[0] * 9));
    const col = b[3] === 0 ? '255,40,70' : b[3] === 1 ? '240,240,255' : b[3] === 2 ? '150,20,45' : '255,120,60';
    g.fillStyle = 'rgba(' + col + ',' + (b[6] * bl * a).toFixed(3) + ')';
    g.fillRect(x, y, b[2], b[4]);
  });
  g.restore();
}

// Nuage : image de bruit étirée sur la scène, dérivant lentement.
function esDrawCloud(g, cv, W, H, t, a, k, sc) {
  const w = W * sc;
  const h = H * sc;
  g.globalAlpha = a;
  g.drawImage(cv, -(w - W) / 2 + Math.sin(t * 0.05 + k) * W * 0.05, -(h - H) / 2 + Math.cos(t * 0.04 + k * 2) * H * 0.05, w, h);
  g.globalAlpha = 1;
}

let esCache = null;

function esRgb(c) {
  return Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]);
}

// Pierre brute (façon pierre d'infinité) : bloc irrégulier à facettes, 9 sommets par anneau, fortement bosselé.
function esBuildStone() {
  const m = esCrystalMesh(-1.58, 1.42, [[-1.0, 0.5], [-0.38, 0.8], [0.28, 0.74], [0.88, 0.44]], 6, 2031, 0.36);
  // aplati, un peu penché : un éclat brut plutôt qu'une sphère
  m.v = m.v.map((p) => [p[0] * 0.95 + p[1] * 0.1, p[1], p[2] * 0.72]);
  return m;
}

// Position à la fraction f (0 -> 1) le long d'une ligne brisée.
function esAlong(pts, f) {
  const seg = [];
  let L = 0;
  for(let i = 0; i < pts.length - 1; i++){
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    seg.push(l);
    L += l;
  }
  let d = Math.max(0, Math.min(1, f)) * L;
  for(let i = 0; i < seg.length; i++){
    if(d <= seg[i]){
      const k = seg[i] ? d / seg[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}

// Veines : lignes brisées qui partent des bords de la scène et rejoignent la pierre (comme des vaisseaux qui alimentent un cœur).
function esMakeVeins(W, H, cx, cy, R, seed) {
  const r = tmSeeded(seed);
  const out = [];
  const n = 12;
  for(let i = 0; i < n; i++){
    const left = i % 2 === 0;
    const sy = H * (0.1 + 0.8 * ((Math.floor(i / 2) + 0.5) / (n / 2))) + (r() - 0.5) * H * 0.06;
    const sx = left ? -10 : W + 10;
    const dir = left ? 1 : -1;
    const x1 = sx + dir * W * (0.08 + r() * 0.14);
    const ang = Math.atan2(sy - cy, sx - cx);
    const er = R * (0.8 + r() * 0.2);
    const ex = cx + Math.cos(ang) * er;
    const ey = cy + Math.sin(ang) * er;
    const x2 = x1 + (ex - x1) * (0.45 + r() * 0.25);
    const y2 = sy + (ey - sy) * (0.5 + r() * 0.35);
    const sig = [{ p: r(), v: 0.16 + r() * 0.2, w: 0 }];
    if(r() < 0.5) sig.push({ p: r(), v: 0.2 + r() * 0.2, w: 1 + r() * 2 });
    out.push({ pts: [[sx, sy], [x1, sy], [x2, y2], [ex, ey]], sig, w: 0.8 + r() * 0.8, glow: 0 });
  }
  return out;
}

// Trace les veines et fait circuler des signaux lumineux vers la pierre ; chaque arrivée relance le battement (G.beat).
function esDrawVeins(g, veins, dt, a, oy, spd, G) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.lineJoin = 'round';
  g.lineCap = 'round';
  veins.forEach(v => {
    const pts = v.pts.map((p, i) => i === v.pts.length - 1 ? [p[0], p[1] + oy] : [p[0], p[1] + (i === 2 ? oy * 0.5 : 0)]);
    for(let pass = 0; pass < 2; pass++){
      g.strokeStyle = pass === 0 ? 'rgba(170,90,255,' + (0.09 * a).toFixed(3) + ')' : 'rgba(195,140,255,' + ((0.3 + 0.35 * v.glow) * a).toFixed(3) + ')';
      g.lineWidth = pass === 0 ? 6 : v.w;
      g.beginPath();
      pts.forEach((p, i) => { if(i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); });
      g.stroke();
    }
    g.fillStyle = 'rgba(225,195,255,' + (0.7 * a).toFixed(3) + ')';
    g.fillRect(pts[1][0] - 1.5, pts[1][1] - 1.5, 3, 3);
    g.fillRect(pts[2][0] - 1.5, pts[2][1] - 1.5, 3, 3);
    v.sig.forEach((sg) => {
      if(sg.w > 0){ sg.w -= dt; return; }
      sg.p += sg.v * dt * spd;
      if(sg.p >= 1){
        sg.p = 0;
        sg.w = 0.4 + Math.random() * 2.4;
        G.beat = Math.min(1, (G.beat || 0) + 0.35);
        v.glow = 1;
        return;
      }
      let prev = esAlong(pts, Math.max(0, sg.p - 0.13));
      for(let q = 1; q <= 6; q++){
        const cur = esAlong(pts, Math.max(0, sg.p - 0.13 * (1 - q / 6)));
        g.strokeStyle = 'rgba(' + (q > 4 ? '255,240,255' : '205,150,255') + ',' + ((q / 6) * 0.95 * a).toFixed(3) + ')';
        g.lineWidth = 1 + q * 0.3;
        g.beginPath();
        g.moveTo(prev[0], prev[1]);
        g.lineTo(cur[0], cur[1]);
        g.stroke();
        prev = cur;
      }
      const hg = g.createRadialGradient(prev[0], prev[1], 0, prev[0], prev[1], 9);
      hg.addColorStop(0, 'rgba(255,245,255,' + (0.95 * a).toFixed(3) + ')');
      hg.addColorStop(1, 'rgba(190,110,255,0)');
      g.fillStyle = hg;
      g.beginPath();
      g.arc(prev[0], prev[1], 9, 0, 6.2832);
      g.fill();
    });
    v.glow = Math.max(0, v.glow - dt * 1.4);
  });
  g.restore();
}

// Pierre éclairée de l'intérieur : aura, faces arrière violettes, lumière intérieure blanc-rose puis magenta, inclusions sombres,
// surface brute translucide (reflet doux, liseré violet), arêtes très discrètes, paillettes.
function esDrawStone(g, mesh, cx, cy, sc, rot, a, t, env, inc, glow) {
  const pv = mesh.v.map((p) => {
    const r = esRot(p, rot[0], rot[1], rot[2]);
    return { r, p: esProj(r, cx, cy, sc) };
  });
  const faces = mesh.f.map((tr) => {
    const A = pv[tr[0]].r;
    const B = pv[tr[1]].r;
    const C = pv[tr[2]].r;
    const ux = B[0] - A[0];
    const uy = B[1] - A[1];
    const uz = B[2] - A[2];
    const vx = C[0] - A[0];
    const vy = C[1] - A[1];
    const vz = C[2] - A[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const mx = (A[0] + B[0] + C[0]) / 3;
    const my = (A[1] + B[1] + C[1]) / 3;
    const mz = (A[2] + B[2] + C[2]) / 3;
    if(nx * mx + ny * my + nz * mz < 0){ nx = -nx; ny = -ny; nz = -nz; }
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    return { tr, z: mz, nx: nx / len, ny: ny / len, nz: nz / len };
  });
  faces.sort((q, w) => w.z - q.z);
  function path(f) {
    const A = pv[f.tr[0]].p;
    const B = pv[f.tr[1]].p;
    const C = pv[f.tr[2]].p;
    g.beginPath();
    g.moveTo(A[0], A[1]);
    g.lineTo(B[0], B[1]);
    g.lineTo(C[0], C[1]);
    g.closePath();
  }
  g.save();
  g.lineJoin = 'round';
  // aura
  g.globalCompositeOperation = 'lighter';
  const au = g.createRadialGradient(cx, cy, sc * 0.4, cx, cy, sc * 2.8);
  au.addColorStop(0, 'rgba(170,60,255,' + (0.3 * glow * a).toFixed(3) + ')');
  au.addColorStop(0.45, 'rgba(110,30,220,' + (0.1 * glow * a).toFixed(3) + ')');
  au.addColorStop(1, 'rgba(60,10,140,0)');
  g.fillStyle = au;
  g.fillRect(cx - sc * 3, cy - sc * 3, sc * 6, sc * 6);
  // faces arrière : l'intérieur violet
  g.globalCompositeOperation = 'source-over';
  faces.forEach((f) => {
    if(f.nz <= 0) return;
    path(f);
    g.fillStyle = 'rgba(52,12,108,' + (0.62 * a).toFixed(3) + ')';
    g.fill();
    g.strokeStyle = 'rgba(190,120,255,' + (0.1 * a).toFixed(3) + ')';
    g.lineWidth = 0.7;
    g.stroke();
  });
  // lumière intérieure
  g.globalCompositeOperation = 'lighter';
  const lx = cx + sc * 0.06;
  const ly = cy + sc * 0.14;
  const lr = sc * 1.15 * (0.88 + 0.18 * glow);
  const li = g.createRadialGradient(lx, ly, 0, lx, ly, lr);
  li.addColorStop(0, 'rgba(255,242,255,' + (0.95 * a).toFixed(3) + ')');
  li.addColorStop(0.1, 'rgba(255,160,245,' + (0.85 * a).toFixed(3) + ')');
  li.addColorStop(0.32, 'rgba(205,65,255,' + ((0.45 + 0.2 * glow) * a).toFixed(3) + ')');
  li.addColorStop(0.68, 'rgba(120,30,225,' + (0.22 * a).toFixed(3) + ')');
  li.addColorStop(1, 'rgba(80,10,180,0)');
  g.fillStyle = li;
  g.beginPath();
  g.arc(lx, ly, lr, 0, 6.2832);
  g.fill();
  // inclusions sombres dans la pierre
  g.globalCompositeOperation = 'source-over';
  inc.forEach(q => {
    const pr = esProj(esRot(q, rot[0], rot[1], rot[2]), cx, cy, sc);
    const rr = (10 + q[3] * 16) * sc / 110;
    const dg = g.createRadialGradient(pr[0], pr[1], 0, pr[0], pr[1], rr);
    dg.addColorStop(0, 'rgba(12,0,24,' + (0.3 * a).toFixed(3) + ')');
    dg.addColorStop(1, 'rgba(12,0,24,0)');
    g.fillStyle = dg;
    g.beginPath();
    g.arc(pr[0], pr[1], rr, 0, 6.2832);
    g.fill();
  });
  // surface avant : translucide et brute
  const ll = Math.sqrt(0.42 * 0.42 + 0.68 * 0.68 + 0.6 * 0.6);
  const L = [-0.42 / ll, -0.68 / ll, -0.6 / ll];
  const hx = L[0];
  const hy = L[1];
  const hz = L[2] - 1;
  const hl = Math.sqrt(hx * hx + hy * hy + hz * hz);
  const es = sc * 3.2;
  faces.forEach((f) => {
    if(f.nz > 0) return;
    const A = pv[f.tr[0]].p;
    const B = pv[f.tr[1]].p;
    const C = pv[f.tr[2]].p;
    const fres = Math.pow(1 - Math.abs(f.nz), 1.4);
    const lit = Math.max(0, f.nx * L[0] + f.ny * L[1] + f.nz * L[2]);
    const spec = Math.pow(Math.max(0, (f.nx * hx + f.ny * hy + f.nz * hz) / hl), 8);
    g.save();
    path(f);
    g.clip();
    g.globalCompositeOperation = 'source-over';
    const gr = g.createLinearGradient(A[0], A[1], C[0], C[1]);
    gr.addColorStop(0, 'rgba(' + Math.round(40 + 40 * lit) + ',10,' + Math.round(90 + 60 * lit) + ',' + (0.28 * a).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(14,3,36,' + (0.38 * a).toFixed(3) + ')');
    g.fillStyle = gr;
    g.fill();
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = (0.08 + 0.22 * fres) * a;
    g.drawImage(env, cx - es / 2 - f.nx * es * 0.4, cy - es / 2 - f.ny * es * 0.4, es, es);
    g.globalAlpha = 1;
    if(spec > 0.03){
      const sg = g.createLinearGradient(A[0], A[1], (B[0] + C[0]) / 2, (B[1] + C[1]) / 2);
      sg.addColorStop(0, 'rgba(255,235,255,' + (spec * 0.32 * a).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,235,255,0)');
      g.fillStyle = sg;
      g.fill();
    }
    g.fillStyle = 'rgba(210,140,255,' + (0.2 * fres * a).toFixed(3) + ')';
    g.fill();
    g.restore();
  });
  // arêtes très discrètes
  g.globalCompositeOperation = 'lighter';
  g.strokeStyle = 'rgba(230,195,255,' + (0.14 * a).toFixed(3) + ')';
  g.lineWidth = 0.8;
  faces.forEach((f) => {
    if(f.nz > 0) return;
    path(f);
    g.stroke();
  });
  // paillettes
  pv.forEach((q, i) => {
    const tw = Math.sin(t * 1.9 + i * 2.3);
    if(tw < 0.75 || q.r[2] > 0) return;
    const s = (4 + 10 * (tw - 0.75) / 0.25) * (sc / 110);
    const al = ((tw - 0.75) / 0.25 * 0.9 * a).toFixed(3);
    g.fillStyle = 'rgba(255,245,255,' + al + ')';
    g.fillRect(q.p[0] - s, q.p[1] - 0.6, s * 2, 1.2);
    g.fillRect(q.p[0] - 0.6, q.p[1] - s, 1.2, s * 2);
  });
  g.restore();
}

function esFxStart() {
  const cv = document.querySelector('#esFx');
  const cvb = document.querySelector('#esBg');
  const st = document.getElementById('esStage');
  if(!cv || !cvb || !st) return;
  const g0 = cv.getContext('2d');
  const gb0 = cvb.getContext('2d');
  if(!g0 || !gb0) return;
  const stage = st;
  const canvas = cv;
  const bgc = cvb;
  const ctx = g0;
  const bctx = gb0;
  if(!esMeshCache) esMeshCache = esBuildStone();
  if(!esCache){
    esCache = {
      cloudA: esNoiseCanvas(300, 170, 11, [44, 22, 120], [30, 90, 150], 0.38, 0.78),
      cloudB: esNoiseCanvas(300, 170, 73, [95, 30, 150], [50, 40, 140], 0.45, 0.85),
      cloudC: esNoiseCanvas(300, 170, 131, [2, 0, 8], [14, 4, 22], 0.33, 0.72),
      env: esMakeEnv(),
    };
  }
  const og = document.createElement('canvas');
  const octx = og.getContext('2d');
  const b2 = document.createElement('canvas');
  const b2x = b2.getContext('2d');
  const b4 = document.createElement('canvas');
  const b4x = b4.getContext('2d');
  if(!octx || !b2x || !b4x) return;
  const fg = document.createElement('canvas');
  const fgx = fg.getContext('2d');
  if(!fgx) return;
  const fx = fgx;
  const P0 = esHexRgb(stage.dataset.acc || '');
  const S0 = [120, 150, 255];
  const G = {
    W: 0, H: 0, dpr: 1, sc: 140, mx: 0, my: 0, shards: [], lines: [], sparks: [], waves: [], flash: 0, shake: 0, glitch: 0, nextGlitch: 1.5, glitchEnd: 0,
    rx: 0, ry: 0, rz: 0, ryC: 0.5, swapUntil: 0, time: 0, nextSurge: 6, surgeEnd: 0,
    stars: [], bokeh: [], orbits: [], debris: [], bars: [], blocks: [], rowOff: [], veins: [], sats: [], ext: [], inc: [], beat: 0,
  };
  esG = G;
  const resize = () => {
    G.dpr = liteDpr(2);
    G.W = stage.clientWidth;
    G.H = stage.clientHeight;
    const pw = Math.max(1, Math.round(G.W * G.dpr));
    const ph = Math.max(1, Math.round(G.H * G.dpr));
    [canvas, bgc, og, fg].forEach(c => { c.width = pw; c.height = ph; });
    canvas.style.width = G.W + 'px';
    canvas.style.height = G.H + 'px';
    bgc.style.width = G.W + 'px';
    bgc.style.height = G.H + 'px';
    b2.width = Math.max(1, Math.ceil(G.W / 2));
    b2.height = Math.max(1, Math.ceil(G.H / 2));
    b4.width = Math.max(1, Math.ceil(G.W / 4));
    b4.height = Math.max(1, Math.ceil(G.H / 4));
    G.sc = Math.max(70, Math.min(G.W, G.H) * 0.2);
    G.ext = esMakeVeins(G.W, G.H, G.W / 2, G.H / 2, G.sc * 0.8, 4410);
    G.rowOff = [];
    for(let i = 0; i < Math.ceil(G.H / 6); i++) G.rowOff.push(0);
  };
  resize();
  const r = tmSeeded(8821);
  for(let i = 0; i < 260; i++) G.stars.push([Math.random(), Math.random(), 0.2 + Math.random() * 0.8, Math.random() * 6.28, 0.4 + Math.random() * 1.6]);
  for(let i = 0; i < 16; i++) G.bokeh.push([Math.random(), Math.random(), 24 + Math.random() * 80, 0.025 + Math.random() * 0.06, 6 + Math.random() * 14, i % 3]);
  for(let i = 0; i < 70; i++) G.orbits.push({ rx: 120 + r() * 560, ry: 26 + r() * 150, tilt: -0.55 + r() * 0.5, a0: r() * 6.28, sp: (0.12 + r() * 0.45) * (r() < 0.5 ? 1 : -1), len: 0.35 + r() * 1.3, w: 0.6 + r() * 1.7, al: 0.15 + r() * 0.5, c: r() < 0.6 ? 0 : 1, oy: (r() - 0.2) * 90 });
  for(let i = 0; i < 260; i++) G.debris.push({ rx: 60 + r() * 520, ry: 20 + r() * 160, tilt: -0.55 + r() * 0.5, a: r() * 6.28, sp: (0.05 + r() * 0.3) * (r() < 0.5 ? 1 : -1), sz: 0.6 + r() * 2, tw: r() * 6.28, oy: (r() - 0.2) * 90 });
  for(let i = 0; i < 320; i++){
    const k = r();
    G.bars.push([r(), r(), 14 + r() * r() * 300, k < 0.5 ? 0 : k < 0.7 ? 1 : k < 0.88 ? 2 : 3, 1.5 + r() * 3.5, 0.5 + r() * 3, 0.25 + r() * 0.6]);
  }
  // veines rouges à l'intérieur du cristal (marches aléatoires en 3D)
  for(let i = 0; i < 7; i++){
    let p = [(r() - 0.5) * 0.2, (r() - 0.5) * 0.8, (r() - 0.5) * 0.2];
    const pts = [p];
    for(let k = 0; k < 9; k++){
      p = [Math.max(-0.45, Math.min(0.45, p[0] + (r() - 0.5) * 0.3)), Math.max(-0.95, Math.min(0.95, p[1] + (r() - 0.5) * 0.4)), Math.max(-0.45, Math.min(0.45, p[2] + (r() - 0.5) * 0.3))];
      pts.push(p);
    }
    G.veins.push(pts);
  }
  // inclusions sombres dans la pierre
  for(let i = 0; i < 9; i++) G.inc.push([(r() - 0.5) * 1.1, (r() - 0.5) * 1.6, (r() - 0.5) * 1.1, r()]);
  if(false) G.sats.push({ mesh: esBuildShard(31 + i * 7), R: 1.7 + r() * 0.9, sp: (0.18 + r() * 0.25) * (i % 2 ? 1 : -1), ph: r() * 6.28, yo: (r() - 0.5) * 2.2, ms: 0.2 + r() * 0.2, s1: 0.4 + r(), s2: 0.3 + r(), s3: r() * 0.5 });
  for(let i = 0; i < 44; i++) G.blocks.push([r() * 0.95, r() * 0.95, 0.04 + r() * 0.2, 0.03 + r() * 0.16, 14 + Math.floor(r() * 18)]);
  stage.addEventListener('pointermove', ev => {
    const b = stage.getBoundingClientRect();
    G.mx = (ev.clientX - b.left) / b.width - 0.5;
    G.my = (ev.clientY - b.top) / b.height - 0.5;
    stage.style.setProperty('--mx', G.mx.toFixed(3));
    stage.style.setProperty('--my', G.my.toFixed(3));
  });
  const onResize = () => { resize(); esLayout(); };
  window.addEventListener('resize', onResize);
  esSetMode(stage.dataset.mode || 'crystal', true);
  let last = performance.now();
  let t = 0;
  const frame = () => {
    if(document.querySelector('#esFx') !== cv){ window.removeEventListener('resize', onResize); return; }
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    G.time = t;
    const stp = dt * 60;
    const mode = stage.dataset.mode || 'crystal';
    const tm = (now - esModeT) / 1000;
    const W = G.W;
    const H = G.H;
    const cx = W / 2;
    const cy = H / 2;
    const k = W / 1000;
    const aP = 1;
    const Pc = P0;
    const Sc = S0;
    const Pcs = esRgb(Pc);
    const Scs = esRgb(Sc);
    let charge = 0;
    if(mode === 'charge') charge = Math.min(1, tm / 0.9);
    // glitch : rafales aléatoires, continu pendant la charge, total lors du changement de mode, « poussées de corruption » en mode pur
    if(t > G.nextGlitch && mode !== 'burst' && mode !== 'shards'){
      G.glitch = 0.5 + Math.random() * 0.5;
      G.glitchEnd = t + 0.14 + Math.random() * 0.3;
      G.nextGlitch = t + (mode === 'charge' ? 0.12 : 2.2 + Math.random() * 3);
    }
    if(t > G.nextSurge && mode === 'crystal'){ G.surgeEnd = t + 0.45; G.nextSurge = t + 8 + Math.random() * 6; }
    if(t > G.glitchEnd) G.glitch = mode === 'charge' ? 0.35 + charge * 0.5 : 0;
    if(t < G.swapUntil) G.glitch = 1;
    if(t < G.surgeEnd) G.glitch = Math.max(G.glitch, 0.75);
    // ---------- fond ----------
    bctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
    bctx.clearRect(0, 0, W, H);
    bctx.globalCompositeOperation = 'lighter';
    if(aP > 0.02){
      esDrawCloud(bctx, esCache.cloudA, W, H, t, 1.0 * aP, 0, 1.25);
      esDrawCloud(bctx, esCache.cloudB, W, H, t, 0.85 * aP, 3, 1.5);
    }
    // fumée noire, lueur rouge au sol et traces de données : l'Essence vient d'Oxiri, elle n'est jamais tout à fait pure
    bctx.globalCompositeOperation = 'source-over';
    esDrawCloud(bctx, esCache.cloudC, W, H, t, 0.75, 5, 1.4);
    bctx.globalCompositeOperation = 'lighter';
    const fgr = bctx.createRadialGradient(cx, H * 0.98, 0, cx, H * 0.98, Math.max(W, H) * 0.6);
    fgr.addColorStop(0, 'rgba(160,20,55,0.24)');
    fgr.addColorStop(1, 'rgba(160,20,55,0)');
    bctx.fillStyle = fgr;
    bctx.fillRect(0, 0, W, H);
    esDrawCity(bctx, W, H, t, 0.14, G);
    bctx.globalCompositeOperation = 'lighter';
    for(let i = 0; i < G.stars.length; i++){
      const s = G.stars[i];
      const x = ((s[0] * W + t * 3 * s[2] - G.mx * 40 * s[2]) % W + W) % W;
      const y = ((s[1] * H + t * 1.2 * s[2] - G.my * 26 * s[2]) % H + H) % H;
      const a = (0.25 + 0.6 * Math.abs(Math.sin(t * 1.2 * s[4] + s[3]))) * s[2] * 0.7;
      bctx.fillStyle = 'rgba(' + (i % 5 === 0 ? Pcs : '225,235,255') + ',' + a.toFixed(2) + ')';
      bctx.fillRect(x, y, s[2] > 0.8 ? 2 : 1.2, s[2] > 0.8 ? 2 : 1.2);
    }
    if(aP > 0.02){
      const oy0 = cy + G.sc * 0.5;
      for(let i = 0; i < G.orbits.length; i++){
        const o = G.orbits[i];
        const head = o.a0 + t * o.sp;
        const dir = o.sp > 0 ? 1 : -1;
        bctx.lineWidth = o.w;
        for(let s = 0; s < 8; s++){
          const e1 = head - dir * o.len * s / 8;
          const e2 = head - dir * o.len * (s + 1) / 8;
          bctx.strokeStyle = 'rgba(' + (o.c === 0 ? '210,230,255' : '190,150,255') + ',' + (o.al * 0.5 * (1 - s / 8) * aP).toFixed(3) + ')';
          bctx.beginPath();
          bctx.ellipse(cx, oy0 + o.oy * k, o.rx * k, o.ry * k, o.tilt, Math.min(e1, e2), Math.max(e1, e2));
          bctx.stroke();
        }
      }
      for(let i = 0; i < G.debris.length; i++){
        const d = G.debris[i];
        const an = d.a + t * d.sp;
        const ex = Math.cos(an) * d.rx * k;
        const ey = Math.sin(an) * d.ry * k;
        const c = Math.cos(d.tilt);
        const s = Math.sin(d.tilt);
        const al = (0.3 + 0.7 * Math.abs(Math.sin(t * 2 + d.tw))) * aP;
        bctx.fillStyle = 'rgba(' + (i % 4 === 0 ? '255,255,255' : '200,225,255') + ',' + al.toFixed(2) + ')';
        bctx.fillRect(cx + ex * c - ey * s, oy0 + d.oy * k + ex * s + ey * c, d.sz, d.sz);
      }
    }
    for(let i = 0; i < G.bokeh.length; i++){
      const bk = G.bokeh[i];
      const bx = ((bk[0] * (W + 200) + t * bk[4] - G.mx * 60 * (bk[2] / 80)) % (W + 200)) - 100;
      const by = ((bk[1] * (H + 200) - t * bk[4] * 0.4 + 4000) % (H + 200)) - 100;
      const bg = bctx.createRadialGradient(bx, by, 0, bx, by, bk[2]);
      const bc = bk[5] === 0 ? Pcs : bk[5] === 1 ? Scs : '255,255,255';
      bg.addColorStop(0, 'rgba(' + bc + ',' + bk[3].toFixed(3) + ')');
      bg.addColorStop(1, 'rgba(' + bc + ',0)');
      bctx.fillStyle = bg;
      bctx.beginPath();
      bctx.arc(bx, by, bk[2], 0, 6.2832);
      bctx.fill();
    }
    const showObj = mode === 'crystal' || mode === 'charge' || mode === 'blackout';
    if(showObj) esDrawFloor(bctx, W, H, t, 0.45 * (mode === 'blackout' ? 0.4 : Math.min(1, tm / 1.2 + (mode === 'crystal' ? 0 : 1))), Pc, Sc, cx, cy + G.sc * 1.75);
    bctx.globalCompositeOperation = 'source-over';
    // ---------- objet et effets ----------
    ctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if(G.shake > 0.02){ ctx.translate((Math.random() - 0.5) * 22 * G.shake, (Math.random() - 0.5) * 22 * G.shake); G.shake *= Math.pow(0.9, stp); }
    if(showObj){
      let mat = mode === 'crystal' ? Math.min(1, tm / 1.7) : 1;
      mat = 1 - Math.pow(1 - mat, 3);
      let scale = 0.45 + 0.55 * mat;
      let alpha = mat;
      if(mode === 'charge') scale = 1 - 0.1 * charge + (Math.random() - 0.5) * 0.02 * charge;
      if(mode === 'blackout'){ const kk = Math.min(1, tm / 0.26); scale = 0.9 * (1 - kk * kk); alpha = 1 - kk * 0.4; }
      G.rx = -0.32 + G.my * -0.5 + Math.sin(t * 0.5) * 0.12;
      G.ry += dt * (0.28 + charge * 6);
      G.ryC += dt * (0.18 + charge * 5);
      G.rz = G.mx * 0.3;
      const ccx = cx;
      const ccy = cy + Math.sin(t * 1.05) * 14 * G.sc / 140;
      octx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
      octx.clearRect(0, 0, W, H);
      if(aP > 0.02){
        // battement : respiration lente + impulsion à chaque signal qui arrive
        G.beat *= Math.pow(0.94, stp);
        const br = Math.sin(t * 1.6);
        const fade = mode === 'blackout' ? 0.3 : 1;
        esDrawVeins(octx, G.ext, dt, alpha * aP * fade * Math.min(1, mat * 1.4), ccy - cy, 1 + charge * 5, G);
        const breath = 1 + 0.022 * br + 0.045 * G.beat;
        esDrawStone(octx, esMeshCache, ccx, ccy, G.sc * 0.86 * scale * breath, [G.rx, G.ry, G.rz], alpha * aP, t, esCache.env, G.inc, 0.78 + 0.22 * br + 0.6 * G.beat + charge * 0.8);
      }
      if(t < G.surgeEnd){
        octx.globalCompositeOperation = 'lighter';
        for(let i = 0; i < 9; i++){
          octx.fillStyle = 'rgba(255,50,80,' + (0.3 + Math.random() * 0.4).toFixed(2) + ')';
          octx.fillRect(ccx + (Math.random() - 0.5) * G.sc * 3.2, ccy + (Math.random() - 0.5) * G.sc * 3, 20 + Math.random() * 140, 2 + Math.random() * 7);
        }
        octx.globalCompositeOperation = 'source-over';
      }
      G.csc = G.sc * scale;
      const gl = G.glitch;
      ctx.globalCompositeOperation = 'lighter';
      if(gl > 0.05){
        const dx = gl * 11;
        ctx.globalAlpha = 0.55;
        ctx.filter = 'hue-rotate(-70deg)';
        ctx.drawImage(og, 0, 0, W * G.dpr, H * G.dpr, -dx, 0, W, H);
        ctx.filter = 'hue-rotate(95deg)';
        ctx.drawImage(og, 0, 0, W * G.dpr, H * G.dpr, dx, 0, W, H);
        ctx.filter = 'none';
        ctx.globalAlpha = 1;
        ctx.drawImage(og, 0, 0, W * G.dpr, H * G.dpr, 0, 0, W, H);
        const bands = 2 + Math.floor(gl * 5);
        for(let b = 0; b < bands; b++){
          const by = Math.random() * H;
          const bh = 4 + Math.random() * 28;
          ctx.drawImage(og, 0, by * G.dpr, W * G.dpr, bh * G.dpr, (Math.random() - 0.5) * 70 * gl, by, W, bh);
        }
      } else {
        ctx.drawImage(og, 0, 0, W * G.dpr, H * G.dpr, 0, 0, W, H);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    if(mode === 'blackout'){
      ctx.fillStyle = 'rgba(0,0,6,' + Math.min(0.88, tm / 0.2).toFixed(2) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    // ----- explosion : lignes de vitesse, éclats de verre (ou de métal), étincelles, ondes de choc -----
    fx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
    fx.clearRect(0, 0, W, H);
    fx.globalCompositeOperation = 'lighter';
    for(let i = G.lines.length - 1; i >= 0; i--){
      const l = G.lines[i];
      l.life += stp;
      if(l.life > l.max){ G.lines.splice(i, 1); continue; }
      l.r += l.v * stp;
      l.v *= Math.pow(0.93, stp);
      const kk = 1 - l.life / l.max;
      const r0 = Math.max(0, l.r - l.len * kk);
      fx.strokeStyle = 'rgba(' + (i % 3 === 0 ? Scs : '235,245,255') + ',' + (kk * 0.85).toFixed(2) + ')';
      fx.lineWidth = l.w;
      fx.beginPath();
      fx.moveTo(cx + Math.cos(l.an) * r0, cy + Math.sin(l.an) * r0);
      fx.lineTo(cx + Math.cos(l.an) * l.r, cy + Math.sin(l.an) * l.r);
      fx.stroke();
    }
    const draw = [];
    for(let i = G.shards.length - 1; i >= 0; i--){
      const s = G.shards[i];
      s.life += stp;
      if(s.life > s.max){ G.shards.splice(i, 1); continue; }
      s.p[0] += s.v[0] * stp;
      s.p[1] += s.v[1] * stp;
      s.p[2] += s.v[2] * stp;
      const dr = Math.pow(0.985, stp);
      s.v[0] *= dr;
      s.v[1] *= dr;
      s.v[2] *= dr;
      s.r[0] += s.vr[0] * stp;
      s.r[1] += s.vr[1] * stp;
      s.r[2] += s.vr[2] * stp;
      draw.push(s);
    }
    draw.sort((a, b) => b.p[2] - a.p[2]);
    draw.forEach((s) => {
      const kk = Math.min(1, (1 - s.life / s.max) * 2.2);
      const pts = s.rel.map((q) => {
        const rr = esRot(q, s.r[0], s.r[1], s.r[2]);
        return esProj([rr[0] + s.p[0], rr[1] + s.p[1], rr[2] + s.p[2]], cx, cy, G.shardSc);
      });
      fx.fillStyle = 'rgba(' + Math.round(40 + 50 * Math.abs(Math.sin(s.r[0]))) + ',24,' + Math.round(95 + 80 * Math.abs(Math.sin(s.r[1]))) + ',' + (0.5 * kk).toFixed(3) + ')';
      fx.strokeStyle = s.glint && s.life % 14 < 4 ? 'rgba(255,255,255,' + kk.toFixed(2) + ')' : 'rgba(240,235,255,' + (0.9 * kk).toFixed(2) + ')';
      fx.lineWidth = 1.3;
      fx.beginPath();
      fx.moveTo(pts[0][0], pts[0][1]);
      fx.lineTo(pts[1][0], pts[1][1]);
      fx.lineTo(pts[2][0], pts[2][1]);
      fx.closePath();
      fx.fill();
      fx.stroke();
    });
    for(let i = G.sparks.length - 1; i >= 0; i--){
      const p = G.sparks[i];
      p.life += stp;
      if(p.life > p.max){ G.sparks.splice(i, 1); continue; }
      p.x += p.vx * stp;
      p.y += p.vy * stp;
      p.vx *= Math.pow(0.955, stp);
      p.vy *= Math.pow(0.955, stp);
      const kk = 1 - p.life / p.max;
      fx.strokeStyle = 'rgba(' + (i % 2 ? Scs : '255,200,240') + ',' + (kk * 0.9).toFixed(2) + ')';
      fx.lineWidth = p.w;
      fx.beginPath();
      fx.moveTo(p.x, p.y);
      fx.lineTo(p.x - p.vx * 2.4, p.y - p.vy * 2.4);
      fx.stroke();
    }
    for(let i = G.waves.length - 1; i >= 0; i--){
      const w = G.waves[i];
      w.r += w.v * stp;
      w.v *= Math.pow(0.965, stp);
      w.a *= Math.pow(0.95, stp);
      if(w.a < 0.02){ G.waves.splice(i, 1); continue; }
      fx.strokeStyle = 'rgba(' + Scs + ',' + w.a.toFixed(2) + ')';
      fx.lineWidth = w.w * w.a + 1;
      fx.beginPath();
      fx.arc(cx, cy, w.r, 0, 6.2832);
      fx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(fg, 0, 0, W * G.dpr, H * G.dpr, 0, 0, W, H);
    ctx.restore();
    if(G.flash > 0.02){
      ctx.globalCompositeOperation = 'lighter';
      const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.75);
      gr.addColorStop(0, 'rgba(255,255,255,' + G.flash.toFixed(2) + ')');
      gr.addColorStop(0.35, 'rgba(205,190,255,' + (G.flash * 0.7).toFixed(2) + ')');
      gr.addColorStop(1, 'rgba(' + Scs + ',0)');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, W, H);
      G.flash *= Math.pow(0.9, stp);
    }
    // tranches décalées pendant le changement de mode
    if(t < G.swapUntil){
      ctx.globalCompositeOperation = 'source-over';
      for(let b = 0; b < 7; b++){
        const by = Math.random() * H;
        const bh = 6 + Math.random() * 40;
        ctx.drawImage(canvas, 0, by * G.dpr, W * G.dpr, bh * G.dpr, (Math.random() - 0.5) * 120, by, W, bh);
      }
    }
    // bloom : copies floues à basse résolution ajoutées en lumière (halo néon)
    b2x.clearRect(0, 0, b2.width, b2.height);
    b2x.drawImage(canvas, 0, 0, b2.width, b2.height);
    b4x.clearRect(0, 0, b4.width, b4.height);
    b4x.drawImage(canvas, 0, 0, b4.width, b4.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.filter = 'blur(5px)';
    ctx.globalAlpha = 0.34;
    ctx.drawImage(b2, 0, 0, W, H);
    ctx.filter = 'blur(3px)';
    ctx.globalAlpha = 0.42;
    ctx.drawImage(b4, 0, 0, W, H);
    ctx.filter = 'none';
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function esDoc() {
  return 'essence';
}

function esPrefix() {
  return 'esf-';
}

function esDefaults() {
  return ES_DEFAULTS;
}

function esSetMode(m, silent = false) {
  const st = document.getElementById('esStage');
  if(!st) return;
  st.dataset.mode = m;
  if(!silent || !esModeT) esModeT = performance.now();
}

/* ---- scénario : charge -> noir -> explosion -> fragments (et retour) ---- */
function esBurst() {
  const st = document.getElementById('esStage');
  if(!st || st.dataset.mode !== 'crystal') return;
  esSetMode('charge');
  window.setTimeout(() => {
    if(!document.body.contains(st) || st.dataset.mode !== 'charge') return;
    esSetMode('blackout');
  }, 900);
  window.setTimeout(() => {
    if(!document.body.contains(st) || st.dataset.mode !== 'blackout') return;
    esSetMode('burst');
    esMode = 'shards';
    if(esG) esSpawnBurst(esG, false);
    st.classList.add('es-shake');
    window.setTimeout(() => st.classList.remove('es-shake'), 650);
  }, 1170);
  window.setTimeout(() => { if(document.body.contains(st) && st.dataset.mode === 'burst') st.dataset.mode = 'shards'; }, 4200);
}

function esReform() {
  const st = document.getElementById('esStage');
  if(!st || (st.dataset.mode !== 'shards' && st.dataset.mode !== 'burst')) return;
  esCloseDetail(true);
  esSetMode('crystal');
  esMode = 'crystal';
  if(esG) esSpawnBurst(esG, true);
}

/* ---- fiche d'un fragment ---- */
function esDetailHtml(f, i, n) {
  const all = esFrags();
  const prev = all[(i - 1 + n) % n];
  const next = all[(i + 1) % n];
  const body = renderRichBody(parseWriteBody(f.body)) || '<p>Pas encore de texte.</p>';
  return `<div class="es-d-in">
    <button type="button" class="es-x" onclick="esCloseDetail()" aria-label="Fermer">✕</button>
    <div class="es-d-media"><div class="es-d-img"${f.img ? ` style="background-image:url('${escAttr(f.img)}')"` : ''}><b>${i + 1}</b></div><span class="es-d-glint"></span></div>
    <div class="es-d-panel">
      <span class="es-d-num">Fragment ${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span>
      <h2>${esc(f.t)}</h2>
      ${f.s ? `<em>${esc(f.s)}</em>` : ''}
      <div class="es-d-body">${body}</div>
      <div class="es-d-nav">
        <button type="button" onclick="esOpen('${escAttr(prev.id)}')">← ${esc(prev.t)}</button>
        ${isLoggedIn() ? `<button type="button" class="ed" onclick="esOpenEditor('${escAttr(f.id)}')">✎ Modifier</button>` : ''}
        <button type="button" onclick="esOpen('${escAttr(next.id)}')">${esc(next.t)} →</button>
      </div>
    </div>
  </div>`;
}

function esOpen(id) {
  const st = document.getElementById('esStage');
  const box = document.getElementById('esDetail');
  if(!st || !box) return;
  const list = esFrags();
  const i = list.findIndex(f => f.id === id);
  if(i < 0) return;
  esOpenId = id;
  box.innerHTML = esDetailHtml(list[i], i, list.length);
  box.classList.remove('open');
  void box.offsetWidth;
  box.classList.add('open');
  st.classList.add('es-focus');
}

function esCloseDetail(silent = false) {
  const st = document.getElementById('esStage');
  const box = document.getElementById('esDetail');
  esOpenId = '';
  if(st) st.classList.remove('es-focus');
  if(box){
    box.classList.remove('open');
    if(silent) box.innerHTML = '';
  }
}

/* ---- édition d'un fragment ---- */
function esRefreshPreview() {
  const el = document.getElementById('esPrev');
  if(el) el.innerHTML = esImg ? `<img src="${esImg}" alt=""><button type="button" onclick="esRemoveImage()">Retirer l'image</button>` : '';
}

function esRemoveImage() { esImg = ''; esRefreshPreview(); }

function esPickImage(input) {
  const f = input.files && input.files[0];
  input.value = '';
  if(!f) return;
  nvCompressImage(f).then(url => { esImg = url; esRefreshPreview(); }).catch(() => alert('Image illisible.'));
}

function esOpenEditor(id) {
  if(!isLoggedIn()) return;
  const list = esFrags();
  const cur = list.find(f => f.id === id);
  esEditId = id;
  esImg = cur ? cur.img : '';
  nvCloseForm();
  const box = pageEditHost();
  const isDefault = esDefaults().some(d => d.id === id);
  box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="nvCloseForm()">✕</button>
    <div class="nv-ed-title">${cur ? 'Modifier le fragment' : 'Nouveau fragment'}</div>
    <label>Titre</label>
    <input id="esfT" type="text" value="${escAttr(cur ? cur.t : '')}" placeholder="Ex : Origine">
    <label>Sous-titre <em>(petite phrase sous le titre)</em></label>
    <input id="esfS" type="text" value="${escAttr(cur ? cur.s : '')}">
    <label>Image <em>(affichée dans le fragment, réduite automatiquement)</em></label>
    <div class="ars-prev" id="esPrev">${esImg ? `<img src="${esImg}" alt=""><button type="button" onclick="esRemoveImage()">Retirer l'image</button>` : ''}</div>
    <input id="esfFile" type="file" accept="image/*" onchange="esPickImage(this)">
    <label>Texte <em>(# titre, - liste, &gt; citation, **gras**)</em></label>
    <textarea id="esfB" rows="9">${esc(cur ? cur.body : '')}</textarea>
    <label>Ordre <em>(le plus petit en premier)</em></label>
    <input id="esfO" type="number" value="${cur ? cur.order : (list.length ? list[list.length - 1].order + 1 : 1)}">
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="esSaveFrag()">Enregistrer</button>
      <button type="button" onclick="nvCloseForm()">Annuler</button>
      ${cur ? `<button type="button" class="danger" onclick="esDeleteFrag()">Supprimer</button>` : ''}
      ${cur && isDefault ? `<button type="button" onclick="esRestoreFrag()">Rétablir</button>` : ''}
    </div>`;
  box.classList.add('open');
}

function esVal(id) {
  const el = document.querySelector('#' + id);
  return ((el && el.value) || '').trim();
}

function esSaveFrag() {
  if(!isLoggedIn()) return;
  const t = esVal('esfT');
  if(!t){ alert('Donne au moins un titre au fragment.'); return; }
  const id = esEditId || ('n' + Date.now().toString(36));
  const ord = Number(esVal('esfO'));
  writeCityPatch(esPrefix() + id, { t, s: esVal('esfS'), img: esImg || null, body: esVal('esfB'), order: isFinite(ord) ? ord : 100, deleted: false })
    .then(() => { nvCloseForm(); if(esOpenId) window.setTimeout(() => esOpen(esOpenId), 80); })
    .catch(err => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}

function esDeleteFrag() {
  if(!isLoggedIn() || !esEditId) return;
  if(!confirm('Supprimer ce fragment ?')) return;
  writeCityPatch(esPrefix() + esEditId, { deleted: true })
    .then(() => { nvCloseForm(); esCloseDetail(true); })
    .catch(err => alert('Suppression impossible : ' + (err && err.message ? err.message : err)));
}

function esRestoreFrag() {
  if(!isLoggedIn() || !esEditId) return;
  writeCityPatch(esPrefix() + esEditId, { t: null, s: null, img: null, body: null, order: null, deleted: false })
    .then(() => nvCloseForm())
    .catch(err => alert('Impossible : ' + (err && err.message ? err.message : err)));
}

function initEssencePage() {
  esLayout();
  esFxStart();
  const st = document.getElementById('esStage');
  if(!st) return;
  if(esMode === 'shards'){
    // retour sur la page (ou re-rendu après une synchro) : les fragments sont déjà en place, sans rejouer l'explosion
    st.classList.add('es-instant');
    window.setTimeout(() => st.classList.remove('es-instant'), 60);
  }
  if(esOpenId) esOpen(esOpenId);
  // relevés du HUD : valeurs qui bougent
  const tick = () => {
    if(!document.getElementById('esStage')) return;
    function set(id, v) { const el = document.getElementById(id); if(el) el.textContent = v; }
    const d = new Date();
    set('esClock', ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2));
    const lv = 60 + Math.floor(Math.random() * 38);
    const n = Math.max(1, Math.min(5, Math.round(lv / 20)));
    set('esBars', '▮'.repeat(n) + '▯'.repeat(5 - n));
    set('esC1', '0x' + ('0000' + Math.floor(Math.random() * 65536).toString(16).toUpperCase()).slice(-4) + (lv > 70 ? ' · STABLE' : ' · INSTABLE'));
    set('esC2', (420 + Math.random() * 25).toFixed(1) + ' THz');
    set('esC3', (0.6 + Math.random() * 0.35).toFixed(2) + ' ± 0.0' + Math.ceil(Math.random() * 5));
    set('esC4', '▮'.repeat(n) + '▯'.repeat(5 - n) + ' ' + lv + ' %');
    const gv = [lv, 40 + Math.floor(Math.random() * 55), 70 + Math.floor(Math.random() * 28)];
    gv.forEach((v, i) => {
      const arc = document.getElementById('esG' + (i + 1));
      if(arc) arc.setAttribute('stroke-dasharray', (v * 1.508).toFixed(1) + ' 151');
      set('esG' + (i + 1) + 't', String(v));
    });
    set('esLock', String(90 + Math.floor(Math.random() * 10)));
    window.setTimeout(tick, 1100);
  };
  tick();
  esBooted = true;
  function onKey(ev) {
    if(!document.getElementById('esStage')){ window.removeEventListener('keydown', onKey); return; }
    const ae = document.activeElement;
    if(ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT')) return;
    if(ev.key === 'Escape') esCloseDetail();
    if(esOpenId && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')){
      const list = esFrags();
      const i = list.findIndex(f => f.id === esOpenId);
      if(i >= 0) esOpen(list[(i + (ev.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length].id);
    }
  }
  window.addEventListener('keydown', onKey);
}

function renderCategory(cat) {
    const list = ENTRIES.filter(e => e.cat === cat);
    const c = CATS[cat];
    if (cat === 'lieux')
        return renderLieuxIndex(list, c);
    if (cat === 'hybrides') {
        const he = findEntry('hybrides');
        return he ? renderHybridesPage(he) : renderNotFound();
    }
    if (cat === 'objets')
        return renderObjetsPage();
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / ${c.label}</div>
    <div class="cat-header">
      <div class="cat-icon-big">${iconSvg(cat, 22)}</div>
      <div>
        <h1 style="font-size:26px">${c.label}</h1>
        <p>${c.desc}</p>
      </div>
    </div>
    <div class="grid">
      ${list.length ? list.map(cardHtml).join('') : `<div class="empty-state">Aucune entrée pour l'instant.</div>`}
    </div>
  `;
}
/* ---------------- PAGE DE LA VILLE (Novelance) ET PAGE D'UN LIEU ---------------- */
let cityEdit = false;
let cityCleanup = null;
let imgLb = null;
let nvPendingSel = null;
let nvPendingPlace = null;
function isNovelanceEntry(e) {
    return e.name.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase() === 'novelance';
}
function entryImgs(e) {
    return (e.images && e.images.length) ? e.images : (e.image ? [{ url: e.image }] : []);
}
function nvListPois() {
    if (nvCity)
        return NV_POIS;
    const out = [];
    NV_POIS.forEach(b => {
        const d = nvPoiDocs[b.id];
        if (d && d.deleted)
            return;
        out.push(d ? nvMergePoi(b, d) : b);
    });
    Object.keys(nvPoiDocs).forEach(id => {
        const d = nvPoiDocs[id];
        if (d.deleted || NV_POIS.some(b => b.id === id))
            return;
        out.push(nvMergePoi({ id, name: 'Lieu', cat: 'service', district: 'populaires', zone: 'populaires', at: d.at || null, desc: '', custom: true }, d));
    });
    return out;
}
function findPoi(id) { return nvListPois().find(p => p.id === id); }
function poiAccent(p) { return p.accent || NV_ACCENT_DEFAULT; }
function poiImgList(p) { return (p.images || []).map((url, i) => ({ url, caption: (p.imageCaps && p.imageCaps[i]) || '' })); }
// Lieux importants d'une page : ceux rattachés à cette fiche (« Fiche liée »). La page de Novelance montre aussi ceux qui ne sont rattachés à aucune autre fiche
// (les lieux d'une autre fiche, comme les souterrains, restent sur la page de cette fiche et ne sont pas dupliqués sur Novelance).
function importantPois(e) { const nov = isNovelanceEntry(e); return nvListPois().filter(p => p.important && (p.entryId === e.id || (nov && !p.entryId))); }
function lieuDistrictLabel(id) {
    return id === 'sous' ? "Cité d'en dessous" : (NOVELANCE_DISTRICTS.find(d => d.id === id) || { label: '—' }).label;
}
function pnl(title, label, inner, cls = '') {
    return `<div class="pnl cv-rv ${cls}"><div class="pnl-h"><i></i><b>${esc(title)}</b>${label ? `<span>${esc(label)}</span>` : ''}</div><div class="pnl-b">${inner}</div></div>`;
}
function secHead(n, label, titleHtml, desc = '') {
    return `<div class="sec-h cv-rv"><div class="sec-n">${n}</div><div class="sec-hb"><span class="sec-l">${esc(label)}</span><h2 class="sec-t">${titleHtml}</h2>${desc ? `<p class="sec-d">${esc(desc)}</p>` : ''}</div></div>`;
}
function cityBgHtml(seed, med = false) {
    if (med)
        return `<div class="city-bg med" aria-hidden="true">${hyPlexSvg('plex-' + seed)}</div>`;
    const r = tmSeeded(tmHash(seed));
    let dots = '';
    for (let i = 0; i < 16; i++) {
        const s = 2 + r() * 2.5;
        dots += `<i style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;--dx:${Math.round((r() - 0.5) * 140)}px;animation-duration:${(16 + r() * 20).toFixed(1)}s;animation-delay:-${(r() * 30).toFixed(1)}s"></i>`;
    }
    return `<div class="city-bg" aria-hidden="true"><div class="cb-glow a"></div><div class="cb-glow b"></div><div class="cb-dots">${dots}</div></div>`;
}
let cityPagesCache = {};
let musForm = null;
function cityMusicOf(e) {
    const d = cityPagesCache[e.id];
    return d && 'music' in d ? (d.music || '') : (e.music || '');
}
function cityMusicHtml(ownerId, music, title, kind, refId) {
    const edit = isLoggedIn() ? `<button type="button" class="ed-only ch-music-edit" onclick="openMusicEditor('${kind}','${escAttr(refId)}')">♪ ${music ? 'Changer la musique' : 'Ajouter une musique d\'ambiance'}</button>` : '';
    if (!music)
        return edit ? `<div class="ch-music ch-music-empty">${edit}</div>` : '';
    return `<div class="ch-music"><div class="ch-music-h"><span>Ambiance</span>${title ? `<b>♪ ${esc(title)}</b>` : ''}</div>${musicBarHtml(ownerId, music)}${edit}</div>`;
}
function openMusicEditor(kind, refId) {
    if (!isLoggedIn())
        return;
    nvCloseForm();
    let cur = '', title = '';
    if (kind === 'city') {
        const e = findEntry(refId);
        cur = e ? cityMusicOf(e) : '';
        title = (cityPagesCache[refId] && cityPagesCache[refId].musicTitle) || '';
    }
    else if (kind === 'page') {
        cur = (cityPagesCache[refId] && cityPagesCache[refId].music) || '';
        title = (cityPagesCache[refId] && cityPagesCache[refId].musicTitle) || '';
    }
    else {
        const p = findPoi(refId);
        cur = (p && p.music) || '';
        title = (p && p.musicTitle) || '';
    }
    musForm = { kind, refId };
    const box = pageEditHost();
    box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="closeMusicEditor()">✕</button>
    <div class="nv-ed-title">Musique d'ambiance</div>
    <label>Lien de la musique</label>
    <input id="musUrl" type="url" value="${escAttr(cur)}" placeholder="Lien SoundCloud, fichier audio, ou ost/mon-morceau.mp3">
    <div class="blk-hint">Un lien SoundCloud (page du morceau) marche directement. Pour un fichier audio, le lien doit pointer vers le fichier lui-même ; un mp3 déposé dans le dossier « ost » du site s'écrit <b>ost/nom-du-fichier.mp3</b>.</div>
    <label>Titre affiché <em>(optionnel)</em></label>
    <input id="musTitle" type="text" value="${escAttr(title)}" placeholder="ex : Thème de Novelance">
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="saveMusic()">Enregistrer</button>
      <button type="button" onclick="closeMusicEditor()">Annuler</button>
      ${cur ? `<button type="button" class="danger" onclick="saveMusic(true)">Retirer la musique</button>` : ''}
    </div>`;
    box.classList.add('open');
    const inp = document.getElementById('musUrl');
    if (inp)
        inp.focus();
}
function closeMusicEditor() { musForm = null; nvCloseForm(); }
function saveMusic(remove = false) {
    const f = musForm;
    if (!f || !isLoggedIn())
        return;
    const url = remove ? '' : ((document.getElementById('musUrl')?.value) || '').trim();
    const title = remove ? '' : ((document.getElementById('musTitle')?.value) || '').trim();
    const data = { music: url || null, musicTitle: title || null };
    const db = getFirestoreDb();
    if (!db) {
        alert('Base de données indisponible : impossible d\'enregistrer.');
        return;
    }
    const op = f.kind !== 'poi'
        ? db.collection('cityPages').doc(f.refId).set(data, { merge: true })
        : writePoiPatch(f.refId, data);
    op.then(() => closeMusicEditor()).catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}
function cityHeroHtml(o) {
    let li = 0;
    const letters = o.title.split(' ').map(w => `<span class="w">${Array.from(w).map(ch => `<span style="--i:${li++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
    return `<header class="city-hero" id="city-top">
    <div class="ch-bg">${o.img ? `<img src="${o.img}" alt="">` : ''}</div>
    <div class="ch-grade"></div>
    <div class="ch-shade"></div>
    <div class="ch-orbit"><i></i><i></i><i></i></div>
    <div class="ch-in">
      <span class="ch-kicker">${esc(o.kicker)}</span>
      <h1 class="ch-title${o.title.length > 16 ? ' long' : ''}${o.title.length > 34 ? ' xl' : ''}" aria-label="${escAttr(o.title)}">${letters}</h1>
      <div class="ch-rule"><i></i></div>
      ${o.tagline ? `<p class="ch-tag">${esc(o.tagline)}</p>` : ''}
      <div class="ch-actions">${o.actions}</div>
    </div>
    <aside class="ch-plaque">
      <div class="ch-plaque-h"><span>${esc(o.plaque || 'Dossier')}</span><i></i></div>
      ${o.facts.map(([k, v]) => `<div class="ch-fact"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}
      ${o.music}
    </aside>
    <a class="ch-down" onclick="document.querySelector('.city-sec').scrollIntoView({ behavior: 'smooth' })">Descendre <span>↓</span></a>
  </header>`;
}
function placeCardHtml(p, i) {
    const img = p.images && p.images[poiMainIndex(p)];
    return `<div class=\"pc cv-rv\" style="--acc:${poiAccent(p)}" onclick="scrollToPlace('${p.id}')">
    <div class="pc-img">${img ? `<img src="${img}" alt="">` : `<span class="pc-noimg">${esc(p.name.charAt(0))}</span>`}</div>
    <span class="pc-code">LI-${String(i + 1).padStart(2, '0')}</span>
    ${p.logo ? `<span class="pc-logo"><img src="${p.logo}" alt=""></span>` : ''}
    <div class="pc-body">
      <h3>${esc(p.name)}</h3>
      <span class="pc-sub">${esc(p.tagline || lieuDistrictLabel(p.district))}</span>
      ${p.desc ? `<p class="pc-desc">${esc(p.desc)}</p>` : ''}
      <span class="pc-go">Découvrir ↓</span>
    </div>
    ${isLoggedIn() ? `<button type="button" class="ed-only pc-edit" onclick="event.stopPropagation(); editPoiFromPage('${p.id}')">✎ Modifier</button>` : ''}
  </div>`;
}
function poiFigure(p, i) {
    return `<figure class="pnl-img" onclick="openPoiLightbox('${p.id}', ${i})"><img src="${p.images[i]}" alt=""></figure>`;
}
function poiActionsHtml(p) {
    const linked = p.entryId ? findEntry(p.entryId) : undefined;
    return `${p.at ? `<button type="button" class="city-btn" onclick="openLieuOnMap('${p.id}')">⌖ Sur la carte</button>` : ''}
    ${linked ? `<button type="button" class="city-btn" onclick="navigate('entry-${linked.id}')">Fiche : ${esc(linked.name)}</button>` : ''}`;
}
function previewIndexes(p) {
    const n = (p.images || []).length;
    const list = Array.isArray(p.preview) ? p.preview : (n ? [poiMainIndex(p)] : []);
    return list.filter(i => i >= 0 && i < n);
}
function previewPanelHtml(p) {
    const imgs = poiImgList(p);
    const pv = previewIndexes(p);
    if (!pv.length)
        return '';
    const k0 = pv[0];
    const thumbs = pv.length > 1 ? `<div class="pv-thumbs">${pv.map((ix, k) => `<button type="button" class="${k === 0 ? 'on' : ''}" onclick="setPlaceView('${p.id}', ${k})" aria-label="Image ${k + 1}"><img src="${imgs[ix].url}" alt=""></button>`).join('')}</div>` : '';
    return `<div class="pv-wrap" id="pv-${p.id}">${pnl(imgs[k0].caption || 'Aperçu', 'Vue 01' + (pv.length > 1 ? ' / ' + String(pv.length).padStart(2, '0') : ''), `${poiFigure(p, k0)}${thumbs}`, 'pnl-media')}</div>`;
}
function setPlaceView(poiId, k) {
    const p = findPoi(poiId);
    const wrap = document.getElementById('pv-' + poiId);
    if (!p || !wrap)
        return;
    const pv = previewIndexes(p), imgs = poiImgList(p), ix = pv[k];
    if (ix === undefined)
        return;
    const img = wrap.querySelector('.pnl-img img');
    const fig = wrap.querySelector('.pnl-img');
    if (img)
        img.src = imgs[ix].url;
    if (fig)
        fig.setAttribute('onclick', `openPoiLightbox('${p.id}', ${ix})`);
    const t = wrap.querySelector('.pnl-h b'), l = wrap.querySelector('.pnl-h span');
    if (t)
        t.textContent = imgs[ix].caption || 'Aperçu';
    if (l)
        l.textContent = 'Vue ' + String(k + 1).padStart(2, '0') + ' / ' + String(pv.length).padStart(2, '0');
    wrap.querySelectorAll('.pv-thumbs button').forEach((b, i) => b.classList.toggle('on', i === k));
}
function placeDetailHtml(p, idx) {
    const imgs = poiImgList(p);
    const cat = NV_CATS.find(c => c.id === p.cat) || NV_CATS[3];
    const pres = renderRichBody(parseWriteBody(p.desc || '')) || '<p class="fiche-empty">Pas encore de présentation.</p>';
    const presPanel = pnl('Présentation', p.tagline || cat.label, `${pres}<div class="pl-meta"><span>${esc(lieuDistrictLabel(p.district))}</span><span>${esc(cat.label)}</span></div><div class="pl-acts">${poiActionsHtml(p)}</div>`);
    const first = previewPanelHtml(p);
    return `<article class="place" id="place-${p.id}" style="--acc:${poiAccent(p)}">
    <div class="pl-head">
      <span class="pl-emblem">${p.logo ? `<img src="${p.logo}" alt="">` : `<b>${esc(p.name.charAt(0).toUpperCase())}</b>`}</span>
      <div class="pl-titles"><small>LI-${String((idx || 0) + 1).padStart(2, '0')} · ${esc(lieuDistrictLabel(p.district))}</small><h3>${esc(p.name)}</h3>${p.tagline ? `<p>${esc(p.tagline)}</p>` : ''}</div>
      <div class="pl-head-r">
        ${isLoggedIn() ? `<button type="button" class="ed-only pl-edit" onclick="editPoiFromPage('${p.id}')">✎ Modifier</button>` : ''}
        <button type="button" class="pl-more" onclick="navigate('poi-${p.id}')">Informations supplémentaires <span>▶</span></button>
      </div>
    </div>
    <div class="pl-line"></div>
    <div class="pl-grid${first ? '' : ' solo'}">
      ${first ? `<div class="pl-col">${first}</div><div class="pl-col">${presPanel}</div>` : `<div class="pl-col">${presPanel}</div>`}
    </div>
  </article>`;
}
function renderLieuPage(e) {
    const c = CATS[e.cat];
    const novelance = isNovelanceEntry(e);
    const images = entryImgs(e);
    const places = importantPois(e);
    const logged = isLoggedIn();
    const ref = 'city:' + e.id;
    const tg = blkTarget(ref);
    const facts = Object.entries(e.info || {}).slice(0, 3);
    if (places.length)
        facts.push(['Lieux importants', String(places.length)]);
    const actions = `<button type="button" class="city-btn" onclick="navigate('${novelance ? 'novelance' : 'carte'}')">⌖ Voir la carte</button>
    ${entryOwnerActionsHtml(e)}
    ${logged ? `<button type="button" class="city-btn" onclick="openMusicEditor('city','${escAttr(e.id)}')">♪ Musique</button>` : ''}
    ${logged ? `<button type="button" class="city-btn city-edit-btn${cityEdit ? ' on' : ''}" id="cityEditBtn" onclick="toggleCityEdit()">${cityEdit ? '✓ Terminer l\'édition' : '✎ Mise en page'}</button>` : ''}`;
    const hero = cityHeroHtml({
        kicker: novelance ? `${c.label} · Cité-bastion` : c.label, title: e.name, tagline: e.tagline, facts, img: images[0] ? encodeURI(images[0].url) : '',
        tape: '', actions, music: cityMusicHtml(e.id, cityMusicOf(e), (cityPagesCache[e.id] && cityPagesCache[e.id].musicTitle) || '', 'city', e.id),
    });
    const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Contenu', g: 'i' }];
    if (places.length)
        rail.push({ id: 'city-lieux', t: 'Lieux importants', g: '◈' });
    places.forEach(p => rail.push({ id: 'place-' + p.id, t: p.name, g: p.name.charAt(0).toUpperCase() }));
    const cards = places.map((p, i) => placeCardHtml(p, i)).join('') +
        (logged ? `<button type="button" class="pc pc-add ed-only" onclick="newPoiFromPage('${novelance ? '' : escAttr(e.id)}')"><span>+</span>Nouveau lieu important</button>` : '');
    const placeSec = (places.length || logged) ? `
      <section class="city-sec${places.length ? '' : ' ed-sec'}" id="city-lieux">
        ${secHead('II', 'Lieux importants', 'LES LIEUX <em>IMPORTANTS</em>', 'Clique sur un lieu pour descendre jusqu\'à sa fiche.')}
        <div class="pc-grid">${cards}</div>
        <div class="place-list">${places.map(placeDetailHtml).join('')}</div>
      </section>` : '';
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('cat-${e.cat}')" style="cursor:pointer">${c.label}</span> / ${esc(e.name)}</div>
    <div class="city${cityEdit ? ' is-edit' : ''}" data-entry="${escAttr(e.id)}" style="--acc:${NV_ACCENT_DEFAULT}">
      ${cityBgHtml(e.id)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'La ville', `L'ESSENTIEL SUR <em>${esc(e.name.toUpperCase())}</em>`, novelance ? "Ce que l'on sait de la cité." : '')}
        <div class="blk-grid" id="blkGrid" data-ref="${escAttr(ref)}">${tg.blocks.map(b => blockHtml(ref, tg, b)).join('') || '<p class="city-empty">Aucune information pour le moment.' + (logged ? ' Active « Mise en page » pour ajouter des blocs.' : '') + '</p>'}</div>
        ${logged ? `<div class="blk-add ed-only"><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'text')">+ Bloc de texte</button><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'image')">+ Bloc d'image</button></div>` : ''}
      </section>${placeSec}
    </div>`;
}
/* ----- Catégorie « Hybrides » : dossiers médicaux. Mêmes possibilités d'édition que les lieux (mise en page libre en blocs,
   images titrées, musique d'ambiance) avec un habillage clinique : relevé de métadonnées, tracé vital, croix médicales. ----- */
const MED_ACCENT = '#f2e24a';
const ECG_BEAT = 'M0 40H90l8-9 8 9h26l8 9 10-38 12 62 9-33h28l9-10 12 10H400';

function ecgSvg(cls) {
  return `<svg class="ecg ${cls}" viewBox="0 0 800 80" preserveAspectRatio="none" aria-hidden="true"><path d="${ECG_BEAT}"/><path transform="translate(400 0)" d="${ECG_BEAT}"/></svg>`;
}

function hybridCode(list, e) {
  const i = list.findIndex(x => x.id === e.id);
  return 'HY-' + String((i < 0 ? 0 : i) + 1).padStart(3, '0');
}

// Métadonnées d'un dossier : rang, gène, faction, puis tous les autres champs de la fiche (spécificité, statistiques…).
function hybridMeta(e) {
  const out = [];
  const rang = e.info['Rang'] || e.info['Rang hybride'];
  const gene = e.info["Gène d'Oxiri lié"];
  const f = e.faction ? FACTIONS.find(x => x.id === e.faction) : undefined;
  const fac = f ? f.name : e.factionLabel;
  if(rang) out.push({ k: 'Rang', v: rang });
  if(gene) out.push({ k: "Gène d'Oxiri", v: gene });
  if(fac) out.push({ k: 'Faction', v: fac });
  Object.keys(e.info).forEach(k => {
    if(k === 'Rang' || k === 'Rang hybride' || k === "Gène d'Oxiri lié" || !e.info[k]) return;
    out.push({ k, v: e.info[k] });
  });
  parseStatLines(e.stats || []).forEach(s => out.push({ k: s.label, v: s.value }));
  return out;
}

/* ----- Schéma global de l'hybridation : double hélice d'ADN en rotation (canvas) + schémas moléculaires cliquables, style console HUD ----- */

const HY_ZONES = [
  { id: 'gene', name: "Gène d'Oxiri", sub: "Cœur de l'hybridation", side: 'c', y: 46 },
  { id: 'helice', name: 'Double hélice', sub: "Structure de l'ADN", side: 'h', y: 50 },
];
const HY_STATUS = {
  '': { label: 'Aucun', color: '#e8eef2' },
  v: { label: 'Vert', color: '#3ee08f' },
  j: { label: 'Jaune', color: '#f2e24a' },
  r: { label: 'Rouge', color: '#ff4d4d' },
};
let hyZoneSel = 'gene';
let hyZoneForm = null;
let hyDnaRaf = 0;
let hySprite = null;
let hySpriteC = null;
let hyDnaZones = [];
let hyMode = 'n';
const HY_ZONES_C = [
  { id: 'c-gene', name: "Gène d'Oxiri corrompu", sub: 'Cœur instable', side: 'c', y: 46, status: 'r' },
  { id: 'c-helice', name: 'Hélice dégradée', sub: 'Structure brisée', side: 'h', y: 50, status: 'r' },
];
function hyField() { return hyMode === 'c' ? 'elementsC' : 'elements'; }

function hyZonesOf(entryId) {
  const d = cityPagesCache[entryId];
  const corrupt = hyMode === 'c';
  const ov = (!corrupt && d && d.zones) || {};
  const custom = corrupt ? (d && Array.isArray(d.elementsC) ? d.elementsC : null) : (d && Array.isArray(d.elements) ? d.elements : null);
  const src = custom ? custom : (corrupt ? HY_ZONES_C : HY_ZONES).map(z => { const o = ov[z.id || ''] || {}; return { ...z, ...o, name: o.name || z.name }; });
  return src.map((o, i) => ({
    id: o.id || 'el-' + i, name: o.name || 'Élément', sub: typeof o.sub === 'string' ? o.sub : '', text: o.text || '', status: o.status || '',
    level: typeof o.level === 'number' ? o.level : null, stats: Array.isArray(o.stats) ? o.stats : [],
    side: o.side === 'l' || o.side === 'r' || o.side === 'c' || o.side === 'h' ? o.side : 'h', y: typeof o.y === 'number' ? Math.max(0, Math.min(100, o.y)) : 50,
  }));
}

// Sommets d'un hexagone régulier (facettes des nœuds lumineux).
function hyHex(cx, cy, r, rot) {
  return Array.from({ length: 6 }, (_v, i) => [cx + r * Math.cos(rot + i * Math.PI / 3), cy + r * Math.sin(rot + i * Math.PI / 3)]);
}

// Sprite d'un nœud lumineux : halo + polyèdre à facettes (comme les nœuds de l'hélice de référence).
function hyMakeSprite(red) {
  const s = document.createElement('canvas');
  s.width = 96; s.height = 96;
  const g = s.getContext('2d');
  const gr = g.createRadialGradient(48, 48, 2, 48, 48, 46);
  gr.addColorStop(0, red ? 'rgba(255,205,200,0.6)' : 'rgba(215,255,255,0.6)'); gr.addColorStop(0.35, red ? 'rgba(255,60,70,0.3)' : 'rgba(120,230,240,0.24)'); gr.addColorStop(1, red ? 'rgba(255,40,50,0)' : 'rgba(80,200,220,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
  const pts = hyHex(48, 48, 20, Math.PI / 6);
  g.beginPath();
  pts.forEach((p, i) => { if(i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); });
  g.closePath();
  g.fillStyle = red ? 'rgba(255,226,222,0.82)' : 'rgba(228,251,255,0.8)'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 1.4; g.stroke();
  g.strokeStyle = red ? 'rgba(205,70,80,0.9)' : 'rgba(110,190,210,0.9)'; g.lineWidth = 1;
  g.beginPath();
  [0, 2, 4].forEach(i => { g.moveTo(48, 48); g.lineTo(pts[i][0], pts[i][1]); });
  g.moveTo(pts[1][0], pts[1][1]); g.lineTo(pts[3][0], pts[3][1]); g.lineTo(pts[5][0], pts[5][1]);
  g.stroke();
  return s;
}

// Filaments d'un brin : des dizaines de fils emmêlés (orange, jaune, turquoise, blanc) qui forment un ruban épais, comme sur la référence.
const HY_FIL = (() => {
  const r = tmSeeded(tmHash('dna-fil'));
  const cols = ['236,168,60', '255,205,110', '60,205,195', '255,246,215', '240,140,50', '90,225,215'];
  return Array.from({ length: 26 }, (_v, i) => ({ c: cols[i % cols.length], w: 0.5 + r() * 1.3, u: r() * 2 - 1, a: 2 + r() * 8, f: 0.05 + r() * 0.16, s: (r() - 0.5) * 4, ph: r() * 6.28, k: 0.018 + r() * 0.03 }));
})();

function hyFilaments(g, pts, zs, front, t, ph, brk) {
  const hw = front ? 21 : 15;
  const alpha = front ? 0.8 : 0.34;
  HY_FIL.forEach((ln, li) => {
    g.beginPath();
    let pen = false;
    for(let i = 0; i < pts.length; i++){
      const ok = (front ? zs[i] >= 0 : zs[i] < 0) && !(brk && hyGap(pts[i][1], t, brk));
      if(!ok){ pen = false; continue; }
      const y = pts[i][1];
      const x = pts[i][0] + ln.u * hw * Math.cos(y * ln.k + ln.ph + ph * 1.7 + t * 0.9) + ln.a * Math.sin(y * ln.f + ln.ph + t * ln.s);
      const yy = y + ln.a * 0.5 * Math.cos(y * ln.f * 1.7 + t * ln.s + li);
      if(!pen){ g.moveTo(x, yy); pen = true; } else g.lineTo(x, yy);
    }
    g.strokeStyle = `rgba(${brk ? hyCorruptCol(ln.c) : ln.c},${(alpha * (0.55 + ln.w * 0.4)).toFixed(2)})`;
    g.lineWidth = ln.w * (front ? 1.2 : 0.9);
    g.stroke();
  });
}

function hyNode(g, sprite, x, y, z, size) {
  const d = size * (0.55 + 0.45 * (z + 1) / 2);
  g.globalAlpha = 0.5 + 0.5 * (z + 1) / 2;
  g.drawImage(sprite, x - d / 2, y - d / 2, d, d);
  g.globalAlpha = 1;
}

function hyRing(g, x, y, rad, a, dash, off) {
  g.strokeStyle = `rgba(235,250,255,${a})`;
  g.lineWidth = 1;
  g.setLineDash(dash ? [4, 5] : []);
  g.lineDashOffset = off;
  g.beginPath(); g.arc(x, y, rad, 0, 6.2832); g.stroke();
  g.setLineDash([]);
}

// ----- ADN corrompu : la même hélice que l'ADN normal, brûlée vers le rouge, fendue, avec des demi-barreaux à pointes incandescentes et des artefacts de corruption -----
function hyHash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// Zones où un brin est rompu (animées lentement).
function hyGap(y, t, seed) {
  return Math.sin(y * 0.021 + seed * 3.1) + Math.sin(y * 0.057 + seed * 1.7 + t * 0.15) > 1.45;
}

// Les fils turquoise virent au rouge ; les fils orange restent.
function hyCorruptCol(c) {
  const m = { '236,168,60': '104,48,178', '255,205,110': '136,84,214', '60,205,195': '58,24,104', '255,246,215': '170,140,224', '240,140,50': '78,32,142', '90,225,215': '34,16,62' };
  return m[c] || c;
}

function hyDnaDrawCorrupt(g, S, t) {
  const W = S.W, H = S.H;
  if(!hySpriteC) hySpriteC = hyMakeSprite(true);
  const sprite = hySpriteC;
  g.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  // fond : lueur rouge sombre
  const bg = g.createRadialGradient(W / 2, H * 0.46, 10, W / 2, H * 0.46, Math.max(W, H) * 0.7);
  bg.addColorStop(0, 'rgba(120,24,70,0.5)'); bg.addColorStop(0.5, 'rgba(46,20,92,0.32)'); bg.addColorStop(1, 'rgba(8,6,12,0)');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 1;
  for(let i = 0; i < 6; i++){ const y = H * (0.12 + i * 0.16); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(W / 2, y - 40 + i * 12, W, y + 10); g.stroke(); }
  // bulles brisées : arcs rouges incomplets et petits fragments carrés
  S.bubbles.forEach((b, k) => {
    const x = (b.x + Math.sin(t * 0.3 + b.ph) * 0.02) * W;
    const y = ((((b.y - t * b.v) % 1) + 1) % 1) * H;
    const a0 = hyHash(k) * 6.2832 + t * 0.3;
    g.beginPath(); g.arc(x, y, b.r, a0, a0 + 4.1); g.strokeStyle = 'rgba(176,128,255,0.38)'; g.lineWidth = 1; g.stroke();
    if(k % 4 === 0){ g.fillStyle = 'rgba(255,90,90,0.4)'; g.fillRect(x + b.r * 0.9, y - b.r * 0.4, 4, 4); }
  });
  // géométrie : l'hélice normale, avec des irrégularités
  const cx0 = W / 2, R = Math.min(W * 0.22, 156), pitch = Math.max(300, H * 0.5), top = -30, bottom = H + 30, rot = t * 0.42;
  const tilt = (y) => (y - H / 2) * 0.06;
  const jit = (y) => Math.sin(y * 0.031 + t * 0.6) * 4 + Math.sin(y * 0.093 - t) * 2;
  const n = Math.ceil((bottom - top) / 5);
  const pa = [];
  const pb = [];
  const za = [];
  const zb = [];
  for(let i = 0; i <= n; i++){
    const y = top + i * 5, th = y / pitch * 6.2832 + rot, sw = 1 + 0.1 * Math.sin(y * 0.021 + t * 0.4);
    pa.push([cx0 + tilt(y) + R * sw * Math.cos(th) + jit(y), y]); pb.push([cx0 + tilt(y) - R * sw * Math.cos(th) - jit(y + 40), y]);
    za.push(Math.sin(th)); zb.push(-Math.sin(th));
  }
  const step = pitch / 10;
  const rungs = [];
  for(let y = -step * 0.5; y < bottom; y += step){
    const th = y / pitch * 6.2832 + rot;
    rungs.push([y, cx0 + tilt(y) + R * Math.cos(th) + jit(y), cx0 + tilt(y) - R * Math.cos(th) - jit(y + 40), Math.sin(th)]);
  }
  const strandNodes = (front) => {
    for(let i = 4; i < pa.length; i += 7){
      const h = ((i * 7919) % 100) / 100;
      if(hyGap(pa[i][1], t, 1) && h > 0.4) continue;
      const size = 34 + 44 * h;
      if((za[i] >= 0) === front) hyNode(g, sprite, pa[i][0], pa[i][1], za[i], size);
      if((zb[i] >= 0) === front) hyNode(g, sprite, pb[i][0], pb[i][1], zb[i], size * 0.9);
    }
  };
  hyFilaments(g, pa, za, false, t, 0, 1);
  hyFilaments(g, pb, zb, false, t, 1, 2);
  strandNodes(false);
  rungs.forEach(q => { if(q[3] < 0) hyNode(g, sprite, q[1], q[0], q[3], 80); else hyNode(g, sprite, q[2], q[0], -q[3], 80); });
  // demi-barreaux : chaque barreau est coupé au centre, ses deux moitiés finissent en pointes rouges qui ne se touchent pas
  const cols = ['118,60,196', '255,72,82', '160,120,226', '88,40,156'];
  rungs.forEach((q, k) => {
    const f = 0.37 + 0.05 * Math.sin(k * 1.7 + t * 0.6);
    const ax = q[1] + (q[2] - q[1]) * f, bx = q[2] - (q[2] - q[1]) * f;
    const drift = k % 5 === 2 ? Math.sin(t * 0.9 + k) * 9 : 0;
    for(let j = 0; j < 8; j++){
      const o = j - 3.5, sag = o * 4 * Math.sin(t * 1.2 + k + j);
      const col = `rgba(${cols[(j + k) % 4]},${j % 3 === 0 ? 0.78 : 0.48})`;
      g.beginPath(); g.moveTo(q[1], q[0] + o * 2.4); g.quadraticCurveTo((q[1] + ax) / 2, q[0] + sag, ax, q[0] + o * 0.7);
      g.strokeStyle = col; g.lineWidth = j % 3 === 0 ? 1.3 : 0.7; g.stroke();
      g.beginPath(); g.moveTo(q[2], q[0] - o * 2.4); g.quadraticCurveTo((q[2] + bx) / 2, q[0] + sag + drift * 0.5, bx, q[0] + drift + o * 0.7);
      g.stroke();
    }
    g.globalCompositeOperation = 'lighter';
    [[ax, q[0]], [bx, q[0] + drift]].forEach(p => {
      const rad = 17 + 5 * Math.sin(t * 3 + k * 2);
      const gl = g.createRadialGradient(p[0], p[1], 0.5, p[0], p[1], rad);
      gl.addColorStop(0, 'rgba(255,150,140,0.95)'); gl.addColorStop(0.3, 'rgba(255,45,60,0.5)'); gl.addColorStop(1, 'rgba(255,20,40,0)');
      g.fillStyle = gl; g.beginPath(); g.arc(p[0], p[1], rad, 0, 6.2832); g.fill();
    });
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#ffd6d0';
    [[ax, q[0]], [bx, q[0] + drift]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], 2.2, 0, 6.2832); g.fill(); });
    if(hyHash(k * 13 + Math.floor(t * 9)) > 0.9){
      g.beginPath(); g.moveTo(ax, q[0]);
      for(let j = 1; j < 5; j++) g.lineTo(ax + (bx - ax) * j / 5, q[0] + drift * j / 5 + (hyHash(k + j + Math.floor(t * 9)) - 0.5) * 12);
      g.lineTo(bx, q[0] + drift);
      g.strokeStyle = 'rgba(255,110,110,0.9)'; g.lineWidth = 1.2; g.stroke();
    }
  });
  hyFilaments(g, pa, za, true, t, 0, 1);
  hyFilaments(g, pb, zb, true, t, 1, 2);
  strandNodes(true);
  rungs.forEach((q, k) => {
    const fx = q[3] >= 0 ? q[1] : q[2], fz = q[3] >= 0 ? q[3] : -q[3];
    hyNode(g, sprite, fx, q[0], fz, 80);
    if(k % 3 === 0){ hyRing(g, fx, q[0], 28 + 10 * fz, 0.55, false, 0); if(k % 6 === 0) hyRing(g, fx, q[0], 44 + 12 * fz, 0.4, true, -t * 10); }
  });
  // lueur rouge aux croisements, plus forte près du centre
  const gy0 = H * 0.46, pulse = 1 + 0.15 * Math.sin(t * 2.6);
  g.globalCompositeOperation = 'lighter';
  for(let k = -8; k < 16; k++){
    const yc = (Math.PI / 2 + k * Math.PI - rot) * pitch / 6.2832;
    if(yc < -80 || yc > H + 80) continue;
    const w = Math.exp(-Math.pow((yc - gy0) / (pitch * 0.28), 2));
    if(w < 0.03) continue;
    const xc = cx0 + tilt(yc), rad = (50 + 64 * w) * pulse;
    const gl = g.createRadialGradient(xc, yc, 2, xc, yc, rad);
    gl.addColorStop(0, `rgba(255,140,130,${(0.95 * w).toFixed(2)})`); gl.addColorStop(0.28, `rgba(255,45,60,${(0.55 * w).toFixed(2)})`); gl.addColorStop(1, 'rgba(255,20,40,0)');
    g.fillStyle = gl; g.beginPath(); g.arc(xc, yc, rad, 0, 6.2832); g.fill();
    if(w > 0.2){
      g.strokeStyle = `rgba(255,150,140,${(0.3 * w).toFixed(2)})`; g.lineWidth = 1;
      for(let i = 0; i < 12; i++){
        const a = i * 0.5236 + t * 0.2, l1 = 24, l2 = 56 + 30 * Math.sin(t * 1.4 + i * 1.7);
        g.beginPath(); g.moveTo(xc + Math.cos(a) * l1, yc + Math.sin(a) * l1); g.lineTo(xc + Math.cos(a) * l2, yc + Math.sin(a) * l2); g.stroke();
      }
    }
  }
  g.globalCompositeOperation = 'source-over';
  // repères : cœur sélectionnable et traits de liaison, en rouge
  const sel = hyDnaZones.find(z => z.id === hyZoneSel);
  const selCol = sel ? (sel.status ? HY_STATUS[sel.status].color : '#ff3b4a') : '#ff3b4a';
  S.cores.forEach(c => {
    const on = c.id === hyZoneSel;
    const z = hyDnaZones.find(q => q.id === c.id);
    const gx = cx0 + tilt(c.y);
    g.strokeStyle = on ? (z && z.status ? HY_STATUS[z.status].color : '#ff3b4a') : 'rgba(255,255,255,0.7)'; g.lineWidth = on ? 1.8 : 1.1;
    g.beginPath(); g.arc(gx, c.y, 32, 0, 6.2832); g.stroke();
    g.setLineDash([5, 6]); g.lineDashOffset = t * 14;
    g.beginPath(); g.arc(gx, c.y, 46, 0, 6.2832); g.stroke();
    g.setLineDash([]);
    g.beginPath(); g.arc(gx, c.y, 62, -t * 0.7, -t * 0.7 + 1.6); g.stroke();
  });
  S.cards.forEach(c => {
    const on = c.id === hyZoneSel;
    const z = hyDnaZones.find(q => q.id === c.id);
    const col = on ? (z && z.status ? HY_STATUS[z.status].color : '#ff3b4a') : 'rgba(255,255,255,0.55)';
    const ex = cx0 + tilt(c.y) + (c.left ? -R * 0.3 : R * 0.3);
    g.strokeStyle = col; g.lineWidth = on ? 1.6 : 1;
    g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(ex, c.y); g.stroke();
    g.beginPath(); g.arc(ex, c.y, 10, 0, 6.2832); g.stroke();
    g.fillStyle = col; g.beginPath(); g.arc(ex, c.y, 3, 0, 6.2832); g.fill();
  });
  if(hyZoneSel === 'c-helice' || hyZoneSel === 'helice'){
    g.strokeStyle = selCol; g.lineWidth = 1.2; g.setLineDash([7, 7]); g.lineDashOffset = t * 18;
    [-1, 1].forEach(sd => { g.beginPath(); g.moveTo(cx0 + tilt(0) + sd * (R + 34), 0); g.lineTo(cx0 + tilt(H) + sd * (R + 34), H); g.stroke(); });
    g.setLineDash([]);
  }
  // corruption : blocs numériques parasites autour de l'hélice
  const bk = Math.floor(t * 10);
  for(let i = 0; i < 8; i++){
    if(hyHash(bk * 7 + i) > 0.55) continue;
    const bx = cx0 + (hyHash(bk + i * 5) - 0.5) * R * 3.6, by = hyHash(bk * 13 + i * 3) * H;
    const bw = 3 + hyHash(bk * 3 + i) * 18, bh = 2 + hyHash(bk * 5 + i) * 5;
    g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.55)' : i % 3 === 1 ? 'rgba(255,50,65,0.7)' : 'rgba(60,200,255,0.5)';
    g.fillRect(bx, by, bw, bh);
  }
  // corruption : tranches de l'image décalées (en permanence deux, parfois davantage)
  const c = g.canvas;
  const gk = Math.floor(t * 1.4), burst = hyHash(Math.floor(t * 5)) > 0.8;
  g.setTransform(1, 0, 0, 1, 0, 0);
  for(let b = 0; b < (burst ? 4 : 2); b++){
    const bandSeed = burst ? Math.floor(t * 5) + b * 5 : gk + b * 31;
    const y = Math.floor(hyHash(bandSeed) * c.height * 0.9), h = Math.floor((0.02 + hyHash(bandSeed + 11) * (burst ? 0.07 : 0.035)) * c.height), dx = Math.floor((hyHash(bandSeed + 17) - 0.5) * (burst ? 60 : 36) * S.dpr);
    g.drawImage(c, 0, y, c.width, h, dx, y, c.width, h);
  }
  g.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
}

function hyHeadingHtml() {
  return hyMode === 'c'
    ? secHead('I', 'Génétique', 'L\'ADN <em>CORROMPU</em>', 'Données instables : clique sur un fragment pour lire ce qui le concerne.')
    : secHead('I', 'Génétique', 'L\'ADN <em>HYBRIDÉ</em>', 'Clique sur un élément du schéma pour lire ce qui le concerne.');
}

// Bascule entre l'ADN normal et l'ADN corrompu, avec un glitch sur toute la page.
// Seule la console est remplacée (pas toute la page) : la musique d'ambiance du bandeau n'est donc pas coupée.
function hySetMode(m) {
  if(m === hyMode) return;
  const old = document.querySelector('.hy-console');
  const eid = old ? (old.dataset.entry || 'hybrides') : '';
  if(!old || !findEntry(eid) || document.querySelector('.hy-glitch-ov')){ hyMode = m; hyZoneSel = ''; render(); return; }
  const ov = document.createElement('div');
  ov.className = 'hy-glitch-ov';
  let bars = '';
  for(let i = 0; i < 9; i++) bars += `<i style="top:${Math.round(Math.random() * 92)}%;height:${(2 + Math.random() * 9).toFixed(1)}%;animation-delay:${Math.round(Math.random() * 280)}ms"></i>`;
  ov.innerHTML = bars;
  document.body.appendChild(ov);
  old.classList.add('glitching');
  window.setTimeout(() => {
    hyMode = m; hyZoneSel = '';
    const e = findEntry(eid);
    const cur = document.querySelector('.hy-console');
    if(e && cur){
      cur.outerHTML = hyConsoleHtml(e);
      const nc = document.querySelector('.hy-console');
      if(nc){ nc.classList.add('in'); nc.classList.add('glitching'); }
    }
    const head = document.querySelector('#city-ville .sec-h');
    if(head){
      head.outerHTML = hyHeadingHtml();
      const nh = document.querySelector('#city-ville .sec-h');
      if(nh) nh.classList.add('in');
    }
    hyInitDna();
  }, 340);
  window.setTimeout(() => {
    ov.remove();
    const c3 = document.querySelector('.hy-console');
    if(c3) c3.classList.remove('glitching');
  }, 860);
}

function hyDnaDraw(g, S, t) {
  if(hyMode === 'c'){ hyDnaDrawCorrupt(g, S, t); return; }
  const W = S.W, H = S.H;
  g.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  // fond : lueur centrale + courbes en perspective
  const bg = g.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H * 0.45, Math.max(W, H) * 0.7);
  bg.addColorStop(0, 'rgba(22,52,60,0.6)'); bg.addColorStop(1, 'rgba(6,10,13,0)');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,0.06)'; g.lineWidth = 1;
  for(let i = 0; i < 6; i++){ const y = H * (0.12 + i * 0.16); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(W / 2, y - 40 + i * 12, W, y + 10); g.stroke(); }
  for(let i = 1; i < 6; i++){ const x = W * i / 6; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(W / 2 + (x - W / 2) * 1.3, H / 2, x + (x - W / 2) * 0.3, H); g.stroke(); }
  // bulles translucides
  S.bubbles.forEach(b => {
    const x = (b.x + Math.sin(t * 0.3 + b.ph) * 0.02) * W;
    const y = ((((b.y - t * b.v) % 1) + 1) % 1) * H;
    g.beginPath(); g.arc(x, y, b.r, 0, 6.2832); g.fillStyle = 'rgba(70,190,200,0.08)'; g.fill(); g.strokeStyle = 'rgba(120,225,230,0.34)'; g.lineWidth = 1; g.stroke();
    g.beginPath(); g.arc(x - b.r * 0.3, y - b.r * 0.3, b.r * 0.2, 0, 6.2832); g.fillStyle = 'rgba(200,255,255,0.28)'; g.fill();
  });
  // géométrie : hélice légèrement inclinée
  const cx0 = W / 2, R = Math.min(W * 0.22, 156), pitch = Math.max(300, H * 0.5), top = -30, bottom = H + 30, rot = t * 0.5;
  const tilt = (y) => (y - H / 2) * 0.06;
  const n = Math.ceil((bottom - top) / 5);
  const pa = [];
  const pb = [];
  const za = [];
  const zb = [];
  for(let i = 0; i <= n; i++){
    const y = top + i * 5, th = y / pitch * 6.2832 + rot, sw = 1 + 0.08 * Math.sin(y * 0.021 + t * 0.4);
    pa.push([cx0 + tilt(y) + R * sw * Math.cos(th), y]); pb.push([cx0 + tilt(y) - R * sw * Math.cos(th), y]);
    za.push(Math.sin(th)); zb.push(-Math.sin(th));
  }
  const step = pitch / 10;
  const rungs = [];
  for(let y = -step * 0.5; y < bottom; y += step){
    const th = y / pitch * 6.2832 + rot;
    rungs.push([y, cx0 + tilt(y) + R * Math.cos(th), cx0 + tilt(y) - R * Math.cos(th), Math.sin(th)]);
  }
  const strandNodes = (front) => {
    for(let i = 4; i < pa.length; i += 7){
      const h = ((i * 7919) % 100) / 100;
      const size = 34 + 44 * h;
      if((za[i] >= 0) === front) hyNode(g, S.sprite, pa[i][0], pa[i][1], za[i], size);
      if((zb[i] >= 0) === front) hyNode(g, S.sprite, pb[i][0], pb[i][1], zb[i], size * 0.9);
    }
  };
  // 1) brins arrière  2) nœuds arrière  3) barreaux  4) brins avant  5) nœuds avant et anneaux
  hyFilaments(g, pa, za, false, t, 0);
  hyFilaments(g, pb, zb, false, t, 1);
  strandNodes(false);
  rungs.forEach(q => { if(q[3] < 0) hyNode(g, S.sprite, q[1], q[0], q[3], 80); else hyNode(g, S.sprite, q[2], q[0], -q[3], 80); });
  const cols = ['236,168,60', '60,205,195', '255,222,150', '240,140,50'];
  rungs.forEach((q, k) => {
    for(let j = 0; j < 8; j++){
      const o = j - 3.5;
      const sag = o * 5 * Math.sin(t * 1.2 + k + j);
      g.beginPath(); g.moveTo(q[1], q[0] + o * 2.4); g.quadraticCurveTo((q[1] + q[2]) / 2 + o * 4, q[0] + sag, q[2], q[0] - o * 2.4);
      g.strokeStyle = `rgba(${cols[(j + k) % 4]},${j % 3 === 0 ? 0.78 : 0.48})`; g.lineWidth = j % 3 === 0 ? 1.3 : 0.7; g.stroke();
    }
  });
  hyFilaments(g, pa, za, true, t, 0);
  hyFilaments(g, pb, zb, true, t, 1);
  strandNodes(true);
  rungs.forEach((q, k) => {
    const fx = q[3] >= 0 ? q[1] : q[2], fz = q[3] >= 0 ? q[3] : -q[3];
    hyNode(g, S.sprite, fx, q[0], fz, 80);
    if(k % 3 === 0){ hyRing(g, fx, q[0], 28 + 10 * fz, 0.55, false, 0); if(k % 6 === 0) hyRing(g, fx, q[0], 44 + 12 * fz, 0.4, true, -t * 10); }
  });
  // lueurs aux croisements des brins (plus fortes près du centre) + cœur de l'hybridation
  const gy0 = H * 0.46, pulse = 1 + 0.12 * Math.sin(t * 2.2);
  g.globalCompositeOperation = 'lighter';
  for(let k = -8; k < 16; k++){
    const yc = (Math.PI / 2 + k * Math.PI - rot) * pitch / 6.2832;
    if(yc < -80 || yc > H + 80) continue;
    const w = Math.exp(-Math.pow((yc - gy0) / (pitch * 0.28), 2));
    if(w < 0.03) continue;
    const xc = cx0 + tilt(yc), rad = (50 + 64 * w) * pulse;
    const gl = g.createRadialGradient(xc, yc, 2, xc, yc, rad);
    gl.addColorStop(0, `rgba(255,255,255,${(0.95 * w).toFixed(2)})`); gl.addColorStop(0.28, `rgba(255,225,160,${(0.5 * w).toFixed(2)})`); gl.addColorStop(1, 'rgba(255,190,90,0)');
    g.fillStyle = gl; g.beginPath(); g.arc(xc, yc, rad, 0, 6.2832); g.fill();
    if(w > 0.2){
      g.strokeStyle = `rgba(255,240,200,${(0.3 * w).toFixed(2)})`; g.lineWidth = 1;
      for(let i = 0; i < 12; i++){
        const a = i * 0.5236 + t * 0.2, l1 = 24, l2 = 56 + 30 * Math.sin(t * 1.4 + i * 1.7);
        g.beginPath(); g.moveTo(xc + Math.cos(a) * l1, yc + Math.sin(a) * l1); g.lineTo(xc + Math.cos(a) * l2, yc + Math.sin(a) * l2); g.stroke();
      }
    }
  }
  g.globalCompositeOperation = 'source-over';
  // repères HUD autour du cœur (sélectionné = couleur du statut ou jaune)
  const sel = hyDnaZones.find(z => z.id === hyZoneSel);
  const selCol = sel ? (sel.status ? HY_STATUS[sel.status].color : '#f2e24a') : '#f2e24a';
  S.cores.forEach(c => {
    const on = c.id === hyZoneSel;
    const z = hyDnaZones.find(q => q.id === c.id);
    const gx = cx0 + tilt(c.y);
    g.strokeStyle = on ? (z && z.status ? HY_STATUS[z.status].color : '#f2e24a') : 'rgba(255,255,255,0.75)'; g.lineWidth = on ? 1.8 : 1.1;
    g.beginPath(); g.arc(gx, c.y, 32, 0, 6.2832); g.stroke();
    g.setLineDash([5, 6]); g.lineDashOffset = -t * 14;
    g.beginPath(); g.arc(gx, c.y, 46, 0, 6.2832); g.stroke();
    g.setLineDash([]);
    g.beginPath(); g.arc(gx, c.y, 62, t * 0.5, t * 0.5 + 2.2); g.stroke();
  });
  // traits de liaison entre les étiquettes et l'hélice
  S.cards.forEach(c => {
    const on = c.id === hyZoneSel;
    const z = hyDnaZones.find(q => q.id === c.id);
    const col = on ? (z && z.status ? HY_STATUS[z.status].color : '#f2e24a') : 'rgba(255,255,255,0.55)';
    const ex = cx0 + tilt(c.y) + (c.left ? -R * 0.3 : R * 0.3);
    g.strokeStyle = col; g.lineWidth = on ? 1.6 : 1;
    g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(ex, c.y); g.stroke();
    g.beginPath(); g.arc(ex, c.y, 10, 0, 6.2832); g.stroke();
    g.fillStyle = col; g.beginPath(); g.arc(ex, c.y, 3, 0, 6.2832); g.fill();
  });
  // sélection de la double hélice : repères pointillés de part et d'autre
  if(hyZoneSel === 'helice'){
    g.strokeStyle = selCol; g.lineWidth = 1.2; g.setLineDash([7, 7]); g.lineDashOffset = -t * 18;
    [-1, 1].forEach(sd => { g.beginPath(); g.moveTo(cx0 + tilt(0) + sd * (R + 34), 0); g.lineTo(cx0 + tilt(H) + sd * (R + 34), H); g.stroke(); });
    g.setLineDash([]);
  }
}

function hyInitDna() {
  if(hyDnaRaf){ cancelAnimationFrame(hyDnaRaf); hyDnaRaf = 0; }
  const stage = document.querySelector('.hy-dna');
  const canvas = stage ? stage.querySelector('canvas') : null;
  const g = canvas ? (canvas.getContext('2d')) : null;
  if(!stage || !canvas || !g) return;
  if(!hySprite) hySprite = hyMakeSprite();
  const rnd = tmSeeded(tmHash('dna-bubbles'));
  const S = { W: 0, H: 0, dpr: 1, sprite: hySprite, bubbles: [], cards: [], cores: [] };
  for(let i = 0; i < 24; i++) S.bubbles.push({ x: rnd(), y: rnd(), r: 4 + rnd() * 30, v: 0.01 + rnd() * 0.03, ph: rnd() * 6.28 });
  const fit = () => {
    const r = stage.getBoundingClientRect();
    S.dpr = liteDpr(2);
    S.W = r.width; S.H = r.height;
    canvas.width = Math.round(r.width * S.dpr); canvas.height = Math.round(r.height * S.dpr);
    S.cards = Array.from(stage.querySelectorAll('.hy-mark')).map(el => {
      const b = el.getBoundingClientRect();
      const left = el.dataset.side === 'l';
      return { id: el.dataset.zone || '', left, x: (left ? b.right : b.left) - r.left, y: b.top - r.top + b.height / 2 };
    });
    S.cores = Array.from(stage.querySelectorAll('.hy-gene')).map(el => {
      const b = el.getBoundingClientRect();
      return { id: el.dataset.zone || '', y: b.top - r.top + b.height / 2 };
    });
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(stage);
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const t0 = performance.now();
  canvas.addEventListener('click', ev => {
    const r = canvas.getBoundingClientRect();
    const R = Math.min(S.W * 0.22, 156);
    if(Math.abs(ev.clientX - r.left - S.W / 2) < R * 1.4) hySelectZone('helice');
  });
  const frame = (now) => {
    if(!canvas.isConnected){ ro.disconnect(); hyDnaRaf = 0; return; }
    hyDnaRaf = requestAnimationFrame(frame);
    if(document.hidden) return;
    hyDnaDraw(g, S, reduce ? 2.2 : (now - t0) / 1000);
  };
  hyDnaRaf = requestAnimationFrame(frame);
}

function hyBarcode(seed) {
  const r = tmSeeded(tmHash(seed));
  let x = 0, out = '';
  while(x < 118){
    const w = 1 + Math.floor(r() * 3);
    out += `<rect x="${x}" y="0" width="${w}" height="14"/>`;
    x += w + 1 + Math.floor(r() * 3);
  }
  return `<svg viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
}


// Élément -> objet enregistrable (Firestore n'accepte pas « undefined »).
function hyToEl(z) {
  return { id: z.id, name: z.name, sub: z.sub, text: z.text, status: z.status, level: z.level, stats: z.stats.length ? z.stats : null, side: z.side, y: z.y };
}

function hyEntryId() {
  const root = document.querySelector('.hy-console');
  return (root && root.dataset.entry) || 'hybrides';
}

// Panneau de détail d'un élément : titre, statut, anneau de niveau, texte, indicateurs.
function hyDetailHtml(z, i) {
  const st = HY_STATUS[z.status] || HY_STATUS[''];
  const stats = parseStatLines(z.stats).map(s => {
    const num = /^\s*\d+(\.\d+)?\s*%?\s*$/.test(s.value) ? Math.max(0, Math.min(100, parseFloat(s.value))) : null;
    return `<div class="hy-stat"><span>${esc(s.label)}</span>${num === null ? `<b>${esc(s.value)}</b>` : `<b>${num}</b><i style="--v:${num}%"></i>`}</div>`;
  }).join('');
  const ring = z.level === null ? '' : `<div class="hy-ring"><svg viewBox="0 0 80 80"><circle class="bg" cx="40" cy="40" r="34"/><circle class="fg" cx="40" cy="40" r="34" stroke-dasharray="${(z.level / 100 * 213.6).toFixed(1)} 213.6" transform="rotate(-90 40 40)"/><text x="40" y="45" text-anchor="middle">${z.level}<tspan>%</tspan></text></svg><small>Niveau d'hybridation</small></div>`;
  const text = z.text ? renderRichBody(parseWriteBody(z.text)) : '<p class="hy-empty">Aucune information sur cet élément pour le moment.</p>';
  return `<div class="hy-d-head"><span>EL-${String(i + 1).padStart(2, '0')}</span><em class="st-${z.status || 'n'}">${esc(st.label)}</em></div>
    <h3 class="hy-d-title">${esc(z.name)}</h3>
    ${z.sub ? `<p class="hy-d-sub">${esc(z.sub)}</p>` : ''}
    ${ring}
    <div class="hy-d-text">${text}</div>
    ${stats ? `<div class="hy-stats">${stats}</div>` : ''}
    ${isLoggedIn() ? `<div class="hy-d-acts ed-only"><button type="button" class="hy-edit" onclick="openZoneEditor('${z.id}')">✎ Modifier</button><button type="button" class="hy-edit hy-del" onclick="deleteZone('${z.id}')">🗑 Supprimer</button></div>` : ''}`;
}

function hyConsoleHtml(e) {
  const zones = hyZonesOf(e.id);
  hyDnaZones = zones;
  if(!zones.some(z => z.id === hyZoneSel)) hyZoneSel = zones.length ? zones[0].id : '';
  const idx = zones.findIndex(z => z.id === hyZoneSel);
  const logged = isLoggedIn();
  const custom = !!(cityPagesCache[e.id] && Array.isArray(cityPagesCache[e.id][hyMode === 'c' ? 'elementsC' : 'elements']));
  const tiles = zones.map((z, i) => `<button type="button" class="hy-tile st-${z.status || 'n'}${z.id === hyZoneSel ? ' on' : ''}" data-zone="${z.id}" onclick="hySelectZone('${z.id}')"><small>${String(i + 1).padStart(2, '0')}</small><b>${esc(z.name)}</b><i></i></button>`).join('');
  const marks = zones.map(z => {
    const on = z.id === hyZoneSel ? ' on' : '';
    if(z.side === 'c') return `<button type="button" class="hy-gene st-${z.status || 'n'}${on}" data-zone="${z.id}" style="top:${z.y}%" onclick="hySelectZone('${z.id}')" aria-label="${escAttr(z.name)}"><span>${esc(z.name)}</span></button>`;
    if(z.side === 'l' || z.side === 'r') return `<button type="button" class="hy-mark st-${z.status || 'n'}${on}" data-zone="${z.id}" data-side="${z.side}" style="top:${z.y}%;${z.side === 'l' ? 'left' : 'right'}:3%" onclick="hySelectZone('${z.id}')">${esc(z.name)}</button>`;
    return '';
  }).join('');
  const detail = idx >= 0 ? hyDetailHtml(zones[idx], idx)
    : `<p class="hy-empty">Aucun élément pour le moment.</p>${logged ? `<div class="hy-d-acts ed-only"><button type="button" class="hy-edit" onclick="openZoneEditor('')">+ Ajouter un élément</button></div>` : ''}`;
  const acts = logged ? `<div class="hy-left-acts ed-only"><button type="button" class="hy-edit" onclick="openZoneEditor('')">+ Ajouter un élément</button>${custom ? `<button type="button" class="hy-edit hy-reset" onclick="resetElements()">↺ Éléments d'origine</button>` : ''}</div>` : '';
  return `<div class="hy-console cv-rv${hyMode === 'c' ? ' corrupt' : ''}" data-entry="${escAttr(e.id)}">
    <div class="hy-brackets" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="hy-topbar"><span class="hy-brand">ARCHIVES MÉDICALES <em>// ${hyMode === 'c' ? 'HYBRIDATION CORROMPUE' : 'HYBRIDATION'}</em></span><div class="hy-modes" role="group" aria-label="Type d'ADN"><button type="button" class="${hyMode !== 'c' ? 'on' : ''}" onclick="hySetMode('n')">ADN normal</button><button type="button" class="c${hyMode === 'c' ? ' on' : ''}" onclick="hySetMode('c')">ADN corrompu</button></div><span class="hy-barcode">${hyBarcode('hy-top')}</span></div>
    <div class="hy-cols">
      <aside class="hy-left"><div class="hy-tab"><span>Éléments</span><i></i></div><div class="hy-tiles">${tiles}</div>${acts}</aside>
      <div class="hy-stage hy-dna">
        <canvas aria-label="Double hélice d'ADN en rotation"></canvas>
        ${marks}
      </div>
      <aside class="hy-right"><div class="hy-tab"><span>Détail</span><i></i></div><div class="hy-detail" id="hyDetail">${detail}</div></aside>
    </div>
  </div>`;
}

function hySelectZone(id) {
  const root = document.querySelector('.hy-console');
  if(!root) return;
  const zones = hyZonesOf(root.dataset.entry || 'hybrides');
  const i = zones.findIndex(z => z.id === id);
  if(i < 0) return;
  hyZoneSel = id;
  root.querySelectorAll('[data-zone]').forEach(el => el.classList.toggle('on', (el).dataset.zone === id));
  const det = document.getElementById('hyDetail');
  if(det){
    det.innerHTML = hyDetailHtml(zones[i], i);
    det.classList.remove('pop');
    void det.offsetWidth;
    det.classList.add('pop');
  }
}

// Ajout (id vide) ou modification d'un élément du schéma.
function openZoneEditor(id) {
  if(!isLoggedIn()) return;
  const entryId = hyEntryId();
  const found = hyZonesOf(entryId).find(x => x.id === id);
  const z = found || { id: '', name: '', sub: '', text: '', status: '', level: null, stats: [], side: 'l', y: 50 };
  nvCloseForm();
  hyZoneForm = { id, entryId };
  const box = pageEditHost();
  const sides = [['c', 'Au cœur de l\'hélice (point lumineux)'], ['l', 'À gauche (étiquette reliée à l\'hélice)'], ['r', 'À droite (étiquette reliée à l\'hélice)'], ['h', 'Aucun repère (liste uniquement)']];
  box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="closeZoneEditor()">✕</button>
    <div class="nv-ed-title">${found ? 'Élément : ' + esc(z.name) : 'Nouvel élément'}${hyMode === 'c' ? ' (ADN corrompu)' : ''}</div>
    <label>Nom</label>
    <input id="hzName" type="text" value="${escAttr(z.name)}" placeholder="ex : Gène d'Oxiri">
    <label>Sous-titre</label>
    <input id="hzSub" type="text" value="${escAttr(z.sub)}" placeholder="ex : Cœur de l'hybridation">
    <label>Position sur le schéma</label>
    <select id="hzSide">${sides.map(s => `<option value="${s[0]}"${s[0] === z.side ? ' selected' : ''}>${esc(s[1])}</option>`).join('')}</select>
    <label>Hauteur sur le schéma en % <em>(0 = haut, 100 = bas)</em></label>
    <input id="hzY" type="number" min="0" max="100" value="${z.y}">
    <label>Couleur de statut</label>
    <select id="hzStatus">${Object.keys(HY_STATUS).map(k => `<option value="${k}"${k === z.status ? ' selected' : ''}>${esc(HY_STATUS[k].label)}</option>`).join('')}</select>
    <label>Niveau d'hybridation en % <em>(optionnel, affiche un anneau)</em></label>
    <input id="hzLevel" type="number" min="0" max="100" value="${z.level === null ? '' : z.level}" placeholder="ex : 65">
    <label>Texte</label>
    <textarea id="hzText" rows="8" placeholder="Ce qui se passe ici lors de l'hybridation…&#10;&#10;# Un titre&#10;Un paragraphe.">${esc(z.text)}</textarea>
    <label>Indicateurs <em>(une ligne par indicateur : « Libellé : valeur » ; une valeur de 0 à 100 dessine une barre)</em></label>
    <textarea id="hzStats" rows="4" placeholder="Compatibilité : 80&#10;Risque : 35&#10;Durée : 3 jours">${esc(z.stats.join('\n'))}</textarea>
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="saveZone()">${found ? 'Enregistrer' : 'Ajouter'}</button>
      <button type="button" onclick="closeZoneEditor()">Annuler</button>
      ${found ? `<button type="button" class="danger" onclick="deleteZone('${z.id}')">Supprimer</button>` : ''}
    </div>`;
  box.classList.add('open');
}

function closeZoneEditor() { hyZoneForm = null; nvCloseForm(); }

function saveZone() {
  const f = hyZoneForm;
  if(!f || !isLoggedIn()) return;
  const v = (id) => ((document.getElementById(id))?.value || '');
  const name = v('hzName').trim();
  if(!name){ alert('Donne un nom à l\'élément.'); return; }
  const lvlRaw = v('hzLevel').trim();
  const level = lvlRaw === '' ? null : Math.max(0, Math.min(100, Math.round(Number(lvlRaw) || 0)));
  const yRaw = v('hzY').trim();
  const y = yRaw === '' ? 50 : Math.max(0, Math.min(100, Math.round(Number(yRaw) || 0)));
  const stats = v('hzStats').split('\n').map(s => s.trim()).filter(Boolean);
  const el = {
    id: f.id || 'el-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name, sub: v('hzSub').trim(), text: v('hzText').trim(),
    status: v('hzStatus'), level, stats: stats.length ? stats : null, side: v('hzSide') || 'h', y,
  };
  const list = hyZonesOf(f.entryId).map(hyToEl);
  const i = list.findIndex(x => x.id === f.id);
  if(f.id && i >= 0) list[i] = el; else list.push(el);
  hyZoneSel = el.id || '';
  writeCityPatch(f.entryId, { [hyField()]: list })
    .then(() => closeZoneEditor())
    .catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}

function deleteZone(id) {
  if(!isLoggedIn()) return;
  const entryId = hyEntryId();
  const all = hyZonesOf(entryId);
  const z = all.find(x => x.id === id);
  if(!z) return;
  if(!confirm('Supprimer l\'élément « ' + z.name + ' » ? Cette action est définitive.')) return;
  const list = all.filter(x => x.id !== id).map(hyToEl);
  if(hyZoneSel === id) hyZoneSel = list.length ? (list[0].id || '') : '';
  writeCityPatch(entryId, { [hyField()]: list })
    .then(() => closeZoneEditor())
    .catch((err) => alert('Suppression impossible : ' + (err && err.message ? err.message : err)));
}

function resetElements() {
  if(!isLoggedIn()) return;
  if(!confirm('Rétablir les éléments d\'origine ? Tes ajouts et modifications seront perdus.')) return;
  hyZoneSel = '';
  writeCityPatch(hyEntryId(), hyMode === 'c' ? { elementsC: null } : { elements: null, zones: null })
    .catch((err) => alert('Impossible de rétablir : ' + (err && err.message ? err.message : err)));
}

// Fond « plexus » : réseau de points et de traits qui dérive lentement (comme les fragments flottants des références).
function hyPlexSvg(seed) {
  const r = tmSeeded(tmHash(seed));
  const pts = [];
  for(let i = 0; i < 38; i++) pts.push([r() * 1600, r() * 1000]);
  let lines = '', dots = '';
  pts.forEach((p, i) => {
    dots += `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${(1 + r() * 1.7).toFixed(1)}"/>`;
    for(let j = i + 1; j < pts.length; j++){
      const d = Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]);
      if(d < 250) lines += `<line x1="${p[0].toFixed(0)}" y1="${p[1].toFixed(0)}" x2="${pts[j][0].toFixed(0)}" y2="${pts[j][1].toFixed(0)}" opacity="${(0.55 - d / 520).toFixed(2)}"/>`;
    }
  });
  return `<svg class="cb-plex" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><g stroke="#cfd8de" stroke-width=".8" fill="#e6edf1">${lines}${dots}</g></svg>`;
}

// Personnages hybrides connus : ceux dont la fiche indique un rang hybride, un gène d'Oxiri ou « Hybride » dans la ligne de titre.
function knownHybrids() {
  return ENTRIES.filter(x => x.cat === 'personnages' && (/hybride/i.test(x.tagline) || x.info['Rang'] || x.info['Rang hybride'] || x.info["Gène d'Oxiri lié"]));
}

// Page « Hybrides » : une page d'explication (ce que sont les hybrides, comment ils sont créés…), éditable comme une page de lieu,
// avec un schéma global de l'hybridation (ADN) interactif.
function renderHybridesPage(e) {
  const c = CATS[e.cat];
  const known = knownHybrids();
  const genes = new Set(known.map(x => x.info["Gène d'Oxiri lié"]).filter(Boolean));
  const ranks = new Set(known.map(x => x.info['Rang'] || x.info['Rang hybride']).filter(Boolean));
  const images = entryImgs(e);
  const logged = isLoggedIn();
  const ref = 'city:' + e.id;
  const tg = blkTarget(ref);
  const facts = [['Hybrides connus', String(known.length)], ['Gènes recensés', String(genes.size)]];
  const actions = `${entryOwnerActionsHtml(e)}
    <button type="button" class="city-btn" onclick="scrollToCity('city-ville')">⌖ Schéma ADN</button>
    ${logged ? `<button type="button" class="city-btn" onclick="openMusicEditor('city','${escAttr(e.id)}')">♪ Musique</button>` : ''}
    ${logged ? `<button type="button" class="city-btn city-edit-btn${cityEdit ? ' on' : ''}" id="cityEditBtn" onclick="toggleCityEdit()">${cityEdit ? '✓ Terminer l\'édition' : '✎ Mise en page'}</button>` : ''}`;
  const hero = cityHeroHtml({
    kicker: 'Codex · Archives médicales', title: e.name, tagline: e.tagline, facts, img: images[0] ? encodeURI(images[0].url) : '', tape: '', plaque: 'Archives médicales', actions,
    music: cityMusicHtml(e.id, cityMusicOf(e), (cityPagesCache[e.id] && cityPagesCache[e.id].musicTitle) || '', 'city', e.id),
  });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Schéma ADN', g: '+' }, { id: 'city-rel', t: 'Relevé', g: '%' }, { id: 'city-obs', t: 'Comprendre', g: 'i' }];
  if(known.length) rail.push({ id: 'city-connus', t: 'Hybrides connus', g: '◈' });
  const cards = known.map(h => {
    const img = entryImgs(h)[0];
    const meta = hybridMeta(h).slice(0, 2);
    return `<div class="hy-card cv-rv" onclick="navigate('entry-${h.id}')">
      <div class="hy-top"><span class="hy-cross"></span><span>Hybride</span><b>${hybridCode(known, h)}</b></div>
      <div class="hy-photo">${img ? `<img src="${encodeURI(img.url)}" alt="">` : `<span class="hy-noimg">${esc(h.name.charAt(0).toUpperCase())}</span>`}${ecgSvg('hy-ecg')}</div>
      <div class="hy-body">
        <h3>${esc(h.name)}</h3>
        ${h.tagline ? `<p>${esc(h.tagline)}</p>` : ''}
        ${meta.length ? `<div class="hy-chips">${meta.map(m => `<span><small>${esc(m.k)}</small>${esc(m.v)}</span>`).join('')}</div>` : ''}
        <span class="hy-go">Ouvrir la fiche →</span>
      </div>
    </div>`;
  }).join('');
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / ${esc(c.label)}</div>
    <div class="city med${cityEdit ? ' is-edit' : ''}" data-entry="${escAttr(e.id)}" style="--acc:${MED_ACCENT}">
      ${cityBgHtml(e.id, true)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${hyHeadingHtml()}
        ${hyConsoleHtml(e)}
      </section>
      <section class="city-sec" id="city-rel">
        ${secHead('II', 'Relevé', 'L\'ESSENTIEL EN <em>CHIFFRES</em>', 'Données tirées des fiches du codex.')}
        <div class="med-meta cv-rv">
          <div class="med-cell"><small>Hybrides connus</small><b>${known.length}</b></div>
          <div class="med-cell"><small>Gènes d'Oxiri recensés</small><b>${genes.size}</b></div>
          <div class="med-cell"><small>Rangs recensés</small><b>${ranks.size}</b></div>
          <div class="med-cell med-sig"><small>Signal vital</small>${ecgSvg('')}</div>
        </div>
      </section>
      <section class="city-sec" id="city-obs">
        ${secHead('III', 'Comprendre', 'TOUT SAVOIR SUR LES <em>HYBRIDES</em>')}
        <div class="blk-grid" id="blkGrid" data-ref="${escAttr(ref)}">${tg.blocks.map(b => blockHtml(ref, tg, b)).join('') || '<p class="city-empty">Aucune information pour le moment.' + (logged ? ' Active « Mise en page » pour ajouter des blocs.' : '') + '</p>'}</div>
        ${logged ? `<div class="blk-add ed-only"><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'text')">+ Bloc de texte</button><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'image')">+ Bloc d'image</button></div>` : ''}
      </section>${known.length ? `
      <section class="city-sec" id="city-connus">
        ${secHead('IV', 'Dossiers', 'HYBRIDES <em>CONNUS</em>', 'Clique sur un hybride pour ouvrir sa fiche.')}
        <div class="hy-grid">${cards}</div>
      </section>` : ''}
    </div>`;
}

function renderPoiPage(id) {
    const p = findPoi(id);
    if (!p)
        return nvPoisLoaded ? renderNotFound() : '<div class="empty-state"><div>Chargement…</div></div>';
    const parent = ENTRIES.find(x => x.cat === 'lieux' && isNovelanceEntry(x));
    const cat = NV_CATS.find(c => c.id === p.cat) || NV_CATS[3];
    const imgs = poiImgList(p);
    const logged = isLoggedIn();
    const ref = 'poi:' + p.id;
    const tg = blkTarget(ref);
    const facts = [['Zone', lieuDistrictLabel(p.district)], ['Catégorie', cat.label]];
    if (p.important)
        facts.push(['Statut', 'Lieu important']);
    const actions = `${parent ? `<button type="button" class="city-btn" onclick="navigate('entry-${parent.id}')">← ${esc(parent.name)}</button>` : ''}
    ${poiActionsHtml(p)}
    ${logged ? `<button type="button" class="city-btn" onclick="openMusicEditor('poi','${escAttr(p.id)}')">♪ Musique</button>` : ''}
    ${logged ? `<button type="button" class="city-btn city-edit-btn${cityEdit ? ' on' : ''}" id="cityEditBtn" onclick="toggleCityEdit()">${cityEdit ? '✓ Terminer l\'édition' : '✎ Mise en page'}</button>` : ''}
    ${logged ? `<button type="button" class="city-btn" onclick="editPoiFromPage('${p.id}')">✎ Infos du lieu</button>` : ''}`;
    const hero = cityHeroHtml({
        kicker: `${parent ? parent.name : 'Lieu'} · ${lieuDistrictLabel(p.district)}`, title: p.name, tagline: p.tagline || '', facts, img: imgs[poiMainIndex(p)] ? imgs[poiMainIndex(p)].url : '',
        tape: [p.name, p.tagline || '', parent ? parent.name : ''].filter(Boolean).join('  ◆  ').toUpperCase(), actions,
        music: cityMusicHtml('poi-' + p.id, p.music || '', p.musicTitle || '', 'poi', p.id),
    });
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('cat-lieux')" style="cursor:pointer">Lieux</span>${parent ? ` / <span onclick="navigate('entry-${parent.id}')" style="cursor:pointer">${esc(parent.name)}</span>` : ''} / ${esc(p.name)}</div>
    <div class="city poi-page${cityEdit ? ' is-edit' : ''}" style="--acc:${poiAccent(p)}">
      ${cityBgHtml(p.id)}
      ${hero}
      <section class="city-sec">
        ${secHead('I', 'Informations', `TOUT SUR <em>${esc(p.name.toUpperCase())}</em>`)}
        ${p.logo ? `<img class="poi-logo-big" src="${p.logo}" alt="">` : ''}
        <div class="blk-grid" id="blkGrid" data-ref="${escAttr(ref)}">${tg.blocks.map(b => blockHtml(ref, tg, b)).join('') || '<p class="city-empty">Aucun bloc pour le moment.' + (logged ? ' Active « Mise en page » pour en ajouter.' : '') + '</p>'}</div>
        ${logged ? `<div class="blk-add ed-only"><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'text')">+ Bloc de texte</button><button type="button" onclick="openBlockEditor('${escAttr(ref)}', null, 'image')">+ Bloc d'image</button></div>` : ''}
      </section>
    </div>`;
}
let blkForm = null;
let blkDrag = null;
function defaultBlocks(p) {
    const out = [];
    const cat = NV_CATS.find(c => c.id === p.cat) || NV_CATS[3];
    if (p.desc)
        out.push({ id: 'd-pres', type: 'text', title: 'Présentation', label: p.tagline || cat.label, text: p.desc, span: 12 });
    const { intro, chapters } = splitEntryChapters(parseWriteBody(p.body || ''));
    if (intro.length)
        out.push({ id: 'd-intro', type: 'text', title: 'Détails', label: 'Dossier', text: intro.join('\n\n'), span: 6 });
    chapters.forEach((ch, i) => out.push({ id: 'd-c' + i, type: 'text', title: ch.title, label: 'Section ' + String(i + 1).padStart(2, '0'), text: ch.lines.join('\n\n'), span: 6 }));
    (p.images || []).forEach((_s, i) => { if (i >= 1)
        out.push({ id: 'd-i' + i, type: 'image', title: (p.imageCaps && p.imageCaps[i]) || 'Image', label: 'Galerie', img: i, span: 6 }); });
    return out;
}
function defaultEntryBlocks(e) {
    const out = [];
    const { intro, chapters } = splitEntryChapters(e.body);
    if (intro.length)
        out.push({ id: 'd-intro', type: 'text', title: 'Présentation', label: "Vue d'ensemble", text: intro.join('\n\n'), span: 12 });
    chapters.forEach((ch, i) => out.push({ id: 'd-c' + i, type: 'text', title: ch.title, label: 'Section ' + String(i + 1).padStart(2, '0'), text: ch.lines.join('\n\n'), span: 6 }));
    entryImgs(e).forEach((im, i) => { if (i >= 1)
        out.push({ id: 'd-i' + i, type: 'image', title: im.caption || 'Image', label: 'Vue ' + String(i + 1).padStart(2, '0'), img: i, span: 6 }); });
    return out;
}
function currentBlocks(p) { return Array.isArray(p.blocks) ? p.blocks : defaultBlocks(p); }
function writePoiPatch(poiId, data) {
    const db = getFirestoreDb();
    if (!db || !isLoggedIn())
        return Promise.reject(new Error('Base de données indisponible'));
    return db.collection('novelancePois').doc(poiId).set({ ...data, updated: Date.now() }, { merge: true });
}
function writeCityPatch(entryId, data) {
    const db = getFirestoreDb();
    if (!db || !isLoggedIn())
        return Promise.reject(new Error('Base de données indisponible'));
    return db.collection('cityPages').doc(entryId).set({ ...data, updated: Date.now() }, { merge: true });
}
function blkTarget(ref) {
    const k = ref.indexOf(':');
    const kind = ref.slice(0, k), id = ref.slice(k + 1);
    if (kind === 'poi') {
        const p = findPoi(id);
        if (!p)
            return null;
        const imgs = p.images || [];
        return {
            blocks: currentBlocks(p), images: imgs, caps: imgs.map((_s, i) => (p.imageCaps && p.imageCaps[i]) || ''), nEntry: 0,
            imgIndex: b => b.img || 0, imagesPatch: (images, caps) => ({ images, imageCaps: caps }),
            lightbox: i => `openPoiLightbox('${p.id}', ${i})`, write: data => writePoiPatch(id, data),
        };
    }
  if(kind === 'page'){
    const pd = cityPagesCache[id];
    const pimgs = pd && Array.isArray(pd.images) ? pd.images : [];
    const pcaps = pd && Array.isArray(pd.imageCaps) ? pd.imageCaps : [];
    return {
      blocks: pd && Array.isArray(pd.blocks) ? pd.blocks : [], images: pimgs, caps: pimgs.map((_s, i) => pcaps[i] || ''), nEntry: 0,
      imgIndex: b => b.pimg !== undefined ? b.pimg : (b.img || 0), imagesPatch: (images, caps) => ({ images, imageCaps: caps }),
      lightbox: i => `openPageLightbox('${escAttr(id)}', ${i})`, write: data => writeCityPatch(id, data),
    };
  }
    const e = findEntry(id);
    if (!e)
        return null;
    const eImgs = entryImgs(e);
    const doc = cityPagesCache[id];
    const pImgs = doc && Array.isArray(doc.images) ? doc.images : [];
    const pCaps = doc && Array.isArray(doc.imageCaps) ? doc.imageCaps : [];
    const n = eImgs.length;
    return {
        blocks: doc && Array.isArray(doc.blocks) ? doc.blocks : defaultEntryBlocks(e),
        images: eImgs.map(im => encodeURI(im.url)).concat(pImgs), caps: eImgs.map(im => im.caption || '').concat(pImgs.map((_s, i) => pCaps[i] || '')), nEntry: n,
        imgIndex: b => b.pimg !== undefined ? n + b.pimg : (b.img || 0), imagesPatch: (images, caps) => ({ images: images.slice(n), imageCaps: caps.slice(n) }),
        lightbox: i => `openCityLightbox('${escAttr(id)}', ${i})`, write: data => writeCityPatch(id, data),
    };
}
function openCityLightbox(entryId, i) {
    const e = findEntry(entryId);
    if (!e)
        return;
    const d = cityPagesCache[entryId];
    const list = entryImgs(e).map(im => ({ url: encodeURI(im.url), caption: im.caption }));
    ((d && d.images) || []).forEach((u, k) => list.push({ url: u, caption: (d && d.imageCaps && d.imageCaps[k]) || '' }));
    openImgLightbox(list, i);
}
function blockHtml(ref, t, b) {
    const span = [4, 6, 8, 12].includes(b.span) ? b.span : 6;
    const ix = b.type === 'image' ? t.imgIndex(b) : 0;
    const src = b.type === 'image' ? t.images[ix] : '';
    const inner = b.type === 'image'
        ? (src ? `<figure class="pnl-img" onclick="${t.lightbox(ix)}"><img src="${src}" alt=""></figure>` : '<p class="fiche-empty">Image introuvable.</p>')
        : (renderRichBody(parseWriteBody(b.text || '')) || '<p class="fiche-empty">Bloc vide.</p>');
    const spans = [[4, '⅓'], [6, '½'], [8, '⅔'], [12, 'Pleine']];
    const r = escAttr(ref), bid = escAttr(b.id);
    const tools = isLoggedIn() ? `<div class="blk-tools ed-only">
      <span class="blk-grip" title="Glisse pour déplacer">⠿</span>
      <button type="button" onclick="moveBlock('${r}','${bid}',-1)" title="Monter">↑</button>
      <button type="button" onclick="moveBlock('${r}','${bid}',1)" title="Descendre">↓</button>
      ${spans.map(([n, l]) => `<button type="button" class="${n === span ? 'on' : ''}" onclick="setBlockSpan('${r}','${bid}',${n})" title="Largeur">${l}</button>`).join('')}
      <button type="button" onclick="openBlockEditor('${r}','${bid}')" title="Modifier">✎</button>
      <button type="button" class="del" onclick="deleteBlock('${r}','${bid}')" title="Supprimer">✕</button>
    </div>` : '';
    return `<div class="pnl cv-rv blk${b.type === 'image' ? ' pnl-media' : ''}" data-bid="${bid}" style="--span:${span}"${cityEdit ? ' draggable="true"' : ''}
      ondragstart="blkDragStart(event,'${bid}')" ondragover="blkDragOver(event)" ondrop="blkDrop(event,'${bid}')" ondragend="blkDragEnd()">
    ${tools}
    <div class="pnl-h"><i></i><b>${esc(b.title || (b.type === 'image' ? 'Image' : 'Texte'))}</b>${b.label ? `<span>${esc(b.label)}</span>` : ''}</div>
    <div class="pnl-b">${inner}</div>
  </div>`;
}
function patchBlocks(ref, fn) {
    const t = blkTarget(ref);
    if (!t || !isLoggedIn())
        return;
    t.write({ blocks: fn(t.blocks.map(b => ({ ...b }))) })
        .catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}
function moveBlock(ref, bid, d) {
    patchBlocks(ref, list => {
        const i = list.findIndex(b => b.id === bid), j = i + d;
        if (i < 0 || j < 0 || j >= list.length)
            return list;
        const tmp = list[i];
        list[i] = list[j];
        list[j] = tmp;
        return list;
    });
}
function setBlockSpan(ref, bid, span) {
    patchBlocks(ref, list => list.map(b => b.id === bid ? { ...b, span } : b));
}
function deleteBlock(ref, bid) {
    if (!confirm('Supprimer ce bloc ?'))
        return;
    patchBlocks(ref, list => list.filter(b => b.id !== bid));
}
function blkDragStart(ev, bid) {
    if (!cityEdit) {
        ev.preventDefault();
        return;
    }
    blkDrag = bid;
    if (ev.dataTransfer) {
        ev.dataTransfer.effectAllowed = 'move';
        ev.dataTransfer.setData('text/plain', bid);
    }
    ev.currentTarget.classList.add('dragging');
}
function blkDragOver(ev) {
    if (!blkDrag)
        return;
    ev.preventDefault();
    document.querySelectorAll('.blk.over').forEach(x => x.classList.remove('over'));
    ev.currentTarget.classList.add('over');
}
function blkDrop(ev, targetId) {
    ev.preventDefault();
    const src = blkDrag;
    blkDragEnd();
    const grid = document.getElementById('blkGrid');
    if (!src || src === targetId || !grid)
        return;
    patchBlocks(grid.dataset.ref || '', list => {
        const from = list.findIndex(b => b.id === src), to = list.findIndex(b => b.id === targetId);
        if (from < 0 || to < 0)
            return list;
        const m = list.splice(from, 1)[0];
        list.splice(to, 0, m);
        return list;
    });
}
function blkDragEnd() {
    blkDrag = null;
    document.querySelectorAll('.blk.over, .blk.dragging').forEach(x => x.classList.remove('over', 'dragging'));
}
function openBlockEditor(ref, blockId, type = 'text') {
    if (!isLoggedIn())
        return;
    const tg = blkTarget(ref);
    if (!tg)
        return;
    const b = blockId ? tg.blocks.find(x => x.id === blockId) : undefined;
    const t = b ? b.type : type;
    nvCloseForm();
    const box = pageEditHost();
    blkForm = { ref, blockId, type: t, img: b ? tg.imgIndex(b) : 0, span: b ? b.span : 6, images: tg.images.slice(), caps: tg.caps.slice(), changed: false, nEntry: tg.nEntry };
    const spans = [[4, 'Tiers'], [6, 'Moitié'], [8, 'Deux tiers'], [12, 'Pleine largeur']];
    box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="closeBlockEditor()">✕</button>
    <div class="nv-ed-title">${b ? 'Modifier le bloc' : (t === 'image' ? "Nouveau bloc d'image" : 'Nouveau bloc de texte')}</div>
    <label>Titre</label>
    <input id="blkTitle" type="text" value="${escAttr(b ? b.title : '')}" placeholder="${t === 'image' ? 'Titre de l\'image (ex : Le hall principal)' : 'Titre du bloc'}">
    <label>Étiquette <em>(petit texte à droite du titre, optionnel)</em></label>
    <input id="blkLabel" type="text" value="${escAttr(b && b.label ? b.label : '')}" placeholder="ex : Section 01, Vue aérienne…">
    ${t === 'text' ? `<label>Texte <em>(- liste, &gt; citation, ligne vide = nouveau paragraphe)</em></label>
      <textarea id="blkText" rows="10" placeholder="Écris ton texte ici…">${esc(b && b.text ? b.text : '')}</textarea>`
        : `<label>Image</label><div class="blk-imgs" id="blkImgs"></div>
      <div class="nv-upload-btn" onclick="document.getElementById('blkFile').click()">+ Ajouter une nouvelle image</div>
      <input id="blkFile" type="file" accept="image/*" style="display:none" onchange="blkAddImage(this)">`}
    <label>Largeur</label>
    <div class="blk-spans">${spans.map(([n, l]) => `<button type="button" class="${n === blkForm.span ? 'on' : ''}" data-span="${n}" onclick="blkPickSpan(${n})">${l}</button>`).join('')}</div>
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="saveBlock()">Enregistrer</button>
      <button type="button" onclick="closeBlockEditor()">Annuler</button>
    </div>`;
    box.classList.add('open');
    if (t === 'image')
        blkRefreshImgs();
}
function blkRefreshImgs() {
    const wrap = document.getElementById('blkImgs');
    if (!wrap || !blkForm)
        return;
    const canRemove = blkForm.ref.startsWith('city:') || blkForm.ref.startsWith('page:');
    wrap.innerHTML = blkForm.images.length
        ? blkForm.images.map((s, i) => `<button type="button" class="${i === blkForm.img ? 'on' : ''}" onclick="blkPickImg(${i})"><img src="${s}" alt=""><span>${esc(blkForm.caps[i] || 'Image ' + (i + 1))}</span>${canRemove && i >= blkForm.nEntry ? `<i class="blk-img-x" title="Supprimer cette image" onclick="event.stopPropagation(); blkRemoveImage(${i})">✕</i>` : ''}</button>`).join('')
        : '<p class="blk-hint">Aucune image pour cette page : ajoute-en une ci-dessous.</p>';
}
function blkRemoveImage(i) {
    const f = blkForm;
    if (!f || !isLoggedIn())
        return;
    const tg = blkTarget(f.ref);
    if (!tg || i < tg.nEntry)
        return;
    if (!confirm('Supprimer cette image ? Les blocs qui l\'utilisent seront supprimés aussi.'))
        return;
    const k = i - tg.nEntry;
    const blocks = tg.blocks.filter(b => !(b.type === 'image' && b.pimg === k)).map(b => (b.type === 'image' && b.pimg !== undefined && b.pimg > k) ? { ...b, pimg: b.pimg - 1 } : b);
    f.images.splice(i, 1);
    f.caps.splice(i, 1);
    if (f.img >= f.images.length)
        f.img = 0;
    tg.write({ blocks, ...tg.imagesPatch(f.images, f.caps) })
        .then(() => blkRefreshImgs())
        .catch((err) => alert('Suppression impossible : ' + (err && err.message ? err.message : err)));
}
function blkPickImg(i) { if (blkForm) {
    blkForm.img = i;
    blkRefreshImgs();
} }
function blkPickSpan(n) {
    if (!blkForm)
        return;
    blkForm.span = n;
    document.querySelectorAll('#nvEdit .blk-spans button').forEach(b => b.classList.toggle('on', Number(b.dataset.span) === n));
}
async function blkAddImage(input) {
    const f = input.files && input.files[0];
    input.value = '';
    if (!f || !blkForm)
        return;
    if (blkForm.images.length - blkForm.nEntry >= NV_MAX_IMAGES) {
        alert(`Maximum ${NV_MAX_IMAGES} images ajoutées par page.`);
        return;
    }
    try {
        const url = await nvCompressImage(f);
        if (!blkForm)
            return;
        const total = blkForm.images.slice(blkForm.nEntry).reduce((a, s) => a + s.length * 0.75, 0) + url.length * 0.75;
        if (total > NV_IMAGE_BUDGET) {
            alert('Pas assez de place pour cette image : retire-en une depuis « Infos du lieu » avant d\'en ajouter.');
            return;
        }
        const title = ((document.getElementById('blkTitle')?.value) || '').trim();
        blkForm.images.push(url);
        blkForm.caps.push(title);
        blkForm.img = blkForm.images.length - 1;
        blkForm.changed = true;
        blkRefreshImgs();
    }
    catch (_e) {
        alert('Impossible de charger cette image.');
    }
}
function closeBlockEditor() { blkForm = null; nvCloseForm(); }
function saveBlock() {
    const f = blkForm;
    if (!f || !isLoggedIn())
        return;
    const tg = blkTarget(f.ref);
    if (!tg)
        return;
    const val = (elId) => ((document.getElementById(elId)?.value) || '').trim();
    const title = val('blkTitle');
    if (f.type === 'image' && !f.images[f.img]) {
        alert('Choisis ou ajoute une image.');
        return;
    }
    const nb = { id: f.blockId || 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), type: f.type, title, span: f.span };
    const label = val('blkLabel');
    if (label)
        nb.label = label;
    if (f.type === 'text')
        nb.text = val('blkText');
    else if ((f.nEntry && f.img >= f.nEntry) || f.ref.indexOf('page:') === 0)
        nb.pimg = f.img - f.nEntry;
    else
        nb.img = f.img;
    const list = tg.blocks.map(b => ({ ...b }));
    const at = f.blockId ? list.findIndex(b => b.id === f.blockId) : -1;
    if (at >= 0)
        list[at] = nb;
    else
        list.push(nb);
    const data = { blocks: list };
    if (f.changed)
        Object.assign(data, tg.imagesPatch(f.images, f.caps));
    tg.write(data)
        .then(() => closeBlockEditor())
        .catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}
function openLieuOnMap(id) { nvPendingSel = id; navigate('novelance'); }
function editPoiFromPage(id) { if (isLoggedIn())
    nvOpenPoiForm(id, undefined, undefined, 'page'); }
function newPoiFromPage(entryId = '') { if (isLoggedIn())
    nvOpenPoiForm(null, undefined, undefined, 'page', entryId); }
function toggleCityEdit() {
    if (!isLoggedIn())
        return;
    cityEdit = !cityEdit;
    document.querySelectorAll('.city').forEach(el => el.classList.toggle('is-edit', cityEdit));
    document.querySelectorAll('.blk').forEach(el => { el.draggable = cityEdit; });
    const b = document.getElementById('cityEditBtn');
    if (b) {
        b.classList.toggle('on', cityEdit);
        b.textContent = cityEdit ? '✓ Terminer l\'édition' : (b.dataset.label || '✎ Mise en page');
    }
}
function scrollToCity(id) {
    const el = document.getElementById(id);
    if (el)
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function scrollToPlace(id) {
    const el = document.getElementById('place-' + id);
    if (!el)
        return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1800);
}
function layoutBlocks(grid) {
    grid.querySelectorAll('.blk').forEach(b => {
        const v = 'span ' + Math.max(1, Math.ceil((b.offsetHeight + 24) / 8));
        if (b.style.gridRowEnd !== v)
            b.style.gridRowEnd = v;
    });
}
function initCityPage(animate) {
    hyInitDna();
    obInit();
    if (cityCleanup) {
        cityCleanup();
        cityCleanup = null;
    }
    const root = document.querySelector('.city');
    if (!root)
        return;
    const rv = Array.from(root.querySelectorAll('.cv-rv'));
    let io = null;
    if (animate && 'IntersectionObserver' in window) {
        io = new IntersectionObserver(list => list.forEach(en => {
            if (en.isIntersecting) {
                en.target.classList.add('in');
                io.unobserve(en.target);
            }
        }), { rootMargin: '0px 0px -6% 0px', threshold: 0 });
        rv.forEach(el => io.observe(el));
    }
    else {
        rv.forEach(el => el.classList.add('in'));
    }
    const blkGrid = root.querySelector('.blk-grid');
    let ro = null;
    if (blkGrid) {
        layoutBlocks(blkGrid);
        if ('ResizeObserver' in window) {
            ro = new ResizeObserver(() => layoutBlocks(blkGrid));
            blkGrid.querySelectorAll('.blk').forEach(b => ro.observe(b));
        }
    }
    const heroImg = root.querySelector('.ch-bg img');
    const hero = root.querySelector('.city-hero');
    const onMove = (ev) => {
        if (!hero)
            return;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (((ev.clientX - r.left) / r.width) - 0.5).toFixed(3));
        hero.style.setProperty('--my', (((ev.clientY - r.top) / r.height) - 0.5).toFixed(3));
    };
    if (hero)
        hero.addEventListener('pointermove', onMove);
    const links = Array.from(root.querySelectorAll('.city-rail a'));
    const onScroll = () => {
        const y = window.scrollY;
        if (heroImg)
            heroImg.style.transform = `translate3d(0, ${(Math.min(y, 800) * 0.14).toFixed(1)}px, 0) scale(1.08)`;
        let cur = 0;
        links.forEach((a, i) => {
            const t = document.getElementById(a.dataset.target || '');
            if (t && t.getBoundingClientRect().top < window.innerHeight * 0.4)
                cur = i;
        });
        links.forEach((a, i) => a.classList.toggle('on', i === cur));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    cityCleanup = () => { if (io)
        io.disconnect(); if (ro)
        ro.disconnect(); window.removeEventListener('scroll', onScroll); if (hero)
        hero.removeEventListener('pointermove', onMove); };
}
function openImgLightbox(list, i) {
    if (!list[i])
        return;
    closeImgLightbox();
    imgLb = { list, i };
    const box = document.createElement('div');
    box.className = 'lieu-lb';
    box.onclick = (ev) => { const t = ev.target; if (t === box || t.classList.contains('lieu-lb-x'))
        closeImgLightbox(); };
    document.body.appendChild(box);
    paintImgLightbox();
}
function paintImgLightbox() {
    const box = document.querySelector('.lieu-lb');
    if (!box || !imgLb)
        return;
    const img = imgLb.list[imgLb.i];
    const n = imgLb.list.length;
    box.innerHTML = `<button type="button" class="lieu-lb-x" aria-label="Fermer">✕</button>
    ${n > 1 ? `<button type="button" class="lieu-lb-nav prev" onclick="stepImgLightbox(-1)" aria-label="Précédente">‹</button><button type="button" class="lieu-lb-nav next" onclick="stepImgLightbox(1)" aria-label="Suivante">›</button>` : ''}
    <figure><img src="${img.url}" alt=""><figcaption>${img.caption ? esc(img.caption) + ' · ' : ''}${imgLb.i + 1} / ${n}</figcaption></figure>`;
}
function stepImgLightbox(d) {
    if (!imgLb)
        return;
    const n = imgLb.list.length;
    imgLb.i = (imgLb.i + d + n) % n;
    paintImgLightbox();
}
function closeImgLightbox() {
    const box = document.querySelector('.lieu-lb');
    imgLb = null;
    if (!box)
        return false;
    box.remove();
    return true;
}
function openEntryLightbox(entryId, i) {
    const e = findEntry(entryId);
    if (e)
        openImgLightbox(entryImgs(e).map(im => ({ url: encodeURI(im.url), caption: im.caption })), i);
}
function openPoiLightbox(poiId, i) {
    const p = findPoi(poiId);
    if (p)
        openImgLightbox(poiImgList(p), i);
}
function renderEntry(id) {
    const e = findEntry(id);
    if (!e)
        return renderNotFound();
    if (e.cat === 'personnages') return renderPersonnageEntry(e);
    if (e.cat === 'lieux') return renderLieuPage(e);
    if (e.cat === 'hybrides') return renderHybridesPage(e);
    const c = CATS[e.cat];
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('cat-${e.cat}')" style="cursor:pointer">${c.label}</span> / ${esc(e.name)}</div>
    <div class="article">
      <div class="article-head">
        <span class="tag ${e.rarity}">${e.rarity === 'rare' ? 'Notable' : 'Commun'} · ${c.label}</span>
        <h1>${esc(e.name)}</h1>
        <p style="color:var(--text-dim); font-size:13.5px; margin-top:4px;">${esc(e.tagline)}</p>
        ${e.quote ? `<p class="entry-quote">${esc(e.quote)}</p>` : ''}
        ${entryLinkedCharactersHtml(e)}
        ${musicBarHtml(e.id, e.music)}
        ${entryOwnerActionsHtml(e)}
      </div>
      <div class="article-body">
        <div>
          ${renderRichBody(e.body)}
        </div>
        <div class="entry-side">
          ${entryGalleryHtml(e)}
          <div class="infobox">
            ${Object.entries(e.info).map(([k, v]) => `
              <div class="ib-row"><span class="ib-k">${esc(k)}</span><span class="ib-v">${esc(v)}</span></div>
            `).join('')}
          </div>
          ${entrySpecialiteHtml(e)}
        </div>
      </div>
    </div>
  `;
}
function entryGalleryHtml(e) {
    const images = (e.images && e.images.length) ? e.images : (e.image ? [{ url: e.image }] : []);
    if (!images.length) return '';
    return `<div class="entry-gallery">${images.map(img => `
    <figure class="entry-gallery-item">
      <img src="${encodeURI(img.url)}" alt="${esc(e.name)}">
      ${img.caption ? `<figcaption>${esc(img.caption)}</figcaption>` : ''}
    </figure>`).join('')}</div>`;
}
function entrySpecialiteHtml(e) {
    if (!e.specialite || !e.specialite.length) return '';
    return `<div class="entry-specialite"><div class="entry-side-heading">Capacité</div>${renderRichBody(e.specialite)}</div>`;
}
function entryLinkedCharactersHtml(e) {
    if (!e.linkedIds || !e.linkedIds.length) return '';
    const linked = e.linkedIds.map(id => findEntry(id)).filter((p) => !!p);
    if (!linked.length) return '';
    return `<div class="entry-linked-wrap">
    <div class="entry-side-heading">Personnage lié</div>
    <div class="entry-linked">
      ${linked.map(p => `
        <button type="button" class="entry-linked-avatar" onclick="navigate('entry-${p.id}')" title="${esc(p.name)}">
          ${p.image ? `<img src="${encodeURI(p.image)}" alt="${esc(p.name)}" style="${p.imagePos ? `object-position:${p.imagePos}` : ''}">` : `<span>${esc(p.name.charAt(0))}</span>`}
        </button>
      `).join('')}
    </div>
  </div>`;
}
function musicBarHtml(ownerId, music) {
    if (!music) return '';
    const playerId = 'em-' + ownerId;
    const isSoundCloud = /soundcloud\.com/i.test(music);
    const source = isSoundCloud
        ? `<iframe class="entry-music-sc-frame" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(music)}&auto_play=false&show_artwork=false"></iframe>`
        : `<audio preload="metadata" loop src="${encodeURI(music)}"></audio>`;
    return `<div class="entry-music" id="${playerId}" data-kind="${isSoundCloud ? 'soundcloud' : 'direct'}">
    <button type="button" class="entry-music-toggle" onclick="toggleEntryMusic('${playerId}')" aria-label="Lecture">▶</button>
    <div class="entry-music-track" onclick="seekEntryMusic(event,'${playerId}')">
      <div class="entry-music-progress"></div>
    </div>
    <span class="entry-music-time">0:00</span>
    <div class="entry-music-vol">
      <span class="entry-music-vol-icon">🔊</span>
      <input type="range" class="entry-music-vol-slider" min="0" max="100" value="80" oninput="setEntryMusicVolume(this,'${playerId}')">
    </div>
    ${source}
  </div>`;
}
function formatAudioTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
}
const scWidgets = {};
function initEntryMusicPlayers() {
    document.querySelectorAll('.entry-music[data-kind="soundcloud"]').forEach(wrap => initEntryMusicSC(wrap.id));
}
function entryMusicScFallback(wrap, iframeSrc) {
    const match = iframeSrc.match(/url=([^&]+)/);
    const trackUrl = match ? decodeURIComponent(match[1]) : iframeSrc;
    wrap.innerHTML = `<a class="entry-music-fallback" href="${esc(trackUrl)}" target="_blank" rel="noopener">🎵 Écouter sur SoundCloud ↗</a>`;
}
function initEntryMusicSC(playerId, attempt = 0) {
    const wrap = document.getElementById(playerId);
    if (!wrap || scWidgets[playerId]) return;
    const iframe = wrap.querySelector('iframe');
    const SC = window.SC;
    if (!iframe || !SC || !SC.Widget) {
        if (attempt >= 25) {
            if (iframe) entryMusicScFallback(wrap, iframe.src);
            return;
        }
        setTimeout(() => initEntryMusicSC(playerId, attempt + 1), 200);
        return;
    }
    const widget = SC.Widget(iframe);
    scWidgets[playerId] = widget;
    let durationSec = 0;
    widget.bind(SC.Widget.Events.READY, () => {
        widget.setVolume(80);
        widget.getDuration((ms) => { durationSec = ms / 1000; });
    });
    widget.bind(SC.Widget.Events.PLAY, () => {
        wrap.dataset.playing = '1';
        const btn = wrap.querySelector('.entry-music-toggle');
        if (btn) btn.textContent = '⏸';
    });
    const markPaused = () => {
        wrap.dataset.playing = '0';
        const btn = wrap.querySelector('.entry-music-toggle');
        if (btn) btn.textContent = '▶';
    };
    widget.bind(SC.Widget.Events.PAUSE, markPaused);
    widget.bind(SC.Widget.Events.FINISH, () => {
        widget.seekTo(0);
        widget.play();
    });
    widget.bind(SC.Widget.Events.PLAY_PROGRESS, (data) => {
        const progress = wrap.querySelector('.entry-music-progress');
        const timeEl = wrap.querySelector('.entry-music-time');
        if (progress) progress.style.width = (data.relativePosition * 100) + '%';
        if (timeEl) timeEl.textContent = formatAudioTime(data.currentPosition / 1000) + (durationSec ? ' / ' + formatAudioTime(durationSec) : '');
    });
}
function updateEntryMusicProgress(playerId) {
    const wrap = document.getElementById(playerId);
    if (!wrap) return;
    const audio = wrap.querySelector('audio');
    const progress = wrap.querySelector('.entry-music-progress');
    const timeEl = wrap.querySelector('.entry-music-time');
    if (!audio || !progress || !timeEl) return;
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progress.style.width = pct + '%';
    timeEl.textContent = formatAudioTime(audio.currentTime) + (audio.duration ? ' / ' + formatAudioTime(audio.duration) : '');
}
function pauseAllEntryMusicExcept(exceptPlayerId) {
    Object.keys(scWidgets).forEach(id => {
        if (id === exceptPlayerId) return;
        if (!document.getElementById(id)) { delete scWidgets[id]; return; }
        try { scWidgets[id].pause(); } catch (err) { delete scWidgets[id]; }
    });
    document.querySelectorAll('.entry-music audio').forEach(a => {
        if (a.closest('.entry-music')?.id !== exceptPlayerId) a.pause();
    });
}
function toggleEntryMusic(playerId) {
    const wrap = document.getElementById(playerId);
    if (!wrap) return;
    const btn = wrap.querySelector('.entry-music-toggle');
    if (!btn) return;
    if (wrap.dataset.kind === 'soundcloud') {
        const widget = scWidgets[playerId];
        if (!widget) return;
        if (wrap.dataset.playing === '1') {
            widget.pause();
        } else {
            pauseAllEntryMusicExcept(playerId);
            widget.play();
        }
        return;
    }
    const audio = wrap.querySelector('audio');
    if (!audio) return;
    if (!audio.dataset.wired) {
        audio.dataset.wired = '1';
        audio.addEventListener('timeupdate', () => updateEntryMusicProgress(playerId));
        audio.addEventListener('loadedmetadata', () => updateEntryMusicProgress(playerId));
        audio.addEventListener('ended', () => { btn.textContent = '▶'; });
    }
    if (audio.paused) {
        pauseAllEntryMusicExcept(playerId);
        audio.play();
        btn.textContent = '⏸';
    } else {
        audio.pause();
        btn.textContent = '▶';
    }
}
function seekEntryMusic(evt, playerId) {
    const wrap = document.getElementById(playerId);
    if (!wrap) return;
    const track = evt.currentTarget;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
    if (wrap.dataset.kind === 'soundcloud') {
        const widget = scWidgets[playerId];
        if (!widget) return;
        widget.getDuration((ms) => widget.seekTo(ratio * ms));
        return;
    }
    const audio = wrap.querySelector('audio');
    if (!audio || !audio.duration) return;
    audio.currentTime = ratio * audio.duration;
    updateEntryMusicProgress(playerId);
}
function setEntryMusicVolume(input, playerId) {
    const wrap = document.getElementById(playerId);
    if (!wrap) return;
    const pct = Number(input.value);
    if (wrap.dataset.kind === 'soundcloud') {
        const widget = scWidgets[playerId];
        if (widget) widget.setVolume(pct);
        return;
    }
    const audio = wrap.querySelector('audio');
    if (audio) audio.volume = pct / 100;
}
function entryOwnerActionsHtml(e) {
    if (e.id.startsWith('custom-')) {
        const rawId = e.id.slice('custom-'.length);
        const custom = customEntriesCache.find(c => c.id === rawId);
        if (!custom || custom.author !== getCurrentUser()) return '';
        return `<div class="entry-owner-actions">
      <span class="btn btn-ghost" onclick="editCustomEntry('${rawId}')">Modifier</span>
      <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cette fiche ?')){ deleteCustomEntry('${rawId}'); navigate('cat-${e.cat}'); }">Supprimer</span>
    </div>`;
    }
    if (!isLoggedIn()) return '';
    return `<div class="entry-owner-actions">
    <span class="btn btn-ghost" onclick="editCustomEntry('${e.id}')">Modifier</span>
    <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cette fiche ?')){ deleteCustomEntry('${e.id}'); navigate('cat-${e.cat}'); }">Supprimer</span>
  </div>`;
}
let fichePageTab = { entryId: '', tab: 'general' };
function parseStatLines(lines) {
    return lines.map(raw => {
        const idx = raw.search(/[:：]/);
        if (idx === -1)
            return { label: raw.trim(), value: '' };
        return { label: raw.slice(0, idx).trim(), value: raw.slice(idx + 1).trim() };
    }).filter(s => s.label || s.value);
}
function splitEntryChapters(body) {
    const intro = [];
    const chapters = [];
    let current = null;
    for (const raw of body) {
        const t = raw.trim();
        if (!raw.startsWith(LOCK_SENTINEL) && t.startsWith('#')) {
            current = { title: t.replace(/^#+\s*/, '') || 'Chapitre', lines: [], locked: false };
            chapters.push(current);
            continue;
        }
        if (current) {
            current.lines.push(raw);
            if (raw.startsWith(LOCK_SENTINEL))
                current.locked = true;
        }
        else {
            intro.push(raw);
        }
    }
    return { intro, chapters };
}
function ficheTextBoxHtml(lines) {
  const html = renderRichBody(lines);
  if(!html) return '';
  return `<div class="dz-text">
    <div class="dz-text-bar"><span>Pièce versée au dossier</span><i></i></div>
    <div class="dz-text-body">${html}</div>
  </div>`;
}

function switchFicheTab(key) {
  const root = document.querySelector('.fiche');
  fichePageTab = { entryId: root?.dataset.entry || '', tab: key };
  document.querySelectorAll('.dz-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === key));
  document.querySelectorAll('.dz-panel').forEach(p => p.classList.toggle('active', p.dataset.tab === key));
}

// Fond animé de la fiche : laboratoire futuriste qui vire au malaise. Côté science : quadrillage de mesure, double hélice d'ADN qui tourne dans la marge
// gauche, tracés d'électrocardiogramme qui défilent, faisceau de balayage, relevés (séquençage, fréquence cardiaque). Côté creepy : bord de page qui bat
// comme un cœur, veines qui rampent depuis les marges, yeux qui s'ouvrent dans la marge droite, murmures de rapport d'analyse, grain et faux contacts.
// Tout est tiré au hasard de façon stable par fiche (même fiche = même fond).
const FICHE_WHISPERS = [
  'sujet non maîtrisé',
  'anomalie : il nous regarde',
  'ne pas fixer le sujet',
  "rythme cardiaque irrégulier",
  'ça respire encore',
  'confinement compromis',
];

// Une veine : marche aléatoire qui part d'un bord et se ramifie (profondeur limitée à 3).
function ficheHelix(side) {
  let h = '';
  for(let i = 0; i < 60; i++) h += `<i style="top:${(i / 60 * 100).toFixed(2)}%;animation-delay:-${(i * 0.2).toFixed(2)}s"></i>`;
  return `<div class="fiche-helix ${side}">${h}</div>`;
}

// Un tracé d'électrocardiogramme : onde P, complexe QRS, onde T, répétés (le CSS le fait défiler d'une période à la fois).
function ficheEcg(pos) {
  let d = '';
  for(let k = 0; k < 14; k++){
    const x = k * 400;
    d += `M${x} 30H${x + 100}l8 -6 l8 6H${x + 150}l6 4 l8 -34 l8 44 l6 -14H${x + 210}l12 -10 l12 10H${x + 400}`;
  }
  return `<div class="fiche-ecg ${pos}"><svg width="5600" height="60" viewBox="0 0 5600 60" fill="none"><path d="${d}"/></svg></div>`;
}

function ficheBgHtml(id) {
  const r = tmSeeded(tmHash(id));
  let eyes = '';
  for(let i = 0; i < 5; i++){
    eyes += `<span class="fiche-eyes" style="top:${(52 + r() * 42).toFixed(1)}%;animation-duration:${(17 + r() * 15).toFixed(1)}s;animation-delay:-${(r() * 24).toFixed(1)}s"><i></i><i></i></span>`;
  }
  let whispers = '';
  for(let i = 0; i < 4; i++){
    const t = FICHE_WHISPERS[Math.floor(r() * FICHE_WHISPERS.length)];
    whispers += `<span class="fiche-whisper" style="top:${(6 + r() * 38).toFixed(1)}%;animation-duration:${(14 + r() * 10).toFixed(1)}s;animation-delay:-${(r() * 18).toFixed(1)}s">${t}</span>`;
  }
  const code = ('0000' + (tmHash(id) % 65536).toString(16).toUpperCase()).slice(-4);
  const seq = (91 + r() * 8.8).toFixed(1);
  const bpm = 58 + Math.floor(r() * 46);
  return `<div class="fiche-bg" aria-hidden="true"><div class="fiche-grid"></div><div class="fiche-pulse"></div>${ficheHelix('l')}${ficheEcg('t')}${ficheEcg('b')}${eyes}${whispers}<div class="fiche-grain"></div><div class="fiche-flick"></div><div class="fiche-scan"></div><span class="fiche-tag fiche-tag-a">DOSSIER // 0x${code}</span><span class="fiche-tag fiche-tag-b">SÉQUENÇAGE ${seq}%<br>FC ${bpm} BPM<br>ANALYSE <i>▮▮▮▮</i><i>▯</i></span></div>`;
}

/* ----- Fiche personnage : dossier d'identification militaire -----
   Colonne gauche : carte d'identité (cadre photo avec réticule, tampon « MENACE POTENTIELLE », jauge de menace tirée du rang,
   code-barres et lignes machine). Colonne droite : en-tête de dossier, informations signalétiques et onglets numérotés. */

const FICHE_THREAT_LABELS = ['NON ÉVALUÉE', 'FAIBLE', 'MODÉRÉE', 'ÉLEVÉE', 'SÉVÈRE', 'CRITIQUE', 'ABSOLU'];
const FICHE_RANK_LEVEL = { s: 5, a: 4, b: 3, c: 2, d: 1 };

// Niveau de menace déduit du rang (« Rang A » -> élevée) ; sans rang connu, la menace reste « potentielle » mais non évaluée.
function ficheThreat(rang, menace) {
  if(menace !== undefined && /^[0-6]$/.test(menace)){
    const n = Number(menace);
    return { lvl: n, label: FICHE_THREAT_LABELS[n] };
  }
  const m = rang.match(/(?:rang|rank)\s*[:\-]?\s*([a-z])\b/i) || rang.match(/^\s*([a-z])\s*$/i);
  const lvl = m ? (FICHE_RANK_LEVEL[m[1].toLowerCase()] || 0) : 0;
  return { lvl, label: FICHE_THREAT_LABELS[lvl] };
}

function dzNorm(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '<');
}

// Deux lignes « machine » façon passeport, à partir du nom, du matricule et de la faction.
function dzMrz(name, matricule, faction) {
  const nm = dzNorm(name).replace(/^<+|<+$/g, '').replace(/<+/g, '<<');
  const fac = dzNorm(faction).replace(/</g, '').slice(0, 6);
  const l1 = ('P<OXI' + nm).padEnd(30, '<').slice(0, 30);
  const l2 = (matricule + '<' + fac + '<' + String(tmHash(name) % 1000000).padStart(6, '0')).padEnd(30, '<').slice(0, 30);
  return [l1, l2];
}

function dzBarcode(seed) {
  const r = tmSeeded(tmHash(seed + '-bc'));
  let x = 0;
  let bars = '';
  while(x < 196){
    const w = 1 + Math.floor(r() * 3);
    if(r() < 0.64) bars += `<rect x="${x}" y="0" width="${w}" height="26"/>`;
    x += w + 1;
  }
  return `<svg class="dz-bc" viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true" fill="currentColor">${bars}</svg>`;
}

// Le réticule du cadre photo suit le pointeur (« cible acquise ») ; sans pointeur il dérive lentement.
function renderPersonnageEntry(e) {
  const c = CATS[e.cat];
  const f = e.faction ? FACTIONS.find(x => x.id === e.faction) : undefined;
  const fclr = f ? f.color : '196,201,209';
  const list = ENTRIES.filter(x => x.cat === 'personnages');
  const factionName = f ? f.name : (e.factionLabel || '—');
  const geneValue = e.info["Gène d'Oxiri lié"] || '—';
  const rangValue = e.info['Rang'] || e.info['Rang hybride'] || '—';
  const specKey = e.info['Spécificité'] !== undefined ? 'Spécificité' : (e.info['Capacité'] !== undefined ? 'Capacité' : '');
  const statCells = [
    { label: 'Faction', value: factionName },
    ...(specKey ? [{ label: specKey, value: e.info[specKey] }] : []),
    ...parseStatLines(e.stats || []),
  ];
  const { intro, chapters } = splitEntryChapters(e.body);
  const hasPowers = !!(e.specialite && e.specialite.length);
  const tabs = [
    { key: 'general', label: 'Présentation générale', locked: intro.some(l => l.startsWith(LOCK_SENTINEL)) },
    ...chapters.map((ch, i) => ({ key: 'ch-' + i, label: ch.title, locked: ch.locked })),
    ...(hasPowers ? [{ key: 'pouvoirs', label: 'Pouvoirs', locked: e.specialite.some(l => l.startsWith(LOCK_SENTINEL)) }] : []),
  ];
  const activeTab = fichePageTab.entryId === e.id && tabs.some(t => t.key === fichePageTab.tab) ? fichePageTab.tab : 'general';
  const panel = (key, inner) =>
    `<div class="dz-panel${key === activeTab ? ' active' : ''}" data-tab="${key}">${inner}</div>`;
  const num = (i) => String(i + 1).padStart(2, '0');

  const railAvatars = list.map(p => {
    const active = p.id === e.id;
    return `<button type="button" class="op-rail-avatar${active ? ' active' : ''}" onclick="navigate('entry-${p.id}')" title="${esc(p.name)}">
      ${p.image ? `<img src="${encodeURI(p.image)}" alt="${esc(p.name)}" style="${p.imagePos ? `object-position:${p.imagePos}` : ''}">` : `<span>${esc(p.name.charAt(0))}</span>`}
    </button>`;
  }).join('');

  const dossierNo = String(Math.max(list.findIndex(x => x.id === e.id), 0) + 1).padStart(3, '0');
  const code = ('0000' + (tmHash(e.id) % 65536).toString(16).toUpperCase()).slice(-4);
  const matricule = 'SUJ-' + String(1000 + (tmHash(e.id + '-m') % 9000));
  const thr = ficheThreat(rangValue, e.menace);
  const mrz = dzMrz(e.name, matricule.replace('-', ''), factionName);
  const segs = [1, 2, 3, 4, 5].map(n => `<i class="${n <= thr.lvl ? 'on' : ''}" style="--i:${n}"></i>`).join('');

  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('cat-${e.cat}')" style="cursor:pointer">${c.label}</span> / ${esc(e.name)}</div>
    <div class="op-page">
      <div class="op-rail">
        <button type="button" class="op-rail-nav" onclick="navigatePersonnageRail(-1,'${e.id}')" aria-label="Précédent">▲</button>
        <div class="op-rail-list" id="opRailList">${railAvatars}</div>
        <button type="button" class="op-rail-nav" onclick="navigatePersonnageRail(1,'${e.id}')" aria-label="Suivant">▼</button>
        <button type="button" class="op-rail-all" onclick="navigate('cat-personnages')" title="Tous les personnages">☰</button>
      </div>
      <div class="op-main">
        <div class="fiche${thr.lvl === 6 ? ' abs' : ''}" data-entry="${e.id}" style="--fclr:${thr.lvl === 6 ? '255,42,61' : fclr}">
          ${thr.lvl === 6 ? '<div class="fiche-alarm"></div>' : ''}
          ${ficheBgHtml(e.id)}
          <aside class="dz-id">
            <div class="dz-card${thr.lvl === 6 ? ' abs' : ''}">
              <div class="dz-card-h"><b>Fiche d'identification</b><span>${matricule}</span></div>
              <div class="dz-photo">
                <div class="dz-frame">
                  ${e.image
                    ? `<img src="${encodeURI(e.image)}" alt="${esc(e.name)}" style="${e.imagePos ? `object-position:${e.imagePos}` : ''}">`
                    : `<div class="dz-frame-noimg">${esc(e.name.charAt(0))}</div>`}
                  <i class="dz-cm tl"></i><i class="dz-cm tr"></i><i class="dz-cm bl"></i><i class="dz-cm br"></i>
                  <span class="dz-ruler"></span>
                  <span class="dz-scanline"></span>
                </div>
                <div class="dz-photo-cap"><span>Photo d'identité</span><span class="dz-rec"><i></i>REC</span></div>
              </div>
              <div class="dz-fields">
                <div class="dz-fld dz-fld-main"><small>Nom</small><b>${esc(e.name)}</b></div>
                <div class="dz-fld"><small>Gène d'Oxiri</small><b>${esc(geneValue)}</b></div>
                <div class="dz-fld"><small>Rang</small><b>${esc(rangValue)}</b></div>
              </div>
              <div class="dz-threat l${thr.lvl}">
                <small>Niveau de menace</small>
                <div class="dz-bar">${segs}</div>
                <b data-t="${thr.label}">${thr.label}</b>${thr.lvl === 6 ? '<em class="dz-over">échelle dépassée</em>' : ''}
              </div>
              ${dzBarcode(e.id)}
              <div class="dz-mrz">${esc(mrz[0])}\n${esc(mrz[1])}</div>
            </div>
          </aside>
          <section class="dz-file">
            ${thr.lvl === 6 ? '<div class="dz-alert"><div class="dz-alert-track"><span>' + '⚠ MENACE ABSOLUE ◆ CONFINEMENT REQUIS ◆ NE PAS APPROCHER ◆ '.repeat(8) + '</span><span>' + '⚠ MENACE ABSOLUE ◆ CONFINEMENT REQUIS ◆ NE PAS APPROCHER ◆ '.repeat(8) + '</span></div></div>' : ''}
            <header class="dz-head">
              <div class="dz-meta">
                <span class="dz-rar">${e.rarity === 'rare' ? 'Notable' : 'Commun'} · ${c.label}</span>
                <span>Dossier n° ${dossierNo}</span>
                <span class="dz-live"><i></i>Sous surveillance</span>
                ${thr.lvl === 6 ? '<span class="dz-abs">Menace absolue</span>' : ''}
                <span class="dz-conf">Confidentiel · 0x${code}</span>
              </div>
              <h1 class="dz-title">${esc(e.name)}</h1>
              <p class="dz-tagline">${esc(e.tagline)}</p>
              ${entryOwnerActionsHtml(e)}
            </header>
            ${musicBarHtml(e.id, e.music)}
            <div class="dz-body">
              <nav class="dz-tabs">
                ${tabs.map((t, i) => `<button type="button" class="dz-tab${t.key === activeTab ? ' active' : ''}" data-tab="${t.key}" onclick="switchFicheTab('${t.key}')"><span class="dz-tab-n">${num(i)}</span><span>${t.locked ? '🔒 ' : ''}${esc(t.label)}</span></button>`).join('')}
              </nav>
              <div class="dz-panels">
                ${panel('general', `
                  <div class="dz-stats">
                    ${statCells.map(s => `<div class="dz-stat${(s.value || '').length > 30 ? ' wide' : ''}"><small>${esc(s.label)}</small><b>${esc(s.value)}</b></div>`).join('')}
                  </div>
                  ${e.quote ? `<figure class="dz-quote"><figcaption>Déclaration relevée</figcaption><blockquote>${esc(e.quote)}</blockquote></figure>` : ''}
                  ${entryLinkedCharactersHtml(e)}
                  ${ficheTextBoxHtml(intro)}`)}
                ${chapters.map((ch, i) => panel('ch-' + i, `
                  <h2 class="dz-chapter"><small>Section ${num(i + 1)}</small>${esc(ch.title)}</h2>
                  ${ficheTextBoxHtml(ch.lines) || `<p class="fiche-empty">Ce chapitre est vide pour l'instant.</p>`}`)).join('')}
                ${hasPowers ? panel('pouvoirs', `
                  <h2 class="dz-chapter"><small>Section ${num(chapters.length + 1)}</small>Pouvoirs</h2>
                  ${ficheTextBoxHtml(e.specialite)}`) : ''}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;
}

function navigatePersonnageRail(dir, currentId) {
    const list = ENTRIES.filter(e => e.cat === 'personnages');
    const idx = list.findIndex(e => e.id === currentId);
    if (idx < 0) return;
    const next = list[(idx + dir + list.length) % list.length];
    navigate('entry-' + next.id);
}
function initPersonnageEntryRail() {
    const active = document.querySelector('.op-rail-avatar.active');
    if (active) active.scrollIntoView({ block: 'center' });
    const page = document.querySelector('.op-page');
    if (page) {
        page.classList.remove('in');
        requestAnimationFrame(() => { page.classList.add('in'); });
    }
}
function renderNotFound() {
    return `<div class="empty-state">
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    <div>Page introuvable.</div>
  </div>`;
}
function navigate(route) {
    window.location.hash = route;
}
/* ---------------- CHRONOLOGIE — frise historique du monde ---------------- */
const CHRONO_TAGS = {
    mystere: { label: 'Mystère', color: '#d94ecb', desc: "Un événement ou un phénomène dont l'origine et la nature échappent encore à toute explication." },
    lore: { label: 'Civilisation', color: '#8a95a6', desc: "Un jalon fondateur des sociétés humaines : essor technologique, reconstruction ou évolution des mœurs." },
    politique: { label: 'Politique', color: '#4ecdd9', desc: "Un fait lié aux structures de pouvoir, aux dirigeants ou aux décisions qui façonnent les nations." },
    combat: { label: 'Combat', color: '#e2762c', filled: true, desc: "Un affrontement armé, une bataille ou une guerre ayant marqué cette période." },
    oxiri: { label: 'Oxiri', color: '#b34ad9', desc: "Un événement directement lié à la présence, aux actes ou à l'influence d'Oxiri." },
    halcyon: { label: 'Halcyon', color: '#e0524a', desc: "Un fait concernant l'organisation Halcyon, ses recherches ou ses décisions." },
    social: { label: 'Social', color: '#3ec9c0', filled: true, desc: "Un changement qui touche directement la vie quotidienne et les mentalités des populations." },
    corruption: { label: 'Corruption', color: '#9aa0a6', desc: "Des faits dissimulés, des manipulations ou des vérités que quelqu'un a cherché à enterrer." },
    avenement: { label: 'Avènement', color: '#5b8cff', desc: "L'apparition d'une force, d'une entité ou d'un phénomène entièrement nouveau dans le monde." },
};
const CHRONO_EVENTS = [
    { id: 'silence', numeral: 'I', date: '– ???', title: "L'Âge du Silence", tags: ['mystere', 'oxiri'], body: [
            "Avant les royaumes, avant les cités, avant même que l'humanité ne découvre l'Essence, le monde existait déjà.",
            "Les anciennes traditions parlent d'une époque où les frontières entre le monde physique et le monde spirituel n'existaient pas réellement : les forêts étaient considérées comme vivantes, les montagnes vénérées comme des êtres conscients, les océans semblaient répondre aux prières.",
            "Au-dessus de tout cela existait une présence dont le nom apparaît dans plusieurs civilisations : OXIRI. Les premières civilisations ne le décrivaient pas comme un dieu, mais plutôt comme la Volonté du Monde, chargée de maintenir l'équilibre entre la vie et la mort, la création et la destruction, l'Essence et la matière, le passé et le futur, l'humanité et le reste du monde.",
            "Cette période reste extrêmement mystérieuse. Aucune preuve ne permet aujourd'hui de déterminer si Oxiri était réellement une divinité, une créature ou une force naturelle.",
        ] },
    { id: 'premiers-hommes', numeral: 'II', date: '– 12 000', title: "La Naissance de l'Humanité", tags: ['lore'], body: [
            "Les premières civilisations humaines apparaissent. Contrairement aux croyances modernes, les humains ne sont pas les premières formes de vie intelligentes.",
            "Ils découvrent rapidement que le monde est traversé par une énergie mystérieuse, qu'ils nomment différemment selon les régions : mana, éther, flux, souffle. Aujourd'hui, cette énergie est simplement appelée Essence.",
            "Les humains apprennent progressivement à l'utiliser. L'Essence devient partie intégrante de leur civilisation — pas comme une magie, mais comme une énergie qu'on apprend à canaliser et à exploiter.",
        ] },
    { id: 'royaumes', numeral: 'III', date: '– 9 500', title: "L'Âge des Royaumes", tags: ['lore', 'politique'], body: [
            "Les tribus humaines deviennent des royaumes. La maîtrise de l'Essence permet de construire des villes gigantesques : des cristaux énergétiques éclairent les rues, des trains alimentés à l'Essence relient les continents, des armes combinent Essence, mécanique et ingénierie.",
            "Les grandes villes possèdent des gratte-ciels illuminés par l'Essence, des réseaux de transport à Essence, des académies scientifiques, des guildes, des corporations, des laboratoires, des temples.",
            "Mais une chose reste inexpliquée : certains artefacts semblent posséder une énergie différente de celle de l'Essence humaine — une énergie beaucoup plus ancienne.",
        ] },
    { id: 'contact', numeral: 'IV', date: '– 7 800', title: "La Première Rencontre", tags: ['mystere', 'oxiri'], body: [
            "Des explorateurs découvrent des ruines impossibles à dater. Au centre se trouve une gigantesque structure noire.",
            "Lorsqu'un groupe de chercheurs entre en contact avec elle, tous les cristaux d'Essence de la région se mettent à réagir. Une voix est entendue, une seule phrase :",
            { quote: "Vous êtes allés trop loin." },
            "Le phénomène est attribué à une ancienne divinité. Le nom Oxiri apparaît pour la première fois dans les archives humaines.",
        ] },
    { id: 'artefacts', numeral: 'V', date: '– 7 500 à – 4 500', title: "Les Premières Armes Oxiriennes", tags: ['oxiri', 'mystere'], body: [
            "Les humains commencent à rechercher l'origine de l'énergie d'Oxiri. Ils découvrent qu'il est possible de mélanger Essence humaine et Essence d'Oxiri.",
            "Cette découverte donne naissance aux premiers Artefacts Oxiriens. Ce ne sont pas de simples armes : ils semblent réagir à l'âme de leur utilisateur, deviennent plus puissants lorsqu'ils sont utilisés, semblent parfois communiquer — et certains refusent même d'être maniés par certaines personnes.",
            "Durant cette période apparaissent progressivement les artefacts légendaires : le Jugement de l'Équinoxe, la Lamentation des Morts, le Serment de Helix, Souvenir du Passé, les Jumeaux d'Éden, Division Astrale. Leur véritable origine reste inconnue.",
        ] },
    { id: 'chute', numeral: 'VI', date: '– 1 000', title: "La Chute", tags: ['oxiri', 'combat'], body: [
            "C'est le début de l'histoire connue. Le ciel change. Les cristaux d'Essence deviennent noirs. Les océans commencent à se vider de leur énergie.",
            "Puis les premières créatures apparaissent. Les humains les appellent Entropy — des créatures qui ne semblent répondre à aucune logique biologique. Certaines ressemblent à des animaux, d'autres à des humains, d'autres encore semblent être des concepts ayant pris forme.",
            "Elles apparaissent partout. Et derrière elles... Oxiri.",
        ] },
    { id: 'mille-jours', numeral: 'VII', date: '– 1 000 à – 987', title: "La Guerre des Mille Jours", tags: ['combat', 'oxiri'], body: [
            "Les royaumes humains s'unissent, mais leurs armes ne suffisent pas. Les soldats touchés par l'Essence d'Oxiri commencent à changer : certains deviennent des créatures, d'autres perdent leurs émotions, d'autres encore deviennent des sortes de soldats sans volonté.",
            "L'humanité comprend alors quelque chose d'effrayant : Oxiri ne cherche pas à conquérir le monde. Il cherche à le remettre à zéro.",
            "Les humains refusent. Une phrase devient le symbole de leur résistance :",
            { quote: "Notre futur nous appartient." },
        ] },
    { id: 'miracle', numeral: 'VIII', date: '– 987', title: "Le Miracle de l'Aube", tags: ['mystere', 'oxiri'], body: [
            "Alors que l'humanité est au bord de l'extinction, Oxiri disparaît. Sans bataille finale, sans victoire, sans explication.",
            "Les Entropy cessent soudainement leur progression. Les survivants restent seuls au milieu d'un monde détruit. Les historiens parleront plus tard du Miracle de l'Aube.",
            "Mais aucune explication n'est jamais trouvée.",
        ] },
    { id: 'cicatrices', numeral: 'IX', date: '– 987 à – 400', title: "L'Âge des Cicatrices", tags: ['lore', 'social'], body: [
            "L'humanité tente de reconstruire. Des continents entiers sont inhabitables ; certaines régions restent contaminées par l'Essence d'Oxiri, où apparaissent des créatures mutantes. Les anciennes villes deviennent des ruines.",
            "Mais progressivement, l'humanité recommence à prospérer. Et surtout, elle commence à avoir peur — peur qu'Oxiri revienne.",
        ] },
    { id: 'progres', numeral: 'X', date: '– 400 à – 250', title: "L'Ère du Progrès", tags: ['lore', 'politique'], body: [
            "Les royaumes commencent à développer une technologie beaucoup plus avancée. L'exploitation de l'Essence devient industrielle : les grandes villes ressemblent désormais à des métropoles futuristes, des voitures à Essence circulent dans les rues, des armes à feu utilisent des cristaux d'Essence.",
            "Les humains commencent à penser qu'ils ont enfin dépassé leur passé. Mais certains scientifiques pensent autrement : ils cherchent un moyen de rendre l'humanité indépendante de la volonté des dieux.",
        ] },
    { id: 'naissance-halcyon', numeral: 'XI', date: '– 250', title: "La Naissance de Halcyon", tags: ['halcyon', 'politique'], body: [
            "Plusieurs scientifiques, ingénieurs, militaires et philosophes fondent une organisation : Halcyon. Sa philosophie est simple :",
            { quote: "Le futur ne doit plus jamais dépendre d'une puissance extérieure." },
            "Halcyon commence par créer des systèmes de défense, des armes anti-Entropy, des laboratoires, des technologies médicales, des réseaux énergétiques, et des armes capables de reproduire l'énergie Oxirienne.",
            "Halcyon devient rapidement indispensable. Puis, progressivement, elle devient plus puissante que les gouvernements.",
        ] },
    { id: 'deuxieme-eruption', numeral: 'XII', date: '– 250 → – 0', title: "La Deuxième Éruption", tags: ['combat', 'oxiri', 'halcyon'], body: [
            "Oxiri revient. Mais cette fois, l'humanité est prête. Les armes Oxiriennes sont retrouvées, les armées utilisent la technologie développée par Halcyon.",
            "Pendant plusieurs décennies, les humains réussissent à repousser les Entropy. Pour la première fois, l'humanité pense pouvoir gagner.",
            "Puis apparaît quelque chose que personne n'avait prévu.",
        ] },
    { id: 'premiere-entropy', numeral: 'XIII', date: '– 1', title: "La Première Entropy Supérieure", tags: ['mystere', 'combat', 'halcyon'], body: [
            "Une humaine liée à Halcyon absorbe une quantité inconnue d'Essence d'Oxiri. Elle ne devient pas une Entropy classique : elle devient quelque chose de nouveau, une créature capable de conserver son intelligence, ses souvenirs, sa volonté, ses émotions.",
            "Elle devient la première Entropy Supérieure. Son pouvoir dépasse tout ce que l'humanité connaît : elle détruit plusieurs armées à elle seule.",
            "Les artefacts Oxiriens sont utilisés simultanément contre elle. Des milliers de soldats meurent, des villes entières sont sacrifiées. Finalement... elle tombe.",
        ] },
    { id: 'voile', numeral: 'XIV', date: '– 0', title: "Le Voile", tags: ['mystere', 'oxiri'], body: [
            "Au moment de sa mort, une lumière gigantesque recouvre le monde. Pendant plusieurs jours, plus aucun dispositif lié à l'Essence ne fonctionne.",
            "Les Entropy disparaissent. Oxiri disparaît une seconde fois. La guerre est officiellement déclarée terminée.",
            "Mais les survivants découvrent quelque chose : le corps de l'Entropy a disparu.",
        ] },
    { id: 'hybridation', numeral: 'XV', date: '+ 1 à + 5', title: "Le Projet Hybridation", tags: ['halcyon', 'corruption'], body: [
            "Halcyon refuse d'attendre une troisième Éruption. Ses scientifiques commencent un projet secret : le Projet Hybridation, dont l'objectif est de créer un être capable d'utiliser l'énergie d'Oxiri sans perdre son humanité.",
            "Les premiers sujets sont des échecs. Ils deviennent des monstres. Ils sont éliminés. Les expériences continuent. Encore. Et encore.",
        ] },
    { id: 'a-00', numeral: 'XVI', date: '+ 5', title: "A-00, le premier hybride", tags: ['halcyon', 'avenement'], body: [
            "Le premier hybride viable naît : A-00. Pour la première fois, humanité et Essence d'Oxiri coexistent dans un même corps.",
            "A-00 conserve sa conscience, ses souvenirs, ses émotions, sa capacité à communiquer. Halcyon considère cela comme la plus grande avancée scientifique de l'histoire.",
            "Mais quelque chose est étrange : A-00 ne possède aucune haine envers les humains. Il semble même... les aimer.",
        ] },
    { id: 'age-hybrides', numeral: 'XVII', date: '+ 5 à + 15', title: "L'Âge des Hybrides", tags: ['social', 'halcyon'], body: [
            "Le projet est rendu public. De nouveaux hybrides sont créés : soldats, chercheurs, explorateurs, médecins, gardiens, citoyens.",
            "Mais la société se divise. Certains humains pensent : « Les hybrides sont notre avenir. » D'autres : « Ce sont des monstres fabriqués en laboratoire. »",
            "Une troisième catégorie commence à émerger : « Peut-être sommes-nous tous des monstres fabriqués par quelque chose. »",
        ] },
    { id: 'eidolon', numeral: 'XVIII', date: '+ 15', title: "La Naissance d'une Nouvelle Religion", tags: ['mystere', 'corruption'], body: [
            "Une organisation mystérieuse commence à apparaître. Ses membres rejettent Halcyon et affirment que l'humanité n'a jamais compris Oxiri.",
            "Ils récupèrent d'anciens textes, étudient les Entropy, recherchent les anciennes civilisations. Leur conclusion est radicale : Oxiri n'est pas venu détruire l'humanité — il serait venu empêcher quelque chose de pire.",
            "Cette organisation devient connue sous le nom d'Eidolon.",
        ] },
    { id: 'ere-moderne', numeral: 'XIX', date: '+ 15', title: "L'Ère Moderne", tags: ['social', 'lore'], body: [
            "Le monde ressemble désormais à une civilisation moderne, mélangeant technologie de pointe et architecture futuriste. Les humains utilisent quotidiennement l'Essence, et les hybrides vivent parmi eux.",
            "Halcyon contrôle une grande partie des infrastructures mondiales. Mais des zones restent contaminées par l'ancienne Éruption — et les Entropy recommencent à apparaître. Faiblement. Puis de plus en plus.",
        ] },
    { id: 'retour-oxiri', numeral: 'XX', date: '+ 18', title: "Le Retour d'Oxiri", tags: ['mystere', 'oxiri', 'avenement'], body: [
            "Des anomalies énergétiques sont détectées partout. Les anciens artefacts se réveillent. Des personnes commencent à faire les mêmes rêves.",
            "Un symbole apparaît dans plusieurs régions du monde. Une phrase est retrouvée sur plusieurs ruines :",
            { quote: "Le cycle recommence." },
            "Halcyon déclare l'état d'urgence. Eidolon disparaît dans la clandestinité. Les hybrides sont mobilisés.",
        ] },
    { id: 'aube-fin', numeral: 'XXI', date: '+ 20 — Début du jeu', title: "L'Aube de la Fin", tags: ['avenement', 'mystere'], body: [
            "Le joueur commence son histoire dans une grande cité contrôlée par Halcyon : une ville moderne, des néons, des trains à Essence, des gratte-ciels, des académies, des temples, des laboratoires, des humains, des hybrides. Tout semble fonctionner normalement.",
            "Puis une Entropy apparaît au centre de la ville. Mais quelque chose est différent : elle ne massacre personne. Elle regarde simplement le ciel, et elle dit :",
            { quote: "Pourquoi continuez-vous à vivre dans un monde qui vous demande de mourir ?" },
            "Puis elle disparaît.",
        ] },
];
function toRoman(num) {
    const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let res = '';
    for (const [val, sym] of map) {
        while (num >= val) { res += sym; num -= val; }
    }
    return res;
}
function parseChronoDateValue(date) {
    const normalized = (date || '').replace(/[–−]/g, '-');
    const match = normalized.match(/([+-])?\s*(\d[\d\s]*\d|\d)/);
    if (!match) return -Infinity;
    const sign = match[1] === '-' ? -1 : 1;
    const num = parseInt(match[2].replace(/\s+/g, ''), 10);
    return isNaN(num) ? -Infinity : sign * num;
}
function getAllChronoEvents() {
    const deletedIds = new Set(customChronoCache.filter(c => c.deleted).map(c => c.id));
    const overrides = customChronoCache.filter(c => !c.deleted);
    const overrideIds = new Set(overrides.map(c => c.id));
    const baseEvents = CHRONO_EVENTS
        .filter(ev => !overrideIds.has(ev.id) && !deletedIds.has(ev.id))
        .map(ev => ({ ...ev }));
    const custom = overrides.map(c => ({
        id: c.id, numeral: '', date: c.date, title: c.title, tags: c.tags, body: c.body,
    }));
    const merged = [...baseEvents, ...custom];
    merged.sort((a, b) => parseChronoDateValue(a.date) - parseChronoDateValue(b.date));
    merged.forEach((ev, i) => { ev.numeral = toRoman(i + 1); });
    return merged;
}
function chronoTagHtml(key) {
    const t = CHRONO_TAGS[key];
    if (!t)
        return '';
    return `<button type="button" class="chrono-tag${t.filled ? ' chrono-tag-filled' : ''}" style="--tagclr:${t.color}" onclick="showChronoTagInfo('${key}', event)">${esc(t.label)}<span class="chrono-tag-i">i</span></button>`;
}
function chronoBodyHtml(body) {
    const out = [];
    let list = [];
    const flushList = () => {
        if (list.length) {
            out.push(`<ul class="dossier-list-block">${list.map(li => `<li>${applyInlineFormatting(esc(li))}</li>`).join('')}</ul>`);
            list = [];
        }
    };
    for (const p of body) {
        if (typeof p !== 'string') {
            flushList();
            out.push(`<p class="chrono-quote">« ${applyInlineFormatting(esc(p.quote))} »</p>`);
            continue;
        }
        const locked = tryRenderLockedBlock(p);
        if (locked !== null) { flushList(); out.push(locked); continue; }
        const line = p.trim();
        if (line.startsWith('#')) {
            flushList();
            out.push(`<h3>${esc(line.replace(/^#+\s*/, ''))}</h3>`);
        } else if (line.startsWith('- ') || line.startsWith('* ')) {
            list.push(line.slice(2).trim());
        } else {
            flushList();
            out.push(`<p>${applyInlineFormatting(esc(line))}</p>`);
        }
    }
    flushList();
    return out.join('');
}
// Page « Chronologie » : même habillage HUD que les autres pages (bandeau, plaque « Archives », panneaux pleins, fond animé),
// en teinte ambre avec un cadran d'horloge qui tourne et une règle graduée en arrière-plan. La frise est un axe gradué central,
// avec des nœuds en losange et des fiches pleines de part et d'autre.
function renderChronologie() {
  const loggedIn = isLoggedIn();
  const ap = apOf('chronologie');
  const evs = getAllChronoEvents();
  const tagKeys = Object.keys(CHRONO_TAGS);
  const legend = tagKeys.map(chronoTagHtml).join('');
  const rows = evs.map((ev, i) => {
    const side = i % 2 === 0 ? 'tl-l' : 'tl-r';
    const actions = loggedIn ? `
        <div class="tl-actions">
          <span class="btn btn-ghost" onclick="editChronoEvent('${ev.id}')">Modifier</span>
          <span class="btn btn-ghost" onclick="if(confirm('Supprimer définitivement cet événement de la chronologie ?')){ deleteChronoEvent('${ev.id}'); }">Supprimer</span>
        </div>` : '';
    return `
    <div class="tl-row ${side} cv-rv">
      <div class="tl-node"><i></i></div>
      <article class="tl-card">
        <div class="tl-head">
          <span class="tl-num">${esc(ev.numeral)}</span>
          <span class="tl-date">${esc(ev.date)}</span>
          <span class="tl-code">EV-${String(i + 1).padStart(3, '0')}</span>
        </div>
        <div class="chrono-tags">${ev.tags.map(chronoTagHtml).join('')}</div>
        <h3 class="tl-title">${esc(ev.title)}</h3>
        <div class="tl-body" id="chronoBody-${ev.id}">${chronoBodyHtml(ev.body)}</div>
        <button type="button" class="tl-toggle" onclick="toggleChronoCard(this)">Ouvrir le dossier ›</button>
        ${actions}
      </article>
    </div>`;
  }).join('');

  const facts = [
    ['Événements', String(evs.length)],
    ['Début des archives', evs.length ? evs[0].date : '—'],
    ['Dernière entrée', evs.length ? evs[evs.length - 1].date : '—'],
    ['Thèmes', String(tagKeys.length)],
  ];
  const actions = `<button type="button" class="city-btn" onclick="scrollToCity('tl-frise')">La frise ↓</button>
    <button type="button" class="city-btn" onclick="scrollToCity('city-ville')">Légende ↓</button>
    ${loggedIn ? `<button type="button" class="city-btn" onclick="openPageAppearance('chronologie')">Modifier</button>` : ''}
    ${loggedIn ? `<button type="button" class="city-btn" onclick="navigate('ecriture'); setTimeout(()=>document.getElementById('chronoWriteForm')?.scrollIntoView({behavior:'smooth', block:'start'}), 60);">+ Ajouter un événement</button>` : ''}`;
  const hero = cityHeroHtml({
    kicker: ap.kicker, title: ap.title, tagline: ap.tagline,
    facts, img: ap.img, tape: '', plaque: 'Archives', actions, music: '',
  });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Légende', g: 'i' }, { id: 'tl-frise', t: 'La frise', g: 'II' }];
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Chronologie</div>
    <div class="city med sq sq-chrono" style="--acc:${ap.accent}">
      ${sqBgHtml(ap.motif, 'chrono', ap.img)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Repères', 'LA <em>LÉGENDE</em>', 'Clique sur un thème pour lire sa définition.')}
        <div class="tl-intro">
          ${pnl('Thèmes', tagKeys.length + ' repères', `<div class="chrono-legend">${legend}</div>`)}
          <figure class="tl-epi cv-rv">
            <span class="tl-epi-q">«</span>
            <blockquote>L'histoire n'est jamais écrite par ceux qui l'ont vécue. Elle est écrite par ceux qui ont survécu.</blockquote>
            <figcaption>Fragment retrouvé dans les ruines de l'ancienne capitale</figcaption>
          </figure>
        </div>
      </section>
      <section class="city-sec" id="tl-frise">
        ${secHead('II', 'Archives', 'LA <em>FRISE</em>', evs.length ? evs.length + ' événement' + (evs.length > 1 ? 's' : '') + ' consigné' + (evs.length > 1 ? 's' : '') + ', du plus ancien au plus récent.' : '')}
        <div class="tl">
          <div class="tl-cap tl-cap-top"><span>◆ Début des archives</span></div>
          <div class="tl-line"></div>
          ${rows || '<p class="tl-empty">Aucun événement consigné pour le moment.</p>'}
          <div class="tl-cap tl-cap-end"><span>Fin des archives · à suivre ◆</span></div>
        </div>
      </section>
    </div>
    <div class="chrono-tag-popover" id="chronoTagPopover"></div>
  `;
}

function toggleChronoCard(btn) {
  const card = btn.closest('.tl-card');
  if(!card) return;
  const body = card.querySelector('.tl-body');
  if(!body) return;
  const expanded = card.classList.toggle('expanded');
  if(expanded){
    body.style.maxHeight = body.scrollHeight + 'px';
    btn.textContent = 'Refermer ‹';
  } else {
    body.style.maxHeight = '0px';
    btn.textContent = 'Ouvrir le dossier ›';
  }
}

function showChronoTagInfo(key, ev) {
    ev.stopPropagation();
    const t = CHRONO_TAGS[key];
    const pop = document.getElementById('chronoTagPopover');
    if (!t || !pop)
        return;
    const btn = ev.currentTarget;
    const wasOpenForThis = pop.classList.contains('open') && pop.dataset.key === key;
    if (wasOpenForThis) {
        pop.classList.remove('open');
        return;
    }
    pop.style.setProperty('--tagclr', t.color);
    pop.dataset.key = key;
    pop.innerHTML = `<div class="chrono-pop-label">${esc(t.label)}</div><div class="chrono-pop-desc">${esc(t.desc)}</div>`;
    const rect = btn.getBoundingClientRect();
    const popWidth = 260;
    let left = rect.left + rect.width / 2 - popWidth / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popWidth - 12));
    pop.style.left = left + 'px';
    pop.style.top = (rect.bottom + window.scrollY + 8) + 'px';
    pop.classList.add('open');
}
document.addEventListener('click', (ev) => {
    const pop = document.getElementById('chronoTagPopover');
    if (!pop || !pop.classList.contains('open'))
        return;
    if (!pop.contains(ev.target)) {
        pop.classList.remove('open');
    }
});
function playChronoBoot() {
    const content = document.getElementById('content');
    if (!content) return;
    const lines = [
        { text: 'ACCÈS AUX ARCHIVES TEMPORELLES…' },
        { text: 'SYNCHRONISATION DES ÉVÉNEMENTS…' },
        { text: 'RECONSTITUTION DE LA FRISE CHRONOLOGIQUE…' },
        { text: 'CHARGEMENT TERMINÉ' },
    ];
    content.innerHTML = `
    <div class="chrono-boot" id="chronoBootPanel">
      <div class="chrono-boot-title">◆ ARCHIVES DU MONDE — OXIRI ◆</div>
      <div class="chrono-boot-log" id="chronoBootLog"></div>
      <div class="chrono-boot-bar"><div class="chrono-boot-bar-fill" id="chronoBootFill"></div></div>
      <div class="chrono-boot-pct" id="chronoBootPct">0%</div>
    </div>
  `;
    const logEl = document.getElementById('chronoBootLog');
    const fillEl = document.getElementById('chronoBootFill');
    const pctEl = document.getElementById('chronoBootPct');
    let i = 0;
    function step() {
        if (document.getElementById('chronoBootLog') !== logEl) return;
        if (i < lines.length) {
            const row = document.createElement('div');
            row.className = 'chrono-boot-line';
            row.textContent = '> ' + lines[i].text;
            logEl.appendChild(row);
            i++;
            const pct = Math.round((i / lines.length) * 100);
            fillEl.style.width = pct + '%';
            pctEl.textContent = pct + '%';
            setTimeout(step, 240 + Math.random() * 150);
        } else {
            setTimeout(() => {
                if (document.getElementById('chronoBootLog') !== logEl) return;
                const c = document.getElementById('content');
                if (c) { c.innerHTML = renderChronologie(); c.scrollTop = 0; }
                initCityPage(true);
            }, 380);
        }
    }
    step();
}
/* ---------------- MISSION EN COURS — tableau de bord tactique ---------------- */
const MISSION_POINT_META = {
    'hauteterres': { label: 'Hauteterres', x: 640, y: 230, glow: '196,201,209', status: 'ANOMALIE', category: 'actif', desc: "Pic d'activité énergétique détecté près des ruines de la citadelle." },
    'marais-bas': { label: 'Marais Bas', x: 930, y: 520, glow: '138,149,166', status: 'SIGNAL FAIBLE', category: 'actif', desc: "Traces d'Essence résiduelle relevées dans les zones inondées." },
    'foret-des-cendres': { label: 'Forêt des Cendres', x: 520, y: 520, glow: '196,110,64', status: 'SURVEILLANCE', category: 'actif', desc: "Une clairière continue de brûler sans s'éteindre. Cause inconnue." },
    'cote-ecarlate': { label: 'Côte Écarlate', x: 1020, y: 250, glow: '178,90,82', status: 'INTERVENTION', category: 'actif', desc: "Unité de la Direction Aurore déployée pour cartographier le littoral." },
};
function getMissionPoints() {
    const pts = Object.entries(MISSION_POINT_META).map(([id, m]) => ({ id, ...m }));
    pts.push({ id: 'secteur-inconnu', label: 'Secteur Inconnu', x: 800, y: 420, status: 'CLASSIFIÉ', category: 'classifie', desc: "Coordonnées verrouillées. Accès réservé aux hauts gradés Halcyon." });
    return pts;
}
function mcPct(v, total) { return (v / total * 100).toFixed(2); }
const MC_LOG_POOL = [
    "SIGNAL DÉTECTÉ — SECTEUR 4",
    "SYNCHRONISATION DES CAPTEURS…",
    "FLUCTUATION D'ESSENCE ENREGISTRÉE",
    "UNITÉ DE TERRAIN EN POSITION",
    "ANALYSE SPECTRALE EN COURS…",
    "AUCUNE ANOMALIE — SECTEUR 2",
    "RECALIBRAGE AUTOMATIQUE TERMINÉ",
    "TRANSMISSION HALCYON REÇUE",
    "NIVEAU DE RISQUE STABLE",
    "PERTE DE SIGNAL TEMPORAIRE — SECTEUR 7",
];
let mcClockTimer = null;
let mcTelemetryTimer = null;
let mcLogTimer = null;
let mcLogPaused = false;
function mcGaugeSvg() {
    return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.2">
    <circle cx="20" cy="20" r="16"/>
    <circle cx="20" cy="20" r="10" stroke-dasharray="2 3"/>
    <line class="mc-gauge-needle" x1="20" y1="20" x2="20" y2="6"/>
    <circle cx="20" cy="20" r="1.6" fill="currentColor" stroke="none"/>
  </svg>`;
}
function mcWireframeSvg() {
    return `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="0.8">
    <polygon points="50,8 90,80 10,80"/>
    <polygon points="50,8 50,80 10,80"/>
    <polygon points="50,8 50,80 90,80"/>
    <line x1="50" y1="8" x2="50" y2="80"/>
    <line x1="10" y1="80" x2="90" y2="80"/>
    <circle cx="50" cy="8" r="2" fill="currentColor" stroke="none"/>
  </svg>`;
}
function mcStatusGrid(n) {
    let cells = '';
    for (let i = 0; i < n; i++) {
        cells += `<span class="mc-status-cell${Math.random() < 0.35 ? ' on' : ''}"></span>`;
    }
    return `<div class="mc-status-grid">${cells}</div>`;
}
function renderMission() {
    const points = getMissionPoints();
    const blips = points.map(p => {
        const left = mcPct(p.x, WORLD_W);
        const top = mcPct(p.y, WORLD_H);
        return `<button type="button" class="mc-blip" data-category="${p.category}" style="left:${left}%; top:${top}%;" onclick="showMissionPointInfo('${p.id}', event)">
      <span class="mc-blip-dot"></span>
      <span class="mc-blip-label">${esc(p.label)}</span>
    </button>`;
    }).join('');
    const terrainBlobs = Object.values(MISSION_POINT_META).map(z => {
        const left = mcPct(z.x, WORLD_W);
        const top = mcPct(z.y, WORLD_H);
        return `<div class="mc-terrain-blob" style="left:${left}%; top:${top}%; --tclr:${z.glow};"></div>`;
    }).join('');
    const routePoints = points.filter(p => p.category === 'actif')
        .map(p => `${mcPct(p.x, WORLD_W)},${mcPct(p.y, WORLD_H)}`).join(' ');
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Mission en cours</div>
    <div class="mission-page" data-alert="green">
      <div class="mc-topbar">
        <div class="mc-topbar-left">
          ${[0, 1, 2, 3].map(() => `<div class="mc-gauge">${mcGaugeSvg()}</div>`).join('')}
        </div>
        <div class="mc-clock">
          <div class="mc-clock-label">Scanner Chrono-temporel</div>
          <div class="mc-clock-value">
            <span class="mc-clock-seg" id="mcSeg0">00</span>/<span class="mc-clock-seg" id="mcSeg1">00</span>/<span class="mc-clock-seg" id="mcSeg2">00</span>/<span class="mc-clock-seg" id="mcSeg3">00</span>
          </div>
        </div>
        <div class="mc-topbar-right">
          ${mcStatusGrid(16)}
        </div>
      </div>

      <div class="mc-toolbar">
        <div class="mc-toolbar-group">
          <span class="mc-toolbar-label">Niveau d'alerte</span>
          <button type="button" class="mc-alert-btn alert-green active" onclick="setMissionAlert('green', this)">VERT</button>
          <button type="button" class="mc-alert-btn alert-yellow" onclick="setMissionAlert('yellow', this)">JAUNE</button>
          <button type="button" class="mc-alert-btn alert-red" onclick="setMissionAlert('red', this)">ROUGE</button>
        </div>
        <div class="mc-toolbar-group">
          <span class="mc-toolbar-label">Affichage</span>
          <button type="button" class="mc-filter-btn active" onclick="filterMissionPoints('all', this)">TOUS</button>
          <button type="button" class="mc-filter-btn" onclick="filterMissionPoints('actif', this)">ACTIFS</button>
          <button type="button" class="mc-filter-btn" onclick="filterMissionPoints('classifie', this)">CLASSIFIÉ</button>
        </div>
        <div class="mc-toolbar-group">
          <span class="mc-toolbar-label">Radar</span>
          <button type="button" class="mc-icon-btn" onclick="zoomMissionRadar(1)" title="Zoom avant">+</button>
          <button type="button" class="mc-icon-btn" onclick="zoomMissionRadar(-1)" title="Zoom arrière">–</button>
          <button type="button" class="mc-icon-btn" onclick="recalibrateMission()" title="Recalibrer">⟳</button>
        </div>
      </div>

      <div class="mc-main-row">
        <div class="mc-panel mc-panel-side">
          <div class="mc-panel-title">Capteurs</div>
          <div class="mc-side-list">
            ${['ESSENCE', 'SISMIQUE', 'THERMIQUE', 'OXIRI', 'PRESSION', 'RADIATION'].map(k => `
              <div class="mc-side-row">
                <span class="mc-side-k">${k}</span>
                <div class="mc-side-bar"><div class="mc-side-bar-fill" style="width:${20 + Math.round(Math.random() * 70)}%"></div></div>
              </div>`).join('')}
          </div>
        </div>

        <div class="mc-panel mc-radar-panel">
          <div class="mc-radar-label">Simulation<span class="mc-radar-sub">Vue satellite — ${esc(CONTINENT_NAME)}</span></div>
          <div class="mc-radar-stage" id="mcRadarStage" data-zoom="1">
            <div class="mc-radar-grid"></div>
            <svg class="mc-continent-shape" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M30,25 C40,15 55,12 68,18 C82,22 90,30 88,42 C92,52 85,62 75,68 C68,78 55,80 45,75 C32,72 22,60 20,48 C18,38 22,30 30,25 Z"/>
            </svg>
            <div class="mc-map-terrain">${terrainBlobs}</div>
            <svg class="mc-map-routes" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline class="mc-route-line" points="${routePoints}"/>
            </svg>
            <div class="mc-map-scanline"></div>
            <div class="mc-map-hq" style="left:60%; top:50%;" title="Poste de commandement"><span class="mc-map-hq-label">QG</span></div>
            <div class="mc-graticule">
              <span class="mc-grat mc-grat-tl">61°N 12°O</span>
              <span class="mc-grat mc-grat-tr">61°N 44°E</span>
              <span class="mc-grat mc-grat-bl">08°N 12°O</span>
              <span class="mc-grat mc-grat-br">08°N 44°E</span>
            </div>
            ${blips}
          </div>
          <div class="mc-readouts">
            <div class="mc-readout"><span class="mc-readout-num" id="mcNum1" data-decimals="0">3193</span><span class="mc-readout-unit">KM</span></div>
            <div class="mc-readout"><span class="mc-readout-num" id="mcNum2" data-decimals="1">42.7</span><span class="mc-readout-unit">STB</span></div>
            <div class="mc-readout mc-readout-accent"><span class="mc-readout-num" id="mcNum3" data-decimals="2">23.97</span><span class="mc-readout-unit">STB</span></div>
            <div class="mc-readout"><span class="mc-readout-num" id="mcNum4" data-decimals="0">380</span><span class="mc-readout-unit">STB</span></div>
            <div class="mc-readout"><span class="mc-readout-label">RATIO</span><span class="mc-readout-num" id="mcNum5" data-decimals="2">2.35</span></div>
          </div>
        </div>

        <div class="mc-panel mc-panel-side">
          <div class="mc-panel-title">Structure</div>
          <div class="mc-wireframe">${mcWireframeSvg()}</div>
          <div class="mc-side-row">
            <span class="mc-side-k">INTÉGRITÉ</span>
            <div class="mc-side-bar"><div class="mc-side-bar-fill" id="mcIntegrityBar" style="width:94%"></div></div>
          </div>
          ${mcStatusGrid(9)}
          <button type="button" class="mc-btn-recalibrate" onclick="runMissionDiagnostic()">Lancer diagnostic</button>
        </div>
      </div>

      <div class="mc-bottom">
        <div class="mc-control-title">Mode de contrôle</div>
        <div class="mc-control-grid">
          ${[0, 1, 2].map(i => `
            <div class="mc-control-panel">
              <svg class="mc-graph" viewBox="0 0 120 40" preserveAspectRatio="none">
                <polyline points="${mcGraphPoints()}" fill="none" stroke="currentColor" stroke-width="1.4"/>
              </svg>
              <div class="mc-control-rows">
                ${['GAIN', 'SEUIL', 'FLUX'].map(k => `
                  <div class="mc-control-row">
                    <span>${k}</span>
                    <span class="mc-toggle ${Math.random() < 0.5 ? 'on' : ''}" onclick="this.classList.toggle('on')"></span>
                  </div>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="mc-log-panel">
        <div class="mc-log-head">
          <span>Journal d'activité</span>
          <button type="button" class="mc-log-toggle" id="mcLogToggle" onclick="toggleMissionLog(this)">Pause</button>
        </div>
        <div class="mc-log-feed" id="mcLogFeed"></div>
      </div>

      <div class="mc-corner mc-corner-left">
        <div class="mc-mini-radar"></div>
        <div class="mc-corner-coord">4309</div>
      </div>
      <div class="mc-corner mc-corner-right">
        <div class="mc-mini-radar"></div>
        <div class="mc-corner-coord">1322</div>
      </div>
    </div>
    <div class="mc-popover" id="missionPointPopover"></div>
  `;
}
function mcGraphPoints() {
    let pts = [];
    let y = 20;
    for (let x = 0; x <= 120; x += 12) {
        y += (Math.random() - 0.5) * 16;
        y = Math.max(4, Math.min(36, y));
        pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(' ');
}
function showMissionPointInfo(id, ev) {
    ev.stopPropagation();
    const p = getMissionPoints().find(x => x.id === id);
    const pop = document.getElementById('missionPointPopover');
    if (!p || !pop) return;
    const wasOpenForThis = pop.classList.contains('open') && pop.dataset.id === id;
    if (wasOpenForThis) { pop.classList.remove('open'); return; }
    pop.dataset.id = id;
    pop.innerHTML = `<div class="mc-pop-label">${esc(p.label)} <span class="mc-pop-status">${esc(p.status)}</span></div><div class="mc-pop-desc">${esc(p.desc)}</div>`;
    const btn = ev.currentTarget;
    const rect = btn.getBoundingClientRect();
    const popWidth = 240;
    let left = rect.left + rect.width / 2 - popWidth / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popWidth - 12));
    pop.style.left = left + 'px';
    pop.style.top = (rect.bottom + window.scrollY + 10) + 'px';
    pop.classList.add('open');
}
document.addEventListener('click', (ev) => {
    const pop = document.getElementById('missionPointPopover');
    if (!pop || !pop.classList.contains('open')) return;
    if (!pop.contains(ev.target)) {
        pop.classList.remove('open');
    }
});
function setMissionAlert(level, btn) {
    const page = document.querySelector('.mission-page');
    if (page) page.setAttribute('data-alert', level);
    document.querySelectorAll('.mc-alert-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}
function filterMissionPoints(cat, btn) {
    document.querySelectorAll('.mc-blip').forEach(el => {
        el.style.display = (cat === 'all' || el.dataset.category === cat) ? '' : 'none';
    });
    document.querySelectorAll('.mc-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}
function zoomMissionRadar(dir) {
    const stage = document.getElementById('mcRadarStage');
    if (!stage) return;
    const current = parseFloat(stage.dataset.zoom || '1');
    const next = Math.max(0.8, Math.min(1.5, current + dir * 0.15));
    stage.dataset.zoom = String(next);
    stage.style.transform = `scale(${next})`;
}
function recalibrateMission() {
    document.querySelectorAll('.mc-side-bar-fill').forEach(el => {
        if (el.id !== 'mcIntegrityBar') el.style.width = (20 + Math.round(Math.random() * 70)) + '%';
    });
    document.querySelectorAll('.mc-status-cell').forEach(el => {
        el.classList.toggle('on', Math.random() < 0.35);
    });
    const integrity = document.getElementById('mcIntegrityBar');
    if (integrity) integrity.style.width = (85 + Math.round(Math.random() * 14)) + '%';
    const panel = document.querySelector('.mission-page');
    if (panel) {
        panel.classList.remove('mc-flash');
        void panel.offsetWidth;
        panel.classList.add('mc-flash');
    }
}
function appendMissionLog(msg) {
    const feed = document.getElementById('mcLogFeed');
    if (!feed) return;
    const row = document.createElement('div');
    row.className = 'mc-log-line';
    const time = new Date().toISOString().slice(11, 19);
    row.textContent = `[${time}] ${msg}`;
    feed.appendChild(row);
    while (feed.children.length > 8) feed.removeChild(feed.firstChild);
    feed.scrollTop = feed.scrollHeight;
}
function pushMissionLog() {
    if (mcLogPaused) return;
    appendMissionLog(MC_LOG_POOL[Math.floor(Math.random() * MC_LOG_POOL.length)]);
}
function runMissionDiagnostic() {
    recalibrateMission();
    appendMissionLog('DIAGNOSTIC MANUEL — TOUS SYSTÈMES NOMINAUX');
}
function toggleMissionLog(btn) {
    mcLogPaused = !mcLogPaused;
    btn.textContent = mcLogPaused ? 'Reprendre' : 'Pause';
}
function startMissionClock() {
    const segs = [0, 1, 2, 3].map(i => document.getElementById('mcSeg' + i));
    if (segs.some(s => !s)) return;
    mcClockTimer = window.setInterval(() => {
        segs.forEach(s => { if (s) s.textContent = String(Math.floor(Math.random() * 100)).padStart(2, '0'); });
    }, 110);
}
function startMissionLog() {
    appendMissionLog('INITIALISATION DU JOURNAL…');
    mcLogTimer = window.setInterval(pushMissionLog, 2200);
}
function startMissionTelemetry() {
    const ids = ['mcNum1', 'mcNum2', 'mcNum3', 'mcNum4', 'mcNum5'];
    mcTelemetryTimer = window.setInterval(() => {
        const id = ids[Math.floor(Math.random() * ids.length)];
        const el = document.getElementById(id);
        if (!el) return;
        const base = parseFloat(el.textContent || '0');
        if (isNaN(base)) return;
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const delta = (Math.random() - 0.5) * (base > 100 ? 6 : 0.6);
        const next = Math.max(0, base + delta);
        el.textContent = next.toFixed(decimals);
    }, 1100);
}
function stopMissionHud() {
    if (mcClockTimer) { window.clearInterval(mcClockTimer); mcClockTimer = null; }
    if (mcTelemetryTimer) { window.clearInterval(mcTelemetryTimer); mcTelemetryTimer = null; }
    if (mcLogTimer) { window.clearInterval(mcLogTimer); mcLogTimer = null; }
    mcLogPaused = false;
}
function initMissionHud() {
    stopMissionHud();
    startMissionClock();
    startMissionTelemetry();
    startMissionLog();
}
/* ---------------- ACTUALITÉS — flash d'infos façon écran TV ---------------- */
function ensureNewsTvDock() {
    let dock = document.getElementById('newsTvDock');
    if (!dock) {
        dock = document.createElement('div');
        dock.id = 'newsTvDock';
        dock.className = 'news-tv-dock';
        dock.innerHTML = `
      <div class="news-tv-bubble">News</div>
      <svg class="news-tv-icon" viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="4" y="10" width="56" height="34" rx="3"/>
        <line x1="20" y1="4" x2="28" y2="10"/>
        <line x1="44" y1="4" x2="36" y2="10"/>
        <circle cx="50" cy="18" r="1.5" fill="currentColor" stroke="none"/>
        <line x1="10" y1="36" x2="54" y2="36"/>
      </svg>
    `;
        dock.addEventListener('click', () => navigate('actualites'));
        document.body.appendChild(dock);
    }
    return dock;
}
function removeNewsTvDock() {
    const dock = document.getElementById('newsTvDock');
    if (dock) dock.remove();
}
function renderNewsPage() {
    const newest = ENTRIES.filter(e => e.cat === 'personnages').slice(-4).reverse();
    const cards = newest.map(e => `
    <div class="news-card" onclick="navigate('entry-${e.id}')">
      ${e.image ? `<img class="news-card-img" src="${encodeURI(e.image)}" alt="${esc(e.name)}" style="${e.imagePos ? `object-position:${e.imagePos}` : ''}">` : ''}
      <div class="news-card-body">
        <div class="news-card-tag">Nouvelle recrue</div>
        <h3>${esc(e.name)}</h3>
        <p>${esc(e.tagline)}</p>
      </div>
    </div>`).join('');
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Actualités</div>
    <div class="news-page">
      <div class="news-intro" id="newsIntro">
        <div class="news-static"></div>
        <div class="news-intro-title">LE HÉRAUT D'AELORIA</div>
      </div>
      <div class="news-content">
        <div class="news-header">
          <span class="news-live-tag">● EN DIRECT</span>
          <h1>Le Héraut d'Aeloria</h1>
          <p class="news-sub">Dernières arrivées recensées dans le codex</p>
        </div>
        <div class="news-grid">
          ${cards || `<div class="empty-state">Aucune nouvelle recrue pour l'instant.</div>`}
        </div>
      </div>
    </div>
  `;
}
function initNewsIntro() {
    const intro = document.getElementById('newsIntro');
    if (!intro) return;
    requestAnimationFrame(() => { intro.classList.add('play'); });
    window.setTimeout(() => { intro.classList.add('done'); }, 1900);
}
/* ---------------- HALCYON — page de présentation de l'organisation ---------------- */
function orgTierNodeHtml(tier) {
    const isBase = HALCYON_HIERARCHY.some(t => t.id === tier.id);
    const hasOverride = halcyonTierDocsCache.some(d => d.id === tier.id);
    const editing = orgTierEditId === tier.id;
    if (editing) {
        return `
      <div class="org-chart-node">
        <div class="write-row"><label>Nom du palier</label><input id="otEditLabel-${tier.id}" type="text" value="${escAttr(tier.label)}"></div>
        <div class="write-row">
          <label>Description</label>
          <textarea id="otEditDesc-${tier.id}" rows="4">${esc(tier.desc.map(decodeBodyLineForEdit).join('\n\n'))}</textarea>
          <div class="write-hint">Mêmes règles que l'espace d'écriture : <code># </code> pour un titre, <code>- </code> pour une liste, <code>&gt; </code> pour une citation, <code>**mot**</code> pour du gras.</div>
        </div>
        <div class="write-error" id="otEditError-${tier.id}"></div>
        <div style="display:flex; gap:8px;">
          <span class="btn btn-primary btn-sm" onclick="saveOrgTier('${tier.id}')">Enregistrer</span>
          <span class="btn btn-ghost btn-sm" onclick="toggleOrgTierEditMode('${tier.id}')">Annuler</span>
        </div>
      </div>`;
    }
    const customMembers = halcyonTierMembersCache.filter(m => m.groupId === tier.id);
    const hasAny = tier.memberIds.length || customMembers.length;
    const candidates = halcyonEditMode ? allCharacterEntries().filter(e => !tier.memberIds.includes(e.id) && !customMembers.some(m => m.entryId === e.id)) : [];
    return `
    <div class="org-chart-node">
      <div class="org-tier-label">${esc(tier.label)}</div>
      <div class="org-tier-desc">${renderRichBody(tier.desc)}</div>
      <div class="org-tier-members">
        ${hasAny
        ? [
            ...tier.memberIds.map(id => {
                const e = findEntry(id);
                return e ? `<span class="org-tier-chip" onclick="navigate('entry-${e.id}')">${esc(e.name)}${halcyonEditMode ? ` <span class="org-tier-chip-remove" onclick="event.stopPropagation(); removeOrgTierBaseMember('${tier.id}', '${id}')">✕</span>` : ''}</span>` : '';
            }),
            ...customMembers.map(m => {
                const e = findEntry(m.entryId);
                if (!e) return '';
                return `<span class="org-tier-chip" onclick="navigate('entry-${e.id}')">${esc(e.name)}${halcyonEditMode ? ` <span class="org-tier-chip-remove" onclick="event.stopPropagation(); deleteHalcyonTierMember('${m.id}')">✕</span>` : ''}</span>`;
            }),
        ].join('')
        : `<span class="org-tier-empty">Aucun personnage recensé pour l'instant.</span>`}
      </div>
      ${halcyonEditMode ? `
      <div class="halcyon-inline-add-row">
        <select id="htmSelect-${tier.id}">
          <option value="">— Ajouter un personnage —</option>
          ${candidates.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}
        </select>
        <span class="btn btn-ghost btn-sm" onclick="addHalcyonTierMember('${tier.id}')">+ Ajouter</span>
      </div>
      <div class="write-error" id="htmError-${tier.id}"></div>
      <div class="org-tier-actions">
        <span class="btn btn-ghost btn-sm" onclick="toggleOrgTierEditMode('${tier.id}')">✎ Modifier le texte</span>
        <span class="btn btn-ghost btn-sm" onclick="addOrgTier('${tier.id}')">+ Ajouter à côté</span>
        ${isBase
        ? (hasOverride ? `<span class="btn btn-ghost btn-sm" onclick="if(confirm('Réinitialiser ce palier au texte d\\'origine ?')){ deleteOrgTier('${tier.id}'); }">↺ Réinitialiser</span>` : '')
        : `<span class="btn btn-ghost btn-sm" onclick="if(confirm('Supprimer définitivement ce palier ?')){ deleteOrgTier('${tier.id}'); }">✕ Supprimer</span>`}
      </div>` : ''}
    </div>`;
}
function renderOrgTree() {
    const tiers = getAllHierarchyTiers();
    const rows = [];
    for (const t of tiers) {
        const lastRow = rows[rows.length - 1];
        if (lastRow && lastRow[0].position === t.position) lastRow.push(t);
        else rows.push([t]);
    }
    return `
    <div class="org-chart">
      ${rows.map((row, i) => `
        <div class="org-chart-row">${row.map(orgTierNodeHtml).join('')}</div>
        ${i < rows.length - 1 ? `<div class="org-chart-connector"><span class="org-chart-connector-line"></span><span class="org-chart-connector-chevron">⌄</span><span class="org-chart-connector-line"></span></div>` : ''}`).join('')}
    </div>
    ${halcyonEditMode ? `
    <div class="write-form halcyon-edit-panel" style="max-width:480px; margin-top:20px;">
      <div class="write-row"><label>Nom du nouveau palier</label><input id="otLabel" type="text" placeholder="Ex : Conseil des Anciens"></div>
      <div class="write-row">
        <label>Description</label>
        <textarea id="otDesc" rows="3" placeholder="Description du palier…"></textarea>
        <div class="write-hint">Mêmes règles que l'espace d'écriture : <code># </code> pour un titre, <code>- </code> pour une liste, <code>&gt; </code> pour une citation, <code>**mot**</code> pour du gras.</div>
      </div>
      <div class="write-error" id="otError"></div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <span class="btn btn-primary btn-sm" onclick="addOrgTier('top')">+ Tout en haut</span>
        <span class="btn btn-primary btn-sm" onclick="addOrgTier('bottom')">+ Tout en bas</span>
      </div>
      <div class="write-hint">Pour ajouter une branche à côté d'un palier précis, utilise le bouton « + Ajouter à côté » sur ce palier — il reprend le nom et la description remplis ci-dessus.</div>
    </div>` : ''}
  `;
}
function renderSquadRoster(squad) {
    const rosterId = squad.id;
    const customMembers = halcyonSquadMembersCache.filter(m => m.groupId === squad.id);
    const baseList = ENTRIES.filter(e => e.cat === 'personnages' && e.squad === squad.id);
    const seen = new Set(baseList.map(e => e.id));
    const customEntries = [];
    customMembers.forEach(link => {
        const e = findEntry(link.entryId);
        if (e && !seen.has(e.id)) { customEntries.push({ link, entry: e }); seen.add(e.id); }
    });
    const list = [...baseList, ...customEntries.map(c => c.entry)];
    rosterStates[rosterId] = { factionId: squad.id, list, selected: 0 };
    const editingThisSquad = squadDossierEditId === squad.id;
    const candidates = editingThisSquad ? allCharacterEntries().filter(e => !seen.has(e.id)) : [];
    return `
    <div class="roster-page no-rail">
      <div class="roster-main">
        <p class="roster-hint">🖱️ Molette pour parcourir · Survole pour un aperçu · Clique pour zoomer · Glisse pour retourner</p>
        <div class="roster-stage" id="rosterStage-${rosterId}">
          <span class="roster-frame-corner tl">✦</span>
          <span class="roster-frame-corner tr">✦</span>
          <span class="roster-frame-corner bl">✦</span>
          <span class="roster-frame-corner br">✦</span>
          <div class="roster-stage-cards" id="rosterStageCards-${rosterId}">
            ${list.length ? list.map((e, i) => rosterCard3dHtml(rosterId, e, i)).join('') : ''}
          </div>
          ${!list.length ? `<div class="roster-empty">Aucun membre recensé dans cet escadron pour l'instant.</div>` : ''}
        </div>
        <div class="roster-nav">
          <button class="roster-arrow prev" onclick="scrollRoster('${rosterId}', -1)"><span class="line"></span>◂</button>
          <button class="roster-arrow next" onclick="scrollRoster('${rosterId}', 1)">▸<span class="line"></span></button>
        </div>
        <div class="roster-bubble" id="rosterBubble-${rosterId}"></div>
      </div>
      ${editingThisSquad ? `
      <div class="halcyon-inline-add-row">
        <select id="hsmSelect-${squad.id}">
          <option value="">— Ajouter un personnage au carrousel —</option>
          ${candidates.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}
        </select>
        <span class="btn btn-ghost btn-sm" onclick="addHalcyonSquadMember('${squad.id}')">+ Ajouter</span>
      </div>
      <div class="write-error" id="hsmError-${squad.id}"></div>
      ${customEntries.length ? `<div class="halcyon-inline-list">${customEntries.map(c => `<span class="org-tier-chip">${esc(c.entry.name)} <span class="org-tier-chip-remove" onclick="deleteHalcyonSquadMember('${c.link.id}')">✕</span></span>`).join('')}</div>` : ''}` : ''}
    </div>`;
}
function renderSquadProjectEditForm(p) {
    const type = p.type || 'projet';
    return `
    <div class="write-form halcyon-edit-panel" style="max-width:480px;">
      <div class="write-row"><label>Titre</label><input id="spjEditTitle-${p.id}" type="text" value="${escAttr(p.title)}"></div>
      <div class="write-row"><label>Description</label><textarea id="spjEditDesc-${p.id}" rows="3">${esc(p.desc)}</textarea></div>
      <div class="write-row">
        <label>Type</label>
        <select id="spjEditType-${p.id}">
          <option value="projet" ${type==='projet' ? 'selected' : ''}>Projet</option>
          <option value="branche" ${type==='branche' ? 'selected' : ''}>Branche</option>
          <option value="mission" ${type==='mission' ? 'selected' : ''}>Mission</option>
        </select>
      </div>
      <div class="write-row"><label>Note annotée (optionnel, uniquement pour « Branche »)</label><textarea id="spjEditNote-${p.id}" rows="2">${esc(p.note||'')}</textarea></div>
      <div class="write-error" id="spjEditError-${p.id}"></div>
      <span class="btn btn-primary" onclick="saveSquadProject('${p.id}')">Enregistrer</span>
      <span class="btn btn-ghost" onclick="toggleSquadProjectEditMode('${p.id}')">Annuler</span>
    </div>`;
}
function renderProjectDocCard(p, squad, docCode, pCode, editing) {
    if (editing && squadProjectEditId === p.id) return renderSquadProjectEditForm(p);
    return `
    <div class="project-doc-card">
      ${editing ? `<span class="tech-project-card-remove" onclick="deleteSquadProject('${p.id}')">✕</span>` : ''}
      <div class="project-doc-watermark">DOCUMENT</div>
      <div class="project-doc-head">
        <div class="project-doc-photo">
          <div class="project-doc-photo-clip"></div>
          ${p.image ? `<img class="project-doc-photo-img" src="${p.image}" alt="">` : `<div class="project-doc-photo-icon">◈</div>`}
        </div>
        <div class="project-doc-meta">
          <span class="project-doc-num">N° ${pCode}</span>
          <div class="project-doc-title">${esc(p.title)}</div>
        </div>
      </div>
      ${editing ? `
      <div class="project-doc-image-edit">
        <input type="file" accept="image/*" id="spjImgEdit-${p.id}" style="display:none" onchange="handleSquadProjectImage('${p.id}', this)">
        <span class="btn btn-ghost btn-sm" onclick="document.getElementById('spjImgEdit-${p.id}').click()">🖼 Changer l'image</span>
        ${p.image ? `<span class="btn btn-ghost btn-sm" onclick="removeSquadProjectImage('${p.id}')">Retirer</span>` : ''}
        <span class="btn btn-ghost btn-sm" onclick="toggleSquadProjectEditMode('${p.id}')">✎ Modifier le texte</span>
      </div>` : ''}
      <div class="project-doc-fields">
        <div><b>Projet</b>${esc(p.title)}</div>
        <div><b>Département</b>${esc(squad.category || squad.name)}</div>
      </div>
      <div class="project-doc-section">
        <span class="project-doc-section-label">◆ Description</span>
        <span class="project-doc-barcode"></span>
      </div>
      <p class="project-doc-desc">${esc(p.desc)}</p>
      <div class="project-doc-footer">
        <span>Dossier Halcyon</span><span>DOC-${docCode}-${pCode}</span>
      </div>
    </div>`;
}
function renderBranchDossierCard(p, squad, docCode, pCode, editing) {
    if (editing && squadProjectEditId === p.id) return renderSquadProjectEditForm(p);
    return `
    <div class="branch-dossier-card">
      ${editing ? `<span class="tech-project-card-remove" onclick="deleteSquadProject('${p.id}')">✕</span>` : ''}
      <span class="branch-dossier-pin"></span>
      <div class="branch-dossier-header">
        <span>Dossier de branche</span><span class="branch-dossier-header-code">DOC-${docCode}-${pCode}</span>
      </div>
      <div class="branch-dossier-top">
        <div class="branch-dossier-idbox">
          <h3 class="branch-dossier-title">${esc(p.title)}</h3>
          <div class="branch-dossier-fields">
            <div class="branch-dossier-field"><b>Rattachée à</b> : ${esc(squad.name)}</div>
            <div class="branch-dossier-field"><b>Type</b> : Branche opérationnelle</div>
            <div class="branch-dossier-field"><b>Département</b> : ${esc(squad.category || squad.name)}</div>
          </div>
        </div>
        ${p.image ? `
        <div class="branch-dossier-photo">
          <span class="branch-dossier-tape tape-l"></span>
          <span class="branch-dossier-tape tape-r"></span>
          <img src="${p.image}" alt="">
        </div>` : `<div class="branch-dossier-photo branch-dossier-photo-empty">◈</div>`}
      </div>
      <span class="branch-dossier-section-bar">Attributions</span>
      <p class="branch-dossier-desc">${esc(p.desc)}</p>
      ${editing ? `
      <div class="project-doc-image-edit">
        <input type="file" accept="image/*" id="spjImgEdit-${p.id}" style="display:none" onchange="handleSquadProjectImage('${p.id}', this)">
        <span class="btn btn-ghost btn-sm" onclick="document.getElementById('spjImgEdit-${p.id}').click()">🖼 Changer l'image</span>
        ${p.image ? `<span class="btn btn-ghost btn-sm" onclick="removeSquadProjectImage('${p.id}')">Retirer</span>` : ''}
        <span class="btn btn-ghost btn-sm" onclick="toggleSquadProjectEditMode('${p.id}')">✎ Modifier le texte</span>
      </div>` : ''}
      ${p.note ? `
      <div class="branch-dossier-note">
        <span class="branch-dossier-note-clip">📎</span>
        <span class="branch-dossier-note-label">Note</span>
        <p class="branch-dossier-note-text">${esc(p.note)}</p>
      </div>` : ''}
    </div>`;
}
// Dossier complet d'un escadron ou d'un département : même habillage HUD que la page Hybrides (bandeau, plaque « Dossier »,
// panneaux pleins, fond animé), avec une couleur et un motif par thème : « ops » (escadron : radar), « law » (justice : balance)
// et « lab » (recherche : atome). Le texte du dossier, les projets et l'effectif restent éditables comme avant.
const SQ_ACCENTS = { ops: '#ff7a45', law: '#5aa9ff', lab: '#36e0b4', arm: '#35c6ff', chrono: '#e8b04a', org: '#a98bff', arc: '#e0524a' };

function sqThemeOf(s) {
  const t = ((s.category || '') + ' ' + s.name + ' ' + (s.tag || '')).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  if(/justice|ordre|police|tribunal/.test(t)) return 'law';
  if(/recherche|scientifique|developpement|laboratoire|science/.test(t)) return 'lab';
  return 'ops';
}

// Fond de page propre à chaque thème (motif géant très discret + réseau de points qui dérive).
function sqBgHtml(theme, seed, img) {
  let mark = '';
  if(theme === 'none'){
    mark = '';
  } else if(theme === 'chrono'){
    let ticks = '';
    for(let i = 0; i < 60; i++){
      const a = i * Math.PI / 30, l = i % 5 === 0 ? 18 : 8;
      ticks += `M${(200 + Math.cos(a) * 190).toFixed(1)} ${(200 + Math.sin(a) * 190).toFixed(1)}L${(200 + Math.cos(a) * (190 + l)).toFixed(1)} ${(200 + Math.sin(a) * (190 + l)).toFixed(1)}`;
    }
    mark = `<div class="sq-ruler"></div><div class="sq-sweep"></div><svg class="sq-mark sq-dial" viewBox="-30 -30 460 460" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="166" stroke-dasharray="3 9"/><circle cx="200" cy="200" r="104"/><path d="M200 200V66M200 200L292 248"/><circle cx="200" cy="200" r="8" fill="currentColor"/><path d="${ticks}"/></svg>`;
  } else if(theme === 'org'){
    mark = `<div class="sq-dots"></div><svg class="sq-mark sq-net" viewBox="0 0 400 340" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M200 78V120H70V154M200 120V154M200 120H330V154M70 186V230H30V274M70 230H110V274M200 186V274M330 186V230H290V274M330 230H370V274"/><circle class="n" cx="200" cy="60" r="18"/><circle cx="200" cy="60" r="6" fill="currentColor"/><circle class="n" cx="70" cy="170" r="16"/><circle class="n" cx="200" cy="170" r="16"/><circle class="n" cx="330" cy="170" r="16"/><circle class="n" cx="30" cy="290" r="11"/><circle class="n" cx="110" cy="290" r="11"/><circle class="n" cx="200" cy="290" r="11"/><circle class="n" cx="290" cy="290" r="11"/><circle class="n" cx="370" cy="290" r="11"/></svg>`;
  } else if(theme === 'arc'){
    mark = `<div class="sq-hex"></div><div class="sq-sweep"></div><svg class="sq-mark sq-omega" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="200" cy="200" r="186" stroke-dasharray="4 10"/><circle cx="200" cy="200" r="150"/><path d="M110 320H170C120 285 92 245 92 195A108 108 0 1 1 308 195C308 245 280 285 230 320H290"/></svg>`;
  } else if(theme === 'law'){
    mark = `<div class="sq-cols"></div><svg class="sq-mark" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M200 40V340M130 360H270M160 340H240M70 110H330"/><circle cx="200" cy="58" r="12"/><path d="M90 110L40 220M90 110L140 220M310 110L260 220M310 110L360 220"/><path d="M30 220H150Q140 270 90 270Q40 270 30 220ZM250 220H370Q360 270 310 270Q260 270 250 220Z"/></svg>`;
  } else if(theme === 'arm'){
    mark = `<div class="sq-hex"></div><svg class="sq-mark" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M40 110V40H110M290 40H360V110M360 290V360H290M110 360H40V290"/><circle cx="200" cy="200" r="120"/><circle cx="200" cy="200" r="70"/><circle cx="200" cy="200" r="6" fill="currentColor"/><path d="M200 60V130M200 270V340M60 200H130M270 200H340"/></svg>`;
  } else if(theme === 'lab'){
    mark = `<div class="sq-grid"></div><svg class="sq-mark" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><ellipse cx="200" cy="200" rx="185" ry="68"/><ellipse cx="200" cy="200" rx="185" ry="68" transform="rotate(60 200 200)"/><ellipse cx="200" cy="200" rx="185" ry="68" transform="rotate(120 200 200)"/><circle cx="200" cy="200" r="18" fill="currentColor"/><circle cx="385" cy="200" r="7" fill="currentColor"/><circle cx="385" cy="200" r="7" fill="currentColor" transform="rotate(60 200 200)"/><circle cx="15" cy="200" r="7" fill="currentColor" transform="rotate(120 200 200)"/></svg>`;
  } else {
    let ticks = '';
    for(let i = 0; i < 72; i++){
      const a = i * Math.PI / 36, l = i % 6 === 0 ? 16 : 8;
      ticks += `M${(200 + Math.cos(a) * 190).toFixed(1)} ${(200 + Math.sin(a) * 190).toFixed(1)}L${(200 + Math.cos(a) * (190 + l)).toFixed(1)} ${(200 + Math.sin(a) * (190 + l)).toFixed(1)}`;
    }
    mark = `<div class="sq-sweep"></div><svg class="sq-mark" viewBox="-20 -20 440 440" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="140"/><circle cx="200" cy="200" r="90"/><circle cx="200" cy="200" r="40"/><path d="M200 10V390M10 200H390"/><path d="${ticks}"/></svg>`;
  }
  const bgImg = img ? `<div class="sq-bgimg" style="background-image:url('${escAttr(img)}')"></div>` : '';
  return `<div class="city-bg med sq-bg sq-${theme}" aria-hidden="true">${bgImg}${mark}${hyPlexSvg('sq-' + seed)}</div>`;
}

// Formulaire d'édition du dossier (nom, résumé, tag, catégorie, images, musique, texte).
function sqEditPanelHtml(squad, id) {
  return `
    <div class="write-form halcyon-edit-panel" style="max-width:640px;">
      <div class="write-row"><label>Nom</label><input id="sqdName" type="text" value="${escAttr(squad.name)}"></div>
      <div class="write-row"><label>Résumé (carte de la liste)</label><textarea id="sqdDesc" rows="3">${esc(squad.desc)}</textarea></div>
      <div class="write-row"><label>Tag de la bannière</label><input id="sqdTag" type="text" value="${escAttr(squad.tag||'')}" placeholder="Ex : ORACLE — sinon le nom est utilisé"></div>
      <div class="write-row"><label>Catégorie</label><input id="sqdCategory" type="text" value="${escAttr(squad.category||'')}" placeholder="Ex : Escadron d'élite"></div>
      <div class="write-row">
        <label>Image de bannière (optionnel)</label>
        <div class="write-images-list" id="sqdImagePreview">${squadImagePreviewHtml('image')}</div>
        <input id="sqdImageFile" type="file" accept="image/*" onchange="handleSquadDossierImage(this,'image')">
      </div>
      <div class="write-row">
        <label>Logo / emblème (optionnel)</label>
        <div class="write-images-list" id="sqdLogoPreview">${squadImagePreviewHtml('logo')}</div>
        <input id="sqdLogoFile" type="file" accept="image/*" onchange="handleSquadDossierImage(this,'logo')">
      </div>
      <div class="write-row"><label>Musique de fond (URL)</label><input id="sqdMusic" type="url" value="${escAttr(squad.music||'')}" placeholder="Lien SoundCloud, fichier audio…"></div>
      <div class="write-row">
        <label>Texte du dossier (un paragraphe par bloc de lignes)</label>
        <textarea id="sqdBody" rows="8">${esc((squad.body && squad.body.length ? squad.body : [squad.desc]).join('\n\n'))}</textarea>
        <div class="write-hint">Mêmes règles que l'espace d'écriture : <code># </code> pour un titre, <code>- </code> pour une liste, <code>&gt; </code> pour une citation, <code>**mot**</code> pour du gras, <code>[code]texte]</code> pour une archive verrouillée.</div>
      </div>
      <div class="write-error" id="sqdError"></div>
      <span class="btn btn-primary" onclick="saveSquadDossier('${id}')">Enregistrer</span>
      <span class="btn btn-ghost" onclick="toggleSquadDossierEditMode('${id}')">Annuler</span>
    </div>`;
}

function renderSquadDossier(id) {
  const squads = getAllSquads();
  const idx = squads.findIndex(s => s.id === id);
  const squad = squads[idx];
  if(!squad) return renderNotFound();
  const docCode = String(idx + 1).padStart(3, '0');
  const editing = squadDossierEditId === id;
  const logged = isLoggedIn();
  const theme = sqThemeOf(squad);
  const projects = halcyonSquadProjectsCache.filter(p => p.groupId === id);
  const members = new Set();
  ENTRIES.forEach(e => { if(e.cat === 'personnages' && e.squad === id) members.add(e.id); });
  halcyonSquadMembersCache.forEach(m => { if(m.groupId === id && findEntry(m.entryId)) members.add(m.entryId); });
  const cat = squad.category || 'Escadron';
  const facts = [['Dossier', 'DOC-' + docCode], ['Catégorie', cat], ['Effectif', String(members.size)], ['Projets', String(projects.length)]];
  const actions = `<button type="button" class="city-btn" onclick="navigate('halcyon')">← Halcyon</button>
    <button type="button" class="city-btn" onclick="scrollToCity('sq-effectif')">Effectif ↓</button>
    ${logged && !editing ? `<button type="button" class="city-btn" onclick="toggleSquadDossierEditMode('${id}')">✎ Modifier</button>` : ''}`;
  const music = squad.music ? `<div class="ch-music"><div class="ch-music-h"><span>Ambiance</span></div>${musicBarHtml(squad.id, squad.music)}</div>` : '';
  const hero = cityHeroHtml({ kicker: 'Halcyon · ' + cat, title: squad.name, tagline: squad.desc, facts, img: squad.image || '', tape: '', plaque: 'Dossier', actions, music });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Présentation', g: 'i' }];
  if(projects.length || editing) rail.push({ id: 'sq-projets', t: 'Projets', g: 'P' });
  rail.push({ id: 'sq-effectif', t: 'Effectif', g: '◈' });
  const side = (squad.image ? `<figure class="sq-media cv-rv"><img src="${squad.image}" alt=""></figure>` : '') + (squad.logo ? `<figure class="sq-media sq-logo cv-rv"><img src="${squad.logo}" alt=""></figure>` : '');
  const intro = editing ? sqEditPanelHtml(squad, id) : `
        <div class="sq-intro">
          ${pnl('Présentation', 'DOC-' + docCode, `${squad.body && squad.body.length ? renderRichBody(squad.body) : `<p>${esc(squad.desc)}</p>`}<div class="sq-end">FIN DE LA PRÉSENTATION</div>`)}
          ${side ? `<aside class="sq-side">${side}</aside>` : ''}
        </div>
        <div class="med-meta cv-rv">
          <div class="med-cell"><small>Dossier</small><b>DOC-${docCode}</b></div>
          <div class="med-cell"><small>Catégorie</small><b>${esc(cat)}</b></div>
          <div class="med-cell"><small>Effectif</small><b>${members.size}</b></div>
          <div class="med-cell"><small>Projets</small><b>${projects.length}</b></div>
        </div>`;
  const noAnim = (h) => h.replace(' cv-rv', '');
  const projectsSec = (projects.length || editing) ? `
      <section class="sq-sec" id="sq-projets">
        ${noAnim(secHead('II', 'Projets', 'LES <em>PROJETS</em>'))}
        <div class="tech-project-grid">
          ${projects.map((p, i) => {
            const pCode = String(i + 1).padStart(3, '0');
            return p.type === 'branche'
              ? renderBranchDossierCard(p, squad, docCode, pCode, editing)
              : renderProjectDocCard(p, squad, docCode, pCode, editing);
          }).join('')}
        </div>
        ${editing ? `
        <div class="write-form halcyon-edit-panel" style="max-width:480px;">
          <div class="write-row"><label>Titre</label><input id="spjTitle-${id}" type="text" placeholder="Ex : Protocole Aube Grise"></div>
          <div class="write-row"><label>Description</label><textarea id="spjDesc-${id}" rows="3" placeholder="Description courte…"></textarea></div>
          <div class="write-row">
            <label>Type</label>
            <select id="spjType-${id}">
              <option value="projet">Projet</option>
              <option value="branche">Branche</option>
              <option value="mission">Mission</option>
            </select>
            <div class="write-hint">« Projet » et « Mission » utilisent la même fiche d'équipement ; « Branche » s'affiche en mode dossier (papier froissé, photo scotchée, note en marge).</div>
          </div>
          <div class="write-row">
            <label>Note annotée (optionnel, uniquement pour « Branche »)</label>
            <textarea id="spjNote-${id}" rows="2" placeholder="Commentaire manuscrit affiché en marge du dossier…"></textarea>
          </div>
          <div class="write-row">
            <label>Image (optionnel, 700 Ko max)</label>
            <div class="write-images-list" id="spjImagePreview-${id}">${newSquadProjectImagePreviewHtml(id)}</div>
            <input id="spjImageFile-${id}" type="file" accept="image/*" onchange="handleNewSquadProjectImage('${id}', this)">
          </div>
          <div class="write-error" id="spjError-${id}"></div>
          <span class="btn btn-primary" onclick="addSquadProject('${id}')">+ Ajouter</span>
        </div>` : ''}
      </section>` : '';
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('halcyon')" style="cursor:pointer">Halcyon</span> / ${esc(squad.name)}</div>
    <div class="city med sq sq-${theme}${editing ? ' is-edit' : ''}" data-entry="${escAttr(id)}" style="--acc:${SQ_ACCENTS[theme]}">
      ${sqBgHtml(theme, id)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Présentation', 'LA <em>PRÉSENTATION</em>')}
        ${intro}
      </section>
    </div>
    <div class="sq-after sq-${theme}" style="--acc:${SQ_ACCENTS[theme]}">
      ${projectsSec}
      <section class="sq-sec" id="sq-effectif">
        ${noAnim(secHead(projects.length || editing ? 'III' : 'II', 'Effectif', "L'<em>EFFECTIF</em>"))}
        ${renderSquadRoster(squad)}
      </section>
    </div>
  `;
}

function renderSquads() {
    const squads = getAllSquads();
    return `
    <div class="squad-grid">
      ${squads.map(s => {
        const isCustom = !SQUADS.some(base => base.id === s.id);
        const tag = (s.tag || s.name).toUpperCase();
        return `
        <div class="squad-dossier-card" onclick="navigate('escadron-${s.id}')">
          ${halcyonEditMode && isCustom ? `<span class="squad-dossier-card-remove" onclick="event.stopPropagation(); if(confirm('Supprimer définitivement cet escadron ?')){ deleteHalcyonSquad('${s.id}'); }">✕</span>` : ''}
          <div class="squad-dossier-banner"${s.image ? ` style="background-image:url('${s.image}')"` : ''}>
            <span class="squad-dossier-tag">${esc(tag)}</span>
          </div>
          <div class="squad-dossier-card-body">
            <div class="squad-dossier-card-head">
              <div>
                <div class="squad-dossier-card-name">${esc(s.name)}</div>
                ${s.category ? `<div class="squad-dossier-card-category">${esc(s.category.toUpperCase())}</div>` : ''}
              </div>
              <div class="squad-dossier-card-logo">${s.logo ? `<img src="${s.logo}" alt="">` : esc(s.name.charAt(0))}</div>
            </div>
            <p class="squad-dossier-card-desc">${esc(s.desc)}</p>
            <span class="squad-dossier-card-link">Consulter le dossier →</span>
          </div>
        </div>`;
    }).join('')}
    </div>
    ${halcyonEditMode ? `
    <div class="write-form halcyon-edit-panel" style="max-width:480px;">
      <div class="write-row"><label>Nom de l'escadron</label><input id="hsqName" type="text" placeholder="Ex : Escadron Némésis"></div>
      <div class="write-row"><label>Description</label><textarea id="hsqDesc" rows="3" placeholder="Courte description de l'escadron…"></textarea></div>
      <div class="write-error" id="hsqError"></div>
      <span class="btn btn-primary" onclick="addHalcyonSquad()">+ Ajouter un escadron</span>
      <div class="write-hint">Les détails complets (image, logo, catégorie, musique, texte du dossier) se modifient depuis la page du dossier une fois l'escadron créé.</div>
    </div>` : ''}
  `;
}
// Liste de toutes les organisations (Halcyon + celles créées depuis l'espace d'écriture), même habillage HUD que les autres pages :
// bandeau, plaque « Registre », fond violet en réseau (organigramme) et cartes-dossier pleines. Cliquer sur la carte de Halcyon ouvre
// sa page dédiée (renderHalcyonPage) ; les autres ouvrent un dossier générique (voir renderOrganisationDossier).
function orgMembersCount(id) {
  return ENTRIES.filter(e => e.cat === 'personnages' && e.faction === id).length;
}

function renderOrganisationsList() {
  const orgs = getAllOrganisations();
  const logged = isLoggedIn();
  const ap = apOf('organisations');
  const members = orgs.reduce((n, o) => n + orgMembersCount(o.id), 0);
  const cats = new Set();
  orgs.forEach(o => { if(o.category) cats.add(o.category); });
  const facts = [['Organisations', String(orgs.length)], ['Catégories', String(cats.size)], ['Membres recensés', String(members)]];
  const actions = `<button type="button" class="city-btn" onclick="scrollToCity('city-ville')">Le registre ↓</button>
    ${logged ? `<button type="button" class="city-btn" onclick="openPageAppearance('organisations')">Modifier</button>` : ''}
    ${logged ? `<button type="button" class="city-btn" onclick="navigate('ecriture')">+ Créer une organisation</button>` : ''}`;
  const hero = cityHeroHtml({
    kicker: ap.kicker, title: ap.title, tagline: ap.tagline,
    facts, img: ap.img, tape: '', plaque: 'Registre', actions, music: '',
  });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Le registre', g: 'i' }];
  const cards = orgs.map((o, i) => {
    const tag = (o.tag || o.name).toUpperCase();
    const targetRoute = o.id === 'halcyon' ? 'halcyon' : 'organisation-' + o.id;
    const n = orgMembersCount(o.id);
    return `
      <div class="og-card cv-rv" onclick="navigate('${targetRoute}')">
        <div class="og-ban"${o.image ? ` style="background-image:url('${escAttr(o.image)}')"` : ''}>
          <span class="og-tag">${esc(tag)}</span>
          <span class="og-code">ORG-${String(i + 1).padStart(3, '0')}</span>
        </div>
        <div class="og-body">
          <div class="og-head">
            <div class="og-id">
              <h3>${esc(o.name)}</h3>
              ${o.category ? `<span class="og-cat">${esc(o.category)}</span>` : ''}
            </div>
            <div class="og-logo">${o.logo ? `<img src="${escAttr(o.logo)}" alt="">` : esc(o.name.charAt(0))}</div>
          </div>
          <p class="og-desc">${esc(o.desc)}</p>
          <div class="og-foot"><span>${n > 0 ? n + ' membre' + (n > 1 ? 's' : '') + ' recensé' + (n > 1 ? 's' : '') : 'Dossier ouvert'}</span><b>Consulter le dossier →</b></div>
        </div>
      </div>`;
  }).join('');
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Organisations</div>
    <div class="city med sq sq-org" style="--acc:${ap.accent}">
      ${sqBgHtml(ap.motif, 'org', ap.img)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Registre', 'LES <em>ORGANISATIONS</em>', logged ? "Une nouvelle organisation se crée depuis l'espace d'écriture." : 'Clique sur un dossier pour le consulter.')}
        <div class="og-grid">${cards}</div>
      </section>
    </div>
  `;
}

// Dossier complet d'une organisation créée depuis le site (Halcyon a sa propre page, renderHalcyonPage). Même habillage HUD que
// les dossiers d'escadron : bandeau avec plaque « Dossier » et musique d'ambiance, panneau de présentation plein, médias en marge.
function renderOrganisationDossier(id) {
  const orgs = getAllOrganisations();
  const idx = orgs.findIndex(o => o.id === id);
  const org = orgs[idx];
  if(!org) return renderNotFound();
  const docCode = String(idx + 1).padStart(3, '0');
  const editing = orgDossierEditId === id;
  const logged = isLoggedIn();
  const cat = org.category || 'Organisation';
  const n = orgMembersCount(id);
  const facts = [['Dossier', 'ORG-' + docCode], ['Catégorie', cat], ['Membres recensés', String(n)]];
  const actions = `<button type="button" class="city-btn" onclick="navigate('organisations')">← Organisations</button>
    ${logged && !editing ? `<button type="button" class="city-btn" onclick="toggleOrgDossierEditMode('${id}')">✎ Modifier</button>` : ''}`;
  const music = org.music ? `<div class="ch-music"><div class="ch-music-h"><span>Ambiance</span></div>${musicBarHtml(org.id, org.music)}</div>` : '';
  const hero = cityHeroHtml({ kicker: 'Organisations · ' + cat, title: org.name, tagline: org.desc, facts, img: org.image || '', tape: '', plaque: 'Dossier', actions, music });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Présentation', g: 'i' }];
  const side = (org.image ? `<figure class="sq-media cv-rv"><img src="${escAttr(org.image)}" alt=""></figure>` : '') + (org.logo ? `<figure class="sq-media sq-logo cv-rv"><img src="${escAttr(org.logo)}" alt=""></figure>` : '');
  const form = `
    <div class="write-form halcyon-edit-panel" style="max-width:640px;">
      <div class="write-row"><label>Nom</label><input id="orgdName" type="text" value="${escAttr(org.name)}"></div>
      <div class="write-row"><label>Résumé (carte de la liste)</label><textarea id="orgdDesc" rows="3">${esc(org.desc)}</textarea></div>
      <div class="write-row"><label>Tag de la bannière</label><input id="orgdTag" type="text" value="${escAttr(org.tag||'')}" placeholder="Ex : ASTIA — sinon le nom est utilisé"></div>
      <div class="write-row"><label>Catégorie</label><input id="orgdCategory" type="text" value="${escAttr(org.category||'')}" placeholder="Ex : Mégacorporation"></div>
      <div class="write-row">
        <label>Image de bannière (optionnel)</label>
        <div class="write-images-list" id="orgdImagePreview">${orgDossierImagePreviewHtml('image')}</div>
        <input id="orgdImageFile" type="file" accept="image/*" onchange="handleOrgDossierImage(this,'image')">
      </div>
      <div class="write-row">
        <label>Logo / emblème (optionnel)</label>
        <div class="write-images-list" id="orgdLogoPreview">${orgDossierImagePreviewHtml('logo')}</div>
        <input id="orgdLogoFile" type="file" accept="image/*" onchange="handleOrgDossierImage(this,'logo')">
      </div>
      <div class="write-row"><label>Musique de fond (URL)</label><input id="orgdMusic" type="url" value="${escAttr(org.music||'')}" placeholder="Lien SoundCloud, fichier audio…"></div>
      <div class="write-row">
        <label>Texte du dossier (un paragraphe par bloc de lignes)</label>
        <textarea id="orgdBody" rows="8">${esc((org.body && org.body.length ? org.body : [org.desc]).join('\n\n'))}</textarea>
        <div class="write-hint">Mêmes règles que l'espace d'écriture : <code># </code> pour un titre, <code>- </code> pour une liste, <code>&gt; </code> pour une citation, <code>**mot**</code> pour du gras, <code>[code]texte]</code> pour une archive verrouillée.</div>
      </div>
      <div class="write-error" id="orgdError"></div>
      <span class="btn btn-primary" onclick="saveOrganisationDossier('${id}')">Enregistrer</span>
      <span class="btn btn-ghost" onclick="toggleOrgDossierEditMode('${id}')">Annuler</span>
    </div>`;
  const intro = editing ? form : `
        <div class="sq-intro">
          ${pnl('Présentation', 'ORG-' + docCode, `${org.body && org.body.length ? renderRichBody(org.body) : `<p>${esc(org.desc)}</p>`}<div class="sq-end">FIN DE LA PRÉSENTATION</div>`)}
          ${side ? `<aside class="sq-side">${side}</aside>` : ''}
        </div>
        <div class="med-meta cv-rv">
          <div class="med-cell"><small>Dossier</small><b>ORG-${docCode}</b></div>
          <div class="med-cell"><small>Catégorie</small><b>${esc(cat)}</b></div>
          <div class="med-cell"><small>Membres recensés</small><b>${n}</b></div>
        </div>`;
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('organisations')" style="cursor:pointer">Organisations</span> / ${esc(org.name)}</div>
    <div class="city med sq sq-org${editing ? ' is-edit' : ''}" data-entry="${escAttr(id)}" style="--acc:${SQ_ACCENTS.org}">
      ${sqBgHtml('org', id)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Présentation', 'LA <em>PRÉSENTATION</em>')}
        ${intro}
      </section>
    </div>
  `;
}

let halTab = 'presentation';
let halTopoReady = false;
const HAL_TABS = [
    { key: 'presentation', label: 'Présentation', code: 'PRE', icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>' },
    { key: 'hierarchie', label: 'Hiérarchie', code: 'HIE', icon: '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2v4.3M12 11.5H5v5.3M12 11.5h7v5.3"/>' },
    { key: 'groupes', label: 'Groupes', code: 'GRP', icon: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.9 0 5 2.1 5 5.8"/>' },
    { key: 'archives', label: 'Archives', code: 'ARC', icon: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9h16M9 13h6"/>' },
];
function ensureHalTopo() {
    if (halTopoReady)
        return;
    halTopoReady = true;
    const W = 1400, H = 1000;
    const centers = [[300, 260, 1], [1050, 380, 2], [620, 800, 3]];
    let paths = '';
    centers.forEach(([cx, cy, seed]) => {
        for (let r = 36; r <= 250; r += 22) {
            let d = '';
            for (let i = 0; i <= 72; i++) {
                const a = (i / 72) * Math.PI * 2;
                const wob = 1 + 0.14 * Math.sin(3 * a + seed) + 0.08 * Math.sin(5 * a + seed * 2.1) + 0.05 * Math.sin(7 * a + seed * 0.7);
                const x = cx + Math.cos(a) * r * wob, y = cy + Math.sin(a) * r * wob * 0.82;
                d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
            }
            paths += `<path d="${d}Z"/>`;
        }
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g fill="none" stroke="rgba(190,196,208,0.07)" stroke-width="1">${paths}</g></svg>`;
    document.documentElement.style.setProperty('--hal-topo', `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`);
}
function halPanelHtml(title, code, body, wm) {
    return `
    <div class="hal-panel">
      ${wm ? `<div class="hal-wm-wrap"><span class="hal-wm">${esc(wm)}</span></div>` : ''}
      <div class="hal-panel-head"><span class="hal-ico"></span><span>${esc(title)}</span><span class="hal-panel-code">${esc(code)}<i></i></span></div>
      <div class="hal-panel-body">${body}</div>
    </div>`;
}
function halTitleHtml(title, code) {
    return `<div class="hal-title"><b>//</b><h2>${esc(title)}</h2><span>${esc(code)}</span></div>`;
}
function switchHalTab(key) {
    halTab = key;
    document.querySelectorAll('.hal-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === key));
    document.querySelectorAll('.hal-pane').forEach(p => p.classList.toggle('active', p.dataset.tab === key));
}
function stepHalTab(dir) {
    const idx = HAL_TABS.findIndex(t => t.key === halTab);
    const next = HAL_TABS[(Math.max(idx, 0) + dir + HAL_TABS.length) % HAL_TABS.length];
    switchHalTab(next.key);
}
function renderHalcyonPage() {
    ensureHalTopo();
    const f = FACTIONS.find(x => x.id === 'halcyon');
    const org = getAllOrganisations().find(o => o.id === 'halcyon');
    const desc = (org && org.desc) || f.desc;
    const category = (org && org.category) || 'Organisation Oxirienne';
    const tag = ((org && org.tag) || 'Halcyon').toUpperCase();
    const logoSrc = encodeURI(HALCYON_LOGO);
    const dirigeant = halcyonInfoCache.dirigeant;
    const dirigeantDesc = halcyonInfoCache.dirigeantDesc;
    const members = ENTRIES.filter(e => e.cat === 'personnages' && e.faction === 'halcyon').length;
    const squadCount = getAllSquads().length;
    const tierCount = getAllHierarchyTiers().length;
    if (!HAL_TABS.some(t => t.key === halTab))
        halTab = 'presentation';
    const pane = (key, inner) => `<div class="hal-pane${key === halTab ? ' active' : ''}" data-tab="${key}">${inner}</div>`;
    const kv = (k, v) => `<div class="hal-kv"><span>${esc(k)}</span><b>${v}</b></div>`;
    const entityBody = `
    <div class="hal-entity-logo"><img src="${logoSrc}" alt="Halcyon"></div>
    ${kv('Nature', esc(category))}
    ${kv('Dirigeant', dirigeant ? `${esc(dirigeant)}${dirigeantDesc ? `<small>${esc(dirigeantDesc)}</small>` : ''}` : '—')}
    ${kv('Effectif', `${members} personnage${members > 1 ? 's' : ''} recensé${members > 1 ? 's' : ''}`)}
    ${kv('Groupes', String(squadCount))}
    ${kv('Hiérarchie', `${tierCount} palier${tierCount > 1 ? 's' : ''}`)}
    ${halcyonEditMode ? `
    <div class="write-form hal-edit-form">
      <div class="write-row"><label>Dirigeant actuel</label><input id="hiDirigeant" type="text" value="${escAttr(halcyonInfoCache.dirigeant)}" placeholder="Ex : Sariah Frosleaf"></div>
      <div class="write-row"><label>Titre / description courte</label><input id="hiDirigeantDesc" type="text" value="${escAttr(halcyonInfoCache.dirigeantDesc)}" placeholder="Ex : Commandante suprême de Halcyon"></div>
      <div class="write-error" id="hiError"></div>
      <span class="btn btn-primary" onclick="saveHalcyonDirigeant()">Enregistrer</span>
    </div>` : ''}`;
    const researchItems = [
        "Augmentation et création d'hybrides de rang, employés comme armes vivantes.",
        "Étude et exploitation de l'énergie d'Oxiri et des Entropy.",
        "Conservation et classification des artefacts Oxiriens perdus (Département des Reliques).",
        "Développement de technologies de combat avancées, dont l'Armure d'Exusial.",
    ];
    return `
    <div class="hal">
      <div class="hal-bg"></div>
      <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Halcyon</div>

      <header class="hal-id">
        <img class="hal-id-crest" src="${logoSrc}" alt="Halcyon">
        <div class="hal-id-text">
          <div class="hal-id-eyebrow">${esc(category)}</div>
          <h1 class="hal-id-name">HALCYON</h1>
        </div>
        <div class="hal-id-side">
          <span class="hal-id-code">DOC-001 <i></i></span>
          ${isLoggedIn() ? `<span class="btn btn-ghost" onclick="toggleHalcyonEditMode()">${halcyonEditMode ? "Fermer l'édition" : '✎ Modifier'}</span>` : ''}
        </div>
      </header>

      <nav class="hal-tabs">
        <span class="hal-tabkey" onclick="stepHalTab(-1)">Q</span>
        <div class="hal-tabs-list">
          ${HAL_TABS.map(t => `<button type="button" class="hal-tab${t.key === halTab ? ' active' : ''}" data-tab="${t.key}" onclick="switchHalTab('${t.key}')"><svg viewBox="0 0 24 24">${t.icon}</svg>${esc(t.label)}</button>`).join('')}
        </div>
        <span class="hal-tabkey" onclick="stepHalTab(1)">E</span>
      </nav>

      ${pane('presentation', `
        ${halTitleHtml('Présentation', 'DOC-001 / PRE')}
        <div class="hal-cols">
          <div class="hal-col">
            ${halPanelHtml(category, 'DOC-001', `
              <div class="hal-tag"><b>${esc(tag)}</b><i></i></div>
              <div class="hal-text"><p>${esc(desc)}</p></div>`, 'HALCYON')}
            ${halPanelHtml('Groupes de Halcyon', 'DOC-002', `
              <div class="hal-groups">${getAllSquads().map(s => `
                <div class="hal-group" onclick="navigate('escadron-${s.id}')">
                  <div class="hal-group-thumb"${s.image ? ` style="background-image:url('${escAttr(s.image)}')"` : ''}>${s.image ? '' : esc(s.name.charAt(0))}</div>
                  <div class="hal-group-info"><b>${esc(s.name)}</b>${s.category ? `<em>${esc(s.category)}</em>` : ''}<p>${esc(s.desc)}</p></div>
                </div>`).join('')}</div>
              <div class="hal-more" onclick="switchHalTab('groupes')">Voir tous les groupes →</div>`)}
            ${halPanelHtml('Domaines de recherche', 'DOC-003', `
              <ol class="hal-list">${researchItems.map((t, i) => `<li><em>${String(i + 1).padStart(2, '0')}</em><span>${esc(t)}</span></li>`).join('')}</ol>`)}
            ${halPanelHtml('Doctrine officielle', 'DOC-004', `
              <div class="hal-quote">L'intégrité biologique du sujet constitue une variable acceptable au regard de la nécessité militaire.</div>
              <div class="hal-cite">— Extrait du protocole interne Halcyon, dossier Exusial.</div>`)}
          </div>
          <div class="hal-col">
            ${halPanelHtml("Fiche d'entité", '01-H', entityBody)}
          </div>
        </div>`)}

      ${pane('hierarchie', `
        ${halTitleHtml('Hiérarchie', 'DOC-001 / HIE')}
        ${halPanelHtml('Chaîne de commandement', 'DOC-005', `
          <div class="hal-text"><p>Au sein de Halcyon, il y a une hiérarchie bien définie où chaque membre possède son rôle en fonction de son rang et de son expérience. Il est possible pour n'importe quel membre de grimper dans les échelons selon ses actions.</p></div>`)}
        <div class="hal-tree">${renderOrgTree()}</div>`)}

      ${pane('groupes', `
        ${halTitleHtml('Groupes', 'DOC-001 / GRP')}
        ${renderSquads()}`)}

      ${pane('archives', `
        ${halTitleHtml('Archives', 'DOC-001 / ARC')}
        ${halPanelHtml('Archives des Artefacts Oxiriens', 'OMEGA', `
          <div class="hal-text"><p>Dossiers classifiés sur les sept artefacts nés de l'énergie d'Oxiri. L'accès est réservé au niveau d'habilitation OMEGA.</p></div>
          <div class="hal-access" onclick="navigate('armes')"><span>Accéder aux archives</span><em>ENTRÉE →</em></div>`)}`)}
    </div>
  `;
}
function dangerClass(d) {
    const s = d.toLowerCase();
    if (s.includes('catastrophique'))
        return 'crit';
    if (s.includes('extrême'))
        return 'crit';
    if (s.includes('élevée'))
        return 'high';
    if (s.includes('inconnue'))
        return 'unknown';
    return 'mid';
}
function statusClass(s) {
    const v = s.toLowerCase();
    if (v.includes('perdu'))
        return 'lost';
    if (v.includes('disparu'))
        return 'vanished';
    if (v.includes('actif') || v === 'active')
        return 'active';
    if (v.includes('interdit'))
        return 'forbidden';
    if (v.includes('inconnu'))
        return 'unknown';
    return 'mid';
}
function weaponParaHtml(p) {
    if (p.list)
        return `<ul class="dossier-list-block">${p.list.map(li => `<li>${esc(li)}</li>`).join('')}</ul>`;
    if (p.quote)
        return `<div class="dossier-quote">« ${esc(p.quote)} »</div>`;
    return `<p>${esc(p.text || '')}</p>`;
}
function weaponSectionHtml(s) {
    return `<h3>${esc(s.heading)}</h3>${s.paragraphs.map(weaponParaHtml).join('')}`;
}
function findWeapon(id) {
    return WEAPONS.find(w => w.id === id);
}
/* ----- Archives Halcyon — artefacts oxiriens : registre et dossiers secrets -----
   Même habillage HUD que le reste du site (bandeau, plaque, panneaux pleins), mais en « archive interdite » : bandeau d'alerte,
   dossiers-chemises avec onglet et photo scotchée, tampons de statut, jauge de dangerosité, lignes caviardées, section chiffrée. */
function arLevel(danger) {
  const s = danger.toLowerCase();
  if(s.includes('catastrophique')) return 5;
  if(s.includes('extrême')) return 4;
  if(s.includes('très')) return 3;
  if(s.includes('élevée')) return 2;
  return 0;
}

function arMeter(danger) {
  const n = arLevel(danger);
  return `<div class="ar-meter${n ? '' : ' unk'}">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</div>`;
}

const AR_BANNER = '⚠ ARCHIVES INTERDITES ◆ HABILITATION OMEGA REQUISE ◆ TOUTE CONSULTATION EST JOURNALISÉE ◆ ';

function arBannerHtml() {
  return `<div class="ar-ban" aria-hidden="true"><div class="ar-ban-track"><span>${AR_BANNER.repeat(8)}</span><span>${AR_BANNER.repeat(8)}</span></div></div>`;
}

function arCardHtml(w, i) {
  const locked = !!w.restricted;
  const cls = 'ar-card cv-rv' + (w.id === 'division-astrale' ? ' corrupted' : '') + (locked ? ' locked' : '');
  const thumb = w.image
    ? `<img src="${encodeURI(w.image)}" alt="">`
    : `<div class="ar-noimg"><b>${locked ? 'ACCÈS' : '—'}</b><span>${locked ? 'INTERDIT' : 'AUCUNE IMAGE'}</span></div>`;
  return `
    <div class="${cls}" style="--n:${i}" onclick="navigate('arme-${w.id}')">
      <span class="ar-tab">Dossier ${esc(w.dossier)}</span>
      <div class="ar-photo">
        ${thumb}
        <i class="ar-cm tl"></i><i class="ar-cm tr"></i><i class="ar-cm bl"></i><i class="ar-cm br"></i>
        <span class="ar-stamp s-${statusClass(w.status)}">${esc(w.status)}</span>
      </div>
      <div class="ar-body">
        <h3>${esc(w.name)}</h3>
        <div class="ar-danger"><small>Dangerosité</small>${arMeter(w.danger)}<b>${esc(w.danger)}</b></div>
        <div class="ar-foot"><span>${locked ? 'Au-delà de OMEGA' : 'Accès OMEGA'}</span><b>${locked ? 'Tenter l\'accès →' : 'Ouvrir le dossier →'}</b></div>
      </div>
    </div>`;
}

function renderArmesArchive() {
  const open = WEAPONS.filter(w => !w.restricted).length;
  const ap = apOf('archives');
  const facts = [["Niveau d'accès", 'OMEGA'], ['Dossiers consultables', String(open)], ['Classification', 'Artefacts oxiriens'], ['Accès', 'Journalisé']];
  const actions = `<button type="button" class="city-btn" onclick="navigate('halcyon')">← Halcyon</button>
    <button type="button" class="city-btn" onclick="scrollToCity('city-ville')">Ouvrir les dossiers ↓</button>
    ${isLoggedIn() ? `<button type="button" class="city-btn" onclick="openPageAppearance('archives')">Modifier</button>` : ''}`;
  const hero = cityHeroHtml({
    kicker: ap.kicker, title: ap.title, tagline: ap.tagline,
    facts, img: ap.img, tape: '', plaque: 'Habilitation', actions, music: '',
  });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Les dossiers', g: 'i' }];
  const cards = WEAPONS.map((w, i) => arCardHtml(w, i)).join('') + `
    <div class="ar-card cv-rv corrupted unk" style="--n:${WEAPONS.length}" onclick="navigate('archives-corrompues')">
      <span class="ar-tab">Dossier ???</span>
      <div class="ar-photo"><div class="ar-noimg"><b class="corrupted-text">????</b><span>DONNÉES CORROMPUES</span></div>
        <i class="ar-cm tl"></i><i class="ar-cm tr"></i><i class="ar-cm bl"></i><i class="ar-cm br"></i></div>
      <div class="ar-body">
        <h3 class="corrupted-text">????</h3>
        <div class="ar-danger"><small>Dangerosité</small>${arMeter('?')}<b>INCONNUE</b></div>
        <div class="ar-foot"><span>Intégrité critique</span><b>Tenter la lecture →</b></div>
      </div>
    </div>`;
  return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / Armes</div>
    <div class="city med sq sq-arc" style="--acc:${ap.accent}">
      ${sqBgHtml(ap.motif, 'archives', ap.img)}
      <nav class="city-rail">${rail.map((r, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r.id}" title="${escAttr(r.t)}" onclick="scrollToCity('${r.id}')">${esc(r.g)}</a>`).join('')}</nav>
      ${hero}
      ${arBannerHtml()}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Registre', 'LES <em>DOSSIERS</em>', 'Chaque consultation est enregistrée au nom de son auteur.')}
        <figure class="ar-epi cv-rv">
          <blockquote>« Il existe des armes capables de tuer un homme.<br>Il existe des armes capables de détruire une ville.<br>Et il existe des armes qui peuvent changer la définition même de ce qu'est un homme. »</blockquote>
          <figcaption>— Extrait des archives du Département des Reliques</figcaption>
        </figure>
        <div class="ar-grid">${cards}</div>
      </section>
    </div>
  `;
}

function renderArmeDossier(id) {
  const w = findWeapon(id);
  if(!w) return renderNotFound();
  const idx = WEAPONS.findIndex(x => x.id === id);
  const prev = WEAPONS[idx - 1];
  const next = WEAPONS[idx + 1];
  const crumbs = `<div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('armes')" style="cursor:pointer">Armes</span> / DOSSIER ${esc(w.dossier)}</div>`;

  if(w.restricted && !armesFinalUnlocked){
    return `${crumbs}
      <div class="city med sq sq-arc" style="--acc:${SQ_ACCENTS.arc}">
        ${sqBgHtml('arc', 'gate')}
        <section class="city-sec ar-gate-sec">
          ${arBannerHtml()}
          <div class="dossier-gate cyber-glitch" id="dossierGate">
            <div class="dossier-gate-icon">🔒</div>
            <div class="dossier-gate-title">ACCÈS INTERDIT</div>
            <p class="dossier-gate-text">Ce dossier requiert une habilitation de niveau supérieur à OMEGA.<br>Saisis le code d'authentification Halcyon pour continuer.</p>
            <div class="dossier-gate-code-row">
              <input type="text" id="archiveCodeInput" maxlength="4" inputmode="numeric" placeholder="Code" class="dossier-gate-code-input" onkeydown="if(event.key==='Enter') submitArchiveCode();">
              <span class="btn btn-primary" onclick="submitArchiveCode()">Déverrouiller</span>
            </div>
          </div>
        </section>
      </div>`;
  }

  const ap = apOf('arme-' + w.id);
  const classification = w.info['Classification'] || 'Artefact oxirien';
  const facts = [['Dossier', w.dossier], ['Dangerosité', w.danger], ['Statut', w.status], ['Classification', classification]];
  const actions = `<button type="button" class="city-btn" onclick="navigate('armes')">← Archives</button>
    ${w.classified ? `<button type="button" class="city-btn" onclick="scrollToCity('ar-classified')">Section chiffrée ↓</button>` : ''}
    ${isLoggedIn() ? `<button type="button" class="city-btn" onclick="openPageAppearance('arme-${w.id}')">Modifier</button>` : ''}`;
  const hero = cityHeroHtml({
    kicker: ap.kicker, title: ap.title, tagline: ap.tagline,
    facts, img: ap.img || w.image || '', tape: '', plaque: 'Dossier', actions, music: '',
  });
  const rail = [{ id: 'city-top', t: 'Haut de page', g: '↑' }, { id: 'city-ville', t: 'Le dossier', g: 'i' }];
  const r = tmSeeded(tmHash(w.id));
  const code = ('0000' + (tmHash(w.id) % 65536).toString(16).toUpperCase()).slice(-4);
  const redacts = [0, 1, 2, 3, 4].map(() => `<i style="width:${Math.round(38 + r() * 58)}%"></i>`).join('');
  const sections = w.sections.map((s, i) => pnl(s.heading, '§ ' + String(i + 1).padStart(2, '0'), s.paragraphs.map(weaponParaHtml).join(''))).join('');
  const classified = w.classified ? `
        <div class="ar-classified cv-rv" id="ar-classified">
          <div class="classified-block" id="classified-${w.id}">
            <div class="classified-bar" onclick="toggleClassified('${w.id}')">
              <span class="classified-lock">🔒</span>
              <span class="classified-label">${esc(w.classified.heading)} — cliquer pour décrypter</span>
              <span class="classified-chevron">▾</span>
            </div>
            <div class="classified-content">${w.classified.paragraphs.map(weaponParaHtml).join('')}</div>
          </div>
        </div>` : '';
  const rows = Object.entries(w.info).map(([k, v]) => `<div class="ar-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
  const photo = w.image
    ? `<img src="${encodeURI(w.image)}" alt="">`
    : `<div class="ar-noimg"><b>—</b><span>IMAGE INDISPONIBLE</span></div>`;
  return `${crumbs}
    <div class="city med sq sq-arc" style="--acc:${ap.accent}">
      ${sqBgHtml(ap.motif, w.id, ap.img)}
      <nav class="city-rail">${rail.map((r2, i) => `<a class="${i === 0 ? 'on' : ''}" data-target="${r2.id}" title="${escAttr(r2.t)}" onclick="scrollToCity('${r2.id}')">${esc(r2.g)}</a>`).join('')}</nav>
      ${hero}
      ${arBannerHtml()}
      <section class="city-sec" id="city-ville">
        ${secHead('I', 'Dossier ' + w.dossier, 'LE <em>DOSSIER</em>', 'Document classifié : ne pas reproduire.')}
        <div class="sq-intro ar-intro">
          <div class="ar-main">${sections}${classified}</div>
          <aside class="sq-side">
            <figure class="ar-bigphoto cv-rv">
              <div class="ar-photo">${photo}<i class="ar-cm tl"></i><i class="ar-cm tr"></i><i class="ar-cm bl"></i><i class="ar-cm br"></i>
                <span class="ar-stamp s-${statusClass(w.status)}">${esc(w.status)}</span></div>
            </figure>
            ${pnl('Fiche technique', 'DOC-' + w.dossier, `<div class="ar-rows">${rows}</div>`)}
            <div class="ar-redacts cv-rv"><small>Éléments caviardés</small>${redacts}</div>
          </aside>
        </div>
        <div class="ar-nav cv-rv">
          ${prev ? `<button type="button" onclick="navigate('arme-${prev.id}')"><small>← Dossier ${esc(prev.dossier)}</small>${esc(prev.name)}</button>` : '<span></span>'}
          <button type="button" class="ar-nav-idx" onclick="navigate('armes')">Index des archives</button>
          ${next ? `<button type="button" class="r" onclick="navigate('arme-${next.id}')"><small>Dossier ${esc(next.dossier)} →</small>${esc(next.name)}</button>` : '<span></span>'}
        </div>
        <div class="ar-end cv-rv">Fin du dossier ${esc(w.dossier)} — copie n° ${code} — reproduction interdite</div>
      </section>
    </div>
  `;
}

/* ---------------- ARCHIVES CORROMPUES — terminal instable, but à définir ---------------- */
function corruptedCodeLine() {
    const chars = '01{}[]<>/;:=+-*#@$%&?!ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let s = '';
    const len = 8 + Math.floor(Math.random() * 14);
    for (let i = 0; i < len; i++)
        s += chars[Math.floor(Math.random() * chars.length)];
    return s;
}
function corruptStreamColumnsHtml(count) {
    let out = '';
    for (let i = 0; i < count; i++) {
        const left = count > 1 ? (i / (count - 1)) * 100 : 50;
        const dur = (6 + Math.random() * 7).toFixed(2);
        const block = Array.from({ length: 40 }, () => corruptedCodeLine()).join('\n');
        out += `<div class="corrupt-stream" style="left:${left}%; animation-duration:${dur}s, 1.8s;">${esc(block + '\n' + block)}</div>`;
    }
    return out;
}
const CORRUPT_UNLOCK_CODE = '1234';
function renderCorruptedArchive() {
    const windows = Array.from({ length: 7 }, () => {
        const top = (Math.random() * 68 + 6).toFixed(1);
        const left = (Math.random() * 68 + 4).toFixed(1);
        const w = Math.round(140 + Math.random() * 110);
        const delay = (Math.random() * 6).toFixed(2);
        const dur = (4 + Math.random() * 4).toFixed(2);
        const lineCount = 4 + Math.floor(Math.random() * 3);
        const lines = Array.from({ length: lineCount }, () => corruptedCodeLine());
        return `<div class="corrupt-window" style="top:${top}%; left:${left}%; width:${w}px; animation-delay:${delay}s; animation-duration:${dur}s;">
      <div class="corrupt-window-bar"></div>
      <div class="corrupt-window-body">${lines.map(l => `<div>${esc(l)}</div>`).join('')}</div>
    </div>`;
    }).join('');
    return `
    <div class="crumbs"><span onclick="navigate('home')" style="cursor:pointer">Accueil</span> / <span onclick="navigate('armes')" style="cursor:pointer">Armes</span> / ????</div>
    <div class="corrupt-terminal cyber-glitch-ambient" id="corruptTerminal">
      <div class="corrupt-terminal-bg">
        <div class="corrupt-stream-layer">${corruptStreamColumnsHtml(9)}</div>
        ${windows}
      </div>
      <div class="corrupt-terminal-fg">
        <div class="corrupt-terminal-title">?????????????</div>
        <p class="corrupt-terminal-sub">Archive antérieure à la fondation de Halcyon. Intégrité des données : critique.</p>
        <div class="corrupt-search-row">
          <input type="text" id="corruptCodeInput" class="corrupt-search-input" placeholder="&gt; saisir une séquence…" autocomplete="off" onkeydown="if(event.key==='Enter') submitCorruptedCode();">
          <span class="btn btn-primary" onclick="submitCorruptedCode()">Exécuter</span>
        </div>
        <div class="corrupt-terminal-feedback" id="corruptFeedback"></div>
      </div>
    </div>
  `;
}
function submitCorruptedCode() {
    const input = document.getElementById('corruptCodeInput');
    const code = input ? input.value.trim() : '';
    if (code === CORRUPT_UNLOCK_CODE) {
        if (input)
            input.value = '';
        openCorruptCodeWindow();
        return;
    }
    const fb = document.getElementById('corruptFeedback');
    const term = document.getElementById('corruptTerminal');
    if (term) {
        term.classList.remove('shake');
        void term.offsetWidth;
        term.classList.add('shake');
    }
    if (fb)
        fb.textContent = '> SÉQUENCE NON RECONNUE — ANALYSE EN COURS…';
    if (input)
        input.value = '';
}
let corruptTermStep = 0;
function normalizeCmd(s) {
    return s.trim().toLowerCase().replace(/\s+/g, ' ');
}
function openCorruptCodeWindow() {
    let overlay = document.getElementById('corruptCodeOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'corruptCodeOverlay';
        overlay.className = 'corrupt-code-overlay cyber-glitch-ambient';
        document.body.appendChild(overlay);
    }
    corruptTermStep = 0;
    overlay.innerHTML = `
    <button class="corrupt-code-close" onclick="closeCorruptCodeWindow()" aria-label="Fermer">✕</button>
    <div class="corrupt-code-bar">
      <span class="corrupt-code-bar-dot"></span><span class="corrupt-code-bar-dot"></span><span class="corrupt-code-bar-dot"></span>
      <span class="corrupt-code-bar-title">ACCÈS_NON_AUTORISÉ.EXE</span>
    </div>
    <div class="corrupt-code-body">
      <div class="corrupt-stream-layer">${corruptStreamColumnsHtml(6)}</div>
      <div class="corrupt-term">
        <div class="corrupt-term-log" id="corruptTermLog"></div>
        <div class="corrupt-term-inputrow">
          <span class="corrupt-term-prompt">&gt;</span>
          <input type="text" id="corruptTermInput" class="corrupt-term-input" autocomplete="off" onkeydown="if(event.key==='Enter') submitCorruptTermCommand();">
        </div>
      </div>
    </div>
  `;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => overlay.classList.add('open'));
    appendCorruptTermLine('SYSTÈME PRÊT.');
    appendCorruptTermLine('Saisissez une commande…');
    const input = document.getElementById('corruptTermInput');
    if (input)
        setTimeout(() => input.focus(), 500);
}
function closeCorruptCodeWindow() {
    const overlay = document.getElementById('corruptCodeOverlay');
    if (!overlay)
        return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { const el = document.getElementById('corruptCodeOverlay'); if (el)
        el.remove(); }, 450);
}
function appendCorruptTermLine(text, corrupted) {
    const log = document.getElementById('corruptTermLog');
    if (!log)
        return;
    const line = document.createElement('div');
    line.className = 'corrupt-term-line' + (corrupted ? ' corrupted' : '');
    line.textContent = text;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
}
function setCorruptTermInputEnabled(on) {
    const input = document.getElementById('corruptTermInput');
    if (!input)
        return;
    input.disabled = !on;
    if (on)
        input.focus();
}
function playCorruptTermLines(lines, onDone) {
    let i = 0;
    function step() {
        if (document.getElementById('corruptTermLog') === null)
            return;
        if (i < lines.length) {
            appendCorruptTermLine(lines[i][0], lines[i][1]);
            i++;
            setTimeout(step, 260 + Math.random() * 180);
        }
        else if (onDone) {
            setTimeout(onDone, 550);
        }
    }
    step();
}
function submitCorruptTermCommand() {
    const input = document.getElementById('corruptTermInput');
    if (!input || input.disabled)
        return;
    const raw = input.value;
    if (!raw.trim())
        return;
    const cmd = normalizeCmd(raw);
    appendCorruptTermLine('> ' + raw);
    input.value = '';
    if (corruptTermStep === 0 && cmd === 'admin zero acces') {
        corruptTermStep = 1;
        setCorruptTermInputEnabled(false);
        playCorruptTermLines([
            ['[SYSTÈME] Initialisation du protocole ADMIN_ZERO…'],
            ['[SYSTÈME] Vérification des identifiants… OK'],
            ["[ARCHIVE] Ouverture des accès administrateur…"],
            ['[ERREUR] SEGMENT_0x4F ILLISIBLE — DONNÉES ANCIENNES', true],
            ["[SYSTÈME] Contournement de l'erreur… succès"],
            ['[SYSTÈME] ACCÈS ADMINISTRATEUR : ACCORDÉ'],
        ], () => setCorruptTermInputEnabled(true));
    }
    else if (corruptTermStep === 1 && cmd === 'give lumen prem admin') {
        corruptTermStep = 2;
        setCorruptTermInputEnabled(false);
        playCorruptTermLines([
            ["[SYSTÈME] Attribution du niveau d'accès : LUMEN — PREMIUM ADMIN"],
            ['[SYSTÈME] Synchronisation des privilèges…'],
            ['[ERREUR] SEGMENT CORROMPU — RECONSTRUCTION PARTIELLE', true],
            ['[ARCHIVE] Requête : FICHIER_ZERO'],
            ["[ARCHIVE] Ce fichier nécessite un code d'accès."],
            ["Entrez le code d'accès au FICHIER ZERO :"],
        ], () => setCorruptTermInputEnabled(true));
    }
    else if (corruptTermStep === 2 && cmd === 'oxiri') {
        corruptTermStep = 3;
        setCorruptTermInputEnabled(false);
        playCorruptTermLines([
            ['[SYSTÈME] CODE VALIDÉ'],
            ['[ARCHIVE] DÉVERROUILLAGE DU FICHIER ZERO…'],
            ['[ARCHIVE] FUITE DE DONNÉES EN COURS…', true],
        ], () => triggerDataLeak());
    }
    else {
        appendCorruptTermLine('[ERREUR] COMMANDE INCONNUE', true);
    }
}
function buildLeakVignettes() {
    return secretFilesCache.map(s => ({
        category: 'FICHIER SECRET', title: s.title, line: s.danger || 'Classification inconnue', image: s.image, body: s.body,
    }));
}
function triggerDataLeak() {
    closeCorruptCodeWindow();
    setTimeout(() => {
        const overlay = document.createElement('div');
        overlay.id = 'leakOverlay';
        overlay.className = 'leak-overlay';
        overlay.innerHTML = `<div class="leak-hint">Cliquer n'importe où pour refermer</div>`;
        document.body.appendChild(overlay);
        const pool = buildLeakVignettes();
        const count = Math.min(18, pool.length);
        const used = new Set();
        const chosen = [];
        while (chosen.length < count && used.size < pool.length) {
            const idx = Math.floor(Math.random() * pool.length);
            if (used.has(idx))
                continue;
            used.add(idx);
            chosen.push(pool[idx]);
        }
        chosen.forEach(v => {
            const corrupted = Math.random() < 0.35;
            const el = document.createElement('div');
            el.className = 'leak-vignette' + (corrupted ? ' corrupted' : '');
            el.style.left = (Math.random() * 78 + 4) + '%';
            el.style.top = (Math.random() * 78 + 4) + '%';
            el.style.animationDelay = (Math.random() * 1.1).toFixed(2) + 's';
            el.innerHTML = `
        <div class="leak-vignette-cat">${esc(v.category)}</div>
        <div class="leak-vignette-title">${esc(v.title)}</div>
        <div class="leak-vignette-line">${esc(v.line)}</div>`;
            el.addEventListener('click', (ev) => { ev.stopPropagation(); openLeakFileWindow(v); });
            overlay.appendChild(el);
        });
        overlay.addEventListener('click', () => { overlay.remove(); document.body.style.overflow = ''; });
        document.body.style.overflow = 'hidden';
    }, 500);
}
function openLeakFileWindow(v) {
    let modal = document.getElementById('leakFileWindow');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'leakFileWindow';
        modal.className = 'leak-file-window';
        modal.addEventListener('click', (ev) => { if (ev.target === modal) closeLeakFileWindow(); });
        document.body.appendChild(modal);
    }
    const img = v.image ? (v.image.startsWith('data:') ? v.image : encodeURI(v.image)) : '';
    const refCode = String((parseInt(simpleHash(v.title), 36) % 900) + 100);
    modal.innerHTML = `
    <div class="leak-file-window-box dossier-style">
      <button type="button" class="leak-file-window-close" onclick="closeLeakFileWindow()" aria-label="Fermer">✕</button>
      <div class="dossier-scene">
        <div class="dossier-badge-card">
          <div class="dossier-badge-clip"></div>
          ${img ? `<div class="dossier-badge-img-wrap"><img src="${img}" alt=""></div>` : `<div class="dossier-badge-noimg">◆</div>`}
          <div class="dossier-badge-info">
            <div class="dossier-badge-name">${esc(v.title)}</div>
            <span class="dossier-badge-tag">${esc(v.category)}</span>
          </div>
        </div>
        <div class="dossier-form-paper">
          <div class="dossier-form-header">
            <span class="dossier-form-logo">◆</span>
            <span class="dossier-form-title">Fiche d'évaluation Halcyon</span>
          </div>
          <div class="dossier-form-fields">
            <div><b>Sujet</b>${esc(v.title)}</div>
            <div><b>Catégorie</b>${esc(v.category)}</div>
          </div>
          <div class="dossier-form-table">
            <div class="dossier-form-row head"><span>Évaluation</span><span>Statut</span></div>
            <div class="dossier-form-row"><span>Habilitation requise</span><span class="dossier-form-rating">Ω</span></div>
          </div>
          ${v.body && v.body.length
            ? `<div class="dossier-form-body">${renderRichBody(v.body)}</div>`
            : `<div class="dossier-form-comment">${esc(v.line)}</div>`}
          <div class="dossier-form-footer">
            <span>Chef de département : Halcyon</span>
            <span>DOC-${refCode}</span>
          </div>
        </div>
      </div>
    </div>
  `;
    requestAnimationFrame(() => modal.classList.add('open'));
}
function closeLeakFileWindow() {
    const modal = document.getElementById('leakFileWindow');
    if (modal) modal.classList.remove('open');
}
function toggleClassified(id) {
    const el = document.getElementById('classified-' + id);
    if (el)
        el.classList.toggle('open');
}
function unlockFinalDossier() {
    armesFinalUnlocked = true;
    const content = document.getElementById('content');
    const route = (window.location.hash || '#home').slice(1);
    if (content && route.startsWith('arme-')) {
        content.innerHTML = renderArmeDossier(route.replace('arme-', ''));
        initCityPage(false);
    }
}
const ARCHIVE_UNLOCK_CODE = '1234';
function submitArchiveCode() {
    const input = document.getElementById('archiveCodeInput');
    const code = input ? input.value.trim() : '';
    if (code === ARCHIVE_UNLOCK_CODE) {
        unlockFinalDossier();
    }
    else {
        const gate = document.getElementById('dossierGate');
        if (gate) {
            gate.classList.remove('shake');
            void gate.offsetWidth;
            gate.classList.add('shake');
        }
        triggerIntrusionLockdown();
    }
}
function triggerIntrusionLockdown() {
    if (document.querySelector('.lockdown-overlay'))
        return;
    const overlay = document.createElement('div');
    overlay.className = 'lockdown-overlay';
    document.body.appendChild(overlay);
    const messages = [
        'ACCÈS INTERDIT', 'INTRUSION DÉTECTÉE', 'TENTATIVE NON AUTORISÉE',
        'ALERTE SÉCURITÉ HALCYON', 'VERROUILLAGE EN COURS', 'LOCALISATION EN COURS…',
        '⚠ ACCÈS INTERDIT ⚠', 'IDENTITÉ SIGNALÉE', 'PROTOCOLE OMEGA ENGAGÉ',
    ];
    for (let i = 0; i < 26; i++) {
        const msg = document.createElement('div');
        msg.className = 'lockdown-msg';
        msg.textContent = messages[Math.floor(Math.random() * messages.length)];
        msg.style.left = (Math.random() * 75 + 5) + '%';
        msg.style.top = (Math.random() * 80 + 5) + '%';
        msg.style.fontSize = (13 + Math.random() * 22) + 'px';
        msg.style.animationDelay = (Math.random() * 0.9) + 's';
        overlay.appendChild(msg);
    }
    setTimeout(() => {
        window.location.hash = 'home';
        window.location.reload();
    }, 2600);
}
const HALCYON_LOGO = 'assets/logo/halcyon logo.png';
function ensureHalcyonLogoDock() {
    let dock = document.getElementById('halcyonLogoDock');
    if (!dock) {
        dock = document.createElement('div');
        dock.id = 'halcyonLogoDock';
        dock.className = 'halcyon-logo-dock';
        dock.innerHTML = `<div class="halcyon-logo-spin"><img class="halcyon-logo-img" src="${encodeURI(HALCYON_LOGO)}" alt="Halcyon"></div>`;
        dock.addEventListener('click', toggleHalcyonNav);
        document.body.appendChild(dock);
    }
    return dock;
}
function removeHalcyonLogoDock() {
    const dock = document.getElementById('halcyonLogoDock');
    if (dock)
        dock.remove();
}
function setHalcyonLogoPos(dock, top, left, size, translateX) {
    dock.style.top = top;
    dock.style.left = left;
    dock.style.width = size;
    dock.style.height = size;
    dock.style.transform = translateX ? 'translateX(-50%)' : 'none';
}
function dockHalcyonLogoImmediate() {
    const dock = ensureHalcyonLogoDock();
    dock.style.transition = 'none';
    setHalcyonLogoPos(dock, '20px', '20px', '46px', false);
    dock.classList.add('docked');
    void dock.offsetWidth;
    dock.style.transition = '';
}
function setHalcyonImmersive(on) {
    const shell = document.querySelector('.shell');
    if (shell)
        shell.classList.toggle('immersive', on);
    document.body.classList.toggle('immersive-nav', on);
}
function openNav() {
    document.body.classList.add('nav-open');
    const btn = document.getElementById('navLogoBtn');
    if (btn)
        btn.setAttribute('aria-expanded', 'true');
}
function closeNav() {
    document.body.classList.remove('nav-open');
    const btn = document.getElementById('navLogoBtn');
    if (btn)
        btn.setAttribute('aria-expanded', 'false');
}
function toggleNav() {
    if (document.body.classList.contains('nav-open'))
        closeNav();
    else
        openNav();
}
function toggleHalcyonNav() {
    toggleNav();
}
function playDossierBoot(renderFn) {
    const content = document.getElementById('content');
    if (!content)
        return;
    const lines = [
        { text: 'CONNEXION AUX SERVEURS HALCYON…' },
        { text: "VÉRIFICATION D'HABILITATION EN COURS…" },
        { text: 'NIVEAU D’ACCÈS REQUIS : OMEGA' },
        { text: '⚠ ACCÈS NON AUTORISÉ DÉTECTÉ — TENTATIVE JOURNALISÉE', warn: true },
        { text: 'DÉCHIFFREMENT DES ARCHIVES…' },
    ];
    const dock = ensureHalcyonLogoDock();
    dock.classList.remove('docked');
    content.innerHTML = `
    <div class="dossier-boot cyber-glitch" id="dossierBootPanel">
      <div class="dossier-boot-warn">⚠ SYSTÈME DE SÉCURITÉ HALCYON ⚠</div>
      <div class="dossier-boot-log" id="dossierBootLog"></div>
      <div class="dossier-boot-bar"><div class="dossier-boot-bar-fill" id="dossierBootFill"></div></div>
      <div class="dossier-boot-pct" id="dossierBootPct">0%</div>
    </div>
  `;
    const shell = document.querySelector('.shell');
    if (shell)
        shell.classList.add('no-anim');
    const panel = document.getElementById('dossierBootPanel');
    void panel.offsetWidth;
    const rect = panel.getBoundingClientRect();
    if (shell)
        shell.classList.remove('no-anim');
    dock.style.transition = 'none';
    setHalcyonLogoPos(dock, (rect.bottom + 16) + 'px', (rect.left + rect.width / 2) + 'px', '90px', true);
    void dock.offsetWidth;
    dock.style.transition = '';
    const logEl = document.getElementById('dossierBootLog');
    const fillEl = document.getElementById('dossierBootFill');
    const pctEl = document.getElementById('dossierBootPct');
    let i = 0;
    function step() {
        if (document.getElementById('dossierBootLog') !== logEl)
            return;
        if (i < lines.length) {
            const row = document.createElement('div');
            row.className = 'dossier-boot-line' + (lines[i].warn ? ' warn' : '');
            row.textContent = '> ' + lines[i].text;
            logEl.appendChild(row);
            i++;
            const pct = Math.round((i / lines.length) * 100);
            fillEl.style.width = pct + '%';
            pctEl.textContent = pct + '%';
            setTimeout(step, 230 + Math.random() * 180);
        }
        else {
            setTimeout(() => {
                if (document.getElementById('dossierBootLog') !== logEl)
                    return;
                const c = document.getElementById('content');
                setHalcyonLogoPos(dock, '20px', '20px', '46px', false);
                dock.classList.add('docked');
                if (c) {
                    c.innerHTML = renderFn();
                    c.scrollTop = 0;
                    initCityPage(true);
                }
            }, 420);
        }
    }
    step();
}
const CONTINENT_NAME = 'Aeloria';
const WORLD_W = 1300, WORLD_H = 760;
const TM_W = 1000, TM_H = 560, TM_LEVELS = 9;
const TM_GW = 320, TM_GH = 180;
let tmState = null;
let tmMarkers = [];
let tmMoved = false;
let tmTerrain = null;
let tmBooting = false;
let tmHandoff = false;
function tmRefreshMarkers() {
    const mk = document.querySelector('.tm-markers');
    if (!tmTerrain || !mk)
        return;
    tmMarkers = tmPlaceMarkers(tmTerrain);
    mk.innerHTML = tmMarkers.map(tmMarkerHtml).join('');
}
function tmSeeded(seed) {
    let s = seed >>> 0;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}
function tmSmoothstep(a, b, x) {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
}
function tmHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}
function tmBuildTerrain() {
    const gw = TM_GW, gh = TM_GH;
    const rnd = tmSeeded(20240);
    const LAT = 64;
    const lat = new Float32Array(LAT * LAT);
    for (let i = 0; i < lat.length; i++)
        lat[i] = rnd();
    const smooth = (t) => t * t * (3 - 2 * t);
    const vnoise = (x, y) => {
        const xi = Math.floor(x), yi = Math.floor(y);
        const xf = x - xi, yf = y - yi;
        const x0 = xi & (LAT - 1), y0 = yi & (LAT - 1), x1 = (x0 + 1) & (LAT - 1), y1 = (y0 + 1) & (LAT - 1);
        const a = lat[y0 * LAT + x0], b = lat[y0 * LAT + x1], c = lat[y1 * LAT + x0], d = lat[y1 * LAT + x1];
        const u = smooth(xf), v = smooth(yf);
        return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
    const fbm = (x, y, oct) => {
        let amp = 0.5, f = 1, s = 0, n = 0;
        for (let o = 0; o < oct; o++) {
            s += amp * vnoise(x * f + o * 17.3, y * f + o * 9.1);
            n += amp;
            amp *= 0.5;
            f *= 2.05;
        }
        return s / n;
    };
    const grid = new Float32Array(gw * gh);
    for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
            const nx = x / (gw - 1), ny = y / (gh - 1);
            const u = nx * 4.3, v = ny * 4.3 * (TM_H / TM_W);
            const wx = (fbm(u * 0.6 + 3.1, v * 0.6 + 1.7, 3) - 0.5) * 0.6;
            const wy = (fbm(u * 0.6 + 8.3, v * 0.6 + 4.2, 3) - 0.5) * 0.6;
            const base = fbm(u + wx, v + wy, 4);
            const ridge = 1 - Math.abs(2 * fbm(u * 1.6 + wx + 11, v * 1.6 + wy + 5, 3) - 1);
            const rr = Math.hypot((nx - 0.5) / 0.5, (ny - 0.5) / 0.55) + (fbm(u * 0.8 + 20, v * 0.8 + 9, 3) - 0.5) * 0.55;
            const mask = 1 - tmSmoothstep(0.55, 1.1, rr);
            grid[y * gw + x] = base * 0.55 + ridge * ridge * 0.22 * mask + mask * 0.7;
        }
    }
    const sorted = Float32Array.from(grid).sort();
    const quant = (q) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];
    const cuts = [0.46, 0.55, 0.63, 0.70, 0.76, 0.82, 0.875, 0.925, 0.965].map(quant);
    const lineCuts = [];
    for (let q = 0.03; q < 0.47; q += 0.03)
        lineCuts.push(quant(q));
    const hAt = (wx, wy) => {
        const gx = Math.min(gw - 1.001, Math.max(0, (wx / TM_W) * (gw - 1))), gy = Math.min(gh - 1.001, Math.max(0, (wy / TM_H) * (gh - 1)));
        const x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
        const a = grid[y0 * gw + x0], b = grid[y0 * gw + x0 + 1], c = grid[(y0 + 1) * gw + x0], d = grid[(y0 + 1) * gw + x0 + 1];
        return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    };
    return { grid, cuts, lineCuts, hAt };
}
function tmContours(grid, gw, gh, level) {
    const val = (x, y) => (x < 0 || y < 0 || x >= gw || y >= gh) ? -1e6 : grid[y * gw + x];
    const KW = gw + 3;
    const hKey = (x, y) => (y + 1) * KW + (x + 1);
    const vKey = (x, y) => 1e7 + (y + 1) * KW + (x + 1);
    const kA = [], kB = [], pts = [];
    const addSeg = (k1, x1, y1, k2, x2, y2) => {
        kA.push(k1);
        kB.push(k2);
        pts.push(x1, y1, x2, y2);
    };
    const t = (a, b) => { const d = b - a; return d === 0 ? 0.5 : Math.min(1, Math.max(0, (level - a) / d)); };
    for (let y = -1; y < gh; y++) {
        for (let x = -1; x < gw; x++) {
            const a = val(x, y), b = val(x + 1, y), c = val(x + 1, y + 1), d = val(x, y + 1);
            const idx = (a >= level ? 1 : 0) | (b >= level ? 2 : 0) | (c >= level ? 4 : 0) | (d >= level ? 8 : 0);
            if (idx === 0 || idx === 15)
                continue;
            const T = () => [hKey(x, y), x + t(a, b), y];
            const R = () => [vKey(x + 1, y), x + 1, y + t(b, c)];
            const B = () => [hKey(x, y + 1), x + t(d, c), y + 1];
            const L = () => [vKey(x, y), x, y + t(a, d)];
            const link = (p, q) => addSeg(p[0], p[1], p[2], q[0], q[1], q[2]);
            switch (idx) {
                case 1:
                    link(L(), T());
                    break;
                case 2:
                    link(T(), R());
                    break;
                case 3:
                    link(L(), R());
                    break;
                case 4:
                    link(R(), B());
                    break;
                case 5:
                    if ((a + b + c + d) / 4 >= level) {
                        link(T(), R());
                        link(L(), B());
                    }
                    else {
                        link(L(), T());
                        link(R(), B());
                    }
                    break;
                case 6:
                    link(T(), B());
                    break;
                case 7:
                    link(L(), B());
                    break;
                case 8:
                    link(L(), B());
                    break;
                case 9:
                    link(T(), B());
                    break;
                case 10:
                    if ((a + b + c + d) / 4 >= level) {
                        link(L(), T());
                        link(R(), B());
                    }
                    else {
                        link(T(), R());
                        link(L(), B());
                    }
                    break;
                case 11:
                    link(R(), B());
                    break;
                case 12:
                    link(L(), R());
                    break;
                case 13:
                    link(T(), R());
                    break;
                case 14:
                    link(L(), T());
                    break;
            }
        }
    }
    const n = kA.length;
    const adj = new Map();
    for (let i = 0; i < n; i++) {
        (adj.get(kA[i]) || adj.set(kA[i], []).get(kA[i])).push(i);
        (adj.get(kB[i]) || adj.set(kB[i], []).get(kB[i])).push(i);
    }
    const used = new Uint8Array(n);
    const loops = [];
    for (let i = 0; i < n; i++) {
        if (used[i])
            continue;
        const loop = [pts[i * 4], pts[i * 4 + 1]];
        let seg = i, head = kB[i], hx = pts[i * 4 + 2], hy = pts[i * 4 + 3];
        used[seg] = 1;
        for (;;) {
            loop.push(hx, hy);
            const next = (adj.get(head) || []).find(s => !used[s]);
            if (next === undefined)
                break;
            seg = next;
            used[seg] = 1;
            if (kA[seg] === head) {
                head = kB[seg];
                hx = pts[seg * 4 + 2];
                hy = pts[seg * 4 + 3];
            }
            else {
                head = kA[seg];
                hx = pts[seg * 4];
                hy = pts[seg * 4 + 1];
            }
        }
        loops.push(loop);
    }
    return loops;
}
function tmLoopsToPath(loops, minPts, step) {
    const sx = TM_W / (TM_GW - 1), sy = TM_H / (TM_GH - 1);
    const f = (v) => (Math.round(v * 10) / 10).toString();
    let d = '';
    for (const loop of loops) {
        const pts = [];
        for (let i = 0; i < loop.length; i += 2 * step)
            pts.push(loop[i] * sx, loop[i + 1] * sy);
        const n = pts.length / 2;
        if (n < minPts)
            continue;
        const mx = (i, j) => (pts[((i % n) * 2)] + pts[((j % n) * 2)]) / 2;
        const my = (i, j) => (pts[((i % n) * 2) + 1] + pts[((j % n) * 2) + 1]) / 2;
        d += `M${f(mx(n - 1, 0))} ${f(my(n - 1, 0))}`;
        for (let i = 0; i < n; i++)
            d += `Q${f(pts[i * 2])} ${f(pts[i * 2 + 1])} ${f(mx(i, i + 1))} ${f(my(i, i + 1))}`;
        d += 'Z';
    }
    return d;
}
function tmBuildBaseSvg(t) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${TM_W} ${TM_H}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('class', 'tm-base');
    let minor = '', major = '';
    t.lineCuts.forEach((c, i) => {
        const d = tmLoopsToPath(tmContours(t.grid, TM_GW, TM_GH, c), 8, 2);
        if (i % 4 === 0)
            major += d;
        else
            minor += d;
    });
    svg.innerHTML = `
    <defs><radialGradient id="tmOcean" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="#04202c"/><stop offset="1" stop-color="#010a10"/></radialGradient></defs>
    <rect width="${TM_W}" height="${TM_H}" fill="url(#tmOcean)"/>
    <path d="${minor}" fill="none" stroke="#2aa6bf" stroke-opacity="0.55" stroke-width="0.8" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    <path d="${major}" fill="none" stroke="#5fd9ee" stroke-opacity="0.85" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
    return svg;
}
function tmBuildLayerSvg(t, k) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${TM_W} ${TM_H}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    const d = tmLoopsToPath(tmContours(t.grid, TM_GW, TM_GH, t.cuts[k]), 7, 1);
    const gv = 36 + 168 * Math.pow(k / (t.cuts.length - 1), 1.35);
    const rgb = (m, tint) => {
        const r = tint ? tint[0] : gv * 1.0, g = tint ? tint[1] : gv * 0.985, b = tint ? tint[2] : gv * 0.97;
        return `rgb(${Math.min(255, Math.round(r * m))},${Math.min(255, Math.round(g * m))},${Math.min(255, Math.round(b * m))})`;
    };
    const orange = k === 2 || k === 5;
    const id = 'tmL' + k;
    svg.innerHTML = `
    <defs>
      <path id="${id}" d="${d}" fill-rule="evenodd"/>
      <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${TM_W}" y2="${TM_H}">
        <stop offset="0" stop-color="${rgb(1.2)}"/><stop offset="1" stop-color="${rgb(0.82)}"/>
      </linearGradient>
    </defs>
    <use href="#${id}" x="5.5" y="11" fill="#000" fill-opacity="0.12"/>
    <use href="#${id}" x="3.5" y="7" fill="#000" fill-opacity="0.22"/>
    <use href="#${id}" x="2" y="4" fill="#000" fill-opacity="0.34"/>
    <use href="#${id}" x="2.4" y="3.6" fill="${rgb(0.4)}"/>
    <use href="#${id}" x="1.6" y="2.4" fill="${rgb(0.5)}"/>
    <use href="#${id}" x="0.8" y="1.2" fill="${rgb(0.6)}"/>
    <use href="#${id}" x="-0.9" y="-0.9" fill="${orange ? rgb(1, [255, 150, 72]) : rgb(1.55)}"/>
    <use href="#${id}" fill="url(#${id}g)"/>`;
    return svg;
}
function tmIsCityEntry(e) {
    return e.id === 'novelance' || e.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase() === 'novelance';
}
function tmPlaceMarkers(t) {
    const levelAt = (wx, wy) => {
        const h = t.hAt(wx, wy);
        let n = 0;
        while (n < t.cuts.length && h >= t.cuts[n])
            n++;
        return n;
    };
    let sx = 0, sy = 0, sn = 0;
    for (let y = 0; y < TM_GH; y += 2)
        for (let x = 0; x < TM_GW; x += 2)
            if (t.grid[y * TM_GW + x] >= t.cuts[5]) {
                sx += x;
                sy += y;
                sn++;
            }
    const hx = sn ? sx / sn : TM_GW / 2, hy = sn ? sy / sn : TM_GH / 2;
    // Novelance est une cité portuaire : on la pose sur la côte, au bord de l'océan
    // (pas dans les terres), du côté le plus proche du cœur des hauteurs.
    const sea = t.cuts[0], N = TM_GW * TM_GH;
    const ocean = new Uint8Array(N);
    const dist = new Int16Array(N).fill(-1);
    let q = [];
    const seed = (x, y) => { const i = y * TM_GW + x; if (!ocean[i] && t.grid[i] < sea) {
        ocean[i] = 1;
        q.push(i);
    } };
    for (let x = 0; x < TM_GW; x++) {
        seed(x, 0);
        seed(x, TM_GH - 1);
    }
    for (let y = 0; y < TM_GH; y++) {
        seed(0, y);
        seed(TM_GW - 1, y);
    }
    for (let h = 0; h < q.length; h++) {
        const i = q[h], cx = i % TM_GW, cy = (i / TM_GW) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = cx + dx, ny = cy + dy;
            if (nx < 0 || ny < 0 || nx >= TM_GW || ny >= TM_GH)
                continue;
            const j = ny * TM_GW + nx;
            if (!ocean[j] && t.grid[j] < sea) {
                ocean[j] = 1;
                q.push(j);
            }
        }
    }
    q = q.filter(i => { dist[i] = 0; return true; });
    for (let h = 0; h < q.length; h++) {
        const i = q[h], cx = i % TM_GW, cy = (i / TM_GW) | 0;
        for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
                const nx = cx + dx, ny = cy + dy;
                if (nx < 0 || ny < 0 || nx >= TM_GW || ny >= TM_GH)
                    continue;
                const j = ny * TM_GW + nx;
                if (dist[j] < 0) {
                    dist[j] = dist[i] + 1;
                    q.push(j);
                }
            }
    }
    let bestScore = -1e9, bcx = -1, bcy = -1;
    for (let y = 14; y < TM_GH - 14; y += 2)
        for (let x = 30; x < TM_GW - 30; x += 2) {
            const i = y * TM_GW + x;
            if (t.grid[i] < sea || t.grid[i] >= t.cuts[3] || dist[i] < 6 || dist[i] > 11)
                continue;
            let land = 0;
            for (let yy = -20; yy <= 20; yy += 4)
                for (let xx = -20; xx <= 20; xx += 4) {
                    const a = x + xx, b = y + yy;
                    if (a >= 0 && b >= 0 && a < TM_GW && b < TM_GH && t.grid[b * TM_GW + a] >= sea)
                        land++;
                }
            const score = land - 0.3 * Math.hypot(x - hx, y - hy);
            if (score > bestScore) {
                bestScore = score;
                bcx = x;
                bcy = y;
            }
        }
    if (bcx < 0) {
        bcx = Math.round(hx);
        bcy = Math.round(hy);
    }
    const city = {
        id: 'novelance', label: 'Novelance', caption: 'Cité-bastion de Halcyon', kind: 'city', route: 'novelance',
        x: bcx * TM_W / (TM_GW - 1), y: bcy * TM_H / (TM_GH - 1), level: 0,
    };
    city.level = levelAt(city.x, city.y);
    const out = [city];
    ENTRIES.filter(e => e.cat === 'lieux' && !tmIsCityEntry(e)).forEach(e => {
        const rnd = tmSeeded(tmHash(e.id));
        let best = null;
        for (let tries = 0; tries < 260; tries++) {
            const x = TM_W * (0.16 + rnd() * 0.68), y = TM_H * (0.18 + rnd() * 0.64);
            const need = tries < 120 ? 3 : 2;
            if (levelAt(x, y) < need)
                continue;
            if (out.some(m => Math.hypot(m.x - x, m.y - y) < 120))
                continue;
            best = { x, y };
            break;
        }
        if (!best)
            best = { x: TM_W * (0.3 + rnd() * 0.4), y: TM_H * (0.3 + rnd() * 0.4) };
        out.push({ id: e.id, label: e.name, caption: e.tagline || 'Lieu', kind: 'place', route: 'entry-' + e.id, x: best.x, y: best.y, level: levelAt(best.x, best.y) });
    });
    return out;
}
function tmMarkerHtml(m) {
    const icon = m.kind === 'city'
        ? '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'
        : '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>';
    return `
    <div class="tm-mk" style="left:${(m.x / TM_W * 100).toFixed(2)}%; top:${(m.y / TM_H * 100).toFixed(2)}%; --d:${(m.level / TM_LEVELS).toFixed(3)}">
      <div class="tm-mk-in" onclick="tmOpenMarker('${escAttr(m.id)}')">
        <div class="tm-hex"><svg viewBox="0 0 44 50">
          <polygon points="22,2 41,13 41,37 22,48 3,37 3,13" fill="rgba(4,42,56,0.9)" stroke="#35c7e0" stroke-width="2.4"/>
          <polygon points="22,7 36.5,15.5 36.5,34.5 22,43 7.5,34.5 7.5,15.5" fill="none" stroke="rgba(53,199,224,0.45)" stroke-width="1"/>
          <g transform="translate(10 13)" fill="none" stroke="#e6fbff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</g>
        </svg></div>
        <div class="tm-mk-label"><b>${esc(m.label)}</b><small>${esc(m.caption)}</small></div>
      </div>
    </div>`;
}
function tmOpenMarker(id) {
    if (tmMoved)
        return;
    const m = tmMarkers.find(x => x.id === id);
    if (!m)
        return;
    if (m.kind === 'city' && tmState) {
        const go = m.route;
        tmState.zoomInto(m.x, m.y, () => navigate(go));
        return;
    }
    navigate(m.route);
}
const TM_TABS = [
    { label: 'Carte', route: 'carte' },
    { label: 'Lieux', route: 'cat-lieux' },
    { label: 'Chronologie', route: 'chronologie' },
    { label: 'Organisations', route: 'organisations' },
    { label: 'Codex', route: 'home' },
];
function mapOverlayHtml() {
    return `
    <div class="tm-stage" id="tmStage"><div class="tm-world" id="tmWorld"></div></div>
    <div class="tm-vignette"></div>
    <button class="tm-close" onclick="navigate('home')" aria-label="Fermer la carte">✕</button>
    <div class="tm-title"><b>${esc(CONTINENT_NAME)}</b><span>Relevé topographique</span></div>
    <nav class="tm-tabs">
      ${TM_TABS.map((t, i) => `<a class="tm-tab${i === 0 ? ' active' : ''}" onclick="navigate('${t.route}')">${esc(t.label)}</a>`).join('')}
    </nav>
    <div class="tm-legend" id="tmLegend">
      <div class="tm-legend-title">Légende</div>
      <div class="tm-legend-row"><svg viewBox="0 0 44 50"><polygon points="22,2 41,13 41,37 22,48 3,37 3,13" fill="rgba(4,42,56,0.9)" stroke="#35c7e0" stroke-width="3"/><g transform="translate(10 13)" fill="none" stroke="#e6fbff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.5"/></g></svg>Cité</div>
      <div class="tm-legend-row"><svg viewBox="0 0 44 50"><polygon points="22,2 41,13 41,37 22,48 3,37 3,13" fill="rgba(4,42,56,0.9)" stroke="#35c7e0" stroke-width="3"/><g transform="translate(10 13)" fill="none" stroke="#e6fbff" stroke-width="2.2" stroke-linecap="round"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></g></svg>Lieu</div>
      <div class="tm-legend-alt"><span>Altitude</span><i></i><em><u>bas</u><u>haut</u></em></div>
    </div>
    <div class="tm-hints">
      <span onclick="tmState && tmState.recenter()">Recentrer</span>
      <span onclick="tmState && tmState.toggleLegend()">Légende</span>
      <span onclick="navigate('home')">Retour</span>
    </div>
    <div class="tm-loading" id="tmLoading">Relevé topographique…</div>
  `;
}
function openMapOverlay() {
    let overlay = document.getElementById('mapOverlay');
    if (overlay && (overlay.classList.contains('open') || tmBooting)) {
        tmRefreshMarkers();
        return;
    }
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'mapOverlay';
        document.body.appendChild(overlay);
    }
    overlay.className = 'tm-overlay';
    overlay.innerHTML = mapOverlayHtml();
    document.body.style.overflow = 'hidden';
    tmBooting = true;
    requestAnimationFrame(() => {
        overlay.classList.add('open');
        setTimeout(() => { initTerrainMap(); tmBooting = false; }, 80);
    });
}
function initTerrainMap() {
    const overlay = document.getElementById('mapOverlay');
    const stage = document.getElementById('tmStage');
    const world = document.getElementById('tmWorld');
    if (!overlay || !stage || !world || !overlay.classList.contains('open') || world.childElementCount > 0)
        return;
    const terrain = tmBuildTerrain();
    tmTerrain = terrain;
    world.appendChild(tmBuildBaseSvg(terrain));
    for (let k = 0; k < terrain.cuts.length; k++) {
        const layer = document.createElement('div');
        layer.className = 'tm-layer';
        layer.style.setProperty('--i', String(k));
        layer.style.setProperty('--d', ((k + 1) / TM_LEVELS).toFixed(3));
        layer.appendChild(tmBuildLayerSvg(terrain, k));
        world.appendChild(layer);
    }
    tmMarkers = tmPlaceMarkers(terrain);
    const mk = document.createElement('div');
    mk.className = 'tm-markers';
    mk.innerHTML = tmMarkers.map(tmMarkerHtml).join('');
    world.appendChild(mk);
    const cam = { s: 1, x: 0, y: 0 };
    let minS = 1, maxS = 3;
    const clampCam = () => {
        const vw = stage.clientWidth, vh = stage.clientHeight;
        cam.s = Math.min(maxS, Math.max(minS, cam.s));
        cam.x = Math.min(0, Math.max(vw - TM_W * cam.s, cam.x));
        cam.y = Math.min(0, Math.max(vh - TM_H * cam.s, cam.y));
    };
    const apply = () => {
        world.style.transform = `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`;
        world.style.setProperty('--inv', String(1 / cam.s));
    };
    const fit = () => {
        const vw = stage.clientWidth, vh = stage.clientHeight;
        minS = Math.max(vw / TM_W, vh / TM_H) * 1.02;
        maxS = minS * 3.2;
        cam.s = Math.max(cam.s, minS);
        clampCam();
        apply();
    };
    fit();
    cam.s = minS;
    cam.x = (stage.clientWidth - TM_W * cam.s) / 2;
    cam.y = (stage.clientHeight - TM_H * cam.s) / 2;
    clampCam();
    apply();
    let tween = 0;
    const recenter = () => {
        cancelAnimationFrame(tween);
        const from = { ...cam };
        const to = { s: minS, x: (stage.clientWidth - TM_W * minS) / 2, y: (stage.clientHeight - TM_H * minS) / 2 };
        const t0 = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - t0) / 650), e = 1 - Math.pow(1 - t, 3);
            cam.s = from.s + (to.s - from.s) * e;
            cam.x = from.x + (to.x - from.x) * e;
            cam.y = from.y + (to.y - from.y) * e;
            clampCam();
            apply();
            if (t < 1)
                tween = requestAnimationFrame(step);
        };
        tween = requestAnimationFrame(step);
    };
    const zoomInto = (wx, wy, cb) => {
        if (overlay.classList.contains('tm-diving'))
            return;
        cancelAnimationFrame(tween);
        overlay.classList.add('tm-diving');
        tmHandoff = true;
        const from = { ...cam };
        const sEnd = maxS * 0.92;
        const p0 = { x: cam.x + wx * cam.s, y: cam.y + wy * cam.s };
        const p1 = { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
        const DUR = 1900, SWITCH = 0.4;
        const t0 = performance.now();
        let switched = false;
        const step = (now) => {
            const t = Math.min(1, (now - t0) / DUR);
            const e = t * t * t * (t * (6 * t - 15) + 10);
            const s = from.s * Math.pow(sEnd / from.s, e);
            cam.s = s;
            cam.x = p0.x + (p1.x - p0.x) * e - wx * s;
            cam.y = p0.y + (p1.y - p0.y) * e - wy * s;
            clampCam();
            apply();
            if (!switched && t >= SWITCH) {
                switched = true;
                cb();
            }
            if (t < 1) {
                tween = requestAnimationFrame(step);
                return;
            }
            // la ville recouvre maintenant entièrement la carte : on retire la carte du monde
            tmHandoff = false;
            const el = document.getElementById('mapOverlay');
            const r = location.hash.replace(/^#/, '');
            if (r === 'carte') {
                overlay.classList.remove('tm-diving');
                return;
            }
            cleanupMap();
            if (el)
                el.remove();
            if (r !== 'novelance')
                document.body.style.overflow = '';
        };
        tween = requestAnimationFrame(step);
    };
    let dragging = false, down = null;
    const onDown = (e) => { dragging = true; tmMoved = false; down = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; cancelAnimationFrame(tween); };
    const onMove = (e) => {
        const r = stage.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        pointer.inside = true;
        if (!dragging || !down)
            return;
        const dx = e.clientX - down.x, dy = e.clientY - down.y;
        if (Math.hypot(dx, dy) > 5) {
            tmMoved = true;
            stage.classList.add('dragging');
        }
        cam.x = down.cx + dx;
        cam.y = down.cy + dy;
        clampCam();
        apply();
    };
    const onUp = () => { dragging = false; down = null; stage.classList.remove('dragging'); setTimeout(() => { tmMoved = false; }, 0); };
    const onLeave = () => { pointer.inside = false; };
    const onWheel = (e) => {
        e.preventDefault();
        cancelAnimationFrame(tween);
        const r = stage.getBoundingClientRect();
        const mx = e.clientX - r.left, my = e.clientY - r.top;
        const ns = Math.min(maxS, Math.max(minS, cam.s * (e.deltaY > 0 ? 0.9 : 1.1)));
        const k = ns / cam.s;
        cam.x = mx - (mx - cam.x) * k;
        cam.y = my - (my - cam.y) * k;
        cam.s = ns;
        clampCam();
        apply();
    };
    const toggleLegend = () => { const l = document.getElementById('tmLegend'); if (l)
        l.classList.toggle('hidden'); };
    const pointer = { x: 0, y: 0, inside: false };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const loop = (now) => {
        const tx = pointer.inside ? pointer.x : Math.sin(now * 0.00023) * 0.4;
        const ty = pointer.inside ? pointer.y : Math.cos(now * 0.00031) * 0.28;
        cur.x += (tx - cur.x) * 0.06;
        cur.y += (ty - cur.y) * 0.06;
        world.style.setProperty('--px', (-cur.x * 26).toFixed(2) + 'px');
        world.style.setProperty('--py', (-cur.y * 18).toFixed(2) + 'px');
        raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', fit);
    tmState = {
        recenter, toggleLegend, zoomInto,
        cleanup() {
            cancelAnimationFrame(raf);
            cancelAnimationFrame(tween);
            stage.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            stage.removeEventListener('pointerleave', onLeave);
            stage.removeEventListener('wheel', onWheel);
            window.removeEventListener('resize', fit);
        },
    };
    requestAnimationFrame(() => {
        overlay.classList.add('tm-ready');
        const loading = document.getElementById('tmLoading');
        if (loading)
            loading.remove();
    });
    setTimeout(() => { try {
        nvGetCity();
    }
    catch (_e) { } }, 1500);
}
function cleanupMap() {
    if (tmState) {
        tmState.cleanup();
        tmState = null;
    }
    tmTerrain = null;
    tmBooting = false;
}
function closeMapOverlay() {
    const overlay = document.getElementById('mapOverlay');
    if (!overlay)
        return;
    if (tmHandoff)
        return;
    cleanupMap();
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { const el = document.getElementById('mapOverlay'); if (el && !el.classList.contains('open'))
        el.remove(); }, 420);
}
const NOVELANCE_DISTRICTS = [
    { id: 'centre', label: 'QG de Halcyon', color: '#e8dcd8',
        desc: "Le cœur du pouvoir de Novelance : sièges administratifs et laboratoires de Halcyon, protégés par plusieurs anneaux de sécurité concentriques. Personne n'y entre sans habilitation." },
    { id: 'superieurs', label: 'Quartier supérieur', color: '#b4394a',
        desc: "Résidences des dirigeants, des cadres de Halcyon et des hybrides de haut rang, à l'ombre immédiate du centre politique. L'architecture y est aussi imposante que surveillée." },
    { id: 'intermediaires', label: 'Quartiers intermédiaires', color: '#c97f42',
        desc: "Commerces, écoles et logements de la classe moyenne de la cité — le tissu le plus animé de Novelance, entre les fastes du centre et la densité des faubourgs." },
    { id: 'populaires', label: 'Quartiers populaires', color: '#6d7178',
        desc: "Le quotidien de la majorité des habitants : bâtiments plus anciens, plus denses, souvent hérités d'avant la reconstruction. C'est ici que bat le vrai pouls de la ville." },
    { id: 'industrielle', label: 'Zone portuaire', color: '#5c7789',
        desc: "Usines, entrepôts et quais qui alimentent Novelance en ressources et en Essence. Le trafic y est incessant, jour et nuit, entre les cargos et les convois vers le centre." },
    { id: 'ruines', label: 'Ancienne cité (ruines)', color: '#4a2c37',
        desc: "Les vestiges de la ville d'avant la chute, jamais totalement reconstruits ni abandonnés. Certains y vivent encore, en marge de la Novelance officielle." },
    { id: 'faubourgs', label: 'Extérieur', color: '#5a6b4a',
        desc: "La ceinture extérieure de la cité : lotissements épars, entrepôts et petites exploitations qui s'étendent bien au-delà des remparts, là où Novelance se dissout peu à peu dans la campagne." },
    { id: 'plage', label: 'Plage', color: '#e3c23c',
        desc: "La bande de sable qui longe le sud-est de la cité, entre les remparts et l'océan. Promenade des habitants le jour, terrain de patrouille de Halcyon la nuit." },
];
const NV_W = 2000, NV_H = 1125;
const NV_GW = 400, NV_GH = 225, NV_CELL = NV_W / NV_GW;
const NV_FOCUS = [1000, 545];
/* Plan d'après le schéma dessiné à la main : coordonnées du schéma (image 1160x830)
   converties en coordonnées du monde par NV_K / NV_OX / NV_OY. Rouge = contours de la
   cité, quartier supérieur et QG ; zone portuaire à l'est ; plage au sud-est ; la mer
   est à l'est et au sud ; les traits noirs sont les routes de l'extérieur. */
const NV_K = 1.5, NV_OX = 59.5, NV_OY = -100;
const NV_SK = {
  city: [[400,235],[430,228],[470,238],[500,236],[520,236],[555,238],[575,232],[580,208],[610,186],[645,178],[680,175],[705,160],[740,168],[765,190],[780,222],[790,252],[795,290],[790,330],[780,365],[776,385],[780,410],[795,416],[790,430],[770,445],[755,468],[745,490],[725,510],[722,528],[690,525],[660,535],[620,560],[590,600],[560,640],[520,680],[512,690],[470,650],[430,640],[415,610],[415,562],[400,545],[365,545],[335,505],[315,477],[313,455],[336,445],[346,425],[360,400],[355,380],[350,358],[356,330],[385,322],[393,290],[392,250]],
  portTop: [[792,262],[808,240],[814,216],[840,210],[862,212],[880,235],[886,255],[866,262],[850,270],[866,282],[886,285],[880,300],[868,310],[832,310],[826,320],[836,332],[890,322],[886,345],[850,350],[820,356],[814,390],[830,415],[846,425],[846,431],[820,436],[800,422],[792,410],[780,385],[790,330],[795,290]],
  portBottom: [[792,432],[810,450],[832,466],[862,466],[882,455],[905,455],[930,480],[945,512],[942,552],[918,590],[912,622],[850,606],[790,590],[760,570],[736,542],[722,530],[725,510],[745,490],[755,468],[770,445]],
  beach: [[512,690],[520,680],[560,640],[590,600],[620,560],[660,535],[690,525],[722,525],[722,541],[690,556],[657,570],[655,592],[635,618],[650,640],[640,652],[615,650],[590,658],[580,682],[560,695],[545,705],[535,722]],
  sea: [[815,213],[850,130],[880,40],[900,-60],[930,-400],[1600,-400],[1600,1400],[430,1400],[450,1000],[470,860],[505,775],[535,722],[545,705],[560,695],[580,682],[590,658],[615,650],[640,652],[650,640],[635,618],[655,592],[657,570],[690,556],[722,541],[800,430],[800,300]],
  upper: { c: [638,390], rx: 108, ry: 80 },
  hq: { c: [571,403], rx: 41, ry: 32 },
  roads: [
    [[555,-90],[560,0],[570,12],[610,22],[660,50],[685,90],[700,110],[740,130],[775,175],[792,212]],
    [[-70,60],[62,96],[110,140],[170,185],[230,208],[300,218],[360,232],[395,248]],
    [[-60,345],[0,360],[15,375],[40,395],[55,420],[75,455],[120,470],[150,485],[165,520],[175,555],[190,580],[205,610],[210,650],[225,705],[245,730],[275,765],[300,795],[330,802],[350,812],[375,802],[415,800],[440,775],[460,740],[500,724],[527,722]],
    [[300,795],[288,830],[280,900]],
  ],
};
const NV_DIDS = ['centre', 'superieurs', 'intermediaires', 'populaires', 'industrielle', 'ruines', 'faubourgs', 'plage'];
const NV_BORDER = {
    centre: '#fff1d0', superieurs: '#ff6a78', intermediaires: '#ffa35a', populaires: '#9fb4c7',
    industrielle: '#6ac3e6', ruines: '#c986ad', faubourgs: '#9cc27a', plage: '#ffe27a',
};
const NV_STYLE = {
    centre: { ang: 12, sp: 13, empty: 0.08, f: [0.5, 0.85], n: 2, fill: '#f7d43c' },
    superieurs: { ang: 38, sp: 19, empty: 0.3, f: [0.3, 0.6], n: 1, fill: '#f3cd30' },
    intermediaires: { ang: -8, sp: 15, empty: 0.2, f: [0.4, 0.8], n: 2, fill: '#f2cf2e' },
    populaires: { ang: 24, sp: 12, empty: 0.15, f: [0.45, 0.85], n: 2, fill: '#efca2a' },
    industrielle: { ang: 0, sp: 24, empty: 0.2, f: [0.55, 0.9], n: 1, fill: '#e9a926' },
    ruines: { ang: 57, sp: 18, empty: 0.5, f: [0.3, 0.6], n: 1, fill: '#9c7b24', rubble: true },
    faubourgs: { ang: 18, sp: 30, empty: 0.6, f: [0.12, 0.3], n: 1, fill: '#e3c23c' },
  plage: { ang: 0, sp: 34, empty: 0.88, f: [0.2, 0.4], n: 1, fill: '#e3c23c' },
};const NV_CATS = [
    { id: 'commerce', label: 'Commerces', red: false, icon: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>' },
    { id: 'halcyon', label: 'Halcyon', red: true, icon: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>' },
    { id: 'transport', label: 'Transports', red: false, icon: '<rect x="6" y="4" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l-2 2M15 20l2 2"/><circle cx="9.5" cy="14.5" r="0.8"/><circle cx="14.5" cy="14.5" r="0.8"/>' },
    { id: 'service', label: 'Services', red: false, icon: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>' },
    { id: 'industrie', label: 'Industrie', red: false, icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>' },
    { id: 'danger', label: 'Zones à risque', red: true, icon: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>' },
];
const NV_FLOORS = [
    { id: 'all', label: 'Toute la ville', districts: NV_DIDS.slice(),
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>' },
    { id: 'haute', label: 'Haute ville', districts: ['centre', 'superieurs'],
        icon: '<path d="M12 3v18M8 21h8M9 8h6M7 13h10"/>' },
    { id: 'mediane', label: 'Ville médiane', districts: ['intermediaires', 'industrielle'],
        icon: '<path d="M5 21V8l7-4 7 4v13M9 21v-6h6v6M9 11h.01M15 11h.01"/>' },
    { id: 'basse', label: 'Basse ville', districts: ['populaires','faubourgs','ruines','plage'],
        icon: '<path d="M3 21V12l5-4 5 4v9M13 21v-7l4-3 4 3v7M2 21h20"/>' },
    { id: 'sous', label: 'Souterrains', districts: [],
        icon: '<path d="M5 21V11a7 7 0 0 1 14 0v10"/><path d="M9 21v-6h6v6"/>' },
];
const NV_POIS = [
    { id: 'hq', important: true, name: 'Quartier général de Halcyon', cat: 'halcyon', district: 'centre', zone: 'centre', at: null, desc: "Le siège de l'organisation : bureaux de commandement et laboratoires, derrière plusieurs anneaux de sécurité." },
    { id: 'palais', name: 'Palais administratif', cat: 'halcyon', district: 'centre', zone: 'centre', at: null, desc: "Les services qui gèrent la cité au quotidien, sous la tutelle directe de Halcyon." },
    { id: 'controle', name: 'Poste de contrôle central', cat: 'danger', district: 'centre', zone:'superieurs', at: null, desc: "Dernier filtre avant le cœur de la cité : habilitation exigée, aucune exception." },
    { id: 'residences', important: true, name: 'Résidences des dirigeants', cat: 'halcyon', district: 'superieurs', zone: 'superieurs', at: null, desc: "Les demeures des cadres et des hybrides de haut rang, surveillées jour et nuit." },
    { id: 'galerie-haute', name: 'Galerie des Hauts-Quartiers', cat: 'commerce', district: 'superieurs', zone: 'superieurs', at: null, desc: "Boutiques de luxe et salons privés réservés à la haute société de Novelance." },
    { id: 'clinique', name: 'Clinique privée', cat: 'service', district: 'superieurs', zone: 'superieurs', at: null, desc: "Soins de pointe pour l'élite, avec un accès direct aux technologies de Halcyon." },
    { id: 'gare-cercle', name: 'Gare du Cercle', cat: 'transport', district: 'superieurs', zone: 'superieurs', at: null, desc: "Le terminal des lignes rapides qui relient les quartiers supérieurs au reste de la cité." },
    { id: 'marche-couvert', important: true, name: 'Grand marché couvert', cat: 'commerce', district: 'intermediaires', zone: 'intermediaires', at: null, desc: "Le plus fréquenté de la ville : étals, restauration et artisans sous une même halle." },
    { id: 'avenue-marchande', name: 'Avenue marchande', cat: 'commerce', district: 'intermediaires', zone: 'intermediaires', at: null, desc: "Boutiques, cafés et enseignes qui bordent la grande avenue." },
    { id: 'hopital', name: 'Hôpital général', cat: 'service', district: 'intermediaires', zone: 'intermediaires', at: null, desc: "L'établissement de soins ouvert à tous, toujours saturé." },
    { id: 'lycee', name: 'Lycée de Novelance', cat: 'service', district: 'intermediaires', zone: 'intermediaires', at: null, desc: "Là où se forment les futurs techniciens, chercheurs et soldats de la cité." },
    { id: 'station-centrale', name: 'Station Centrale', cat: 'transport', district: 'intermediaires', zone: 'intermediaires', at: null, desc: "Le grand nœud des transports en commun, entre la rocade et le centre." },
    { id: 'marche-ruelles', name: 'Marché des ruelles', cat: 'commerce', district: 'populaires', zone: 'populaires', at: null, desc: "Un dédale d'étals où l'on trouve de tout, souvent à moindre prix." },
    { id: 'puces', name: 'Marché aux puces', cat: 'commerce', district: 'populaires', zone: 'populaires', at: null, desc: "Récupération, troc et pièces détachées : l'économie parallèle des quartiers populaires." },
    { id: 'dispensaire', name: 'Dispensaire', cat: 'service', district: 'populaires', zone: 'populaires', at: null, desc: "Un centre de soins de quartier, tenu à bout de bras par des bénévoles." },
    { id: 'station-rocade', name: 'Station de la Rocade', cat: 'transport', district: 'populaires', zone: 'populaires', at: null, desc: "Dessert les quartiers populaires et les faubourgs par la grande rocade." },
    { id: 'usines', important: true, name: "Usines d'Essence", cat: 'industrie', district: 'industrielle', zone: 'industrielle', at: null, desc: "Les complexes qui transforment et distribuent l'Essence qui alimente la cité." },
    { id: 'entrepots', name: 'Entrepôts du port', cat: 'industrie', district: 'industrielle', zone: 'industrielle', at: null, desc: "Stockage des marchandises avant leur départ vers le centre ou le reste du monde." },
    { id: 'quais', important: true, name: 'Quais de chargement', cat: 'transport', district: 'industrielle', zone: 'industrielle', at: null, desc: "Cargos, grues et convois : le port ne dort jamais." },
    { id: 'depot', name: 'Dépôt de convois', cat: 'transport', district: 'industrielle', zone: 'industrielle', at: null, desc: "Point de départ des convois de ravitaillement vers le centre." },
    { id: 'vestiges', name: "Vestiges de l'ancienne cité", cat: 'danger', district: 'ruines', zone: 'ruines', at: null, desc: "Des bâtiments à moitié effondrés, que Halcyon ne patrouille presque jamais." },
    { id: 'squat', name: 'Quartier des squats', cat: 'service', district: 'ruines', zone: 'ruines', at: null, desc: "Ceux qui vivent en marge de la Novelance officielle s'y sont installés." },
    { id: 'marche-bordure', name: 'Marché de bordure', cat: 'commerce', district: 'faubourgs', zone: 'faubourgs', at: null, desc: "Les maraîchers et les petits commerçants des faubourgs y vendent leurs produits." },
    { id: 'exploitations', name: 'Exploitations agricoles', cat: 'industrie', district: 'faubourgs', zone: 'faubourgs', at: null, desc: "Champs et serres qui nourrissent une partie de la cité." },
    { id: 'gare-banlieue', name: 'Gare de banlieue', cat: 'transport', district: 'faubourgs', zone: 'faubourgs', at: null, desc: "Le dernier arrêt avant les routes qui filent vers l'horizon." },
    { id: 'poste-frontiere', name: 'Poste-frontière', cat: 'danger', district: 'faubourgs', zone: 'faubourgs', at: null, desc: "Un contrôle de Halcyon à la sortie de la cité, là où commence la zone non surveillée." },
    { id: 'sous-acces', name: "Accès — Cité d'en dessous", cat: 'transport', district: 'sous', zone: 'ruines', at: null, desc: "Un escalier dissimulé dans les ruines, qui descend vers les galeries de la Cité d'en dessous.", link: 'souterrains' },
    { id: 'sous-refuge', name: 'Refuge', cat: 'service', district: 'sous', zone: 'populaires', at: null, desc: "Un abri de fortune où trouvent asile ceux que la ville d'en haut ne veut plus voir." },
    { id: 'sous-marche', name: 'Marché clandestin', cat: 'commerce', district: 'sous', zone: 'intermediaires', at: null, desc: "Tout ce qui est interdit en surface s'y échange, à la lueur de lampes bricolées." },
    { id: 'sous-reservoirs', name: 'Réservoirs', cat: 'industrie', district: 'sous', zone: 'industrielle', at: null, desc: "D'anciennes cuves d'Essence, encore partiellement alimentées." },
    { id: 'sous-secure', name: 'Accès sécurisé de Halcyon', cat: 'halcyon', district: 'sous', zone: 'superieurs', at: null, desc: "Une entrée discrète sous le centre politique, que les habitants des galeries évitent." },
    { id: 'sous-galerie', name: 'Galerie corrompue', cat: 'danger', district: 'sous', zone: 'populaires', at: null, desc: "Une section des tunnels envahie par la Corruption : personne n'y retourne." },
    { id:'plage-promenade', name:'Promenade de la plage', cat:'commerce', district:'plage', zone:'plage', at:null, desc:"Kiosques, buvettes et terrasses face à l'océan : le seul endroit où la cité respire un peu." },
      { id:'plage-garde', name:'Poste de garde du littoral', cat:'danger', district:'plage', zone:'plage', at:null, desc:"Halcyon surveille la côte : rien n'entre ni ne sort par la mer sans son accord." },
];
const NV_TUNNELS = [
    ['sous-acces', 'sous-refuge'], ['sous-refuge', 'sous-marche'], ['sous-marche', 'sous-secure'],
    ['sous-marche', 'sous-reservoirs'], ['sous-reservoirs', 'sous-galerie'],
];
let nvFloor = 'all';
let nvFilters = { commerce: true, halcyon: true, transport: true, service: true, industrie: true, danger: true, routes: true, rues: true, batiments: true, limites: true, noms: true, souterrains: false };
let nvSel = null;
let nvMoved = false;
let nvState = null;
let nvBooting = false;
let nvCity = null;
function nvNoise(seed) {
    const rnd = tmSeeded(seed);
    const LAT = 64;
    const lat = new Float32Array(LAT * LAT);
    for (let i = 0; i < lat.length; i++)
        lat[i] = rnd();
    const smooth = (t) => t * t * (3 - 2 * t);
    const vnoise = (x, y) => {
        const xi = Math.floor(x), yi = Math.floor(y);
        const xf = x - xi, yf = y - yi;
        const x0 = xi & (LAT - 1), y0 = yi & (LAT - 1), x1 = (x0 + 1) & (LAT - 1), y1 = (y0 + 1) & (LAT - 1);
        const a = lat[y0 * LAT + x0], b = lat[y0 * LAT + x1], c = lat[y1 * LAT + x0], d = lat[y1 * LAT + x1];
        const u = smooth(xf), v = smooth(yf);
        return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
    return (x, y, oct) => {
        let amp = 0.5, f = 1, s = 0, n = 0;
        for (let o = 0; o < oct; o++) {
            s += amp * vnoise(x * f + o * 17.3, y * f + o * 9.1);
            n += amp;
            amp *= 0.5;
            f *= 2.05;
        }
        return s / n;
    };
}
function nvBlur(field, gw, gh) {
    const out = new Float32Array(field.length);
    for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
            let s = 0, c = 0;
            for (let dy = -1; dy <= 1; dy++) {
                const yy = y + dy;
                if (yy < 0 || yy >= gh)
                    continue;
                for (let dx = -1; dx <= 1; dx++) {
                    const xx = x + dx;
                    if (xx < 0 || xx >= gw)
                        continue;
                    s += field[yy * gw + xx];
                    c++;
                }
            }
            out[y * gw + x] = s / c;
        }
    }
    return out;
}
function nvModeFilter(label, gw, gh, passes) {
    let cur = label, nxt = new Uint8Array(label.length);
    const counts = new Uint8Array(9);
    for (let p = 0; p < passes; p++) {
        for (let y = 0; y < gh; y++) {
            for (let x = 0; x < gw; x++) {
                counts.fill(0);
                for (let dy = -1; dy <= 1; dy++) {
                    const yy = y + dy;
                    for (let dx = -1; dx <= 1; dx++) {
                        const xx = x + dx;
                        const l = (yy < 0 || yy >= gh || xx < 0 || xx >= gw) ? 0 : cur[yy * gw + xx];
                        counts[l]++;
                    }
                }
                let best = cur[y * gw + x], bc = counts[best];
                for (let l = 0; l < 9; l++)
                    if (counts[l] > bc) {
                        bc = counts[l];
                        best = l;
                    }
                nxt[y * gw + x] = best;
            }
        }
        const tmp = cur;
        cur = nxt;
        nxt = tmp;
    }
    return cur;
}
const nvR = (v) => (Math.round(v * 10) / 10).toString();
function nvClosedPath(flat, minPts) {
    const n = flat.length / 2;
    if (n < minPts)
        return '';
    const mx = (i, j) => (flat[(i % n) * 2] + flat[(j % n) * 2]) / 2;
    const my = (i, j) => (flat[(i % n) * 2 + 1] + flat[(j % n) * 2 + 1]) / 2;
    let d = `M${nvR(mx(n - 1, 0))} ${nvR(my(n - 1, 0))}`;
    for (let i = 0; i < n; i++)
        d += `Q${nvR(flat[i * 2])} ${nvR(flat[i * 2 + 1])} ${nvR(mx(i, i + 1))} ${nvR(my(i, i + 1))}`;
    return d + 'Z';
}
function nvOpenPath(flat) {
    const n = flat.length / 2;
    if (n < 2)
        return '';
    if (n === 2)
        return `M${nvR(flat[0])} ${nvR(flat[1])}L${nvR(flat[2])} ${nvR(flat[3])}`;
    let d = `M${nvR(flat[0])} ${nvR(flat[1])}`;
    for (let i = 1; i < n - 1; i++) {
        const mx = (flat[i * 2] + flat[i * 2 + 2]) / 2, my = (flat[i * 2 + 1] + flat[i * 2 + 3]) / 2;
        d += `Q${nvR(flat[i * 2])} ${nvR(flat[i * 2 + 1])} ${nvR(mx)} ${nvR(my)}`;
    }
    return d + `L${nvR(flat[n * 2 - 2])} ${nvR(flat[n * 2 - 1])}`;
}
function nvLoopsToPath(loops, minPts, step) {
    let d = '';
    for (const loop of loops) {
        const flat = [];
        for (let i = 0; i < loop.length; i += 2 * step)
            flat.push(loop[i] * NV_CELL, loop[i + 1] * NV_CELL);
        d += nvClosedPath(flat, minPts);
    }
    return d;
}
function nvRunsPath(loop, keep, gapEvery) {
    let d = '', run = [];
    const flush = () => { if (run.length >= 8)
        d += nvOpenPath(run); run = []; };
    const n = loop.length / 2;
    for (let i = 0; i < n; i++) {
        const gx = loop[i * 2], gy = loop[i * 2 + 1];
        const gap = gapEvery > 0 && (i % gapEvery) < 5;
        if (!gap && keep(gx, gy))
            run.push(gx * NV_CELL, gy * NV_CELL);
        else
            flush();
    }
    flush();
    return d;
}
function nvRectPath(cx, cy, w, h, ang) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const p = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [cx + x * ca - y * sa, cy + x * sa + y * ca]);
    return `M${nvR(p[0][0])} ${nvR(p[0][1])}L${nvR(p[1][0])} ${nvR(p[1][1])}L${nvR(p[2][0])} ${nvR(p[2][1])}L${nvR(p[3][0])} ${nvR(p[3][1])}Z`;
}
function nvInPoly(x, y, poly) {
  let inside = false;
  for(let i = 0, j = poly.length - 1; i < poly.length; j = i++){
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if(((yi > y) !== (yj > y)) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Polygone (coordonnées du monde) -> masque sur la grille.
function nvPolyMask(poly, gw, gh) {
  const m = new Uint8Array(gw * gh);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for(const p of poly){ if(p[0] < x0) x0 = p[0]; if(p[0] > x1) x1 = p[0]; if(p[1] < y0) y0 = p[1]; if(p[1] > y1) y1 = p[1]; }
  const gx0 = Math.max(0, Math.floor(x0 / NV_CELL)), gx1 = Math.min(gw - 1, Math.ceil(x1 / NV_CELL));
  const gy0 = Math.max(0, Math.floor(y0 / NV_CELL)), gy1 = Math.min(gh - 1, Math.ceil(y1 / NV_CELL));
  for(let gy = gy0; gy <= gy1; gy++) for(let gx = gx0; gx <= gx1; gx++) if(nvInPoly(gx * NV_CELL, gy * NV_CELL, poly)) m[gy * gw + gx] = 1;
  return m;
}

// Distance (en cellules) jusqu'à la cellule la plus proche où le masque vaut 1.
function nvDistTo(mask, gw, gh) {
  const d = new Float32Array(mask.length);
  for(let i = 0; i < d.length; i++) d[i] = mask[i] ? 0 : 1e6;
  for(let y = 0; y < gh; y++){
    for(let x = 0; x < gw; x++){
      const i = y * gw + x; let v = d[i];
      if(x > 0) v = Math.min(v, d[i - 1] + 1);
      if(y > 0){ v = Math.min(v, d[i - gw] + 1); if(x > 0) v = Math.min(v, d[i - gw - 1] + 1.414); if(x < gw - 1) v = Math.min(v, d[i - gw + 1] + 1.414); }
      d[i] = v;
    }
  }
  for(let y = gh - 1; y >= 0; y--){
    for(let x = gw - 1; x >= 0; x--){
      const i = y * gw + x; let v = d[i];
      if(x < gw - 1) v = Math.min(v, d[i + 1] + 1);
      if(y < gh - 1){ v = Math.min(v, d[i + gw] + 1); if(x < gw - 1) v = Math.min(v, d[i + gw + 1] + 1.414); if(x > 0) v = Math.min(v, d[i + gw - 1] + 1.414); }
      d[i] = v;
    }
  }
  return d;
}

function nvBuildCity() {
    const noise = nvNoise(7311);
    const gw = NV_GW, gh = NV_GH, n = gw * gh;
    const [fx, fy] = NV_FOCUS;
    const SK = (pts) => pts.map(p => [NV_OX + p[0] * NV_K, NV_OY + p[1] * NV_K]);
    const [ucx, ucy] = SK([NV_SK.upper.c])[0];
    const urx = NV_SK.upper.rx * NV_K, ury = NV_SK.upper.ry * NV_K;
    const [hqx, hqy] = SK([NV_SK.hq.c])[0];
    const hrx = NV_SK.hq.rx * NV_K, hry = NV_SK.hq.ry * NV_K;
    const mCity = nvPolyMask(SK(NV_SK.city), gw, gh), mPortT = nvPolyMask(SK(NV_SK.portTop), gw, gh), mPortB = nvPolyMask(SK(NV_SK.portBottom), gw, gh);
    const mBeach = nvPolyMask(SK(NV_SK.beach), gw, gh), mSea = nvPolyMask(SK(NV_SK.sea), gw, gh);
    const solid = new Uint8Array(n), water = new Uint8Array(n), blob = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        const b = mCity[i] | mPortT[i] | mPortB[i] | mBeach[i];
        blob[i] = b;
        const ground = (!mSea[i] || b) ? 1 : 0;
        solid[i] = ground;
        water[i] = ground ? 0 : 1;
    }
    const dSea = nvDistTo(water, gw, gh), dLand = nvDistTo(solid, gw, gh), dBlob = nvDistTo(blob, gw, gh);
    const landRaw = new Float32Array(n), D = new Float32Array(n), hills = new Float32Array(n);
    const rUp = new Float32Array(n), rHq = new Float32Array(n);
    for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
            const i = y * gw + x, wx = x * NV_CELL, wy = y * NV_CELL;
            const u = wx / NV_W * 5, v = wy / NV_W * 5;
            rUp[i] = Math.hypot((wx - ucx) / urx, (wy - ucy) / ury);
            rHq[i] = Math.hypot((wx - hqx) / hrx, (wy - hqy) / hry);
            D[i] = (rUp[i] + (noise(u * 1.1 + 3, v * 1.1 + 8, 3) - 0.5) * 0.16) * 140;
            landRaw[i] = Math.max(-1.3, Math.min(1, (solid[i] ? dSea[i] : -dLand[i]) * NV_CELL / 150));
            hills[i] = noise(u * 1.6 + 40, v * 1.6 + 11, 4) - 0.55 * (1 - tmSmoothstep(380, 600, D[i]));
        }
    }
    const land = nvBlur(landRaw, gw, gh);
    let label = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        if (!solid[i])
            continue;
        const x = i % gw, y = Math.floor(i / gw), r = rUp[i];
        let l = 0;
        if (rHq[i] < 1)
            l = 1;
        else if (r < 1)
            l = 2;
        else if (mPortT[i] || mPortB[i])
            l = 5;
        else if (mBeach[i])
            l = 8;
        else if (mCity[i]) {
            l = r < 1.9 ? 3 : 4;
            if (x * NV_CELL < NV_OX + 435 * NV_K && r > 2.0)
                l = 6;
        }
        else if (dBlob[i] * NV_CELL < 190) {
            if (noise(x / gw * 15 + 50, y / gw * 15 + 7, 3) > 0.46)
                l = 7;
        }
        label[i] = l;
    }
    label = nvModeFilter(label, gw, gh, 2);
    const lookup = (x, y) => {
        const ix = Math.floor(x / NV_CELL), iy = Math.floor(y / NV_CELL);
        if (ix < 0 || iy < 0 || ix >= gw || iy >= gh)
            return 0;
        return label[iy * gw + ix];
    };
    const sea = `<rect width="${NV_W}" height="${NV_H}" fill="url(#nvSea)"/>`;
    const landPath = nvLoopsToPath(tmContours(land, gw, gh, 0), 8, 1);
    const bath1 = nvLoopsToPath(tmContours(land, gw, gh, -0.16), 8, 2);
    const bath2 = nvLoopsToPath(tmContours(land, gw, gh, -0.34), 8, 2);
    const hillPath = nvLoopsToPath(tmContours(hills, gw, gh, 0.5), 8, 1);
    const blobF = new Float32Array(n);
    for (let i = 0; i < n; i++)
        blobF[i] = blob[i];
    const wall = nvLoopsToPath(tmContours(nvBlur(blobF, gw, gh), gw, gh, 0.5), 8, 1);
    const negD = new Float32Array(n);
    for (let i = 0; i < n; i++)
        negD[i] = -D[i];
    const cityOk = (gx, gy) => { const l = lookup(gx * NV_CELL, gy * NV_CELL); return (l >= 1 && l <= 4) || l === 6; };
    let belts = '';
    [[170, 9], [262, 12], [352, 14]].forEach(([lv, gap]) => {
        tmContours(negD, gw, gh, -lv).forEach(loop => { belts += nvRunsPath(loop, cityOk, gap * 3); });
    });
    const coast = tmContours(land, gw, gh, 0.07).map(loop => nvRunsPath(loop, (gx, gy) => { const l = lookup(gx * NV_CELL, gy * NV_CELL); return l !== 0 && l !== 7; }, 0)).join('');
    const rnd = tmSeeded(515);
    let radials = '';
    for (let k = 0; k < 11; k++) {
        const a = (k / 11) * Math.PI * 2 + rnd() * 0.25;
        const flat = [];
        const off = rnd() * 6.28;
        for (let r = 24; r <= 600; r += 24) {
            const wob = (noise(r * 0.012 + k * 3.1, off, 2) - 0.5) * 70;
            const px = ucx + Math.cos(a) * r * 1.05 - Math.sin(a) * wob, py = ucy + Math.sin(a) * r * 0.9 + Math.cos(a) * wob;
            const lk = lookup(px, py);
            if (r > 90 && (lk === 0 || lk === 7 || lk === 8))
                break;
            flat.push(px, py);
        }
        if (flat.length >= 8)
            radials += nvOpenPath(flat);
    }
    const highways = NV_SK.roads.map(pts => nvOpenPath(SK(pts).flat())).join('');
    let districtSvg = '';
    const flickers = [];
    const centroids = [];
    const labelPos = [];
    NV_DIDS.forEach((id, di) => {
        const lab = di + 1;
        const st = NV_STYLE[id];
        const ind = new Float32Array(n);
        let sx = 0, sy = 0, cnt = 0, minx = gw, maxx = 0, miny = gh, maxy = 0;
        for (let i = 0; i < n; i++)
            if (label[i] === lab) {
                ind[i] = 1;
                const x = i % gw, y = Math.floor(i / gw);
                sx += x;
                sy += y;
                cnt++;
                if (x < minx)
                    minx = x;
                if (x > maxx)
                    maxx = x;
                if (y < miny)
                    miny = y;
                if (y > maxy)
                    maxy = y;
            }
        if (!cnt) {
            centroids.push([fx, fy]);
            labelPos.push([fx, fy]);
            return;
        }
        const cxw = sx / cnt * NV_CELL, cyw = sy / cnt * NV_CELL;
        centroids.push([cxw, cyw]);
        let bestScore = -1, bestPos = [cxw, cyw];
        for (let i = 0; i < n; i++) {
            if (label[i] !== lab)
                continue;
            const x = (i % gw) * NV_CELL, y = Math.floor(i / gw) * NV_CELL;
            let sc = 0;
            for (const [ddx, ddy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]])
                if (lookup(x + ddx * 44, y + ddy * 44) === lab)
                    sc++;
            const score = sc * 10000 - Math.hypot(x - cxw, y - cyw);
            if (score > bestScore) {
                bestScore = score;
                bestPos = [x, y];
            }
        }
        labelPos.push(bestPos);
        const outline = nvLoopsToPath(tmContours(nvBlur(nvBlur(ind, gw, gh), gw, gh), gw, gh, 0.5), 8, 1);
        const rs = tmSeeded(900 + di * 37);
        const rad = st.ang * Math.PI / 180, ca = Math.cos(rad), sa = Math.sin(rad);
        const bx = (minx + maxx) / 2 * NV_CELL, by = (miny + maxy) / 2 * NV_CELL;
        const R = Math.hypot((maxx - minx) * NV_CELL, (maxy - miny) * NV_CELL) / 2 + 20;
        let streets = '';
        for (let pass = 0; pass < 2; pass++) {
            const dirx = pass ? -sa : ca, diry = pass ? ca : sa;
            const nx = -diry, ny = dirx;
            const K = Math.ceil(R / st.sp);
            for (let k = -K; k <= K; k++) {
                if (rs() < 0.1)
                    continue;
                const jit = (rs() - 0.5) * st.sp * 0.25;
                const ox = bx + nx * (k * st.sp + jit), oy = by + ny * (k * st.sp + jit);
                let started = false, sx0 = 0, sy0 = 0, lx = 0, ly = 0;
                for (let t = -R; t <= R; t += 3) {
                    const x = ox + dirx * t, y = oy + diry * t;
                    if (lookup(x, y) === lab) {
                        if (!started) {
                            started = true;
                            sx0 = x;
                            sy0 = y;
                        }
                        lx = x;
                        ly = y;
                    }
                    else if (started) {
                        if (Math.hypot(lx - sx0, ly - sy0) > 8)
                            streets += `M${Math.round(sx0)} ${Math.round(sy0)}L${Math.round(lx)} ${Math.round(ly)}`;
                        started = false;
                    }
                }
                if (started && Math.hypot(lx - sx0, ly - sy0) > 8)
                    streets += `M${Math.round(sx0)} ${Math.round(sy0)}L${Math.round(lx)} ${Math.round(ly)}`;
            }
        }
        let bld = '';
        const rf = tmSeeded(4000 + di * 31);
        const fl = ['', '', ''];
        const ci = Math.ceil(R / st.sp);
        for (let i = -ci; i <= ci; i++) {
            for (let j = -ci; j <= ci; j++) {
                const u0 = i * st.sp, v0 = j * st.sp;
                const ccx = bx + ca * (u0 + st.sp / 2) - sa * (v0 + st.sp / 2), ccy = by + sa * (u0 + st.sp / 2) + ca * (v0 + st.sp / 2);
                if (lookup(ccx, ccy) !== lab)
                    continue;
                if(noise(ccx / 230 + 70, ccy / 230 + 31, 2) < 0.34 + st.empty * 0.25 || rs() < st.empty) continue;
                for (let b = 0; b < st.n; b++) {
                    const fw = st.f[0] + rs() * (st.f[1] - st.f[0]), fh = st.f[0] + rs() * (st.f[1] - st.f[0]);
                    const w = st.sp * fw * (st.n > 1 ? 0.62 : 1), h = st.sp * fh * (st.n > 1 ? 0.62 : 1);
                    const ou = (rs() - 0.5) * (st.sp - w - 3), ov = (rs() - 0.5) * (st.sp - h - 3);
                    const px = ccx + ca * ou - sa * ov, py = ccy + sa * ou + ca * ov;
                    const a = rad + (st.rubble ? (rs() - 0.5) * 0.9 : 0);
                    const bp = nvRectPath(px, py, Math.max(3, w), Math.max(3, h), a);
                    bld += bp;
                    if (rf() < 0.1)
                        fl[Math.floor(rf() * 3)] += bp;
                }
            }
        }
        flickers.push({ id, fl });
        const bc = NV_BORDER[id];
        districtSvg += `
      <g class="nv-dg" data-id="${id}" onclick="nvSelectDistrict('${id}')">
        <path class="nv-tint" d="${outline}" fill="${bc}" fill-opacity="0.07" pointer-events="none"/>
        <path class="nv-hit" d="${outline}" fill="rgba(0,0,0,0)" pointer-events="all"/>
        <path class="nv-border" d="${outline}" fill="none" stroke="${bc}" stroke-opacity="0.8" stroke-width="1.3" stroke-dasharray="6 5" vector-effect="non-scaling-stroke" pointer-events="none"/>
        <path class="nv-street" d="${streets}" fill="none" stroke="#2f9fd0" stroke-opacity="0.85" stroke-width="0.9" vector-effect="non-scaling-stroke" pointer-events="none"/>
        <defs><path id="nvbd-${id}" d="${bld}"/></defs>
        <use class="nv-bldg" href="#nvbd-${id}" x="1.5" y="2.4" fill="#7a540a" fill-opacity="${st.rubble ? 0.4 : 0.7}" pointer-events="none"/>
        <use class="nv-bldg" href="#nvbd-${id}" fill="${st.fill}" fill-opacity="${st.rubble ? 0.7 : 0.9}" stroke="#fff3b8" stroke-opacity="0.5" stroke-width="0.7" vector-effect="non-scaling-stroke" pointer-events="none"/>
      </g>`;
    });
    const piers = '';
    const hqPath = `<circle cx="${hqx.toFixed(0)}" cy="${hqy.toFixed(0)}" r="14" fill="#ffe27a" fill-opacity="0.95"/><circle cx="${hqx.toFixed(0)}" cy="${hqy.toFixed(0)}" r="30" fill="none" stroke="#f7d43c" stroke-width="1.6" vector-effect="non-scaling-stroke"/><circle cx="${hqx.toFixed(0)}" cy="${hqy.toFixed(0)}" r="44" fill="none" stroke="#f7d43c" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;
    // placement des points d'intérêt dans leur quartier
    const placed = [];
    NV_POIS.forEach(p => {
        const lab = NV_DIDS.indexOf(p.zone) + 1;
        if (p.id === 'hq') {
            p.at = [hqx, hqy];
            placed.push(p.at);
            return;
        }
        const r2 = tmSeeded(tmHash(p.id));
        let best = null;
        for (let tries = 0; tries < 600; tries++) {
            const x = r2() * NV_W, y = r2() * NV_H;
            if (lookup(x, y) !== lab)
                continue;
            if (lookup(x + (tries < 520 ? 14 : 6), y) !== lab || lookup(x - (tries < 520 ? 14 : 6), y) !== lab || lookup(x, y + (tries < 520 ? 14 : 6)) !== lab || lookup(x, y - (tries < 520 ? 14 : 6)) !== lab)
                continue;
            const minD = tries < 300 ? 70 : tries < 520 ? 38 : 22;
            if (placed.some(q => Math.hypot(q[0] - x, q[1] - y) < minD))
                continue;
            best = [x, y];
            break;
        }
        if (!best)
            best = [centroids[lab - 1][0], centroids[lab - 1][1]];
        p.at = best;
        placed.push(best);
    });
    const poiById = (id) => NV_POIS.find(p => p.id === id);
    const tunnels = NV_TUNNELS.map(([a, b]) => {
        const pa = poiById(a).at, pb = poiById(b).at;
        return `M${nvR(pa[0])} ${nvR(pa[1])}L${nvR(pb[0])} ${nvR(pb[1])}`;
    }).join('');
    const labelOf = (id) => NOVELANCE_DISTRICTS.find(d => d.id === id).label;
    const labels = NV_DIDS.map((id, di) => `<text class="nv-label" x="${labelPos[di][0].toFixed(0)}" y="${labelPos[di][1].toFixed(0)}" text-anchor="middle">${esc(labelOf(id))}</text>`).join('');
    const svg = `
    <svg class="nv-svg" viewBox="0 0 ${NV_W} ${NV_H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="nvSea" cx="78%" cy="55%" r="85%"><stop offset="0" stop-color="#021722"/><stop offset="1" stop-color="#010a10"/></radialGradient>
        <clipPath id="nvLandClip"><path d="${landPath}"/></clipPath>
      </defs>
      ${sea}
      <path d="${bath2}" fill="none" stroke="#0a3a4d" stroke-opacity="0.55" stroke-width="1" vector-effect="non-scaling-stroke"/>
      <path d="${bath1}" fill="none" stroke="#0d5168" stroke-opacity="0.7" stroke-width="1" vector-effect="non-scaling-stroke"/>
      <path d="${landPath}" fill="#082b3b" stroke="#2b87a0" stroke-opacity="0.9" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
      <g clip-path="url(#nvLandClip)"><path d="${hillPath}" fill="#05202d" fill-opacity="0.95" stroke="#0e3d52" stroke-width="1" vector-effect="non-scaling-stroke"/></g>
      ${districtSvg}
      <path class="nv-border" d="${wall}" fill="none" stroke="#8fe7f5" stroke-opacity="0.6" stroke-width="1.8" vector-effect="non-scaling-stroke" pointer-events="none"/>
      <g class="nv-arterial" pointer-events="none" fill="none" stroke-linejoin="round">
        <path d="${belts}${radials}${coast}" stroke="#1f78c4" stroke-opacity="0.3" stroke-width="10" vector-effect="non-scaling-stroke"/>
        <path d="${belts}${radials}${coast}" stroke="#35c7e0" stroke-opacity="0.22" stroke-width="5" vector-effect="non-scaling-stroke"/>
        <path d="${belts}${radials}${coast}" stroke="#5fd9ee" stroke-opacity="0.95" stroke-width="1.6" vector-effect="non-scaling-stroke"/>
        <path d="${highways}" stroke="#1f78c4" stroke-opacity="0.35" stroke-width="13" vector-effect="non-scaling-stroke"/>
        <path d="${highways}" stroke="#35c7e0" stroke-opacity="0.25" stroke-width="7" vector-effect="non-scaling-stroke"/>
        <path d="${highways}" stroke="#8fe7f5" stroke-opacity="1" stroke-width="2.4" vector-effect="non-scaling-stroke"/>
        <path d="${highways}${belts}" stroke="#ffe27a" stroke-opacity="0.9" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1.5 9" vector-effect="non-scaling-stroke"/>
      </g>
      <g class="nv-bldg" pointer-events="none"><path d="${piers}" fill="#e9a926" fill-opacity="0.95" stroke="#5fd9ee" stroke-width="0.8" vector-effect="non-scaling-stroke"/>${hqPath}</g>
      <g class="nv-tunnels" pointer-events="none"><path d="${tunnels}" fill="none" stroke="#9eeaf7" stroke-opacity="0.9" stroke-width="1.8" stroke-dasharray="7 6" vector-effect="non-scaling-stroke"/></g>
      <g class="nv-labels" pointer-events="none">${labels}</g>
    </svg>`;
    const sweepR = 340;
    let sweep = '';
    for (let k = 0; k < 9; k++) {
        const a0 = -k * 7 * Math.PI / 180, a1 = -(k + 1) * 7 * Math.PI / 180;
        sweep += `<path d="M0 0L${(sweepR * Math.cos(a0)).toFixed(1)} ${(sweepR * Math.sin(a0)).toFixed(1)}A${sweepR} ${sweepR} 0 0 0 ${(sweepR * Math.cos(a1)).toFixed(1)} ${(sweepR * Math.sin(a1)).toFixed(1)}Z" fill="#8fe7f5" fill-opacity="${(0.2 * (1 - k / 9)).toFixed(3)}"/>`;
    }
    const flick = flickers.map(f => `<g class="nv-fxd" data-id="${f.id}">${f.fl.map((d, k) => `<path class="nv-fl nv-fl${k}" d="${d}"/>`).join('')}</g>`).join('');
    const hx = hqx.toFixed(0), hy = hqy.toFixed(0);
    const fx_ = `
    <svg class="nv-svg nv-fx" viewBox="0 0 ${NV_W} ${NV_H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="nv-wave" d="${bath1}" vector-effect="non-scaling-stroke"/>
      <g class="nv-bldg">${flick}</g>
      <g class="nv-arterial" fill="none" stroke-linecap="round">
        <path class="nv-flow nv-flow1" d="${belts}${radials}${coast}" vector-effect="non-scaling-stroke"/>
        <path class="nv-flow nv-flow2" d="${highways}" vector-effect="non-scaling-stroke"/>
      </g>
      <g transform="translate(${hx} ${hy})">
        <g class="nv-sweep">${sweep}</g>
        <circle class="nv-pulse" r="30" vector-effect="non-scaling-stroke"/>
        <circle class="nv-pulse nv-pulse2" r="30" vector-effect="non-scaling-stroke"/>
        <circle class="nv-pulse nv-pulse3" r="30" vector-effect="non-scaling-stroke"/>
      </g>
    </svg>`;
    return { svg: svg + fx_, lookup };
}
function nvGetCity() {
    if (!nvCity)
    {
        nvCity = nvBuildCity();
        nvApplyPois();
    }
    return nvCity;
}
function nvPoiHtml(p) {
    const cat = NV_CATS.find(c => c.id === p.cat) || NV_CATS[3];
    return `
    <div class="nv-poi${cat.red ? ' red' : ''}" data-id="${p.id}" style="left:${(p.at[0] / NV_W * 100).toFixed(3)}%; top:${(p.at[1] / NV_H * 100).toFixed(3)}%">
      <button type="button" class="nv-poi-in" onclick="nvSelectPoi('${p.id}')">
        <span class="nv-poi-ico"><svg viewBox="0 0 24 24">${nvIconOf(p, cat)}</svg></span>
        <span class="nv-poi-name">${esc(p.name)}</span>
      </button>
    </div>`;
}
function nvPoiVisible(p) {
    if (!nvFilters[p.cat])
        return false;
    if (nvFloor === 'sous')
        return p.district === 'sous';
    if (p.district === 'sous')
        return nvFilters.souterrains;
    const fl = NV_FLOORS.find(f => f.id === nvFloor);
    return fl.districts.includes(p.district);
}
function nvFindSouterrains() {
    return ENTRIES.find(e => e.cat === 'lieux' && /souterrain/i.test(e.name));
}
function openNovelanceOverlay() {
    let overlay = document.getElementById('novOverlay');
    if (overlay && (overlay.classList.contains('open') || nvBooting))
        return;
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'novOverlay';
        document.body.appendChild(overlay);
    }
    overlay.className = 'nv-overlay nv-dive';
    nvFloor = 'all';
    nvSel = nvPendingSel ? { kind: 'poi', id: nvPendingSel } : null;
    nvPendingSel = null;
    nvFilters.souterrains = false;
    nvEdit = false;
    nvForm = null;
    overlay.innerHTML = novelanceOverlayHtml();
    document.body.style.overflow = 'hidden';
    nvBooting = true;
    requestAnimationFrame(() => {
        overlay.classList.add('open');
        setTimeout(() => { overlay.classList.add('nv-arrived'); initNovelanceMap(); nvBooting = false; }, 60);
        setTimeout(() => { overlay.classList.remove('nv-dive', 'nv-arrived'); }, 2300);
    });
}
function novelanceOverlayHtml() {
    const city = nvGetCity();
    return `
    <div class="nv-stage" id="nvStage"><div class="nv-world" id="nvWorld">${city.svg}<div class="nv-pois">${NV_POIS.filter(p => p.at).map(nvPoiHtml).join('')}</div></div></div>
    <div class="nv-scan"></div>
    <div class="nv-vignette"></div>
    <div class="nv-ui">
      <div class="nv-topleft">
        <button class="nv-back" onclick="navigate('carte')" aria-label="Retour à la carte du monde">←</button>
        <div class="nv-title"><b>Novelance</b><span>Cité-bastion de Halcyon</span></div>
      </div>
      <nav class="nv-tabs">
        ${NV_FLOORS.map(f => `<button type="button" class="nv-tab${f.id === 'all' ? ' active' : ''}" data-floor="${f.id}" onclick="nvSetFloor('${f.id}')"><svg viewBox="0 0 24 24">${f.icon}</svg></button>`).join('')}
      </nav>
      <div class="nv-floor-title" id="nvFloorTitle">Toute la ville</div>
      <button class="nv-menu-btn" onclick="nvTogglePanel()"><span>Menu de la carte</span></button>
      <aside class="nv-panel open" id="nvPanel">
        <div class="nv-panel-h">Points d'intérêt</div>
        ${NV_CATS.map(c => `<div class="nv-row" data-key="${c.id}" onclick="nvToggle('${c.id}')"><span class="nv-check"></span><span class="nv-row-ico${c.red ? ' red' : ''}"><svg viewBox="0 0 24 24">${c.icon}</svg></span><span class="nv-row-lbl">${esc(c.label)}</span><em class="nv-row-count"></em></div>`).join('')}
        <div class="nv-panel-h">Calques</div>
        ${[['routes', 'Routes principales'], ['rues', 'Rues'], ['batiments', 'Bâtiments'], ['limites', 'Limites des quartiers'], ['noms', 'Noms des quartiers'], ['souterrains', 'Réseau souterrain']].map(([k, l]) => `<div class="nv-row" data-key="${k}" onclick="nvToggle('${k}')"><span class="nv-check"></span><span class="nv-row-lbl">${l}</span></div>`).join('')}
      </aside>
      <div class="nv-counters" id="nvCounters"></div>
      <div class="nv-card" id="nvCard"></div>
      <div class="nv-edit-banner">Mode édition — clique sur la carte pour ajouter un lieu, ou sur un lieu pour le modifier</div>
      <div class="nv-edit-panel" id="nvEdit"></div>
      <div class="nv-hints">
        <span onclick="nvRecenter()">Recentrer</span>
        <span onclick="nvTogglePanel()">Filtres</span>
        ${isLoggedIn() ? `<span id="nvEditBtn" class="nv-hint-edit" onclick="nvToggleEdit()">✎ Édition</span>` : ''}
        <span onclick="navigate('carte')">Retour</span>
      </div>
    </div>`;
}
function nvRefreshUi() {
    const overlay = document.getElementById('novOverlay');
    if (!overlay)
        return;
    const floor = NV_FLOORS.find(f => f.id === nvFloor);
    overlay.querySelectorAll('.nv-tab').forEach(t => t.classList.toggle('active', t.dataset.floor === nvFloor));
    const title = document.getElementById('nvFloorTitle');
    if (title)
        title.textContent = floor.label;
    overlay.querySelectorAll('.nv-dg').forEach(g => {
        const id = g.dataset.id;
        g.classList.toggle('dim', nvFloor === 'sous' || !floor.districts.includes(id));
        g.classList.toggle('sel', !!nvSel && nvSel.kind === 'district' && nvSel.id === id);
    });
    overlay.querySelectorAll('.nv-fxd').forEach(g => {
        g.classList.toggle('dim', nvFloor === 'sous' || !floor.districts.includes(g.dataset.id));
    });
    overlay.classList.toggle('nv-no-routes', !nvFilters.routes);
    overlay.classList.toggle('nv-no-rues', !nvFilters.rues);
    overlay.classList.toggle('nv-no-bldg', !nvFilters.batiments);
    overlay.classList.toggle('nv-no-borders', !nvFilters.limites);
    overlay.classList.toggle('nv-no-labels', !nvFilters.noms);
    overlay.classList.toggle('nv-show-tunnels', nvFloor === 'sous' || nvFilters.souterrains);
    overlay.classList.toggle('nv-floor-sous', nvFloor === 'sous');
    overlay.classList.toggle('nv-edit', nvEdit);
    const editBtn = document.getElementById('nvEditBtn');
    if (editBtn)
        editBtn.textContent = nvEdit ? '✓ Terminer l\'édition' : '✎ Édition';
    const total = {}, shown = {};
    NV_CATS.forEach(c => { total[c.id] = 0; shown[c.id] = 0; });
    overlay.querySelectorAll('.nv-poi').forEach(el => {
        const p = NV_POIS.find(x => x.id === el.dataset.id);
        total[p.cat]++;
        const vis = nvPoiVisible(p);
        if (vis)
            shown[p.cat]++;
        el.classList.toggle('hidden', !vis);
        el.classList.toggle('sel', !!nvSel && nvSel.kind === 'poi' && nvSel.id === p.id);
    });
    overlay.querySelectorAll('.nv-row').forEach(row => {
        const k = row.dataset.key;
        row.classList.toggle('on', !!nvFilters[k]);
        const cnt = row.querySelector('.nv-row-count');
        if (cnt && total[k] !== undefined)
            cnt.textContent = `${shown[k]}/${total[k]}`;
    });
    const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    const pct = Math.round(sum(shown) / sum(total) * 100);
    const counters = document.getElementById('nvCounters');
    if (counters)
        counters.innerHTML = `<div class="nv-counters-h"><span>Repérage</span><b>${pct}%</b></div>` +
            NV_CATS.map(c => `<div class="nv-counter${c.red ? ' red' : ''}"><svg viewBox="0 0 24 24">${c.icon}</svg><span>${shown[c.id]}/${total[c.id]}</span></div>`).join('');
    const card = document.getElementById('nvCard');
    if (card) {
        if (!nvSel) {
            card.classList.remove('open');
        }
        else if (nvSel.kind === 'poi') {
            const p = NV_POIS.find(x => x.id === nvSel.id);
            const cat = NV_CATS.find(c => c.id === p.cat) || NV_CATS[3];
            const dist = p.district === 'sous' ? "Cité d'en dessous" : (NOVELANCE_DISTRICTS.find(d => d.id === p.district) || { label: '—' }).label;
            const lieu = p.entryId ? ENTRIES.find(e => e.id === p.entryId) : (p.link === 'souterrains' ? nvFindSouterrains() : undefined);
            const imgs = p.images || [];
            const cur = Math.min(nvImgIdx, Math.max(0, imgs.length - 1));
            const gallery = imgs.length
                ? `<div class="nv-card-img" onclick="nvOpenLightbox('${p.id}', ${cur})"><img src="${imgs[cur]}" alt="${escAttr(p.name)}"></div>` +
                    (imgs.length > 1 ? `<div class="nv-card-thumbs">${imgs.map((s, i) => `<img src="${s}" alt=""${i === cur ? ' class="on"' : ''} onclick="nvSetCardImage(${i})">`).join('')}</div>` : '')
                : '';
            card.innerHTML = `<button class="nv-card-x" onclick="nvClearSel()">✕</button>
        ${gallery}
        <div class="nv-card-cat${cat.red ? ' red' : ''}"><svg viewBox="0 0 24 24">${nvIconOf(p, cat)}</svg>${esc(cat.label)}</div>
        <div class="nv-card-title">${p.logo ? `<img class="nv-card-logo" src="${p.logo}" alt="">` : ''}${esc(p.name)}</div>
        <div class="nv-card-sub">${esc(p.tagline ? p.tagline + ' · ' + dist : dist)}</div>
        <p>${esc(p.desc)}</p>
        ${lieu ? `<a class="nv-card-link" onclick="navigate('entry-${lieu.id}')">Voir la fiche du lieu →</a>` : ''}
        <a class="nv-card-link nv-card-more" onclick="navigate('poi-${p.id}')">Informations supplémentaires →</a>`;
            card.classList.add('open');
        }
        else {
            const d = NOVELANCE_DISTRICTS.find(x => x.id === nvSel.id);
            card.innerHTML = `<button class="nv-card-x" onclick="nvClearSel()">✕</button>
        <div class="nv-card-cat"><i style="background:${d.color}"></i>Quartier</div>
        <div class="nv-card-title">${esc(d.label)}</div>
        <p>${esc(d.desc)}</p>`;
            card.classList.add('open');
        }
    }
}
function nvSetFloor(id) { nvFloor = id; nvSel = null; nvRefreshUi(); }
function nvToggle(key) { nvFilters[key] = !nvFilters[key]; nvRefreshUi(); }
function nvTogglePanel() { const p = document.getElementById('nvPanel'); if (p)
    p.classList.toggle('open'); }
function nvSelectPoi(id) { if (nvMoved)
    return; if (nvEdit) { nvOpenPoiForm(id); return; } nvSel = { kind: 'poi', id }; nvImgIdx = 0; nvRefreshUi(); }
function nvSelectDistrict(id) { if (nvMoved)
    return; if (nvEdit) return; nvSel = { kind: 'district', id }; nvRefreshUi(); }
function nvClearSel() { nvSel = null; nvRefreshUi(); }
function nvRecenter() { if (nvState)
    nvState.recenter(); }
function initNovelanceMap() {
    const overlay = document.getElementById('novOverlay');
    const stage = document.getElementById('nvStage');
    const world = document.getElementById('nvWorld');
    if (!overlay || !stage || !world || !overlay.classList.contains('open') || overlay.classList.contains('nv-ready'))
        return;
    const cam = { s: 1, x: 0, y: 0 };
    let minS = 1, maxS = 3, fitS = 1;
    const clampCam = () => {
        const vw = stage.clientWidth, vh = stage.clientHeight;
        cam.s = Math.min(maxS, Math.max(minS, cam.s));
        const ww = NV_W * cam.s, hh = NV_H * cam.s;
        cam.x = Math.min(0, Math.max(vw - ww, cam.x));
        cam.y = Math.min(0, Math.max(vh - hh, cam.y));
    };
    const apply = () => {
        world.style.transform = `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`;
        world.style.setProperty('--inv', String(1 / cam.s));
        overlay.classList.toggle('nv-zoomed', cam.s > fitS * 1.6);
    };
    const centerOn = (wx, wy, s) => ({ s, x: stage.clientWidth / 2 - wx * s, y: stage.clientHeight / 2 - wy * s });
    const fit = () => {
        const vw = stage.clientWidth, vh = stage.clientHeight;
        minS = Math.max(vw / NV_W, vh / NV_H);
        fitS = minS * 1.08;
        maxS = minS * 6;
        clampCam();
        apply();
    };
    fit();
    let tween = 0;
    const flyTo = (to, dur, easeOut) => {
        cancelAnimationFrame(tween);
        const from = { ...cam };
        const t0 = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - t0) / dur);
            const e = easeOut ? 1 - Math.pow(1 - t, 3) : t * t * t;
            cam.s = from.s + (to.s - from.s) * e;
            cam.x = from.x + (to.x - from.x) * e;
            cam.y = from.y + (to.y - from.y) * e;
            clampCam();
            apply();
            if (t < 1)
                tween = requestAnimationFrame(step);
        };
        tween = requestAnimationFrame(step);
    };
    const home = centerOn(NV_FOCUS[0], NV_FOCUS[1], fitS);
    cam.s = home.s;
    cam.x = home.x;
    cam.y = home.y;
    clampCam();
    apply();
    const selPoi = nvSel && nvSel.kind === 'poi' ? NV_POIS.find(p => p.id === nvSel.id) : undefined;
    if (selPoi && selPoi.at) {
        const f = centerOn(selPoi.at[0], selPoi.at[1], fitS * 2.2);
        cam.s = f.s;
        cam.x = f.x;
        cam.y = f.y;
        clampCam();
        apply();
    }
    const recenter = () => flyTo(home, 650, true);
    setTimeout(() => { overlay.classList.add('nv-ready'); }, 750);
    let dragging = false, down = null;
    const onDown = (e) => { dragging = true; nvMoved = false; down = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; cancelAnimationFrame(tween); };
    const onMove = (e) => {
        if (!dragging || !down)
            return;
        const dx = e.clientX - down.x, dy = e.clientY - down.y;
        if (Math.hypot(dx, dy) > 5) {
            nvMoved = true;
            stage.classList.add('dragging');
        }
        cam.x = down.cx + dx;
        cam.y = down.cy + dy;
        clampCam();
        apply();
    };
    const onUp = (e) => {
        const wasClick = dragging && !nvMoved;
        dragging = false;
        down = null;
        stage.classList.remove('dragging');
        setTimeout(() => { nvMoved = false; }, 0);
        if (nvEdit && wasClick && e.target instanceof Element && stage.contains(e.target) && !e.target.closest('.nv-poi')) {
            const r = stage.getBoundingClientRect();
            nvMapClick((e.clientX - r.left - cam.x) / cam.s, (e.clientY - r.top - cam.y) / cam.s);
        }
    };
    const onWheel = (e) => {
        e.preventDefault();
        cancelAnimationFrame(tween);
        const r = stage.getBoundingClientRect();
        const mx = e.clientX - r.left, my = e.clientY - r.top;
        const ns = Math.min(maxS, Math.max(minS, cam.s * (e.deltaY > 0 ? 0.9 : 1.1)));
        const k = ns / cam.s;
        cam.x = mx - (mx - cam.x) * k;
        cam.y = my - (my - cam.y) * k;
        cam.s = ns;
        clampCam();
        apply();
    };
    const onKey = (e) => { if (e.key === 'Escape') {
        if (nvCloseLightbox())
            return;
        navigate('carte');
    } };
    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    stage.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', fit);
    nvState = {
        recenter,
        cleanup() {
            cancelAnimationFrame(tween);
            stage.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            stage.removeEventListener('wheel', onWheel);
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('resize', fit);
        },
    };
    nvRefreshUi();
    if (nvPendingPlace && isLoggedIn()) {
        const pid = nvPendingPlace;
        nvEdit = true;
        nvRefreshUi();
        nvOpenPoiForm(pid);
        if (nvForm) {
            nvForm.picking = true;
            nvUpdateFormPos();
        }
    }
    nvPendingPlace = null;
}
function closeNovelanceOverlay() {
    const overlay = document.getElementById('novOverlay');
    if (!overlay)
        return;
    if (nvState) {
        nvState.cleanup();
        nvState = null;
    }
    nvBooting = false;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { const el = document.getElementById('novOverlay'); if (el && !el.classList.contains('open'))
        el.remove(); }, 420);
}
/* ---------------- NOVELANCE — ÉDITION DES LIEUX ---------------- */
let nvPoiDocs = {};
let nvPoisLoaded = false;
let nvBasePois = null;
let nvEdit = false;
let nvForm = null;
const NV_MAX_IMAGES = 6;
const NV_IMAGE_BUDGET = 720 * 1024;
let nvImgIdx = 0;
const NV_ACCENTS = ['#35c7e0', '#ffd21f', '#5aa2ff', '#ff5a64', '#38d19b', '#ff9a3d', '#b79cff', '#e8edf4'];
const NV_ACCENT_DEFAULT = '#35c7e0';
const NV_ICONS = {
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
    shop: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>',
    train: '<rect x="6" y="4" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l-2 2M15 20l2 2"/><circle cx="9.5" cy="14.5" r="0.8"/><circle cx="14.5" cy="14.5" r="0.8"/>',
    cross: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    cup: '<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2"/><path d="M8 3v2M12 3v2"/>',
    book: '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
    anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13H3a9 9 0 0 0 18 0h-2M8 11h8"/>',
    tower: '<path d="M9 21l1.5-14h3L15 21M8 21h8M10.5 7L12 3l1.5 4M9.6 12h4.8"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10" r="1.5"/>',
    factory: '<path d="M3 21V10l6 4v-4l6 4V6h6v15z"/>',
    ship: '<path d="M3 17l2 3h14l2-3zM12 3v9M12 5l6 6h-6"/>',
};
function nvIconOf(p, cat) { return (p.icon && NV_ICONS[p.icon]) || cat.icon; }
function nvMergePoi(b, d) {
    const cat = (d.cat && NV_CATS.some(c => c.id === d.cat)) ? d.cat : b.cat;
    return {
        ...b, name: d.name || b.name, cat, icon: d.icon || undefined, district: d.district || b.district, desc: d.desc !== undefined ? d.desc : b.desc, at: d.at || b.at,
        entryId: d.entryId || undefined, link: d.entryId ? undefined : b.link, images: d.images && d.images.length ? d.images : undefined,
        imageCaps: d.imageCaps && d.imageCaps.length ? d.imageCaps : undefined, tagline: d.tagline || undefined, body: d.body || undefined, logo: d.logo || undefined,
        important: d.important !== undefined ? !!d.important : b.important, accent: d.accent || undefined,
        blocks: Array.isArray(d.blocks) ? d.blocks : undefined, music: d.music || undefined, musicTitle: d.musicTitle || undefined,
        preview: Array.isArray(d.preview) ? d.preview : undefined, mainImg: typeof d.mainImg === 'number' ? d.mainImg : undefined,
    };
}
function nvCompressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('lecture impossible'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('image illisible'));
            img.onload = () => {
                let scale = Math.min(1, 1200 / Math.max(img.width, img.height));
                let out = '';
                for (let attempt = 0; attempt < 5; attempt++) {
                    const w = Math.max(1, Math.round(img.width * scale)), h = Math.max(1, Math.round(img.height * scale));
                    const cv = document.createElement('canvas');
                    cv.width = w;
                    cv.height = h;
                    const ctx = cv.getContext('2d');
                    if (!ctx) {
                        reject(new Error('canvas indisponible'));
                        return;
                    }
                    ctx.fillStyle = '#0b1620';
                    ctx.fillRect(0, 0, w, h);
                    ctx.drawImage(img, 0, 0, w, h);
                    let q = 0.82;
                    out = cv.toDataURL('image/jpeg', q);
                    while (out.length * 0.75 > 200 * 1024 && q > 0.4) {
                        q -= 0.08;
                        out = cv.toDataURL('image/jpeg', q);
                    }
                    if (out.length * 0.75 <= 200 * 1024)
                        break;
                    scale *= 0.8;
                }
                resolve(out);
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}
async function nvAddImages(input) {
    const files = Array.from(input.files || []);
    input.value = '';
    for (const f of files) {
        if (!nvForm)
            return;
        if (nvForm.images.length >= NV_MAX_IMAGES) {
            alert(`Maximum ${NV_MAX_IMAGES} images par lieu.`);
            break;
        }
        try {
            const url = await nvCompressImage(f);
            if (!nvForm)
                return;
            const total = nvForm.images.reduce((a, s) => a + s.length * 0.75, 0) + url.length * 0.75;
            if (total > NV_IMAGE_BUDGET) {
                alert('Pas assez de place pour cette image : retire-en une avant d\'en ajouter.');
                break;
            }
            nvForm.images.push(url);
            nvForm.imageCaps.push('');
            nvRefreshFormImages();
        }
        catch (_e) {
            alert('Impossible de charger cette image : ' + f.name);
        }
    }
}
function nvRemoveImage(i) {
    if (!nvForm)
        return;
    nvForm.images.splice(i, 1);
    nvForm.imageCaps.splice(i, 1);
    nvForm.preview = nvForm.preview.filter(k => k !== i).map(k => k > i ? k - 1 : k);
    if(nvForm.main === i) nvForm.main = 0; else if(nvForm.main > i) nvForm.main -= 1;
    if (nvForm.blocks)
        nvForm.blocks = nvForm.blocks.filter(b => !(b.type === 'image' && b.img === i)).map(b => (b.type === 'image' && (b.img || 0) > i) ? { ...b, img: (b.img || 0) - 1 } : b);
    nvRefreshFormImages();
}
function nvRefreshFormImages() {
    const wrap = document.getElementById('nvfImgs');
    if (!wrap || !nvForm)
        return;
    wrap.innerHTML = nvForm.images.map((src, i) => `<div class="nv-img-thumb"><img src="${src}" alt=""><input type="text" class="nv-cap" value="${escAttr(nvForm.imageCaps[i] || '')}" placeholder="Titre de l'image (ex : Le hall principal)" oninput="nvSetCap(${i}, this.value)"><label class="nv-prev" title="Image affichée en grand en haut de la page du lieu"><input type="radio" name="nvMain"${nvForm.main === i ? ' checked' : ''} onchange="nvSetMain(${i})"> Principale</label><label class="nv-prev" title="Afficher cette image dans l'aperçu de la page de la ville"><input type="checkbox"${nvForm.preview.includes(i) ? ' checked' : ''} onchange="nvTogglePreview(${i}, this.checked)"> Aperçu</label><button type="button" onclick="nvRemoveImage(${i})" aria-label="Retirer l'image">✕</button></div>`).join('');
}
function nvOpenLightbox(poiId, i) {
    const p = NV_POIS.find(x => x.id === poiId);
    const overlay = document.getElementById('novOverlay');
    if (!p || !p.images || !p.images[i] || !overlay)
        return;
    nvCloseLightbox();
    const box = document.createElement('div');
    box.className = 'nv-lightbox';
    box.onclick = () => nvCloseLightbox();
    box.innerHTML = `<img src="${p.images[i]}" alt="${escAttr(p.name)}"><span>✕</span>`;
    overlay.appendChild(box);
}
function nvCloseLightbox() {
    const box = document.querySelector('#novOverlay .nv-lightbox');
    if (!box)
        return false;
    box.remove();
    return true;
}
function nvSetCardImage(i) { nvImgIdx = i; nvRefreshUi(); }
function nvApplyPois() {
    if (!nvCity)
        return;
    if (!nvBasePois)
        nvBasePois = NV_POIS.map(p => ({ ...p }));
    const base = nvBasePois;
    const out = [];
    base.forEach(b => {
        const d = nvPoiDocs[b.id];
        if (d && d.deleted)
            return;
        out.push(d ? nvMergePoi(b, d) : { ...b });
    });
    Object.keys(nvPoiDocs).forEach(id => {
        const d = nvPoiDocs[id];
        if (d.deleted || base.some(b => b.id === id))
            return;
        out.push(nvMergePoi({ id, name: 'Lieu', cat: 'service', district: 'populaires', zone: 'populaires', at: d.at || null, desc: '', custom: true }, d));
    });
    NV_POIS.length = 0;
    out.forEach(p => NV_POIS.push(p));
    nvRefreshPoiLayer();
}
function nvRefreshPoiLayer() {
    const overlay = document.getElementById('novOverlay');
    const layer = overlay ? overlay.querySelector('.nv-pois') : null;
    if (!overlay || !layer)
        return;
    layer.innerHTML = NV_POIS.filter(p => p.at).map(nvPoiHtml).join('');
    if (nvSel && nvSel.kind === 'poi' && !NV_POIS.some(p => p.id === nvSel.id))
        nvSel = null;
    nvUpdateGhost();
    nvRefreshUi();
}
function nvUpdateGhost() {
    const layer = document.querySelector('#novOverlay .nv-pois');
    if (!layer)
        return;
    let g = layer.querySelector('.nv-ghost');
    if (!nvForm || !nvForm.at) {
        if (g)
            g.remove();
        return;
    }
    if (!g) {
        g = document.createElement('div');
        g.className = 'nv-ghost';
        g.innerHTML = '<span></span>';
        layer.appendChild(g);
    }
    g.style.left = (nvForm.at[0] / NV_W * 100).toFixed(3) + '%';
    g.style.top = (nvForm.at[1] / NV_H * 100).toFixed(3) + '%';
}
function nvToggleEdit() {
    if (!isLoggedIn()) {
        alert('Connecte-toi pour modifier la carte.');
        return;
    }
    nvEdit = !nvEdit;
    nvCloseForm();
    nvSel = null;
    nvRefreshUi();
}
function nvMapClick(wx, wy) {
    const x = Math.max(0, Math.min(NV_W, wx)), y = Math.max(0, Math.min(NV_H, wy));
    if (nvForm && nvForm.picking) {
        nvForm.at = [Math.round(x), Math.round(y)];
        nvForm.picking = false;
        nvUpdateGhost();
        nvUpdateFormPos();
        return;
    }
    nvOpenPoiForm(null, x, y);
}
function nvUpdateFormPos() {
    const el = document.getElementById('nvfPos');
    if (el && nvForm)
        el.textContent = (nvForm.at ? `x ${nvForm.at[0]} · y ${nvForm.at[1]}` : 'Pas encore placé sur la carte') + (nvForm.picking ? ' — clique sur la carte…' : '');
    const btn = document.getElementById('nvfMove');
    if (btn && nvForm)
        btn.classList.toggle('on', nvForm.picking);
}
function pageEditHost() {
    let back = document.getElementById('poiBackdrop');
    if (!back) {
        back = document.createElement('div');
        back.id = 'poiBackdrop';
        back.className = 'poi-backdrop';
        back.onclick = () => nvCloseForm();
        document.body.appendChild(back);
    }
    let box = document.getElementById('nvEdit');
    if (!box) {
        box = document.createElement('div');
        box.id = 'nvEdit';
        box.className = 'nv-edit-panel page-host';
        document.body.appendChild(box);
    }
    return box;
}
function nvOpenPoiForm(id, wx, wy, host = 'map', defEntry = '') {
    let box = document.getElementById('nvEdit');
    if (host === 'map') {
        if (!box || !nvEdit)
            return;
    }
    else {
        nvCloseForm();
        box = pageEditHost();
    }
    if (!box)
        return;
    const existing = id ? nvListPois().find(p => p.id === id) || null : null;
    // avant la construction du plan (page de ville ouverte sans passer par la carte), NV_POIS contient encore uniquement les lieux d'origine
    const isBase = !!id && (nvBasePois || NV_POIS).some(b => b.id === id);
    const at = existing
        ? (existing.at ? [Math.round(existing.at[0]), Math.round(existing.at[1])] : null)
        : (host === 'map' ? [Math.round(wx || 0), Math.round(wy || 0)] : null);
    let district = existing ? existing.district : 'populaires';
    if (!existing && at && nvCity) {
        const l = nvCity.lookup(at[0], at[1]);
        if (l >= 1 && l <= NV_DIDS.length)
            district = NV_DIDS[l - 1];
    }
    const cat = existing ? existing.cat : 'service';
    const imgs = existing && existing.images ? existing.images.slice() : [];
    nvForm = {
        id, base: isBase, at, icon: existing && existing.icon ? existing.icon : '', picking: false, host,
        images: imgs, imageCaps: imgs.map((_s, i) => (existing && existing.imageCaps && existing.imageCaps[i]) || ''),
        logo: existing && existing.logo ? existing.logo : '', important: existing ? !!existing.important : host === 'page',
        accent: existing && existing.accent ? existing.accent : NV_ACCENT_DEFAULT,
        blocks: existing && Array.isArray(existing.blocks) ? existing.blocks : undefined,
        music: existing ? existing.music : undefined, musicTitle: existing ? existing.musicTitle : undefined,
        preview: existing ? previewIndexes(existing) : [], main: existing ? poiMainIndex(existing) : 0,
    };
    const lieux = ENTRIES.filter(e => e.cat === 'lieux');
    const distOpts = NOVELANCE_DISTRICTS.map(d => `<option value="${d.id}"${d.id === district ? ' selected' : ''}>${esc(d.label)}</option>`).join('') +
        `<option value="sous"${district === 'sous' ? ' selected' : ''}>Cité d'en dessous (souterrains)</option>`;
    const catOpts = NV_CATS.map(c => `<option value="${c.id}"${c.id === cat ? ' selected' : ''}>${esc(c.label)}</option>`).join('');
    const linkOpts = `<option value="">Aucune</option>` + lieux.map(e => `<option value="${escAttr(e.id)}"${(existing ? existing.entryId === e.id : defEntry === e.id) ? ' selected' : ''}>${esc(e.name)}</option>`).join('');
    const iconBtns = `<button type="button" class="nv-ico-opt auto${nvForm.icon ? '' : ' on'}" data-icon="" onclick="nvPickIcon('')">Auto</button>` +
        Object.keys(NV_ICONS).map(k => `<button type="button" class="nv-ico-opt${k === nvForm.icon ? ' on' : ''}" data-icon="${k}" onclick="nvPickIcon('${k}')" title="${k}"><svg viewBox="0 0 24 24">${NV_ICONS[k]}</svg></button>`).join('');
    box.innerHTML = `
    <button type="button" class="nv-card-x" onclick="nvCloseForm()">✕</button>
    <div class="nv-ed-title">${existing ? 'Modifier le lieu' : 'Nouveau lieu'}</div>
    <label>Nom</label>
    <input id="nvfName" type="text" value="${escAttr(existing ? existing.name : '')}" placeholder="Nom du lieu">
    <label>Sous-titre <em>(ex : « Groupe Astia », « Siège du pouvoir »)</em></label>
    <input id="nvfTag" type="text" value="${escAttr(existing && existing.tagline ? existing.tagline : '')}" placeholder="Une ligne sous le nom">
    <label class="nv-check-row"><input type="checkbox" id="nvfImp"${nvForm.important ? ' checked' : ''} onchange="nvSetImportant(this.checked)"> Lieu important <em>(affiché sur la page de la ville)</em></label>
    <label>Icône <em>(sur la carte)</em></label>
    <div class="nv-ico-grid">${iconBtns}</div>
    <label>Logo <em>(affiché sur la page de la ville et du lieu)</em></label>
    <div class="nv-logo-row" id="nvfLogo"></div>
    <div class="nv-upload-btn" onclick="document.getElementById('nvfLogoFile').click()">+ Choisir un logo</div>
    <input id="nvfLogoFile" type="file" accept="image/*" style="display:none" onchange="nvSetLogo(this)">
    <label>Couleur d'accent</label>
    <div class="nv-accents">${NV_ACCENTS.map(c => `<button type="button" class="nv-acc${c === nvForm.accent ? ' on' : ''}" data-acc="${c}" style="background:${c}" onclick="nvPickAccent('${c}')" aria-label="${c}"></button>`).join('')}</div>
    <label>Catégorie <em>(filtre « Points d'intérêt »)</em></label>
    <select id="nvfCat">${catOpts}</select>
    <label>Zone affiliée</label>
    <select id="nvfDist">${distOpts}</select>
    <label>Description <em>(courte : cartes et fiche de la carte)</em></label>
    <textarea id="nvfDesc" rows="3" placeholder="Ce qu'on y trouve, son rôle, son ambiance…">${esc(existing ? existing.desc : '')}</textarea>
    <label>Texte détaillé <em>(point de départ de la page « Informations supplémentaires » : ensuite, organise les blocs directement sur la page avec « Mise en page »)</em></label>
    <textarea id="nvfBody" rows="7" placeholder="# Histoire&#10;Texte long…&#10;&#10;# Ce qu'on y trouve&#10;- …">${esc(existing && existing.body ? existing.body : '')}</textarea>
    <label>Images <em>(avec un titre — max ${NV_MAX_IMAGES})</em></label>
    <div class="nv-imgs" id="nvfImgs"></div>
    <div class="nv-upload-btn" onclick="document.getElementById('nvfFile').click()">+ Ajouter des images</div>
    <input id="nvfFile" type="file" accept="image/*" multiple style="display:none" onchange="nvAddImages(this)">
    <label>Fiche liée <em>(optionnel)</em></label>
    <select id="nvfLink">${linkOpts}</select>
    <div class="nv-ed-pos"><span id="nvfPos"></span>${host === 'map' ? `<button type="button" id="nvfMove" onclick="nvMovePoi()">Déplacer</button>` : (existing && id ? `<button type="button" onclick="placePoiOnMap('${id}')">Placer sur la carte</button>` : '')}</div>
    <div class="nv-ed-actions">
      <button type="button" class="primary" onclick="nvSavePoi()">Enregistrer</button>
      <button type="button" onclick="nvCloseForm()">Annuler</button>
      ${existing ? `<button type="button" class="danger" onclick="nvDeletePoi()">Supprimer</button>` : ''}
      ${isBase && nvPoiDocs[id] && !nvPoiDocs[id].deleted ? `<button type="button" onclick="nvResetPoi()">Rétablir l'original</button>` : ''}
    </div>`;
    box.classList.add('open');
    nvUpdateFormPos();
    nvUpdateGhost();
    nvRefreshFormImages();
    nvRefreshFormLogo();
    const nameEl = document.getElementById('nvfName');
    if (nameEl && !existing)
        nameEl.focus();
}
function nvPickIcon(key) {
    if (!nvForm)
        return;
    nvForm.icon = key;
    document.querySelectorAll('#nvEdit .nv-ico-opt').forEach(b => b.classList.toggle('on', (b.dataset.icon || '') === key));
}
function nvMovePoi() {
    if (!nvForm)
        return;
    nvForm.picking = !nvForm.picking;
    nvUpdateFormPos();
}
function nvCloseForm() {
    nvForm = null;
    const box = document.getElementById('nvEdit');
    if (box) {
        if (box.classList.contains('page-host'))
            box.remove();
        else {
            box.classList.remove('open');
            box.innerHTML = '';
        }
    }
    const back = document.getElementById('poiBackdrop');
    if (back)
        back.remove();
    nvUpdateGhost();
}
function nvSetImportant(v) { if (nvForm)
    nvForm.important = v; }
function nvPickAccent(c) {
    if (!nvForm)
        return;
    nvForm.accent = c;
    document.querySelectorAll('#nvEdit .nv-acc').forEach(b => b.classList.toggle('on', b.dataset.acc === c));
}
function nvSetMain(i) {
    if (nvForm)
        nvForm.main = i;
}
// Image principale d'un lieu : celle choisie dans « Infos du lieu » (par défaut la première).
function poiMainIndex(p) {
    const n = (p.images || []).length;
    return typeof p.mainImg === 'number' && p.mainImg >= 0 && p.mainImg < n ? p.mainImg : 0;
}
function nvSetCap(i, v) { if (nvForm)
    nvForm.imageCaps[i] = v; }
function nvTogglePreview(i, on) {
    if (!nvForm)
        return;
    nvForm.preview = nvForm.preview.filter(k => k !== i);
    if (on)
        nvForm.preview.push(i);
    nvForm.preview.sort((a, b) => a - b);
}
function nvCompressLogo(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('lecture impossible'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('image illisible'));
            img.onload = () => {
                let scale = Math.min(1, 320 / Math.max(img.width, img.height));
                let out = '';
                for (let attempt = 0; attempt < 6; attempt++) {
                    const w = Math.max(1, Math.round(img.width * scale)), h = Math.max(1, Math.round(img.height * scale));
                    const cv = document.createElement('canvas');
                    cv.width = w;
                    cv.height = h;
                    const ctx = cv.getContext('2d');
                    if (!ctx) {
                        reject(new Error('canvas indisponible'));
                        return;
                    }
                    ctx.drawImage(img, 0, 0, w, h);
                    out = cv.toDataURL('image/webp', 0.85);
                    if (!out.startsWith('data:image/webp'))
                        out = cv.toDataURL('image/png');
                    if (out.length * 0.75 <= 100 * 1024)
                        break;
                    scale *= 0.75;
                }
                resolve(out);
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}
async function nvSetLogo(input) {
    const f = input.files && input.files[0];
    input.value = '';
    if (!f || !nvForm)
        return;
    try {
        const url = await nvCompressLogo(f);
        if (!nvForm)
            return;
        nvForm.logo = url;
        nvRefreshFormLogo();
    }
    catch (_e) {
        alert('Impossible de charger ce logo.');
    }
}
function nvRemoveLogo() { if (nvForm) {
    nvForm.logo = '';
    nvRefreshFormLogo();
} }
function nvRefreshFormLogo() {
    const wrap = document.getElementById('nvfLogo');
    if (!wrap || !nvForm)
        return;
    wrap.innerHTML = nvForm.logo ? `<img src="${nvForm.logo}" alt=""><button type="button" onclick="nvRemoveLogo()">Retirer le logo</button>` : '';
}
function placePoiOnMap(id) {
    nvCloseForm();
    nvPendingPlace = id;
    navigate('novelance');
}
function nvSavePoi() {
    if (!nvForm || !isLoggedIn())
        return;
    const db = getFirestoreDb();
    if (!db) {
        alert('Base de données indisponible : impossible d\'enregistrer.');
        return;
    }
    const val = (elId) => ((document.getElementById(elId)?.value) || '').trim();
    const name = val('nvfName');
    if (!name) {
        alert('Donne un nom au lieu.');
        return;
    }
    const id = nvForm.id || 'custom-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const data = {
        name, cat: val('nvfCat'), icon: nvForm.icon || null, district: val('nvfDist'), desc: val('nvfDesc'),
        tagline: val('nvfTag') || null, body: val('nvfBody') || null, logo: nvForm.logo || null, important: nvForm.important, accent: nvForm.accent,
        imageCaps: nvForm.images.length ? nvForm.imageCaps.slice(0, nvForm.images.length) : null,
        blocks: nvForm.blocks === undefined ? null : nvForm.blocks, music: nvForm.music || null, musicTitle: nvForm.musicTitle || null, preview: nvForm.preview, mainImg: nvForm.main,
        entryId: val('nvfLink') || null, images: nvForm.images.length ? nvForm.images : null, at: nvForm.at || null, author: getCurrentUser() || 'aki', updated: Date.now(),
    };
    db.collection('novelancePois').doc(id).set(data)
        .then(() => nvCloseForm())
        .catch((err) => alert('Enregistrement impossible : ' + (err && err.message ? err.message : err)));
}
function nvDeletePoi() {
    if (!nvForm || !nvForm.id || !isLoggedIn())
        return;
    if (!confirm('Supprimer ce lieu de la carte ?'))
        return;
    const db = getFirestoreDb();
    if (!db)
        return;
    const ref = db.collection('novelancePois').doc(nvForm.id);
    (nvForm.base ? ref.set({ deleted: true }) : ref.delete())
        .then(() => nvCloseForm())
        .catch((err) => alert('Suppression impossible : ' + (err && err.message ? err.message : err)));
}
function nvResetPoi() {
    if (!nvForm || !nvForm.id || !isLoggedIn())
        return;
    if (!confirm('Rétablir ce lieu tel qu\'il était à l\'origine ?'))
        return;
    const db = getFirestoreDb();
    if (!db)
        return;
    db.collection('novelancePois').doc(nvForm.id).delete()
        .then(() => nvCloseForm())
        .catch((err) => alert('Impossible de rétablir : ' + (err && err.message ? err.message : err)));
}
/* ---------------- LIVRE D'HISTOIRE (page verrouillée par un code) ---------------- */
const STORY_UNLOCK_CODE = '1234';
let storyBookEntryId = null;
function openStoryBook(id) {
    const e = findEntry(id);
    if (!e)
        return;
    storyBookEntryId = id;
    let overlay = document.getElementById('storyBookOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'storyBookOverlay';
        overlay.className = 'story-book-overlay';
        overlay.innerHTML = `
      <div class="story-book-backdrop" onclick="closeStoryBook()"></div>
      <div class="story-book" id="storyBook">
        <button class="story-book-close" onclick="closeStoryBook()" aria-label="Fermer">✕</button>
        <div class="story-book-inner">
          <div class="story-book-pages" id="storyBookPages">
            <div class="story-page-content" id="storyPageContent"></div>
          </div>
          <div class="story-book-cover" id="storyBookCover">
            <div class="story-book-cover-frame"></div>
            <div class="story-book-cover-emblem">✦ Grimoire ✦</div>
          </div>
        </div>
      </div>`;
        document.body.appendChild(overlay);
    }
    renderStoryLockPage();
    requestAnimationFrame(() => { overlay.classList.add('open'); });
    setTimeout(() => {
        const input = document.getElementById('storyCodeInput');
        if (input)
            input.focus();
    }, 1300);
}
function playPageFlipTransition(pagesEl, swapContent) {
    const leafCount = 6;
    const stepMs = 70;
    const leaves = [];
    const wrap = document.createElement('div');
    wrap.className = 'story-leaves';
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'story-leaf';
        leaf.style.zIndex = String(leafCount - i);
        leaf.style.transitionDelay = `${i * stepMs}ms`;
        wrap.appendChild(leaf);
        leaves.push(leaf);
    }
    pagesEl.appendChild(wrap);
    void wrap.offsetWidth;
    requestAnimationFrame(() => {
        leaves.forEach(leaf => leaf.classList.add('flipped'));
    });
    const midDelay = Math.floor(leafCount / 2) * stepMs + 260;
    setTimeout(swapContent, midDelay);
    const totalDuration = (leafCount - 1) * stepMs + 620;
    setTimeout(() => { wrap.remove(); }, totalDuration);
}
function renderStoryLockPage() {
    const content = document.getElementById('storyPageContent');
    if (!content)
        return;
    content.innerHTML = `
    <div class="story-page story-page-lock">
      <div class="story-seal">🔒</div>
      <div class="story-title">Page scellée</div>
      <p class="story-desc">Un vieux fermoir protège ce chapitre. Inscris le code pour le briser.</p>
      <div class="story-code-row">
        <input type="text" id="storyCodeInput" maxlength="4" inputmode="numeric" placeholder="Code" class="story-code-input" onkeydown="if(event.key==='Enter') submitStoryCode();">
        <span class="btn btn-primary" onclick="submitStoryCode()">Déverrouiller</span>
      </div>
      <div class="story-error" id="storyError">Code incorrect.</div>
    </div>`;
}
function submitStoryCode() {
    const input = document.getElementById('storyCodeInput');
    const errorEl = document.getElementById('storyError');
    const code = input ? input.value.trim() : '';
    if (code === STORY_UNLOCK_CODE) {
        revealStoryChapter();
    }
    else {
        if (errorEl)
            errorEl.classList.add('show');
        const book = document.getElementById('storyBook');
        if (book) {
            book.classList.remove('shake');
            void book.offsetWidth;
            book.classList.add('shake');
        }
    }
}
function revealStoryChapter() {
    if (!storyBookEntryId)
        return;
    const e = findEntry(storyBookEntryId);
    const pages = document.getElementById('storyBookPages');
    const content = document.getElementById('storyPageContent');
    if (!e || !pages || !content)
        return;
    playPageFlipTransition(pages, () => {
        const chapter = e.story && e.story.length ? e.story : ["Ce chapitre n'a pas encore été écrit. Ajoute le texte dans le champ « story » de cette entrée dans ENTRIES."];
        content.innerHTML = `
      <div class="story-page story-page-chapter">
        <div class="story-chapter-eyebrow">Chapitre I</div>
        <div class="story-chapter-title">${esc(e.name)}</div>
        ${chapter.map(p => `<p class="story-chapter-p">${esc(p)}</p>`).join('')}
      </div>`;
    });
}
function closeStoryBook() {
    const overlay = document.getElementById('storyBookOverlay');
    if (overlay)
        overlay.classList.remove('open');
}
let lastRenderedRoute = null;
function render() {
    const route = (window.location.hash || '#home').slice(1);
    const isNavigation = route !== lastRenderedRoute;
    lastRenderedRoute = route;
    if (isNavigation) {
        closeNav();
        closeImgLightbox();
        nvCloseForm();
    }
    if (cityCleanup) {
        cityCleanup();
        cityCleanup = null;
    }
    const content = document.getElementById('content');
    if (route !== 'carte')
        closeMapOverlay();
    if (route !== 'novelance')
        closeNovelanceOverlay();
    if (route !== 'mission')
        stopMissionHud();
    if (route === 'home') ensureNewsTvDock(); else removeNewsTvDock();
    const isHalcyonSection = route === 'halcyon' || route === 'armes' || route.startsWith('arme-') || route === 'archives-corrompues' || route.startsWith('escadron-');
    setHalcyonImmersive(isHalcyonSection);
    setMusicContext(isHalcyonSection ? 'halcyon' : 'menu');
    if (!isHalcyonSection)
        removeHalcyonLogoDock();
    if (route !== 'archives-corrompues') {
        const codeOverlay = document.getElementById('corruptCodeOverlay');
        if (codeOverlay) {
            codeOverlay.remove();
            document.body.style.overflow = '';
        }
        const leakOverlay = document.getElementById('leakOverlay');
        if (leakOverlay) {
            leakOverlay.remove();
            document.body.style.overflow = '';
        }
        const leakFileWindow = document.getElementById('leakFileWindow');
        if (leakFileWindow) leakFileWindow.remove();
    }
    const zoomOverlay = document.getElementById('rosterZoomOverlay');
    if (zoomOverlay)
        zoomOverlay.remove();
    const storyOverlay = document.getElementById('storyBookOverlay');
    if (storyOverlay)
        storyOverlay.remove();
    storyBookEntryId = null;
    document.querySelectorAll('.nav-link').forEach(el => {
        el.classList.toggle('active', el.dataset.route === route
            || (el.dataset.route === 'organisations' && (isHalcyonSection || route.startsWith('organisation-'))));
    });
    if (route === 'home') {
        content.innerHTML = renderHome();
    }
    else if (route === 'essence') {
        const oldEsPlayer = document.getElementById('em-essence');
    content.innerHTML = renderEssencePage();
    initEssencePage();
    const newEsPlayer = document.getElementById('em-essence');
    let esPreserved = false;
    if(oldEsPlayer && newEsPlayer && oldEsPlayer.dataset.kind === newEsPlayer.dataset.kind){
      const oldSrc = oldEsPlayer.querySelector('iframe,audio')?.getAttribute('src');
      const newSrc = newEsPlayer.querySelector('iframe,audio')?.getAttribute('src');
      if(oldSrc && oldSrc === newSrc){ newEsPlayer.replaceWith(oldEsPlayer); esPreserved = true; }
    }
    if(!esPreserved) initEntryMusicPlayers();
    }
    else if (route === 'carte') {
        openMapOverlay();
    }
    else if (route === 'novelance') {
        content.innerHTML = '';
        openNovelanceOverlay();
    }
    else if (route === 'organisations') {
        content.innerHTML = renderOrganisationsList();
    initCityPage(isNavigation);
    }
    else if (route.startsWith('organisation-')) {
        const orgId = route.replace('organisation-', '');
        const stablePlayerId = 'em-' + orgId;
        const oldOrgPlayer = document.getElementById(stablePlayerId);
        content.innerHTML = renderOrganisationDossier(orgId);
    initCityPage(isNavigation);
        const newOrgPlayer = document.getElementById(stablePlayerId);
        let orgPlayerPreserved = false;
        if (oldOrgPlayer && newOrgPlayer && oldOrgPlayer.dataset.kind === newOrgPlayer.dataset.kind) {
            const oldSrc = oldOrgPlayer.querySelector('iframe,audio')?.getAttribute('src');
            const newSrc = newOrgPlayer.querySelector('iframe,audio')?.getAttribute('src');
            if (oldSrc && oldSrc === newSrc) {
                newOrgPlayer.replaceWith(oldOrgPlayer);
                orgPlayerPreserved = true;
            }
        }
        if (!orgPlayerPreserved) initEntryMusicPlayers();
    }
    else if (route === 'halcyon') {
        dockHalcyonLogoImmediate();
        content.innerHTML = renderHalcyonPage();
    }
    else if (route === 'armes') {
        if (document.querySelector('.city.sq-arc')) { content.innerHTML = renderArmesArchive(); initCityPage(isNavigation); }
        else playDossierBoot(() => renderArmesArchive());
    }
    else if (route.startsWith('arme-')) {
        dockHalcyonLogoImmediate();
        content.innerHTML = renderArmeDossier(route.replace('arme-', ''));
        initCityPage(isNavigation);
    }
    else if (route.startsWith('escadron-')) {
        dockHalcyonLogoImmediate();
        const squadId = route.replace('escadron-', '');
        const stablePlayerId = 'em-' + squadId;
        const oldSquadPlayer = document.getElementById(stablePlayerId);
        content.innerHTML = renderSquadDossier(squadId);
        initRosterStage(squadId);
        initCityPage(isNavigation);
        const newSquadPlayer = document.getElementById(stablePlayerId);
        let squadPlayerPreserved = false;
        if (oldSquadPlayer && newSquadPlayer && oldSquadPlayer.dataset.kind === newSquadPlayer.dataset.kind) {
            const oldSrc = oldSquadPlayer.querySelector('iframe,audio')?.getAttribute('src');
            const newSrc = newSquadPlayer.querySelector('iframe,audio')?.getAttribute('src');
            if (oldSrc && oldSrc === newSrc) {
                newSquadPlayer.replaceWith(oldSquadPlayer);
                squadPlayerPreserved = true;
            }
        }
        if (!squadPlayerPreserved) initEntryMusicPlayers();
    }
    else if (route === 'archives-corrompues') {
        dockHalcyonLogoImmediate();
        content.innerHTML = renderCorruptedArchive();
    }
    else if (route === 'cat-personnages') {
        content.innerHTML = renderPersonnagesRoster();
    }
    else if (route === 'chronologie') {
        if (document.querySelector('.city.sq-chrono')) { content.innerHTML = renderChronologie(); initCityPage(isNavigation); }
        else playChronoBoot();
    }
    else if (route === 'mission') {
        content.innerHTML = renderMission();
        initMissionHud();
    }
    else if (route === 'actualites') {
        content.innerHTML = renderNewsPage();
        initNewsIntro();
    }
    else if (route === 'ecriture') {
        if (!isLoggedIn()) { navigate('home'); return; }
        content.innerHTML = renderEcriture();
    }
    else if (route === 'demande-fiche') {
        content.innerHTML = renderFicheRequestForm();
    }
    else if (route === 'compte') {
        if (!isLoggedIn()) { navigate('home'); return; }
        content.innerHTML = renderCompte();
    }
    else if (route === 'gacha') {
        if (!gcAllowed()) { navigate('home'); return; }
        if (!isNavigation && document.getElementById('gcPage')) gcSoftRefresh();
        else { content.innerHTML = renderGachaPage(); initGachaPage(); }
    }
    else if (route.startsWith('page-')) {
        content.innerHTML = renderCustomPage(route.replace('page-', ''));
    }
    else if (route.startsWith('poi-')) {
        const poiPlayerId = 'em-poi-' + route.replace('poi-', '');
        const oldPoiPlayer = document.getElementById(poiPlayerId);
        content.innerHTML = renderPoiPage(route.replace('poi-', ''));
        initCityPage(isNavigation);
        const newPoiPlayer = document.getElementById(poiPlayerId);
        let poiPreserved = false;
        if (oldPoiPlayer && newPoiPlayer && oldPoiPlayer.dataset.kind === newPoiPlayer.dataset.kind) {
            const oldSrc = oldPoiPlayer.querySelector('iframe,audio')?.getAttribute('src');
            const newSrc = newPoiPlayer.querySelector('iframe,audio')?.getAttribute('src');
            if (oldSrc && oldSrc === newSrc) {
                newPoiPlayer.replaceWith(oldPoiPlayer);
                poiPreserved = true;
            }
        }
        if (!poiPreserved)
            initEntryMusicPlayers();
    }
    else if (route.startsWith('cat-')) {
        content.innerHTML = renderCategory(route.replace('cat-', ''));
        initCityPage(isNavigation);
    }
    else if (route.startsWith('entry-')) {
        const entryId = route.replace('entry-', '');
        const stablePlayerId = 'em-' + entryId;
        const oldPlayer = document.getElementById(stablePlayerId);
        content.innerHTML = renderEntry(entryId);
        initPersonnageEntryRail();
        initCityPage(isNavigation);
        const newPlayer = document.getElementById(stablePlayerId);
        let preserved = false;
        if (oldPlayer && newPlayer && oldPlayer.dataset.kind === newPlayer.dataset.kind) {
            const oldSrc = oldPlayer.querySelector('iframe,audio')?.getAttribute('src');
            const newSrc = newPlayer.querySelector('iframe,audio')?.getAttribute('src');
            if (oldSrc && oldSrc === newSrc) {
                newPlayer.replaceWith(oldPlayer);
                preserved = true;
            }
        }
        if (!preserved) initEntryMusicPlayers();
    }
    else {
        content.innerHTML = renderNotFound();
    }
    if (isNavigation) {
        content.scrollTop = 0;
        window.scrollTo(0, 0);
        content.classList.remove('page-enter');
        void content.offsetWidth;
        content.classList.add('page-enter');
    }
}
function runIntro() {
    const overlay = document.getElementById('introOverlay');
    const canvas = document.getElementById('introCanvas');
    if (!overlay || !canvas)
        return;
    const ctx = canvas.getContext('2d');
    function size() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    size();
    function buildParticles() {
        const off = document.createElement('canvas');
        off.width = canvas.width;
        off.height = canvas.height;
        const octx = off.getContext('2d');
        const isMobile = canvas.width < 700;
        octx.fillStyle = '#fff';
        octx.textAlign = 'left';
        octx.textBaseline = 'middle';
        let introFontSize = isMobile ? 44 : 90;
        octx.font = `300 ${introFontSize}px 'Cormorant Garamond', serif`;
        const introText = "OXIRI — LE PRIX DE L'AUBE";
        const introLetterSpacing = isMobile ? 5 : 11;
        const measureIntroWidth = () => {
            let w = 0;
            for (const ch of introText) w += octx.measureText(ch).width + introLetterSpacing;
            return w - introLetterSpacing;
        };
        let introWidth = measureIntroWidth();
        const introMaxWidth = off.width * 0.92;
        let introFitTries = 0;
        while (introWidth > introMaxWidth && introFontSize > 16 && introFitTries < 6) {
            introFontSize = Math.max(16, Math.floor(introFontSize * (introMaxWidth / introWidth)));
            octx.font = `300 ${introFontSize}px 'Cormorant Garamond', serif`;
            introWidth = measureIntroWidth();
            introFitTries++;
        }
        let introX = off.width / 2 - introWidth / 2;
        const introY = off.height / 2;
        for (const ch of introText) {
            octx.fillText(ch, introX, introY);
            introX += octx.measureText(ch).width + introLetterSpacing;
        }
        const data = octx.getImageData(0, 0, off.width, off.height).data;
        const particles = [];
        const step = isMobile ? 3 : 4;
        let minX = off.width, maxX = 0;
        for (let y = 0; y < off.height; y += step) {
            for (let x = 0; x < off.width; x += step) {
                const a = data[(y * off.width + x) * 4 + 3];
                if (a > 120) {
                    if (x < minX)
                        minX = x;
                    if (x > maxX)
                        maxX = x;
                    particles.push({ x, y, ox: x, oy: y, vx: 0, vy: 0, alpha: 1, delay: Math.random() * 300, appearDelay: 0 });
                }
            }
        }
        particles.forEach(p => { p.appearDelay = ((p.ox - minX) / (maxX - minX || 1)) * 520 + Math.random() * 80; });
        return { particles, textY: off.height / 2, minX, maxX };
    }
    const built = buildParticles();
    const particles = built.particles;
    const start = performance.now();
    const REVEAL = 650; // apparition en balayage
    const HOLD = 900; // temps d'affichage du texte formé
    const DISSOLVE = 1500; // durée de la désintégration
    function frame(now) {
        const t = now - start;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (t < REVEAL) {
            const lineW = Math.min(1, t / REVEAL) * (built.maxX - built.minX);
            const lineY = built.textY + (canvas.width < 700 ? 40 : 68);
            const cx = (built.minX + built.maxX) / 2;
            ctx.strokeStyle = 'rgba(196,201,209,0.8)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(cx - lineW / 2, lineY);
            ctx.lineTo(cx + lineW / 2, lineY);
            ctx.stroke();
            ctx.fillStyle = 'rgba(196,201,209,0.92)';
            particles.forEach(p => {
                const a = Math.max(0, Math.min(1, (t - p.appearDelay) / 220));
                if (a > 0.01) {
                    ctx.globalAlpha = a;
                    ctx.fillRect(p.ox, p.oy, 1.6, 1.6);
                }
            });
            ctx.globalAlpha = 1;
        }
        else if (t < REVEAL + HOLD) {
            const shimmer = 0.9 + 0.1 * Math.sin((t - REVEAL) * 0.006);
            ctx.fillStyle = 'rgba(196,201,209,0.92)';
            ctx.globalAlpha = shimmer;
            particles.forEach(p => { ctx.fillRect(p.ox, p.oy, 1.6, 1.6); });
            ctx.globalAlpha = 1;
        }
        else {
            const dt = t - REVEAL - HOLD;
            ctx.fillStyle = 'rgba(196,201,209,1)';
            particles.forEach(p => {
                const pt = Math.max(0, dt - p.delay);
                if (pt <= 0) {
                    ctx.globalAlpha = 1;
                    ctx.fillRect(p.ox, p.oy, 1.6, 1.6);
                    return;
                }
                if (p.vx === 0 && p.vy === 0) {
                    const ang = Math.random() * Math.PI * 2;
                    p.vx = Math.cos(ang) * (0.15 + Math.random() * 0.35);
                    p.vy = -0.55 - Math.random() * 0.9;
                }
                const prog = Math.min(1, pt / DISSOLVE);
                const ease = prog;
                p.x = p.ox + p.vx * ease * 90;
                p.y = p.oy + p.vy * ease * 90 - ease * ease * 20;
                p.alpha = Math.max(0, 1 - prog * 1.15);
                if (p.alpha > 0.02) {
                    ctx.globalAlpha = p.alpha;
                    ctx.fillRect(p.x, p.y, 1.6, 1.6);
                }
            });
            ctx.globalAlpha = 1;
        }
        if (t < REVEAL + HOLD + DISSOLVE + 400) {
            requestAnimationFrame(frame);
        }
        else {
            overlay.classList.add('intro-hidden');
            setTimeout(() => { overlay.remove(); }, 950);
        }
    }
    requestAnimationFrame(frame);
    window.addEventListener('resize', () => { size(); }, { once: true });
}
// Filet de sécurité : si l'intro plante ou reste bloquée (ex. polices Google
// injoignables en local), on force la disparition du voile noir plutôt que
// de laisser le site inutilisable.
(function startIntroSafely() {
    let started = false;
    function start() {
        if (started)
            return;
        started = true;
        if (gLite()) {
            const ov = document.getElementById('introOverlay');
            if (ov)
                ov.remove();
            return;
        }
        try {
            runIntro();
        }
        catch (err) {
            console.error('Erreur au lancement de l\'intro:', err);
            const overlay = document.getElementById('introOverlay');
            if (overlay)
                overlay.remove();
        }
    }
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(start).catch(start);
    }
    else {
        start();
    }
    // Ne jamais attendre indéfiniment le chargement des polices.
    setTimeout(start, 1500);
    // Filet ultime : quoi qu'il arrive, le voile disparaît après 8s.
    setTimeout(() => {
        const overlay = document.getElementById('introOverlay');
        if (overlay)
            overlay.remove();
    }, 8000);
})();
/* ---------------- LECTEUR MUSICAL PERSISTANT (fichier local, boucle infinie) ---------------- */
const MUSIC_FILE_PATH = "ost/if ~Hitori Omou~ (Lost in Thoughts All Alone)Renka [Music Box] (Game Fire Emblem if Theme Song).mp3";
const HALCYON_MUSIC_PATH = "ost/ost halcyon.mp3";
let musicAudio = null;
let musicPlaying = false;
let musicDuration = 0;
let musicContext = 'menu';
function setMusicContext(ctx) {
    if (musicContext === ctx)
        return;
    musicContext = ctx;
    const audio = initMusicAudio();
    const wasPlaying = musicPlaying;
    audio.pause();
    audio.src = encodeURI(ctx === 'halcyon' ? HALCYON_MUSIC_PATH : MUSIC_FILE_PATH);
    audio.load();
    const titleEl = document.getElementById('musicTitle');
    if (titleEl)
        titleEl.textContent = ctx === 'halcyon' ? 'Halcyon — Système' : 'Thème du monde';
    if (wasPlaying) {
        audio.play().catch(err => { console.error('Lecture audio bloquée par le navigateur:', err); });
    }
}
function initMusicAudio() {
    if (musicAudio)
        return musicAudio;
    const audio = document.createElement('audio');
    audio.id = 'musicAudioEl';
    audio.src = encodeURI(MUSIC_FILE_PATH);
    audio.loop = true;
    audio.preload = 'auto';
    audio.addEventListener('loadedmetadata', () => {
        musicDuration = audio.duration;
    });
    audio.addEventListener('timeupdate', () => {
        const fill = document.getElementById('musicProgressFill');
        const timeEl = document.getElementById('musicTime');
        if (fill && audio.duration)
            fill.style.width = (audio.currentTime / audio.duration * 100) + '%';
        if (timeEl)
            timeEl.textContent = fmtMusicTime(audio.currentTime) + ' / ' + fmtMusicTime(audio.duration || 0);
    });
    audio.addEventListener('play', () => { musicPlaying = true; updatePlayIcon(); });
    audio.addEventListener('pause', () => { musicPlaying = false; updatePlayIcon(); });
    audio.addEventListener('error', () => {
        const el = document.getElementById('musicTitle');
        if (el)
            el.textContent = 'Erreur de lecture (fichier introuvable)';
        console.error('Erreur de chargement du fichier audio:', audio.error);
    });
    const host = document.getElementById('musicPlayerHost');
    if (host) {
        host.innerHTML = '';
        host.appendChild(audio);
    }
    musicAudio = audio;
    const vol = document.getElementById('musicVolume');
    setMusicVolume(vol ? vol.value : 55);
    return audio;
}
function toggleMusic() {
    const audio = initMusicAudio();
    if (musicPlaying) {
        audio.pause();
    }
    else {
        audio.play().catch(err => { console.error('Lecture audio bloquée par le navigateur:', err); });
    }
}
function updatePlayIcon() {
    const icon = document.getElementById('musicPlayIcon');
    if (!icon)
        return;
    icon.innerHTML = musicPlaying
        ? '<rect x="4" y="3" width="4" height="14"/><rect x="12" y="3" width="4" height="14"/>'
        : '<path d="M6 4l10 6-10 6V4z"/>';
}
function setMusicVolume(v) {
    if (musicAudio)
        musicAudio.volume = Math.max(0, Math.min(1, Number(v) / 100));
}
function seekMusic(e) {
    if (!musicAudio || !musicAudio.duration)
        return;
    const wrap = document.getElementById('musicProgressWrap');
    const rect = wrap.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    musicAudio.currentTime = musicAudio.duration * pct;
}
function fmtMusicTime(s) {
    if (!isFinite(s) || s < 0)
        s = 0;
    const m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return m + ':' + String(sec).padStart(2, '0');
}
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => {
    initFirestoreSync();
    updateAuthUI();
    refreshCustomNavLinks();
    render();
});
window.addEventListener('resize', () => { Object.keys(rosterStates).forEach(id => layoutRosterStage(id)); });
window.addEventListener('mousemove', onRosterDragMove);
window.addEventListener('mouseup', onRosterDragEnd);
window.addEventListener('keydown', (ev) => {
    if ((ev.key === 'q' || ev.key === 'Q' || ev.key === 'e' || ev.key === 'E') && !ev.ctrlKey && !ev.metaKey && !ev.altKey && document.querySelector('.hal-tabs')) {
        const tag = (document.activeElement?.tagName || '').toUpperCase();
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT')
            stepHalTab(ev.key.toLowerCase() === 'q' ? -1 : 1);
    }
    if (imgLb) {
        if (ev.key === 'ArrowLeft') {
            stepImgLightbox(-1);
            return;
        }
        if (ev.key === 'ArrowRight') {
            stepImgLightbox(1);
            return;
        }
        if (ev.key === 'Escape') {
            closeImgLightbox();
            return;
        }
    }
    if (ev.key === 'Escape') {
        const mapOv = document.getElementById('mapOverlay');
        const codeOv = document.getElementById('corruptCodeOverlay');
        const leakOv = document.getElementById('leakOverlay');
        if (mapOv && mapOv.classList.contains('open')) {
            navigate('home');
        }
        else if (leakOv) {
            leakOv.remove();
            document.body.style.overflow = '';
        }
        else if (codeOv && codeOv.classList.contains('open')) {
            closeCorruptCodeWindow();
        }
        else {
            closeRosterZoom();
            closeStoryBook();
            closeNav();
        }
    }
});
document.getElementById('sidebar')?.addEventListener('click', (ev) => {
    if (ev.target.closest('.nav-link, .search-results a, .brand'))
        closeNav();
});
/* --- search --- */
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
        searchResults.classList.remove('active');
        searchResults.innerHTML = '';
        return;
    }
    const matches = ENTRIES.filter(e => e.name.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)).slice(0, 8);
    if (!matches.length) {
        searchResults.innerHTML = `<a style="cursor:default">Aucun résultat</a>`;
    }
    else {
        searchResults.innerHTML = matches.map(e => `<a onclick="navigate('entry-${e.id}'); searchInput.value=''; searchResults.classList.remove('active');">${esc(e.name)}<span class="cat-tag">${CATS[e.cat].label}</span></a>`).join('');
    }
    searchResults.classList.add('active');
});
document.addEventListener('click', (ev) => {
    if (!searchResults.contains(ev.target) && ev.target !== searchInput) {
        searchResults.classList.remove('active');
    }
});
