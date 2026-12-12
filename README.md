# Audio Equalizer Vue 3 🎵

Eine moderne, professionelle Audio-Equalizer-Anwendung gebaut mit Vue 3, Vite und der Web Audio API.

## ✨ Features

- **15-Band Equalizer** von 32 Hz bis 16 kHz, je ±40 dB
- **Presets**: 10 Vorlagen und eigene Presets (im Browser gespeichert)
- **Live-Spektrum** (Balken mit Spitzenmarken, 32 Hz bis 16 kHz)
- **Wiedergabeliste** mit Zufallswiedergabe und Titel-Wiederholung
- **Dark/Light Theme** Support
- **Mehrsprachigkeit** (Deutsch/English)
- **Vollständig Responsive** Design
- **Lokale Verarbeitung** - Alle Daten bleiben auf Ihrem Gerät

## 🚀 Installation

```bash
# Dependencies installieren
npm install

# Development-Server starten
npm run dev

# Production-Build erstellen
npm run build

# Production-Preview
npm run preview
```

## 📁 Projektstruktur

```
audio-equalizer-vue/
├── src/
│   ├── assets/          # CSS und statische Assets
│   ├── components/      # Vue-Komponenten
│   │   ├── AppHeader.vue
│   │   ├── AudioPlayer.vue
│   │   ├── AudioVisualizer.vue
│   │   ├── AudioEqualizer.vue
│   │   ├── AudioPlaylist.vue
│   │   ├── ToolsSection.vue
│   │   └── FAQSection.vue
│   ├── composables/     # Vue Composables
│   │   ├── useAudioEqualizer.js
│   │   └── useVisualizer.js
│   ├── stores/          # Pinia Stores
│   │   ├── theme.js
│   │   ├── i18n.js
│   │   ├── presets.js
│   │   └── audio.js
│   ├── config/          # Texte und Konstanten (Landingpage, Navigation, Meta)
│   ├── utils/           # Seitenrouten, Spektrum-Berechnung, SEO
│   ├── App.vue          # Haupt-App-Komponente
│   └── main.js          # App-Einstiegspunkt
├── index.html
├── vite.config.js
└── package.json
```

## 🛠️ Technologien

- **Vue 3** - Progressive JavaScript Framework
- **Vite** - Next Generation Frontend Tooling
- **Pinia** - State Management
- **Web Audio API** - Audio-Verarbeitung
- **Canvas API** - Visualisierung
- **Composition API** - Moderne Vue-Syntax

## 🎨 Architektur

### Composables

Die Business-Logik ist in wiederverwendbare Composables ausgelagert:

- `useAudioEqualizer`: Audio-Verarbeitung (Web Audio), EQ-Filter, Lautstärke
- `useVisualizer`: Canvas-basiertes Live-Spektrum

### Stores (Pinia)

Globaler State-Management:

- `theme`: Dark/Light Theme-Verwaltung
- `i18n`: Internationalisierung und Übersetzungen
- `audio`: Audio-Dateien, Playlist, Playback-State
- `presets`: Vorlagen und eigene Presets (localStorage `eq-custom-presets`)

### Komponenten

Modulare, wiederverwendbare Vue-Komponenten für jeden UI-Bereich.

## 🎵 Audio-Features

### 15-Band Equalizer

Frequenzbänder (Hz):
- 32 (Low-Shelf), 64, 125, 250, 500
- 1000, 2000, 3000, 4000, 6000
- 8000, 10000, 12000, 14000, 16000 (High-Shelf)

Jedes Band: −40 bis +40 dB in 1-dB-Schritten (Glockenfilter Q = 1). Es gibt keinen Kompressor
oder Limiter; starke Anhebungen können übersteuern.

Signalweg: Audio-Element → 15 Filter → Analyser (Spektrum) → Lautstärke → Ausgang.

### Visualisierung

Ein Live-Spektrum: logarithmische Achse 32 Hz bis 16 kHz, Balken mit Spitzenmarken,
Farben je nach hellem oder dunklem Modus. Es zeigt den Klang nach dem Equalizer.

### Datenschutz

Dateien werden per Objekt-URL im Browser abgespielt, nichts wird hochgeladen. Es gibt keinen Export.

## 🌐 Browser-Unterstützung

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Lizenz

MIT License - Siehe LICENSE-Datei für Details

## 🤝 Contributing

Contributions sind willkommen! Bitte öffnen Sie ein Issue oder Pull Request.

## 👨‍💻 Entwicklung

### Development-Tipps

1. **Hot Module Replacement**: Vite bietet instant HMR
2. **Vue DevTools**: Installieren für besseres Debugging
3. **Console Logging**: Audio-System loggt wichtige Events

### Performance

- Canvas nutzt `requestAnimationFrame` für optimale FPS
- Audio-Verarbeitung läuft in separaten Audio-Threads
- Lazy Loading für nicht-kritische Komponenten möglich

## 🐛 Bekannte Probleme

- Safari benötigt User-Interaktion vor AudioContext-Start
- iOS limitiert gleichzeitige Audio-Kontexte
- Einige Browser limitieren FFT-Größe

## 📧 Kontakt

Bei Fragen oder Problemen öffnen Sie bitte ein Issue auf GitHub.

---

❤️ using Vue 3 and Web Audio API

## Autor
Dinko Ramić Kodini Tools kodinitools.com
