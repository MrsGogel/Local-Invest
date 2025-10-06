// Globale Datenhaltung für alle Seiten.
// Wir legen die Projekte im window-Objekt ab, damit jedes Script darauf
// zugreifen kann.
window.projects = [
  {
    id: 1,
    title: 'Bio-Bäckerei Müller',
    category: 'gastronomie',
    return: 'mittel',
    description:
      'Eine traditionelle Bäckerei in Heilbronn, die auf biologische Zutaten setzt und das Sortiment erweitern möchte.',
    target: 50000,
    progress: 0.6,
    risk: 'Niedrig',
    impact: 'Regionaler Genuss',
    image: 'placeholder_light_gray_block.png',
  },
  {
    id: 2,
    title: 'Energiepark Hohenlohe',
    category: 'nachhaltigkeit',
    return: 'hoch',
    description:
      'Bau eines kleinen Wind- und Solarparks, um regionale Energie zu erzeugen und lokale Haushalte zu versorgen.',
    target: 200000,
    progress: 0.3,
    risk: 'Mittel',
    impact: 'Klimaschutz',
    image: 'placeholder_light_gray_block.png',
  },
  {
    id: 3,
    title: 'Digitales Coworking Heilbronn',
    category: 'digitalisierung',
    return: 'niedrig',
    description:
      'Ein moderner Coworking Space mit digitaler Infrastruktur, der Start-ups und Freelancern Raum bietet.',
    target: 80000,
    progress: 0.8,
    risk: 'Niedrig',
    impact: 'Innovation vor Ort',
    image: 'placeholder_light_gray_block.png',
  },
  {
    id: 4,
    title: 'Handwerkliche Brauerei am Neckar',
    category: 'gastronomie',
    return: 'hoch',
    description:
      'Gründung einer lokalen Brauerei mit Fokus auf handwerkliche Biere und regionale Zutaten.',
    target: 120000,
    progress: 0.25,
    risk: 'Hoch',
    impact: 'Kultureller Treffpunkt',
    image: 'placeholder_light_gray_block.png',
  },
  {
    id: 5,
    title: 'Holzwerkstatt Krämer',
    category: 'handwerk',
    return: 'mittel',
    description:
      'Erweiterung einer traditionellen Schreinerei für nachhaltiges Möbeldesign aus regionalem Holz.',
    target: 60000,
    progress: 0.45,
    risk: 'Mittel',
    impact: 'Lokales Handwerk',
    image: 'placeholder_light_gray_block.png',
  },
];