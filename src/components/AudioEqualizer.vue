<template>
  <div class="glass-card equalizer-section">
    <div class="equalizer-header">
      <h2 class="equalizer-title">{{ t('equalizer.title') }}</h2>

      <div class="eq-actions">
        <select
          v-model="selectedPresetId"
          class="preset-select"
          :aria-label="t('equalizer.presets.choose')"
          @change="onPresetChange"
        >
          <option value="">{{ t('equalizer.presets.choose') }}</option>
          <optgroup :label="t('equalizer.presets.factory')">
            <option v-for="preset in factoryPresets" :key="preset.id" :value="preset.id">
              {{ presetLabel(preset) }}
            </option>
          </optgroup>
          <optgroup v-if="customPresets.length" :label="t('equalizer.presets.custom')">
            <option v-for="preset in customPresets" :key="preset.id" :value="preset.id">
              {{ preset.name }}
            </option>
          </optgroup>
        </select>

        <button class="reset-btn" :title="t('equalizer.presets.save')" @click="handleSave">
          <i class="fas fa-floppy-disk"></i>
          <span>{{ t('equalizer.presets.save') }}</span>
        </button>

        <button
          v-if="isCustomSelected"
          class="reset-btn danger-btn"
          :title="t('equalizer.presets.delete')"
          @click="handleDeletePreset"
        >
          <i class="fas fa-trash-can"></i>
        </button>

        <button class="reset-btn" :title="t('equalizer.reset')" @click="handleReset">
          <i class="fas fa-undo"></i>
          <span>{{ t('equalizer.reset') }}</span>
        </button>
      </div>
    </div>

    <div class="eq-sliders">
      <div
        v-for="(freq, index) in frequencies"
        :key="freq"
        class="eq-slider"
        :class="bandClass(index)"
        :style="{ '--fill': fillPercent(currentGains[index]) }"
      >
        <div :id="`gain${freq}`" class="gain-indicator">
          {{ formatGain(currentGains[index]) }}<span class="gain-unit"> dB</span>
        </div>
        <label class="eq-slider-label" :for="`freq${freq}`">
          <span class="freq-long">{{ formatFrequency(freq) }}</span>
          <span class="freq-short" aria-hidden="true">{{ shortFrequencyLabel(freq) }}</span>
        </label>
        <input
          :id="`freq${freq}`"
          type="range"
          min="-40"
          max="40"
          step="1"
          :value="currentGains[index]"
          :aria-label="`${formatFrequency(freq)} frequency control`"
          @input="updateEQ(index, $event)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import { useI18nStore } from '../stores/i18n'
  import { usePresetsStore } from '../stores/presets'
  import { useAudioEqualizer } from '../composables/useAudioEqualizer'
  import { shortFrequencyLabel } from '../utils/spectrumBars'

  const i18nStore = useI18nStore()
  const t = i18nStore.t

  const presetsStore = usePresetsStore()
  const factoryPresets = presetsStore.factoryPresets
  const customPresets = computed(() => presetsStore.customPresets)

  const { frequencies, currentGains, setEQBand, applyPreset, resetEqualizer } = useAudioEqualizer()

  const selectedPresetId = ref('')

  const isCustomSelected = computed(() => presetsStore.isCustom(selectedPresetId.value))

  /**
   * Localized label for a factory preset
   */
  const presetLabel = (preset) => {
    return i18nStore.currentLang === 'de' ? preset.name.de : preset.name.en
  }

  /**
   * Sign-based class: boost (--eq-boost) or cut (--eq-cut) colouring
   */
  const bandClass = (index) => {
    const value = currentGains.value[index]
    if (value > 0) return 'is-positive'
    if (value < 0) return 'is-negative'
    return 'is-neutral'
  }

  /**
   * dB readout with sign: +5, 0, −3 (typographic minus)
   */
  const formatGain = (gain) => {
    const value = Number(gain) || 0
    if (value > 0) return `+${value}`
    if (value < 0) return `\u2212${Math.abs(value)}`
    return '0'
  }

  /**
   * Blue rail fill from the bottom up to the grip (range -40 … +40 dB).
   */
  const fillPercent = (gain) => {
    const value = Math.min(40, Math.max(-40, Number(gain) || 0))
    return `${((value + 40) / 80) * 100}%`
  }

  /**
   * Format frequency for display
   */
  const formatFrequency = (freq) => {
    if (freq >= 1000) {
      const kHz = freq / 1000
      return `${Number.isInteger(kHz) ? kHz : String(kHz).replace('.', ',')} kHz`
    }
    return `${freq} Hz`
  }

  /**
   * Update a single EQ band (manual slider change -> no preset selected)
   */
  const updateEQ = (index, event) => {
    const gainDB = parseFloat(event.target.value)
    setEQBand(index, gainDB)
    selectedPresetId.value = ''
  }

  /**
   * Apply the selected preset
   */
  const onPresetChange = () => {
    if (!selectedPresetId.value) return
    const preset = presetsStore.findById(selectedPresetId.value)
    if (preset) applyPreset(preset.values)
  }

  /**
   * Save the current EQ curve as a custom preset
   */
  const handleSave = () => {
    const name = window.prompt(t('equalizer.presets.savePrompt'))
    if (!name || !name.trim()) return
    const preset = presetsStore.saveCustom(name, currentGains.value)
    if (preset) selectedPresetId.value = preset.id
  }

  /**
   * Delete the currently selected custom preset
   */
  const handleDeletePreset = () => {
    if (!isCustomSelected.value) return
    if (window.confirm(t('equalizer.presets.deleteConfirm'))) {
      presetsStore.deleteCustom(selectedPresetId.value)
      selectedPresetId.value = ''
    }
  }

  /**
   * Reset all EQ bands to 0
   */
  const handleReset = () => {
    resetEqualizer()
    selectedPresetId.value = ''
  }
</script>

<style scoped>
  .eq-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  /* Equalizer 19 .preset-select */
  .preset-select {
    padding: 5px 8px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    font-family: inherit;
    font-size: 11px;
    cursor: pointer;
    background: var(--secondary-bg);
    color: var(--text-secondary);
    transition: all 0.2s ease;
    min-width: 0;
    max-width: 180px;
  }

  .preset-select:hover,
  .preset-select:focus {
    border-color: var(--accent-primary);
  }

  /* Hover colour hints at the action (Equalizer 19 save/reset buttons) */
  .reset-btn:not(.danger-btn):hover:not(:disabled) {
    background: var(--button-grad);
    border-color: var(--button-bg);
    color: var(--on-button);
  }
</style>
