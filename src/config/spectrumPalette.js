/**
 * Farben des Spektrum-Displays (Canvas) je Theme.
 * Dunkel = Konsolen-Look aus Etappe 5 (unverändert).
 * Hell = helles Display; Balken, Spitzen und Text erreichen auf dem
 * Display-Hintergrund mindestens 3:1 (Grafik) bzw. 4.5:1 (Text), siehe tests/lightConsole.test.js.
 */
export const SPECTRUM_SCREEN_DARK = Object.freeze({
  bgTop: '#1d2430',
  bgBottom: '#151a22',
  grid: 'rgba(120, 170, 230, 0.18)',
  gridSoft: 'rgba(120, 170, 230, 0.07)',
  barTop: '#7ff3f8',
  barMid: '#3cc4ec',
  barLow: '#2a7fd6',
  barBase: '#1f5fb8',
  glow: 'rgba(80, 210, 240, 0.45)',
  cap: '#b9f6ff',
  text: '#9aa3b0',
})

export const SPECTRUM_SCREEN_LIGHT = Object.freeze({
  bgTop: '#f4f7fb',
  bgBottom: '#e4ebf3',
  grid: 'rgba(22, 96, 184, 0.22)',
  gridSoft: 'rgba(22, 96, 184, 0.09)',
  barTop: '#1a7fc8',
  barMid: '#1668bd',
  barLow: '#1259a8',
  barBase: '#0a4f96',
  glow: 'rgba(22, 96, 184, 0.22)',
  cap: '#0a3d73',
  text: '#4f5866',
})

/** @param {string | null | undefined} theme Wert von data-theme */
export function spectrumScreenFor(theme) {
  return theme === 'light' ? SPECTRUM_SCREEN_LIGHT : SPECTRUM_SCREEN_DARK
}
