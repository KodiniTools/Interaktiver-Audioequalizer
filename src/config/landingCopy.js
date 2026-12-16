/**
 * Texte der Landingpage (Etappe 1) in DE/EN.
 * Reine Daten ohne Vue-Abhängigkeit, damit sie per `node --test` prüfbar sind.
 */

/** id der Equalizer-Section in App.vue (Werkzeugseite, siehe utils/pageRoutes.js). */
export const EQUALIZER_ANCHOR_ID = 'equalizer'

export const LANDING_COPY = {
  de: {
    kicker: '15 Frequenzbänder direkt im Browser',
    description:
      'Stimme Bässe, Mitten und Höhen von 32 Hz bis 16 kHz auf deine Musik ab. Mit eigenen Presets, Live-Spektrum-Anzeige und integrierter Playlist. Kostenlos, ohne Anmeldung und lokal auf deinem Gerät.',
    cta: 'Equalizer ausprobieren',
    imageAlt: 'Blau-cyanfarbenes Frequenzspektrum über 15 goldenen Reglergriffen',
    featuresTitle: 'Funktionen',
    features: [
      {
        title: '15-Band-Equalizer',
        description:
          'Regle Frequenzen von 32 Hz bis 16 kHz. Wähle ein Preset oder speichere deine eigenen Einstellungen.',
      },
      {
        title: 'Live-Spektrum',
        description: 'Sieh die Frequenzverteilung deiner Musik und behalte den Pegel im Blick.',
      },
      {
        title: 'Player und Playlist',
        description:
          'Öffne lokale Audiodateien und wechsle zwischen deinen Titeln direkt im Browser.',
      },
    ],
    stepsTitle: 'In drei Schritten zum abgestimmten Klang',
    steps: [
      {
        title: 'Audiodateien laden',
        description:
          'Wähle über das Ordnersymbol im Player eine oder mehrere Musikdateien auf deinem Gerät aus.',
      },
      {
        title: 'Frequenzen anpassen',
        description:
          'Regle die 15 Bänder zwischen 32 Hz und 16 kHz in 1-dB-Schritten, wähle ein Preset oder speichere deine eigene Einstellung.',
      },
      {
        title: 'Klang und Spektrum prüfen',
        description:
          'Verfolge die Frequenzverteilung in Echtzeit im Live-Spektrum und wechsle flexibel zwischen deinen geladenen Titeln.',
      },
    ],
  },
  en: {
    kicker: '15 frequency bands right in your browser',
    description:
      'Fine-tune the bass, mids and treble of your music from 32 Hz to 16 kHz. With your own presets, a live spectrum display and a built-in playlist. Free, no sign-up, and local on your device.',
    cta: 'Try the equalizer',
    imageAlt: 'Blue and cyan frequency spectrum above 15 gold slider handles',
    featuresTitle: 'Features',
    features: [
      {
        title: '15-band equalizer',
        description:
          'Adjust frequencies from 32 Hz to 16 kHz. Choose a preset or save your own settings.',
      },
      {
        title: 'Live spectrum',
        description: 'See the frequency distribution of your music and keep an eye on levels.',
      },
      {
        title: 'Player and playlist',
        description: 'Open local audio files and switch between tracks right in your browser.',
      },
    ],
    stepsTitle: 'Your sound in three steps',
    steps: [
      {
        title: 'Load audio files',
        description:
          'Use the folder button in the player to choose one or more music files on your device.',
      },
      {
        title: 'Adjust the frequencies',
        description:
          'Set the 15 bands between 32 Hz and 16 kHz in 1 dB steps, choose a preset or save your own setting.',
      },
      {
        title: 'Check sound and spectrum',
        description:
          'Follow the frequency distribution in real time in the live spectrum and switch freely between your loaded tracks.',
      },
    ],
  },
}

/**
 * Teilt den Seitentitel am ersten Leerzeichen: «Interaktiver» | «Audio-Equalizer».
 * Ohne Leerzeichen steht alles im ersten Teil.
 */
export function splitTitle(title) {
  const text = String(title ?? '').trim()
  const i = text.indexOf(' ')
  return i === -1
    ? { lead: text, accent: '' }
    : { lead: text.slice(0, i), accent: text.slice(i + 1) }
}
