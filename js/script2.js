const BEATS = [
  {
    id: "cash-carti",
    title: "CA$H CARTI",
    artistRef: "Playboi Carti x Pi'erre Bourne",
    bpm: 77,
    key: "C Minor",
    youtubeId: "PZnagJu4kD8",
    freeNonProfit: true,
    tags: ["plugg", "cloud", "pi'erre bourne"],
    prices: { mp3: 20, wav: 35, trackout: 70, exclusive: 250 }
  },
  {
    id: "shi-broke-my-heart",
    title: "$hi Broke My Heart",
    artistRef: "A$AP Rocky x Kanye West",
    bpm: 90,
    key: "G Minor",
    youtubeId: "LHjWgjU4SrU",
    freeNonProfit: true,
    tags: ["dark", "clout", "kanye west"],
    prices: { mp3: 20, wav: 35, trackout: 70, exclusive: 250 }
  },
  {
    id: "sans-equivoque",
    title: "Sans Équivoque",
    artistRef: "Yvnnis x So La Lune",
    bpm: 129,
    key: "A Mineur",
    youtubeId: "b0u7jCNKXBQ",
    freeNonProfit: true,
    tags: ["melancolique", "sombre", "yvnnis"],
    prices: { mp3: 25, wav: 40, trackout: 80, exclusive: 300 }
  },
  {
    id: "goofy-glo",
    title: "Goofy Glo",
    artistRef: "Ian",
    bpm: 140,
    key: "D# Minor",
    youtubeId: "jE7IFAJ0BjE",
    freeNonProfit: true,
    tags: ["new jazz", "hype", "ian"],
    prices: { mp3: 20, wav: 35, trackout: 70, exclusive: 250 }
  },
  {
    id: "stars-n-shiii",
    title: "Stars'N'Shiii",
    artistRef: "Pi'erre Bourne x Kanye West",
    bpm: 85,
    key: "F Major",
    youtubeId: "och0ivQOm3E",
    freeNonProfit: true,
    tags: ["cloud", "futuriste", "pi'erre bourne"],
    prices: { mp3: 20, wav: 35, trackout: 70, exclusive: 250 }
  },
  {
    id: "g-a-terre",
    title: "G À TERRE (Beat Switch)",
    artistRef: "La Fève",
    bpm: 118,
    key: "E Minor",
    youtubeId: "e00fnkc5ZPA",
    freeNonProfit: true,
    tags: ["minimalist", "la fève", "beat switch"],
    prices: { mp3: 25, wav: 45, trackout: 85, exclusive: 350 }
  },
  {
    id: "g4l4ct1c-m4d",
    title: "G4L4CT1C M4D",
    artistRef: "Lil Uzi Vert",
    bpm: 150,
    key: "F# Minor",
    youtubeId: "BOBcWGRWkHQ",
    freeNonProfit: true,
    tags: ["rage", "space", "lil uzi"],
    prices: { mp3: 20, wav: 35, trackout: 70, exclusive: 250 }
  },
  {
    id: "c-etait-orchestre",
    title: "C'ÉTAIT ORCHESTRÉ",
    artistRef: "Yvnnis",
    bpm: 132,
    key: "C# Minor",
    youtubeId: "sXh-IHFq9xA",
    freeNonProfit: true,
    tags: ["sombre", "cinematic", "yvnnis"],
    prices: { mp3: 25, wav: 40, trackout: 80, exclusive: 300 }
  },
  {
    id: "party-on-jupiter",
    title: "Party On Jupiter",
    artistRef: "The Neptunes x Pharrell",
    bpm: 105,
    key: "G Major",
    youtubeId: "MUF0CNXmBWU",
    freeNonProfit: true,
    tags: ["funky", "vintage", "the neptunes"],
    prices: { mp3: 25, wav: 40, trackout: 80, exclusive: 300 }
  },
  {
    id: "chef-d-orchestre",
    title: "CHEF D’ORCHESTRE (Beat Switch)",
    artistRef: "Yvnnis",
    bpm: 125,
    key: "F Minor",
    youtubeId: "h5PIM8ZqZBA",
    freeNonProfit: true,
    tags: ["cinematic", "lourd", "beat switch"],
    prices: { mp3: 30, wav: 50, trackout: 90, exclusive: 400 }
  }
];

const LICENSES = [
  { key: "mp3", name: "MP3 Lease", desc: "Fichier MP3, usage non-commercial limité. Crédit obligatoire." },
  { key: "wav", name: "WAV Lease", desc: "Fichier WAV Haute Qualité, utilisation streaming étendue." },
  { key: "trackout", name: "Trackout (Stems)", desc: "Pistes séparées WAV. Idéal pour mixage studio avancé." },
  { key: "exclusive", name: "Licence Exclusive", desc: "Transfert complet des droits. Le beat est retiré du site." }
];