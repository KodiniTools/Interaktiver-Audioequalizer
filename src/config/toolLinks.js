/** Ziel-URL des 19-Band-Equalizers (Werkzeugkarte und FAQ-Hinweis), deutsche Fassung. */
export const EQUALIZER_19_URL = 'https://kodinitools.com/equaliser19/'

/**
 * URL des 19-Band-Equalizers in der passenden Sprache: Englisch über `?lang=en`
 * (Canonical der EN-Fassung), sonst die deutsche Seite.
 * @param {string} lang aktuelle Sprache ('de' | 'en')
 */
export function equalizer19Url(lang) {
  return lang === 'en' ? `${EQUALIZER_19_URL}?lang=en` : EQUALIZER_19_URL
}
