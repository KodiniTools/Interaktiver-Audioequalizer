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
          <button
            :id="`faq-q-${index}`"
            type="button"
            class="faq-question"
            :aria-expanded="activeIndex === index"
            :aria-controls="`faq-a-${index}`"
            @click="toggleFAQ(index)"
          >
            <span>{{ item.question }}</span>
            <i class="fas fa-chevron-down faq-arrow" aria-hidden="true"></i>
          </button>
          <div
            :id="`faq-a-${index}`"
            class="faq-answer"
            role="region"
            :aria-labelledby="`faq-q-${index}`"
          >
            <p>
              {{ item.answer }}
              <a v-if="item.link" :href="item.link.href">{{ item.link.label }}</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import { useI18nStore } from '../stores/i18n'
  import { equalizer19Url } from '../config/toolLinks'

  const i18nStore = useI18nStore()
  const t = i18nStore.t

  const activeIndex = ref(null)

  const faqItems = computed(() => {
    const lang = i18nStore.currentLang

    if (lang === 'de') {
      return [
        {
          question: 'Welche Audioformate werden unterstützt?',
          answer:
            'Der Audio-Equalizer spielt alle Audioformate ab, die dein Browser selbst abspielen kann. MP3, WAV und AAC/M4A funktionieren in aktuellen Browsern in der Regel; ob FLAC, OGG oder Opus gehen, hängt vom Browser und Gerät ab. Spielt eine Datei nicht ab, wandle sie zum Beispiel mit dem Audiokonverter in MP3 um.',
        },
        {
          question: 'Wie funktioniert der 15-Band-Equalizer?',
          answer:
            'Der Equalizer arbeitet mit 15 Frequenzbändern von 32 Hz bis 16 kHz (32, 64, 125, 250 und 500 Hz sowie 1, 2, 3, 4, 6, 8, 10, 12, 14 und 16 kHz). Jeder Regler kann um ±40 dB in Schritten von 1 dB angepasst werden. Die Einstellungen wirken in Echtzeit ohne spürbare Verzögerung. Starke Anhebungen können übersteuern; halte sie eher moderat.',
        },
        {
          question: 'Was zeigt der Audio-Visualisierer an?',
          answer:
            'Der Visualisierer zeigt das Frequenzspektrum der laufenden Musik in Echtzeit als Balken von 32 Hz bis 16 kHz. Kleine Striche über den Balken markieren die jüngsten Spitzen. Angezeigt wird der Klang nach dem Equalizer, die Lautstärke der Player-Leiste beeinflusst die Anzeige nicht.',
        },
        {
          question: 'Kann ich mehrere Dateien gleichzeitig laden?',
          answer:
            'Ja, du kannst mehrere Audiodateien gleichzeitig auswählen. Sie werden zur Wiedergabeliste hinzugefügt und dort verwaltet. Die Wiedergabe erfolgt nacheinander oder im Zufallsmodus.',
        },
        {
          question: 'Funktioniert der Equalizer auf mobilen Geräten?',
          answer:
            'Ja, die Anwendung ist vollständig responsive und funktioniert auf Smartphones und Tablets. Das Interface passt sich automatisch an kleinere Bildschirme an, wobei alle Funktionen erhalten bleiben.',
        },
        {
          question: 'Werden meine Audiodateien gespeichert oder übertragen?',
          answer:
            'Nein. Die Verarbeitung erfolgt lokal im Browser mit der Web-Audio-API, es werden keine Daten übertragen oder auf Servern gespeichert. Deine Dateien bleiben vollständig auf deinem Gerät.',
        },
        {
          question: 'Kann ich den bearbeiteten Klang aufnehmen?',
          answer:
            'Dieser Equalizer nimmt nicht auf und hat keinen Kompressor. Wenn du zusätzlich einen Kompressor benötigst oder den bearbeiteten Klang als WAV/WebM aufnehmen möchtest, nutze den',
          link: { href: equalizer19Url('de'), label: '19-Band Equalizer.' },
        },
      ]
    } else {
      return [
        {
          question: 'Which audio formats are supported?',
          answer:
            'The Audio Equalizer plays every audio format your browser can play itself. MP3, WAV and AAC/M4A usually work in current browsers; whether FLAC, OGG or Opus work depends on the browser and device. If a file does not play, convert it to MP3, for example with the Audio Converter.',
        },
        {
          question: 'How does the 15-band equalizer work?',
          answer:
            'The equalizer works with 15 frequency bands from 32 Hz to 16 kHz (32, 64, 125, 250 and 500 Hz and 1, 2, 3, 4, 6, 8, 10, 12, 14 and 16 kHz). Each slider can be adjusted by ±40 dB in 1 dB steps. Settings apply in real time without noticeable delay. Strong boosts can overload the sound; keep them moderate.',
        },
        {
          question: 'What does the Audio Visualizer display?',
          answer:
            'The visualizer shows the frequency spectrum of the playing music in real time as bars from 32 Hz to 16 kHz. Small marks above the bars show the most recent peaks. It shows the sound after the equalizer; the player bar volume does not affect the display.',
        },
        {
          question: 'Can I load multiple files simultaneously?',
          answer:
            'Yes, you can select multiple audio files at once. They are added to the playlist and managed there. Playback occurs sequentially or in shuffle mode.',
        },
        {
          question: 'Does the equalizer work on mobile devices?',
          answer:
            'Yes, the application is fully responsive and works on smartphones and tablets. The interface automatically adapts to smaller screens while retaining all features.',
        },
        {
          question: 'Are my audio files stored or transmitted?',
          answer:
            'No. Processing happens locally in the browser using the Web Audio API; no data is transmitted or stored on servers. Your files stay entirely on your device.',
        },
        {
          question: 'Can I record the processed sound?',
          answer:
            'This equalizer does not record and has no compressor. If you also need a compressor or want to record the processed sound as WAV/WebM, use the',
          link: { href: equalizer19Url('en'), label: '19-Band Equalizer.' },
        },
      ]
    }
  })

  const toggleFAQ = (index) => {
    activeIndex.value = activeIndex.value === index ? null : index
  }
</script>
