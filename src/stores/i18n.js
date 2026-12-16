import { defineStore } from 'pinia'
import { ref } from 'vue'
import { applyLocaleHead, resolveInitialLocale } from '../utils/localeSeo'
import { PAGE_META, SITE_URL } from '../config/pageMeta'

export { PAGE_META, SITE_URL }

const translations = {
  de: {
    header: {
      title: 'Interaktiver Audio-Equalizer',
      subtitle: 'Professionelle Audioverarbeitung mit Echtzeit-Visualisierung',
    },
    controls: {
      chooseFiles: 'Audiodateien wählen',
      volume: 'Lautstärke',
      backward: 'Zurück',
      playPause: 'Play/Pause',
      stop: 'Stopp',
      forward: 'Weiter',
      shuffle: 'Zufallswiedergabe',
      loop: 'Titel wiederholen',
      deleteAll: 'Alle Dateien löschen',
      mute: 'Stummschalten',
      unmute: 'Ton einschalten',
    },
    errors: {
      unplayable:
        'Diese Datei kann dein Browser nicht abspielen. Wandle sie zum Beispiel mit dem Audiokonverter in MP3 um.',
      init: 'Fehler beim Initialisieren des Audio-Systems. Bitte versuche es erneut.',
      connect: 'Fehler beim Verbinden des Audio-Elements. Bitte lade die Seite neu.',
    },
    visualizer: {
      title: 'Audio-Visualisierer',
      empty: 'Keine Audiodatei geladen',
      ariaLabel: 'Frequenzspektrum-Visualisierung',
    },
    equalizer: {
      title: '15-Band-Equalizer',
      reset: 'Zurücksetzen',
      presets: {
        choose: 'Preset wählen …',
        factory: 'Vorlagen',
        custom: 'Eigene Presets',
        save: 'Speichern',
        delete: 'Löschen',
        savePrompt: 'Name für das Preset:',
        deleteConfirm: 'Dieses Preset löschen?',
      },
    },
    playlist: {
      title: 'Wiedergabeliste',
      tracks: 'Titel',
    },
    tools: {
      title: 'Passende KodiniTools für deinen Workflow',
      subtitle: 'Werkzeuge, die gut zum Equalizer passen',
      cta: 'Alle Tools entdecken',
      equalizer19: {
        title: '19-Band-Equalizer',
        desc: 'Mit Kompressor und Aufnahme des bearbeiteten Klangs als WAV oder WebM',
        feature1: 'Kompressor',
        feature2: 'WAV/WebM-Aufnahme',
      },
      modernPlayer: {
        title: 'Moderner Musikplayer',
        desc: 'Eleganter Audioplayer mit erweiterten Funktionen und modernem Design',
        feature1: 'Playlist-Verwaltung',
        feature2: 'Visualisierer',
      },
      playlistGen: {
        title: 'Playlist-Generator',
        desc: 'Erstelle aus deinen lokalen Audiodateien oder ZIP-Archiven strukturierte M3U-, XSPF- oder JSON-Wiedergabelisten.',
        feature1: 'M3U, XSPF, JSON',
        feature2: 'ZIP-Archive',
      },
      ultimatePlayer: {
        title: 'Ultimativer Musikplayer',
        desc: 'Professioneller Player mit erweiterten Audioverarbeitungs-Funktionen',
        feature1: 'Profi-Funktionen',
        feature2: 'Erweiterter Equalizer',
      },
      converter: {
        title: 'Audiokonverter',
        desc: 'Konvertiere Audiodateien zwischen verschiedenen Formaten',
        feature1: 'Multi-Format',
        feature2: 'Stapelverarbeitung',
      },
      audioVisualizer: {
        title: 'Audio Visualizer',
        desc: 'Musikvideos für TikTok, Reels und YouTube mit Visualisierung, Text und Bild erstellen',
        feature1: 'MP4-Export',
        feature2: 'Text & Bild',
      },
      audioCutter: {
        title: 'Audio-Schneider',
        desc: 'Audiodateien millisekundengenau direkt im Browser schneiden, ohne Upload',
        feature1: 'Fade-in/-out',
        feature2: 'WAV, MP3, FLAC',
      },
    },
    faq: {
      title: 'Häufig gestellte Fragen (FAQ)',
      subtitle: 'Alles, was du über den Audio-Equalizer wissen musst',
    },
  },
  en: {
    header: {
      title: 'Interactive Audio Equalizer',
      subtitle: 'Professional Audio Processing with Real-time Visualization',
    },
    controls: {
      chooseFiles: 'Choose Audio Files',
      volume: 'Volume',
      backward: 'Previous',
      playPause: 'Play/Pause',
      stop: 'Stop',
      forward: 'Next',
      shuffle: 'Shuffle',
      loop: 'Repeat track',
      deleteAll: 'Delete All Files',
      mute: 'Mute',
      unmute: 'Unmute',
    },
    errors: {
      unplayable:
        'Your browser cannot play this file. Convert it to MP3, for example with the Audio Converter.',
      init: 'Error initialising the audio system. Please try again.',
      connect: 'Error connecting the audio element. Please reload the page.',
    },
    visualizer: {
      title: 'Audio Visualizer',
      empty: 'No audio file loaded',
      ariaLabel: 'Frequency spectrum visualization',
    },
    equalizer: {
      title: '15-Band Equalizer',
      reset: 'Reset',
      presets: {
        choose: 'Choose preset …',
        factory: 'Presets',
        custom: 'Custom presets',
        save: 'Save',
        delete: 'Delete',
        savePrompt: 'Name for the preset:',
        deleteConfirm: 'Delete this preset?',
      },
    },
    playlist: {
      title: 'Playlist',
      tracks: 'Tracks',
    },
    tools: {
      title: 'Matching KodiniTools for your workflow',
      subtitle: 'Tools that work well alongside the equalizer',
      cta: 'Discover All Tools',
      equalizer19: {
        title: '19-Band Equalizer',
        desc: 'With a compressor and recording of the processed sound as WAV or WebM',
        feature1: 'Compressor',
        feature2: 'WAV/WebM recording',
      },
      modernPlayer: {
        title: 'Modern Music Player',
        desc: 'Elegant audio player with advanced features and modern design',
        feature1: 'Playlist Management',
        feature2: 'Visualizer',
      },
      playlistGen: {
        title: 'Playlist Generator',
        desc: 'Create structured M3U, XSPF or JSON playlists from your local audio files or ZIP archives.',
        feature1: 'M3U, XSPF, JSON',
        feature2: 'ZIP archives',
      },
      ultimatePlayer: {
        title: 'Ultimate Music Player',
        desc: 'Professional player with advanced audio processing features',
        feature1: 'Pro Features',
        feature2: 'Advanced EQ',
      },
      converter: {
        title: 'Audio Converter',
        desc: 'Convert audio files between different formats',
        feature1: 'Multi-Format',
        feature2: 'Batch Processing',
      },
      audioVisualizer: {
        title: 'Audio Visualizer',
        desc: 'Create music videos for TikTok, Reels and YouTube with visualization, text and images',
        feature1: 'MP4 Export',
        feature2: 'Text & Images',
      },
      audioCutter: {
        title: 'Audio Cutter',
        desc: 'Cut audio files with millisecond accuracy right in your browser, no upload',
        feature1: 'Fade In/Out',
        feature2: 'WAV, MP3, FLAC',
      },
    },
    faq: {
      title: 'Frequently Asked Questions (FAQ)',
      subtitle: 'Everything you need to know about the Audio Equalizer',
    },
  },
}

export const useI18nStore = defineStore('i18n', () => {
  // ?lang=de|en (hreflang-Ziel) hat Vorrang vor der gespeicherten Sprache, sonst Deutsch.
  const currentLang = ref(
    resolveInitialLocale(
      window.location.search,
      localStorage.getItem('locale') || localStorage.getItem('language')
    )
  )

  const t = (key) => {
    const keys = key.split('.')
    let value = translations[currentLang.value]

    for (const k of keys) {
      value = value?.[k]
      if (!value) return key
    }

    return value
  }

  /**
   * Update all SSI elements that use the data-lang-de / data-lang-en pattern.
   */
  const translateDataLangElements = (lang) => {
    document.querySelectorAll(`[data-lang-${lang}]`).forEach((el) => {
      el.textContent = el.getAttribute(`data-lang-${lang}`)
    })
  }

  const setLanguage = (lang) => {
    if (translations[lang]) {
      currentLang.value = lang
      localStorage.setItem('locale', lang)
      applyLocaleHead(SITE_URL, lang, PAGE_META[lang])
      translateDataLangElements(lang)
    }
  }

  // Initialize
  setLanguage(currentLang.value)

  // Event delegation: catch clicks on SSI-Nav language buttons so Vue stays in sync.
  const onNavClick = (e) => {
    const btn = e.target.closest('.global-nav-lang-btn')
    if (!btn) return
    const lang = btn.dataset.lang
    if (lang) setLanguage(lang)
  }
  document.addEventListener('click', onNavClick)

  return {
    currentLang,
    t,
    setLanguage,
  }
})
