<template>
  <section class="tools-section">
    <div class="tools-container">
      <div class="tools-header">
        <h2>{{ t('tools.title') }}</h2>
        <p class="tools-subtitle">{{ t('tools.subtitle') }}</p>
      </div>

      <div class="tools-grid">
        <a :href="equalizer19Url(i18nStore.currentLang)" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.equalizer19.title') }}</h3>
            <p>{{ t('tools.equalizer19.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.equalizer19.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.equalizer19.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>

        <a href="https://kodinitools.com/modernermusikplayer/" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.modernPlayer.title') }}</h3>
            <p>{{ t('tools.modernPlayer.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.modernPlayer.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.modernPlayer.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>

        <a href="https://kodinitools.com/playlist_generator/" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.playlistGen.title') }}</h3>
            <p>{{ t('tools.playlistGen.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.playlistGen.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.playlistGen.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>

        <a href="https://kodinitools.com/ultimativer-musikplayer/" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.ultimatePlayer.title') }}</h3>
            <p>{{ t('tools.ultimatePlayer.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.ultimatePlayer.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.ultimatePlayer.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>

        <a href="https://kodinitools.com/audiokonverter/" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.converter.title') }}</h3>
            <p>{{ t('tools.converter.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.converter.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.converter.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>

        <a href="https://kodinitools.com/visualizer/" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.audioVisualizer.title') }}</h3>
            <p>{{ t('tools.audioVisualizer.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.audioVisualizer.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.audioVisualizer.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>

        <a href="https://kodinitools.com/audio-cutter/" class="tool-card">
          <div class="tool-content">
            <h3>{{ t('tools.audioCutter.title') }}</h3>
            <p>{{ t('tools.audioCutter.desc') }}</p>
            <div class="tool-features">
              <span class="feature-tag">{{ t('tools.audioCutter.feature1') }}</span>
              <span class="feature-tag">{{ t('tools.audioCutter.feature2') }}</span>
            </div>
          </div>
          <div class="tool-arrow">
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </div>
        </a>
      </div>

      <div class="tools-cta">
        <a href="https://kodinitools.com" class="cta-button">
          <i class="fas fa-tools"></i>
          <span>{{ t('tools.cta') }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { useI18nStore } from '../stores/i18n'
  import { equalizer19Url } from '../config/toolLinks'

  const i18nStore = useI18nStore()
  const t = i18nStore.t
</script>
