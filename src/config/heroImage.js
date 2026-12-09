/**
 * Landingpage-Bild in mehreren Breiten, damit Handys nicht das 1280-px-Original laden.
 * Gerenderte Breite (kodini-layout-stage1.css): bis 780 px eine Spalte (ca. 95vw),
 * darüber rechte Rasterspalte mit höchstens ca. 604 px.
 * Dieselben Werte stehen im Preload-Link in index.html (per Test abgeglichen).
 */
export const HERO_IMAGE_WIDTHS = Object.freeze([480, 720, 960, 1280])
export const HERO_IMAGE_SIZES = '(max-width: 780px) 95vw, 604px'

/**
 * @param {Record<number, string>} urlsByWidth URL je Breite in px
 * @returns {string} srcset, aufsteigend nach Breite
 */
export function heroSrcset(urlsByWidth) {
  return HERO_IMAGE_WIDTHS.filter((w) => urlsByWidth?.[w])
    .map((w) => `${urlsByWidth[w]} ${w}w`)
    .join(', ')
}
