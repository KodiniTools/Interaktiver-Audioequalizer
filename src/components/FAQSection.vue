<template>
  <section class="faq-section">
    <div class="faq-container">
      <div class="faq-header">
        <h2>{{ t('faq.title') }}</h2>
        <p class="faq-subtitle">{{ t('faq.subtitle') }}</p>
      </div>

      <div class="faq-grid">
        <div
          v-for="(item, index) in faqItems"
          :key="index"
          class="faq-item"
          :class="{ active: activeIndex === index }"
        >
          <div class="faq-question" @click="toggleFAQ(index)">
            <i :class="item.icon"></i>
            <span>{{ item.question }}</span>
            <i class="fas fa-chevron-down faq-arrow"></i>
          </div>
          <div class="faq-answer">
            <p>{{ item.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import { useI18nStore } from '../stores/i18n'

  const i18nStore = useI18nStore()
  const t = i18nStore.t

  const activeIndex = ref(null)

  const faqItems = computed(() => {
    const lang = i18nStore.currentLang

    if (lang === 'de') {
      return [
        {
          icon: 'fas fa-file-audio',
          question: 'Welche Audioformate werden unterstützt?',
          answer:
            'Der Audio-Equalizer spielt alle Audioformate ab, die Ihr Browser selbst abspielen kann. MP3, WAV und AAC/M4A funktionieren in aktuellen Browsern in der Regel; ob FLAC, OGG oder Opus gehen, hängt vom Browser und Gerät ab. Spielt eine Datei nicht ab, wandeln Sie sie zum Beispiel mit dem Audiokonverter in MP3 um.',
        },
        {
          icon: 'fas fa-sliders-h',
          question: 'Wie funktioniert der 15-Band-Equalizer?',
          answer:
            'Der Equalizer arbeitet mit 15 Frequenzbändern von 32 Hz bis 16 kHz (32, 64, 125, 250 und 500 Hz sowie 1, 2, 3, 4, 6, 8, 10, 12, 14 und 16 kHz). Jeder Regler kann um ±40 dB in Schritten von 1 dB angepasst werden. Die Einstellungen wirken in Echtzeit ohne spürbare Verzögerung. Starke Anhebungen können übersteuern; halten Sie sie eher moderat.',
        },
        {
          icon: 'fas fa-chart-line',
          question: 'Was zeigt der Audio-Visualisierer an?',
          answer:
            'Der Visualisierer zeigt das Frequenzspektrum der laufenden Musik in Echtzeit als Balken von 32 Hz bis 16 kHz. Kleine Striche über den Balken markieren die jüngsten Spitzen. Angezeigt wird der Klang nach dem Equalizer, die Lautstärke der Player-Leiste beeinflusst die Anzeige nicht.',
        },
        {
          icon: 'fas fa-list',
          question: 'Kann ich mehrere Dateien gleichzeitig laden?',
          answer:
            'Ja, Sie können mehrere Audiodateien gleichzeitig auswählen. Sie werden zur Wiedergabeliste hinzugefügt und dort verwaltet. Die Wiedergabe erfolgt nacheinander oder im Zufallsmodus.',
        },
        {
          icon: 'fas fa-mobile-alt',
          question: 'Funktioniert der Equalizer auf mobilen Geräten?',
          answer:
            'Ja, die Anwendung ist vollständig responsive und funktioniert auf Smartphones und Tablets. Das Interface passt sich automatisch an kleinere Bildschirme an, wobei alle Funktionen erhalten bleiben.',
        },
        {
          icon: 'fas fa-database',
          question: 'Werden meine Audiodateien gespeichert oder übertragen?',
          answer:
            'Nein, alle Audiodateien bleiben vollständig auf Ihrem Gerät. Die Verarbeitung erfolgt lokal im Browser mit der Web-Audio-API. Es werden keine Daten übertragen oder auf Servern gespeichert – maximale Privatsphäre und Sicherheit.',
        },
      ]
    } else {
      return [
        {
          icon: 'fas fa-file-audio',
          question: 'Which audio formats are supported?',
          answer:
            'The Audio Equalizer plays every audio format your browser can play itself. MP3, WAV and AAC/M4A usually work in current browsers; whether FLAC, OGG or Opus work depends on the browser and device. If a file does not play, convert it to MP3, for example with the Audio Converter.',
        },
        {
          icon: 'fas fa-sliders-h',
          question: 'How does the 15-band equalizer work?',
          answer:
            'The equalizer works with 15 frequency bands from 32 Hz to 16 kHz (32, 64, 125, 250 and 500 Hz and 1, 2, 3, 4, 6, 8, 10, 12, 14 and 16 kHz). Each slider can be adjusted by ±40 dB in 1 dB steps. Settings apply in real time without noticeable delay. Strong boosts can overload the sound; keep them moderate.',
        },
        {
          icon: 'fas fa-chart-line',
          question: 'What does the Audio Visualizer display?',
          answer:
            'The visualizer shows the frequency spectrum of the playing music in real time as bars from 32 Hz to 16 kHz. Small marks above the bars show the most recent peaks. It shows the sound after the equalizer; the player bar volume does not affect the display.',
        },
        {
          icon: 'fas fa-list',
          question: 'Can I load multiple files simultaneously?',
          answer:
            'Yes, you can select multiple audio files at once. They are added to the playlist and managed there. Playback occurs sequentially or in shuffle mode.',
        },
        {
          icon: 'fas fa-mobile-alt',
          question: 'Does the equalizer work on mobile devices?',
          answer:
            'Yes, the application is fully responsive and works on smartphones and tablets. The interface automatically adapts to smaller screens while retaining all features.',
        },
        {
          icon: 'fas fa-database',
          question: 'Are my audio files stored or transmitted?',
          answer:
            'No, all audio files remain completely on your device. Processing occurs locally in the browser using the Web Audio API. No data is transmitted or stored on servers - maximum privacy and security.',
        },
      ]
    }
  })

  const toggleFAQ = (index) => {
    activeIndex.value = activeIndex.value === index ? null : index
  }
</script>
