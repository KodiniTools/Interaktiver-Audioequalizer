import { ref } from 'vue'
import {
  SPECTRUM_AXIS_LABELS,
  barCountForWidth,
  computeSpectrumBars,
  logPosition,
  updatePeaks,
} from '../utils/spectrumBars'
import { spectrumScreenFor } from '../config/spectrumPalette'

/**
 * Spectrum visualizer in the console look of the landing page:
 * many narrow cyan-to-blue bars with glow and peak caps on a dark display
 * with grid lines, log frequency axis 32 Hz … 16 kHz.
 *
 * - Dark theme: dark display; light theme: light display (colours in config/spectrumPalette.js).
 * - The canvas is sized to its CSS box × devicePixelRatio, so thin bars stay sharp.
 */

// Analyser settings of Equalizer 19 (useAudioEngine.js)
export const VISUALIZER_FFT_SIZE = 2048
export const VISUALIZER_SMOOTHING = 0.8
// Headroom above the Web Audio default (-30 dB), so loud mixes do not clip the bars
export const VISUALIZER_MAX_DB = -15

const CANVAS_HEIGHT = 200
const CANVAS_WIDTH_FALLBACK = 800
const GRID_ROWS = 5

export function useVisualizer() {
  const canvas = ref(null)
  const analyserNode = ref(null)
  const isRunning = ref(false)
  let animationId = null
  let emptyText = ''

  let peaks = []

  const resizeCanvas = () => {
    if (!canvas.value) return
    const el = canvas.value
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cssWidth = el.clientWidth || el.parentElement?.clientWidth || CANVAS_WIDTH_FALLBACK
    const cssHeight = el.clientHeight || CANVAS_HEIGHT
    const width = Math.max(Math.round(cssWidth * dpr), 100)
    const height = Math.max(Math.round(cssHeight * dpr), 60)
    if (el.width !== width) el.width = width
    if (el.height !== height) el.height = height
  }

  /**
   * @param {HTMLCanvasElement} canvasElement
   * @returns {boolean} true when a 2d context is available
   */
  const initCanvas = (canvasElement) => {
    if (!canvasElement || !canvasElement.getContext('2d')) return false
    canvas.value = canvasElement
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return true
  }

  /**
   * Connects the analyser and applies the Equalizer 19 analyser settings.
   * @param {AnalyserNode} analyser
   */
  const setAnalyser = (analyser) => {
    if (!analyser) return false
    analyser.fftSize = VISUALIZER_FFT_SIZE
    analyser.smoothingTimeConstant = VISUALIZER_SMOOTHING
    analyser.maxDecibels = VISUALIZER_MAX_DB
    analyserNode.value = analyser
    return true
  }

  /** Text drawn while no frequency data is available. */
  const setEmptyText = (text) => {
    emptyText = text || ''
  }

  const getFrequencyData = () => {
    const analyser = analyserNode.value
    if (!analyser) return new Uint8Array(0)
    const data = new Uint8Array(analyser.frequencyBinCount)
    analyser.getByteFrequencyData(data)
    return data
  }

  const drawScreen = (ctx, w, h, dpr, screen) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, screen.bgTop)
    bg.addColorStop(1, screen.bgBottom)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    ctx.lineWidth = Math.max(1, Math.round(dpr))
    ctx.strokeStyle = screen.gridSoft
    ctx.beginPath()
    for (const [hz] of SPECTRUM_AXIS_LABELS) {
      const x = Math.round(logPosition(hz) * w) + 0.5
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
    }
    ctx.stroke()

    ctx.strokeStyle = screen.grid
    ctx.beginPath()
    for (let r = 1; r < GRID_ROWS; r++) {
      const y = Math.round((h * r) / GRID_ROWS) + 0.5
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
    }
    ctx.stroke()
  }

  const draw = () => {
    if (!isRunning.value) return
    animationId = requestAnimationFrame(draw)

    const el = canvas.value
    const ctx = el?.getContext('2d')
    if (!ctx) return

    resizeCanvas()
    const w = el.width
    const h = el.height
    const dpr = w / Math.max(el.clientWidth || w, 1)
    const dataArray = getFrequencyData()

    // Theme sitzt als data-theme auf dem App-Wrapper; pro Frame lesen, damit ein Wechsel sofort greift.
    const screen = spectrumScreenFor(el.closest('[data-theme]')?.getAttribute('data-theme'))
    drawScreen(ctx, w, h, dpr, screen)

    if (dataArray.length === 0) {
      peaks = []
      ctx.fillStyle = screen.text
      ctx.font = "400 14px 'Supreme', sans-serif"
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.fillText(emptyText, w / dpr / 2, h / dpr / 2)
      ctx.restore()
      return
    }

    const sampleRate = analyserNode.value?.context?.sampleRate || 44100
    const count = barCountForWidth(w / dpr)
    const bars = computeSpectrumBars(dataArray, sampleRate, count)
    updatePeaks(peaks, bars)

    const padX = 8 * dpr
    const padTop = 10 * dpr
    const padBottom = 6 * dpr
    const usableH = h - padTop - padBottom
    const slot = (w - 2 * padX) / count
    const gap = Math.max(1, Math.round(slot * 0.28))
    const barW = Math.max(1, slot - gap)
    const baseY = h - padBottom

    const grad = ctx.createLinearGradient(0, padTop, 0, baseY)
    grad.addColorStop(0, screen.barTop)
    grad.addColorStop(0.3, screen.barMid)
    grad.addColorStop(0.75, screen.barLow)
    grad.addColorStop(1, screen.barBase)

    ctx.save()
    ctx.fillStyle = grad
    ctx.shadowColor = screen.glow
    ctx.shadowBlur = 6 * dpr
    for (let i = 0; i < count; i++) {
      const bh = Math.max(dpr, bars[i] * usableH)
      ctx.fillRect(padX + i * slot, baseY - bh, barW, bh)
    }
    ctx.restore()

    ctx.fillStyle = screen.cap
    const capH = Math.max(1, Math.round(2 * dpr))
    for (let i = 0; i < count; i++) {
      if (peaks[i] <= 0.02) continue
      const y = baseY - peaks[i] * usableH - capH - dpr
      ctx.fillRect(padX + i * slot, y, barW, capH)
    }
  }

  /** Starts the render loop; needs only the canvas (no analyser = empty state). */
  const start = () => {
    if (!canvas.value) return false
    if (isRunning.value) return true
    isRunning.value = true
    draw()
    return true
  }

  const stop = () => {
    if (animationId) {
      cancelAnimationFrame(animationId)
      animationId = null
    }
    isRunning.value = false
  }

  const cleanup = () => {
    stop()
    window.removeEventListener('resize', resizeCanvas)
    analyserNode.value = null
    canvas.value = null
    peaks = []
  }

  return {
    isRunning,
    initCanvas,
    setAnalyser,
    setEmptyText,
    start,
    stop,
    cleanup,
  }
}
