# Dread Entry · Choisir ses outils

Recherche ciblée dans le catalogue, les dépôts et la documentation des éditeurs. Les versions, disponibilités et tarifs peuvent évoluer. Aucune installation dans le monde Foundry distant. Liens de référence ci-dessous.

## Dans Dread Entry

- [Anime.js 4.5.0](https://animejs.com/documentation/) — **Intégré · MIT**. Anime le portrait, le titre et le sous-titre. La lecture peut être déplacée dans le temps.
- [simplex-noise 4.0.3](https://github.com/jwagner/simplex-noise.js) — **Intégré · MIT**. Crée un bruit continu pour les volutes et la dérive des particules. Le calcul reste dans le navigateur.
- [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) — **Navigateur**. Permet d’utiliser le même curseur pour les animations CSS et la composition. Aucun service à connecter.
- [Sequencer 4.2.2](https://github.com/fantasycalendar/FoundryVTT-Sequencer/blob/4.2.2/src/modules/sequencer-database.js) — **Déjà installé selon la capture**. Accès au catalogue local de WebM par son API. Les effets s’affichent dans la surcouche vidéo sans lancer de séquence de combat.
- [JB2A 0.9.0](https://github.com/Jules-Bens-Aa/JB2A_DnD5e/blob/0.9.0/scripts/jb2a.js) — **Déjà installé selon la capture**. Effets, auras et portails. La version gratuite est sous CC BY-NC-SA 4.0. Les fichiers restent dans ton installation, hors du ZIP.

## Plugins et assistants de création

- [HyperFrames par HeyGen](https://github.com/openai/plugins/tree/b81fd9eb0c96f5cfa06cab4479560bdec4c52592/plugins/hyperframes) — **Activé · profil Codex du projet**. Plugin Codex 0.1.2 pour décrire et mettre en scène une vidéo en HTML, CSS et GSAP. Rendu avec la CLI HyperFrames, Node et FFmpeg. Le plugin est distinct du moteur de rendu.
- [Remotion](https://github.com/openai/plugins/tree/b81fd9eb0c96f5cfa06cab4479560bdec4c52592/plugins/remotion) — **Activé · profil Codex du projet**. Plugin Codex 1.0.7 pour les compositions vidéo en React. Idéal pour produire plusieurs génériques à partir d’un modèle. Licence du moteur à vérifier pour les organisations sur remotion.dev/license.
- [Runway](https://runwayml.com/pricing) — **Connecté · génération payante**. Pour donner un mouvement au personnage lui-même, importer une image et exporter une séquence vidéo. Le connecteur a répondu, mais les 38 modèles vidéo consultés exigent une formule adaptée. Aucun crédit utilisé.
- [LottieFiles Motion Design](https://github.com/LottieFiles/motion-design-skill) — **Option · MIT**. Guide de chorégraphie, rythme et intention visuelle compatible avec plusieurs moteurs. N’ajoute pas de lecteur dans Foundry.
- [Lottie Creator MCP](https://help.lottiefiles.com/creator-mcp/what-is-lottie-creator-mcp) — **Option · compte externe**. Dessiner et animer des symboles par instructions. Exporter un WebM transparent. Nécessite une connexion OAuth et peut consommer des crédits.
- [PixiJS Skills](https://github.com/pixijs/pixijs-skills) — **Option technique**. Pour développer des effets directement sur la carte avec PixiJS. Vérifier la version de PixiJS fournie par Foundry avant de porter les exemples.
- [GSAP Skills](https://github.com/greensock/gsap-skills) — **Non ajouté · doublon**. Conseils de composition GSAP. Utile pour une vidéo externe, déjà couvert en partie par HyperFrames.
- [Higgsfield](https://higgsfield.ai/) — **Alternative**. Alternative de génération vidéo avec modèles de mouvement. Exige son propre compte et ferait double emploi avec Runway.
- [fal](https://fal.ai/) — **Alternative**. Accès à de nombreux modèles vidéo par API. Vérifier le coût du modèle avant de lancer un rendu.
- [Descript](https://www.descript.com/) — **Montage externe**. Pour monter ou sonoriser une séquence prérendue. Plus pertinent pour une narration que pour créer une aura interactive.

## Modules Foundry complémentaires

- [Automated Animations 7.0.14](https://foundryvtt.com/packages/autoanimations) — **Déjà installé selon la capture**. Gère les déclenchements associés à des actions. Éviter de lier la même entrée à deux automatismes. L’atelier ne déclenche pas de carte de combat.
- [PF2e Animation Macros](https://foundryvtt.com/packages/pf2e-jb2a-macros) — **Déjà installé selon la capture**. Macros et effets PF2e sur la scène. Une bonne source de chorégraphie pour les actions qui suivent l’apparition.
- [Animater · Recipe Studio](https://foundryvtt.com/packages/animater) — **À envisager en v14**. Édition sur une chronologie avec sons et effets sur la carte. La version 4.25.14 demande Foundry 14+, Sequencer et JB2A. Risque de doublon avec Automated Animations.
- [Boss Loot FX Free](https://foundryvtt.com/packages/boss-loot-assets-free) — **Alternative**. Éditeur de combinaisons de sons et effets, compatible PF2e. Le pack gratuit est partiel. Utile pour la scène, pas nécessaire pour l’atelier.
- [Animation Control](https://foundryvtt.com/packages/animation-control) — **Option**. Contrôle les sections et les boucles des vidéos de scène, de tuiles et de tokens. Ses réglages ne pilotent pas le lecteur HTML de Dread Entry.
- [FXMaster](https://foundryvtt.com/packages/fxmaster) — **Option v13–14**. Particules et filtres sur la carte. Pour un orage visible avant et après le carton d’entrée. Médias et options premium soumis à conditions.
- [Token Magic FX](https://foundryvtt.com/packages/tokenmagic) — **Option**. Filtres animés sur des tokens ou tuiles. Nécessite libWrapper. Choisir la version selon Foundry, branche 0.7 pour v13 ou 0.8 pour v14.
- [Cinematic Cut-Ins](https://foundryvtt.com/packages/cinematic-cut-ins) — **Alternative payante**. Surcouches de personnages animées. Concurrence le même espace d’affichage que Dread Entry.
- [Visual Novel Maker](https://foundryvtt.com/packages/visual-novel-maker) — **Alternative payante**. Outil narratif de dialogues et scènes illustrées. Peut recouvrir le portrait et le titre si lancé simultanément.
- [Trigger Engine](https://foundryvtt.com/packages/trigger-engine) — **Option avancée**. Déclenchements conditionnels et logiques nodales. Intéressant pour une entrée liée à un événement de scène. Version examinée pour v14.360+.

## Éditeurs et formats

- [Krita](https://docs.krita.org/en/reference_manual/render_animation.html) — **Libre · hors ligne**. Peindre une animation image par image. Exporter une série de PNG pour préserver la transparence.
- [Kdenlive](https://docs.kdenlive.org/en/exporting/render.html) — **Libre · hors ligne**. Monter, ajouter les effets et exporter une vidéo avec alpha en VP9 WebM. Vérifier le décodage sur chaque navigateur.
- [Blender](https://github.com/blender/blender) — **Libre · hors ligne**. Créer des particules, éclairages, mouvements de caméra et créatures en 3D. Rendre une série d’images RGBA puis la convertir en WebM.
- [Glaxnimate](https://glaxnimate.org/) — **Libre**. Concevoir un emblème vectoriel animé. Exporter une vidéo ou des images à convertir. Les projets Lottie bruts ne sont pas lisibles dans Dread Entry.
- [Cavalry](https://cavalry.studio/docs/user-interface/menus/window-menu/render-manager/) — **Selon formule**. Formes procédurales et typographie. Pour les transparences complexes, passer par une série PNG.
- [Rive](https://rive.app/pricing) — **Selon formule**. Articulation de personnages et états interactifs. Le format .riv a besoin d’un lecteur, préférer une vidéo pour l’atelier.
- [Spine](https://esotericsoftware.com/spine-runtimes) — **Sous licence**. Animation squelettique 2D. Une licence est nécessaire selon l’usage de l’éditeur et de ses runtimes.
- [FFmpeg](https://ffmpeg.org/ffmpeg.html) — **Environnement de création**. Convertir une séquence RGBA en vidéo WebM et conserver l’alpha. Commande proposée en fin de guide.

## Autres moteurs évalués

- [animation-timeline-js](https://github.com/ievgennaida/animation-timeline-control) — **MIT**. Éditeur de pistes à images clés. Pertinent pour un futur multipiste. Le curseur actuel et les marqueurs de Dread Entry couvrent les réglages d’une entrée.
- [tsParticles](https://github.com/tsparticles/tsparticles) — **MIT**. Nombreux effets de particules. L’atelier dessine déjà ses propres effets sur un canevas indépendant pour simplifier la recherche temporelle.
- [Motion](https://github.com/motiondivision/motion) — **MIT**. Transitions et ressorts. Ajoute une seconde horloge qui ferait double emploi avec Anime.js.
- [GSAP](https://gsap.com/community/standard-license/) — **Licence spécifique**. Courbes, trajectoires et synchronisation. Sa licence impose des conditions spécifiques, notamment pour certains éditeurs visuels.
- [Theatre.js](https://github.com/theatre-js/theatre#license) — **Apache 2.0 et AGPL**. Édition graphique avancée de paramètres. Licences différentes pour le lecteur et le studio embarqué.
- [lottie-web](https://github.com/airbnb/lottie-web) — **MIT**. Lecture de JSON Lottie. Intégrer ce moteur demanderait de filtrer les expressions et les ressources externes des fichiers importés.
- [dotLottie Web](https://github.com/LottieFiles/dotlottie-web) — **MIT**. Lecture vectorielle via WebAssembly. Nécessite un lecteur de plus et son fichier WASM pour une utilisation hors ligne.

## Recette WebM transparent

Dans Krita ou Blender, exporter une série RGBA nommée effet_001.png, effet_002.png, etc. Puis, depuis son dossier :

```sh
ffmpeg -framerate 24 -i effet_%03d.png -c:v libvpx-vp9 -b:v 0 -crf 24 -pix_fmt yuva420p -an effet.webm
```

Importer ce fichier dans les données Foundry. Le placer au premier plan dans Calques, commencer à 1,8 s et faire apparaître le titre à 2,2 s. Le support de l'alpha dépend du navigateur. Les ressources importées restent soumises aux licences de leurs auteurs.
