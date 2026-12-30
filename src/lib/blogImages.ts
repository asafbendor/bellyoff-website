// Maps a post category to its editorial header image (shown on the blog card
// and at the top of each post). Adult, premium illustration style.

const CATEGORY_IMAGE: Record<string, string> = {
  breathing: '/blog/cat-breathing.svg',
  posture: '/blog/cat-posture.svg',
  metabolism: '/blog/cat-metabolism.svg',
  movement: '/blog/cat-movement.svg',
  mindset: '/blog/cat-mindset.svg',
  general: '/blog/cat-general.svg',
};

/** The word on the small label, in the reader's language (the files keep the English key). */
const CATEGORY_LABEL: Record<string, Record<string, string>> = {
  breathing: { en: 'breathing', he: 'נשימה', ar: 'التنفس', es: 'respiración', de: 'Atmung', fr: 'respiration' },
  metabolism: { en: 'metabolism', he: 'חילוף חומרים', ar: 'الأيض', es: 'metabolismo', de: 'Stoffwechsel', fr: 'métabolisme' },
  posture: { en: 'posture', he: 'יציבה', ar: 'الوضعية', es: 'postura', de: 'Haltung', fr: 'posture' },
  movement: { en: 'movement', he: 'תנועה', ar: 'الحركة', es: 'movimiento', de: 'Bewegung', fr: 'mouvement' },
  mindset: { en: 'mindset', he: 'הרגלים', ar: 'العادات', es: 'hábitos', de: 'Gewohnheiten', fr: 'habitudes' },
};
export function categoryLabel(category: string, lang: string): string {
  return CATEGORY_LABEL[category]?.[lang] ?? category;
}

export function categoryImage(category: string): string {
  return CATEGORY_IMAGE[category] ?? CATEGORY_IMAGE.general;
}
