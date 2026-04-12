import type { Template } from "@/types";

export const TEMPLATES: Template[] = [
  // ─── Silence masculin ───────────────────────────────────────────────────────
  {
    id: "sm-1",
    nicheId: "silence-masculin",
    title: "Ce que son silence cache vraiment",
    prompt:
      "Cinematic dark scene, lone woman sitting by window at night, rain outside, moody violet and blue tones, contemplative mood, TikTok 9:16 vertical, slow dolly in camera movement",
    visualStyle: "Noir contemplatif, pluie nocturne, fenêtre éclairée",
    duration: 8,
    format: "9:16",
    music: "Ambient sombre, piano lointain",
    tags: ["silence", "introspection", "nuit"],
  },
  {
    id: "sm-2",
    nicheId: "silence-masculin",
    title: "3 signes qu'il se déconnecte",
    prompt:
      "Split screen dark aesthetic, phone notifications ignored, emotional withdrawal visual, cold blue light, modern apartment night scene, vertical cinematic 9:16",
    visualStyle: "Split écran, bleu glacé, déconnexion émotionnelle",
    duration: 10,
    format: "9:16",
    music: "Lo-fi mélancolique",
    tags: ["signes", "déconnexion", "alerte"],
  },
  {
    id: "sm-3",
    nicheId: "silence-masculin",
    title: "Le silence puni — reconnaître la manipulation",
    prompt:
      "Dark dramatic scene, cold shoulder visual metaphor, ice and shadow, purple accents, woman standing strong despite silence, vertical dramatic cinematic",
    visualStyle: "Glace et ombres, violet dramatique, force silencieuse",
    duration: 12,
    format: "9:16",
    music: "Strings dramatiques, tension montante",
    tags: ["punition", "manipulation", "reconnaissance"],
  },
  {
    id: "sm-4",
    nicheId: "silence-masculin",
    title: "Quand son silence te parle plus fort",
    prompt:
      "Woman alone in dark beautiful room, surrounded by silence visualized as dark particles, empowering atmosphere, gold and purple light, vertical 9:16 cinematic",
    visualStyle: "Particules de silence, or et violet, empowerment",
    duration: 9,
    format: "9:16",
    music: "Ambient mystique, basses profondes",
    tags: ["silence parlant", "empowerment", "écoute"],
  },

  // ─── Manipulation émotionnelle ──────────────────────────────────────────────
  {
    id: "me-1",
    nicheId: "manipulation-emotionnelle",
    title: "Les 5 phrases manipulatrices à reconnaître",
    prompt:
      "Dark cinematic text reveal, words appearing in red on black background, dramatic lighting, woman realizing manipulation, vertical TikTok format, intense atmosphere",
    visualStyle: "Texte rouge sur noir, révélation dramatique",
    duration: 15,
    format: "9:16",
    music: "Tension orchestrale montante",
    tags: ["phrases", "manipulation", "reconnaissance"],
  },
  {
    id: "me-2",
    nicheId: "manipulation-emotionnelle",
    title: "Le gaslighting — te faire douter de toi",
    prompt:
      "Distorted mirror reflection, woman questioning reality, warped dark space, red and purple psychedelic distortion, cinematic vertical dark",
    visualStyle: "Miroirs déformants, réalité tordue, rouge psychédélique",
    duration: 12,
    format: "9:16",
    music: "Sons dissonants, ambient perturbant",
    tags: ["gaslighting", "doute", "réalité"],
  },
  {
    id: "me-3",
    nicheId: "manipulation-emotionnelle",
    title: "Sortir du cycle toxique",
    prompt:
      "Breaking free from chains visual, dark to light transformation, woman escaping invisible prison, dramatic orange and purple, vertical cinematic liberation",
    visualStyle: "Chaînes brisées, orange et violet, libération",
    duration: 10,
    format: "9:16",
    music: "Build up dramatique vers libération",
    tags: ["liberation", "cycle", "sortir"],
  },
  {
    id: "me-4",
    nicheId: "manipulation-emotionnelle",
    title: "Love bombing — quand l'amour est un piège",
    prompt:
      "Flowers and love turning dark, beautiful trap visual, roses becoming thorns, golden turning red and dark, cinematic vertical dramatic",
    visualStyle: "Roses qui noircissent, piège doré, beauté toxique",
    duration: 11,
    format: "9:16",
    music: "Valse qui déraille, beau devenant sombre",
    tags: ["lovebombing", "piège", "séduction"],
  },

  // ─── Narcissisme ─────────────────────────────────────────────────────────────
  {
    id: "narc-1",
    nicheId: "narcissisme",
    title: "Le cycle du narcissique en 3 phases",
    prompt:
      "Three stage visual story, idealization devaluation discard, dark dramatic transitions, cold gold light, woman in three emotional states, vertical cinematic",
    visualStyle: "Trois phases visuelles, or froid, dégradation émotionnelle",
    duration: 15,
    format: "9:16",
    music: "Trois atmosphères musicales contrastées",
    tags: ["cycle", "phases", "narcissique"],
  },
  {
    id: "narc-2",
    nicheId: "narcissisme",
    title: "Quand tu réalises qu'il ne t'a jamais aimée",
    prompt:
      "Shattered mirror revealing true face, dark emotional depth, woman seeing through illusion, broken gold and shadow, vertical dramatic cinematic",
    visualStyle: "Illusion brisée, or fracturé, vérité révélée",
    duration: 10,
    format: "9:16",
    music: "Piano brisé, mélodie qui se fragmente",
    tags: ["révélation", "illusion", "vérité"],
  },
  {
    id: "narc-3",
    nicheId: "narcissisme",
    title: "Les signes du pervers narcissique",
    prompt:
      "Dark detective mood, clues appearing, mask falling off, sinister face behind charm, thriller cinematic vertical format, red and shadow",
    visualStyle: "Thriller sombre, masque qui tombe, rouge inquiétant",
    duration: 14,
    format: "9:16",
    music: "Thriller ambiant, suspense montant",
    tags: ["signes", "PN", "masque"],
  },

  // ─── Attachement anxieux ─────────────────────────────────────────────────────
  {
    id: "aa-1",
    nicheId: "attachement-anxieux",
    title: "Pourquoi tu t'attaches si vite",
    prompt:
      "Woman reaching through dark blue space, desperate connection, ethereal longing, ocean depth metaphor, vertical cinematic deep blue",
    visualStyle: "Bleu abyssal, main tendue, connexion désespérée",
    duration: 9,
    format: "9:16",
    music: "Ambient oceanique, mélancolie profonde",
    tags: ["attachement", "vite", "pourquoi"],
  },
  {
    id: "aa-2",
    nicheId: "attachement-anxieux",
    title: "Guérir son style d'attachement",
    prompt:
      "Transformation from anxious reaching to grounded standing, blue to warm purple transition, healing light, woman becoming secure, vertical cinematic",
    visualStyle: "Transformation bleue vers violet chaud, ancrage",
    duration: 12,
    format: "9:16",
    music: "Healing ambient, évolution vers le calme",
    tags: ["guérison", "style", "transformation"],
  },
  {
    id: "aa-3",
    nicheId: "attachement-anxieux",
    title: "L'anxiété d'abandon — la comprendre",
    prompt:
      "Empty room with trace of someone leaving, blue melancholy, woman understanding her fear, dark introspective vertical cinematic",
    visualStyle: "Chambre vide, traces d'absence, compréhension bleue",
    duration: 11,
    format: "9:16",
    music: "Piano mélancolique, douceur dans la tristesse",
    tags: ["abandon", "anxiété", "comprendre"],
  },

  // ─── Rupture et renaissance ─────────────────────────────────────────────────
  {
    id: "rr-1",
    nicheId: "rupture-renaissance",
    title: "La rupture comme porte vers soi",
    prompt:
      "Door opening in dark space revealing golden light, woman stepping through, transformation metaphor, phoenix energy, dramatic vertical cinematic",
    visualStyle: "Porte vers la lumière, phoenix, or dramatique",
    duration: 10,
    format: "9:16",
    music: "Épique et montant, victoire émergente",
    tags: ["rupture", "porte", "soi"],
  },
  {
    id: "rr-2",
    nicheId: "rupture-renaissance",
    title: "Ce qu'une rupture t'apprend sur toi",
    prompt:
      "Woman looking in mirror after storm, finding herself, dark backdrop with golden self-discovery light, introspective powerful, vertical cinematic",
    visualStyle: "Découverte de soi, or après la tempête, puissance retrouvée",
    duration: 12,
    format: "9:16",
    music: "Douce montée vers la force",
    tags: ["apprentissage", "soi", "miroir"],
  },

  // ─── Intuition féminine ─────────────────────────────────────────────────────
  {
    id: "if-1",
    nicheId: "intuition-feminine",
    title: "Ton intuition ne ment jamais",
    prompt:
      "Glowing third eye on woman's forehead, mystical dark space, moonlight, sacred feminine symbols, purple and silver, vertical cinematic mystical",
    visualStyle: "Troisième oeil, lune, symboles sacrés violets",
    duration: 9,
    format: "9:16",
    music: "Sons crystallins, ambient mystique",
    tags: ["intuition", "vérité", "féminin"],
  },
  {
    id: "if-2",
    nicheId: "intuition-feminine",
    title: "Quand tu ignorais ta voix intérieure",
    prompt:
      "Whisper of inner voice ignored, dark regret transformed to wisdom, woman listening to herself, night and moon, purple mystical vertical",
    visualStyle: "Voix intérieure, lune, sagesse nocturne violette",
    duration: 11,
    format: "9:16",
    music: "Voix féminines en layers, mystère",
    tags: ["ignorance", "voix", "sagesse"],
  },

  // ─── Limites et boundaries ──────────────────────────────────────────────────
  {
    id: "lb-1",
    nicheId: "limites-boundaries",
    title: "Dire NON sans s'excuser",
    prompt:
      "Strong woman with protective aura, emerald shield light, dark background, powerful stance, word NO transforming into power, vertical cinematic",
    visualStyle: "Bouclier émeraude, non puissant, posture forte",
    duration: 8,
    format: "9:16",
    music: "Rythme fort et steady, power",
    tags: ["non", "limites", "sans excuses"],
  },
  {
    id: "lb-2",
    nicheId: "limites-boundaries",
    title: "Ce qui se passe quand tu poses tes limites",
    prompt:
      "Before and after energy visual, draining dark to empowering green light, relationships transforming when boundaries set, vertical dramatic",
    visualStyle: "Avant/après énergétique, vert libérateur, transformation",
    duration: 12,
    format: "9:16",
    music: "Transition de tension vers soulagement",
    tags: ["limites", "résultat", "énergie"],
  },

  // ─── Solitude choisie ───────────────────────────────────────────────────────
  {
    id: "sc-1",
    nicheId: "solitude-choisie",
    title: "La solitude est mon luxe",
    prompt:
      "Elegant woman alone in beautiful dark space, candles, luxury solitude, no loneliness but power, dark aesthetic cinematic vertical",
    visualStyle: "Luxe sombre, bougies, solitude royale",
    duration: 9,
    format: "9:16",
    music: "Jazz sombre et élégant",
    tags: ["solitude", "luxe", "choix"],
  },
  {
    id: "sc-2",
    nicheId: "solitude-choisie",
    title: "Apprendre à être bien seule",
    prompt:
      "Woman in peaceful dark environment, tea and books, self-sufficiency visual, cozy dark aesthetic, contentment in solitude, vertical cinematic",
    visualStyle: "Cozy dark, thé et livres, contentement solitaire",
    duration: 10,
    format: "9:16",
    music: "Lofi dark aesthetic, confort",
    tags: ["seule", "bien-être", "apprentissage"],
  },

  // ─── Guérison intérieure ─────────────────────────────────────────────────────
  {
    id: "gi-1",
    nicheId: "guerison-interieure",
    title: "Parler à ton enfant intérieur blessé",
    prompt:
      "Woman holding small version of herself as child, soft purple healing light, tears and tenderness, inner child healing visual, vertical cinematic dark",
    visualStyle: "Enfant intérieur, violet guérisseur, tendresse sombre",
    duration: 14,
    format: "9:16",
    music: "Berceuse sombre, guérison douce",
    tags: ["enfant intérieur", "guérison", "tendresse"],
  },
  {
    id: "gi-2",
    nicheId: "guerison-interieure",
    title: "Le chemin de la guérison n'est pas linéaire",
    prompt:
      "Winding path in dark mystical forest, glowing steps, non-linear journey visual, hope and struggle, purple and gold lighting, vertical cinematic",
    visualStyle: "Chemin sinueux, forêt mystique, or et violet",
    duration: 11,
    format: "9:16",
    music: "Ambient de guérison, ups and downs musicaux",
    tags: ["chemin", "guérison", "non-linéaire"],
  },

  // ─── Pouvoir féminin ─────────────────────────────────────────────────────────
  {
    id: "pf-1",
    nicheId: "pouvoir-feminin",
    title: "Tu es une reine — arrête de l'oublier",
    prompt:
      "Powerful queen in dark dramatic scene, golden crown materializing, violet energy flowing, commanding presence, vertical cinematic epic",
    visualStyle: "Reine épique, couronne dorée, énergie violette royale",
    duration: 10,
    format: "9:16",
    music: "Épique orchestral, couronnement",
    tags: ["reine", "puissance", "rappel"],
  },
  {
    id: "pf-2",
    nicheId: "pouvoir-feminin",
    title: "L'énergie féminine sauvage",
    prompt:
      "Wild feminine energy unleashed, dark nature scene, woman becoming force of nature, wind and power, gold and purple, vertical cinematic wild",
    visualStyle: "Nature sauvage, déchaînement féminin, or et tempête",
    duration: 12,
    format: "9:16",
    music: "Tribal féminin, puissance brute",
    tags: ["sauvage", "féminin", "énergie"],
  },

  // ─── Relations toxiques ──────────────────────────────────────────────────────
  {
    id: "rt-1",
    nicheId: "relations-toxiques",
    title: "Les 7 signes d'une relation toxique",
    prompt:
      "Dark warning signs visual, red flags appearing literally, toxic relationship symbols, dramatic red and shadow, cinematic vertical warning",
    visualStyle: "Red flags dramatiques, rouge sang, avertissement cinéma",
    duration: 15,
    format: "9:16",
    music: "Tension montante, alarm subtle",
    tags: ["signes", "red flags", "toxique"],
  },
  {
    id: "rt-2",
    nicheId: "relations-toxiques",
    title: "Quand partir devient la seule option",
    prompt:
      "Woman opening door to leave dark room, dramatic backlight, courage to leave, dark to light transition, emotional cinematic vertical",
    visualStyle: "Porte de sortie, lumière derrière, courage de partir",
    duration: 10,
    format: "9:16",
    music: "Montée vers la libération",
    tags: ["partir", "courage", "sortie"],
  },

  // ─── Transformation ──────────────────────────────────────────────────────────
  {
    id: "trans-1",
    nicheId: "transformation",
    title: "Avant vs Après — ma transformation",
    prompt:
      "Two versions of woman, before in dark shadows after in golden power light, transformation journey, dramatic visual contrast, vertical cinematic",
    visualStyle: "Contraste avant/après, ombres vers or, transformation",
    duration: 12,
    format: "9:16",
    music: "Montée dramatique, victoire musicale",
    tags: ["avant", "après", "transformation"],
  },
  {
    id: "trans-2",
    nicheId: "transformation",
    title: "Ce que la douleur m'a transformée",
    prompt:
      "Forge metaphor, woman being shaped by fire and pressure, diamond from coal, dark gold transformation, cinematic vertical powerful",
    visualStyle: "Forge et feu, diamant du charbon, or transformateur",
    duration: 11,
    format: "9:16",
    music: "Forge musicale, metal et beauté",
    tags: ["douleur", "transformation", "diamant"],
  },

  // ─── Renaissance ─────────────────────────────────────────────────────────────
  {
    id: "ren-1",
    nicheId: "renaissance",
    title: "Je renaîs — et c'est magnifique",
    prompt:
      "Woman emerging from darkness into explosion of golden light, flowers blooming in dark space, rebirth visual, epic vertical cinematic gold and purple",
    visualStyle: "Explosion dorée, fleurs dans le noir, renaissance épique",
    duration: 12,
    format: "9:16",
    music: "Épique triomphal, renaissance musicale",
    tags: ["renaissance", "lumière", "beauté"],
  },
  {
    id: "ren-2",
    nicheId: "renaissance",
    title: "Après la destruction — le nouveau toi",
    prompt:
      "Phoenix metaphor, ashes turning to gold, new version rising, dark dramatic with warm gold, powerful vertical cinematic transformation",
    visualStyle: "Cendres vers or, phoenix, nouveau commencement",
    duration: 14,
    format: "9:16",
    music: "Nouveau départ orchestral, émotion forte",
    tags: ["destruction", "nouveau", "phoenix"],
  },

  // ─── Deuil amoureux ──────────────────────────────────────────────────────────
  {
    id: "da-1",
    nicheId: "deuil-amoureux",
    title: "Faire le deuil d'un amour qui n'a pas existé",
    prompt:
      "Withered rose garden, woman mourning illusion, dark blue night, beautiful melancholy, grieving what never was, vertical cinematic",
    visualStyle: "Jardin flétri, deuil de l'illusion, bleu nuit mélancolique",
    duration: 11,
    format: "9:16",
    music: "Piano douloureux, beauté dans la tristesse",
    tags: ["deuil", "illusion", "amour"],
  },

  // ─── Énergie sombre ──────────────────────────────────────────────────────────
  {
    id: "es-1",
    nicheId: "energie-sombre",
    title: "Canaliser son énergie sombre",
    prompt:
      "Dark energy swirling around powerful woman, controlled shadow magic, purple and black, channeling dark force, mystical vertical cinematic",
    visualStyle: "Magie sombre contrôlée, tourbillons noirs et violets",
    duration: 10,
    format: "9:16",
    music: "Dark ambient mystique, basses profondes",
    tags: ["canaliser", "énergie", "sombre"],
  },

  // ─── Séduction consciente ────────────────────────────────────────────────────
  {
    id: "sedc-1",
    nicheId: "seduction-consciente",
    title: "L'art de la séduction authentique",
    prompt:
      "Mysterious sensual woman in dark atmosphere, rose petals, warm gold light, feminine mystique, empowered seduction, vertical cinematic elegant",
    visualStyle: "Mystère féminin, pétales d'or, séduction consciente",
    duration: 10,
    format: "9:16",
    music: "Jazz sombre et sensuel",
    tags: ["séduction", "authentique", "art"],
  },

  // ─── Indépendance ────────────────────────────────────────────────────────────
  {
    id: "ind-1",
    nicheId: "independance",
    title: "Construire son empire seule",
    prompt:
      "Woman building her empire, dark city at night, green neon success, independent and powerful, no one by side, vertical cinematic empowering",
    visualStyle: "Empire nocturne, néon vert, indépendance totale",
    duration: 11,
    format: "9:16",
    music: "Trap sombre et ambitieux",
    tags: ["empire", "construire", "seule"],
  },

  // ─── Ombre et lumière ───────────────────────────────────────────────────────
  {
    id: "ol-1",
    nicheId: "ombre-lumiere",
    title: "Intégrer son ombre pour briller",
    prompt:
      "Woman embracing her shadow self, dark and light merging, yin yang visual, gold and black perfect balance, Jungian depth, vertical cinematic",
    visualStyle: "Yin yang, fusion ombre-lumière, équilibre jungien",
    duration: 12,
    format: "9:16",
    music: "Dualité musicale, tension et harmonie",
    tags: ["ombre", "intégration", "briller"],
  },

  // ─── Lâcher prise ────────────────────────────────────────────────────────────
  {
    id: "lp-1",
    nicheId: "lacher-prise",
    title: "Lâcher prise n'est pas abandonner",
    prompt:
      "Woman releasing birds or flowers into night sky, dark ocean backdrop, freedom in letting go, deep blue and gold, peaceful powerful, vertical cinematic",
    visualStyle: "Libération dans la nuit, océan sombre, paix profonde",
    duration: 10,
    format: "9:16",
    music: "Ambient libérateur, soulagement profond",
    tags: ["lâcher prise", "libérer", "paix"],
  },

  // ─── Secrets et vérités ─────────────────────────────────────────────────────
  {
    id: "sv-1",
    nicheId: "secrets-verites",
    title: "Les vérités qu'il ne veut pas que tu saches",
    prompt:
      "Secret revealed visual, hidden truth emerging from darkness, woman with knowing look, crystal ball revelations, dark purple, vertical cinematic",
    visualStyle: "Révélations de cristal, regard qui sait, violet profond",
    duration: 12,
    format: "9:16",
    music: "Mystère révélé, tension vers clarté",
    tags: ["vérités", "secrets", "revelation"],
  },
];

export const getTemplatesByNiche = (nicheId: string): Template[] =>
  TEMPLATES.filter((t) => t.nicheId === nicheId);

export const getTemplateById = (id: string): Template | undefined =>
  TEMPLATES.find((t) => t.id === id);
