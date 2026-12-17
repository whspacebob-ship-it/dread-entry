# Dread Entry · Atelier 2.0.2

## Installation

1. Si la version 1.4 est déjà installée, conserver une copie hors de Data/modules. Remplacer le dossier dread-entry par celui de cette archive dans Data/modules. Vérifier le chemin Data/modules/dread-entry/module.json.
2. Redémarrer Foundry et activer Dread Entry. Le module conserve son identifiant. Il fonctionne indépendamment de QOL MJ et ne requiert ni Sequencer, ni compte externe, ni abonnement.
3. En tant que MJ, faire un clic droit sur un token, puis choisir le clap. L’ancien raccourci Maj + E fonctionne sur un token sélectionné. Une macro Script peut aussi ouvrir l’atelier.

    game.modules.get("dread-entry").api.open();

## Composer une entrée

- Identité. Vérifier le nom public et le sous-titre. Le portrait de la fiche sert de point de départ. Choisir une image ou une vidéo WebM ou MP4. Le bouton … ouvre les fichiers Foundry. L’emblème fourni est accessible sous modules/dread-entry/emblem.svg.
- Choisir une des quatre compositions pour démarrer rapidement. Elles modifient la palette, les mouvements, les effets et la musique. Le choix efface le chemin de son prioritaire. Le portrait et le nom restent modifiables.
- Mouvement. Régler la taille, l’entrée du portrait, la densité et l’effet additionnel. Déplacer le curseur ou utiliser les pas de 1/30 de seconde. « Placer le titre ici » cale l’apparition à 0,05 s près, entre 0,20 s et 1,50 s avant la fin. Les pas règlent le temps de la composition, sans garantir un découpage exact aux images de la vidéo source.
- Calques. Placer un effet devant ou derrière le portrait. Choisir un WebM transparent et régler son délai et son opacité. Les vidéos sont muettes et bouclent. Un MP4 opaque au premier plan peut cacher le personnage.
- Avec Sequencer et JB2A actifs, chercher par nom anglais, par exemple fog, fire, portal. Les 80 premiers résultats sont affichés. Le sélecteur parcourt les chemins WebM locaux de la base jb2a. Aucun média JB2A n’est fourni, aucun automatisme de combat n’est déclenché. En cas de bibliothèque absente, choisir un fichier local.
- Son. Choisir l’une des 12 pistes fournies ou un fichier. Les musiques orchestrales imposent un minimum de dix secondes. Une piste personnelle remplace la piste sélectionnée, sauf en mode Silence.
- Le lecteur du panneau est privé. « Enregistrer seul » écrit sur le token sans diffuser. « Diffuser à la scène » affiche l’entrée aux clients connectés de cette scène. Décocher « Mémoriser » pour une diffusion ponctuelle. Échap ferme la lecture locale. Arrêter la scène coupe la lecture de tous les participants de cette scène.

    await game.modules.get("dread-entry").api.stop();

## Réutiliser un style

Exporter un style JSON puis l’importer sur un autre token. Le nom, le sous-titre, le portrait et le type de rencontre sont conservés sur le token destinataire. Le fichier contient les réglages et les chemins locaux du calque et du son, jamais les médias. Les chemins distants sont refusés à l’import. Le format n’accepte ni HTML, ni JavaScript, ni un fichier Lottie. Les anciens réglages 1.4 sont relus dans le nouveau lecteur. Certains mouvements et timings changent avec le nouveau rendu.

## Avant la partie

Le dernier signal est un réglage du monde. Ne pas y inscrire de nom, chemin ou information à garder secrète, même pour un token caché. Les fichiers doivent être lisibles par chaque navigateur. Le temps de chargement et la lecture automatique audio dépendent du client. Le module ne modifie ni les PV, ni la visibilité, ni la caméra, ni le combat. Un nouveau signal remplace l’entrée précédente. Chaque joueur peut couper les entrées ou modifier leur volume. Le mode système de réduction des mouvements désactive les animations et laisse les vidéos sur une image fixe.

Cible de développement : Foundry 13 et 14. Tests Chromium avec émulation partielle de l’API Foundry. Faire un test avec un joueur connecté avant utilisation en partie.

## Logiciels fournis

Les parties utilisées d’Anime.js 4.5.0 et simplex-noise 4.0.3 sont regroupées en module ES local vendor/motion.js sous licences MIT, reproduites dans vendor/. Aucun CDN. Les 12 pistes de la version 1.4 sont conservées. Arrangements originaux avec la banque VSCO 2 Community Edition (CC0) de Versilian Studios. Emblème original Noxalis. Les médias personnels et bibliothèques tierces suivent leurs propres conditions de licence.

Après l’enregistrement, l’atelier confirme que la composition est mémorisée sur le pion de cette scène. En rouvrant le même pion, le panneau indique qu’il a chargé la composition mémorisée. Une copie du pion créée depuis la fiche de l’acteur utilise ses propres réglages.

## Licence

Le code original et la documentation du module sont sous [GNU General Public License version 3 uniquement](LICENSE) (GPL-3.0-only).
Les compositions originales et l’emblème sont également sous GPL-3.0-only. Les bibliothèques conservent leurs [licences MIT](vendor/) et les échantillons VSCO 2 CE leur licence CC0. Les médias ajoutés par l’utilisateur gardent leurs propres conditions. Les [sources des pistes et du fichier JavaScript regroupé](sources/README.md) permettent de régénérer les fichiers livrés.
