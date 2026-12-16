<template>
  <section :id="OVERVIEW_ANCHOR_ID" class="eq-landing" aria-labelledby="eq-landing-title">
    <div class="eq-landing-hero">
      <div class="eq-landing-wrap eq-landing-grid">
        <div>
          <h1 id="eq-landing-title">
            <span class="eq-title-lead">{{ titleParts.lead }}</span>
            <span class="eq-title-accent">{{ titleParts.accent }}</span>
          </h1>
          <p class="eq-landing-kicker">{{ copy.kicker }}</p>
          <p class="eq-landing-description">{{ copy.description }}</p>
          <a class="eq-landing-cta" :href="ctaHref">{{ copy.cta }}</a>
        </div>
        <img
          class="eq-landing-image"
          :src="heroImage"
          :srcset="heroSrcset"
          :sizes="HERO_IMAGE_SIZES"
          :alt="copy.imageAlt"
          width="1280"
          height="720"
          fetchpriority="high"
        />
      </div>
    </div>

    <div class="eq-landing-features" aria-labelledby="eq-features-title">
      <div class="eq-landing-wrap">
        <h2 id="eq-features-title">{{ copy.featuresTitle }}</h2>
        <div class="eq-landing-cards">
          <article v-for="feature in copy.features" :key="feature.title">
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </article>
        </div>
      </div>
    </div>

    <div class="eq-landing-steps" aria-labelledby="eq-steps-title">
      <div class="eq-landing-wrap">
        <h2 id="eq-steps-title">{{ copy.stepsTitle }}</h2>
        <ol class="eq-steps-list">
          <li v-for="step in copy.steps" :key="step.title">
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { computed } from 'vue'
  import heroImage from '../assets/equalizer-hero.webp'
  import hero480 from '../assets/equalizer-hero-480.webp'
  import hero720 from '../assets/equalizer-hero-720.webp'
  import hero960 from '../assets/equalizer-hero-960.webp'
  import { HERO_IMAGE_SIZES, heroSrcset as buildHeroSrcset } from '../config/heroImage'
  import { useI18nStore } from '../stores/i18n'
  import { LANDING_COPY, splitTitle } from '../config/landingCopy'
  import { OVERVIEW_ANCHOR_ID } from '../config/pageNavigation'
  import { pageHref, workspacePath } from '../utils/pageRoutes'

  const i18n = useI18nStore()
  const t = i18n.t
  const copy = computed(() => LANDING_COPY[i18n.currentLang] ?? LANDING_COPY.de)
  /** Titel zweifarbig: erstes Wort (Gold) und Rest (Logo-Blau). */
  const titleParts = computed(() => splitTitle(t('header.title')))
  const ctaHref = computed(() => pageHref(workspacePath, i18n.currentLang))
  const heroSrcset = buildHeroSrcset({ 480: hero480, 720: hero720, 960: hero960, 1280: heroImage })
</script>
