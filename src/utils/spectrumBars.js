/**
 * Pure helpers for the console-style spectrum (no Vue, no DOM), testable with node --test.
 *
 * The display spans the equalizer range 32 Hz … 16 kHz on a logarithmic axis,
 * so every octave gets the same width, like the 15 EQ bands below it.
 */

export const SPECTRUM_MIN_HZ = 32
export const SPECTRUM_MAX_HZ = 16000

/** Axis labels below the display (frequency in Hz, short text). */
export const SPECTRUM_AXIS_LABELS = [
  [63, '63'],
  [125, '125'],
  [250, '250'],
  [500, '500'],
  [1000, '1k'],
  [2000, '2k'],
  [4000, '4k'],
  [8000, '8k'],
]

/**
 * Position of a frequency on the log axis.
 * @param {number} hz
 * @returns {number} 0 … 1 (clamped)
 */
export function logPosition(hz, minHz = SPECTRUM_MIN_HZ, maxHz = SPECTRUM_MAX_HZ) {
  if (!(hz > 0)) return 0
  const p = Math.log(hz / minHz) / Math.log(maxHz / minHz)
  return Math.min(1, Math.max(0, p))
}

/**
 * Number of bars for a display width in CSS pixels (about one bar per 7 px, 48 … 128).
 * @param {number} cssWidth
 */
export function barCountForWidth(cssWidth) {
  const n = Math.floor((Number(cssWidth) || 0) / 7)
  return Math.min(128, Math.max(48, n))
}

/**
 * Linear interpolation into the FFT magnitude array at a fractional bin index.
 */
function sampleAt(data, index) {
  const last = data.length - 1
  if (index <= 0) return data[0]
  if (index >= last) return data[last]
  const i = Math.floor(index)
  const f = index - i
  return data[i] * (1 - f) + data[i + 1] * f
}

/**
 * Groups byte frequency data (AnalyserNode.getByteFrequencyData) into
 * `count` log-spaced bars between minHz and maxHz.
 *
 * Each bar takes the maximum over the bins it covers; bars narrower than one
 * bin (low end) are interpolated so neighbouring bars do not form steps.
 *
 * @param {ArrayLike<number>} data  values 0…255, index i = i * sampleRate / fftSize Hz
 * @param {number} sampleRate
 * @param {number} count
 * @returns {number[]} bar levels 0 … 1
 */
export function computeSpectrumBars(
  data,
  sampleRate,
  count,
  minHz = SPECTRUM_MIN_HZ,
  maxHz = SPECTRUM_MAX_HZ
) {
  const n = Math.max(0, Math.floor(count) || 0)
  if (!data || data.length === 0 || !(sampleRate > 0) || n === 0) return new Array(n).fill(0)

  // frequencyBinCount = fftSize / 2  ->  bin width = (sampleRate / 2) / data.length
  const binHz = sampleRate / 2 / data.length
  const ratio = maxHz / minHz
  const bars = new Array(n)

  for (let b = 0; b < n; b++) {
    const lo = (minHz * Math.pow(ratio, b / n)) / binHz
    const hi = (minHz * Math.pow(ratio, (b + 1) / n)) / binHz
    let peak = sampleAt(data, (lo + hi) / 2)
    for (let i = Math.ceil(lo); i <= Math.floor(hi) && i < data.length; i++) {
      if (data[i] > peak) peak = data[i]
    }
    bars[b] = Math.min(1, Math.max(0, peak / 255))
  }
  return bars
}

/**
 * Peak-hold caps: jump up with the bar, fall slowly otherwise.
 * @param {number[]} peaks previous caps (mutated and returned; resized if needed)
 * @param {number[]} bars current levels 0 … 1
 * @param {number} fall amount a cap drops per frame
 */
export function updatePeaks(peaks, bars, fall = 0.006) {
  peaks.length = bars.length
  for (let i = 0; i < bars.length; i++) {
    const prev = Number.isFinite(peaks[i]) ? peaks[i] : 0
    peaks[i] = Math.max(bars[i], prev - fall)
  }
  return peaks
}

/**
 * Short band label for narrow screens: 32, 64 … 500, 1k … 16k.
 * @param {number} hz
 */
export function shortFrequencyLabel(hz) {
  return hz >= 1000 ? `${Math.round(hz / 100) / 10}k` : String(hz)
}
