<template>
  <header class="header eq-workspace-header">
    <h1 id="equalizer-title">
      <span class="eq-title-lead">{{ titleParts.lead }}</span
      >{{ ' ' }}<span class="eq-title-accent">{{ titleParts.accent }}</span>
    </h1>
    <p class="subtitle">{{ t('header.subtitle') }}</p>
  </header>
</template>

<script setup>
  import { computed } from 'vue'
  import { useI18nStore } from '../stores/i18n'
  import { splitTitle } from '../config/landingCopy'

  const i18nStore = useI18nStore()
  const t = i18nStore.t
  /** Titel zweifarbig wie auf der Landingpage: erstes Wort Gold, Rest Blau. */
  const titleParts = computed(() => splitTitle(t('header.title')))
</script>
