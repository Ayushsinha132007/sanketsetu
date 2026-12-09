# SanketSetu AI

**A Context-Aware Bidirectional Indian Sign Language Translation System Using 3D Avatar Animation**  
*(Academic Demonstration Prototype)*

SanketSetu AI is a beginner-friendly, modern SaaS-style React web application built to demonstrate the core concepts of bidirectional communication between English/Hindi and Indian Sign Language (ISL) during a college project presentation.

---

## Key Features

1. **Dashboard Overview**
   - Displays demo translation statistics (clearly labeled as demo data + LocalStorage activity), supported vocabulary counts, recent activity, and quick access to all modules.
2. **Text / Speech → Indian Sign Language (ISL)**
   - Supports English and Hindi input with a **Web Speech API** microphone button.
   - Translates a predefined 10-sentence ISL vocabulary into gloss token sequences.
   - Animates a 3D-styled signing avatar with Play, Pause, Restart, and Playback Speed (`0.5x`–`1.5x`) controls.
   - Displays a clear message for unsupported phrases instead of fabricating translations.
3. **Sign Language → Text (Webcam + MediaPipe Hands)**
   - Live webcam preview with 21-point hand landmark overlay using **MediaPipe Hands**.
   - Rule-based landmark recognition for 4 predefined gestures (`Hello`, `Yes`, `No`, `Thank You`).
   - Sentence builder with Clear, Reset, and **SpeechSynthesis API** Text-to-Speech output.
   - Displays `"Gesture not recognised. Please try again."` when a hand pose does not match.
4. **Announcement Change Detection**
   - Compares previous and new public announcements (e.g., `"Platform 2"` → `"Platform 4"`), highlights the changed segment, and separates unchanged portions to show incremental sign updates.
5. **Adaptive Display**
   - Switch between **Mobile Display**, **Tablet Display**, and **Public Information Screen** profiles to dynamically adjust avatar size, text size, signing speed, and layout with a live preview.
6. **Low-Confidence Clarification Demo**
   - Demonstrates how the system prompts the user when recognition confidence (simulated for demo purposes) falls below a configurable threshold, with Repeat, Confirm, and Try Again actions.
7. **Translation History**
   - Persists demo translation records in browser `localStorage` with a Clear History option.
8. **About Project**
   - Explains the project objective, 8 core components, bidirectional architecture flow, and academic scope.

---

## Technology Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Gesture Detection:** MediaPipe Hands (`@mediapipe/hands` with local WASM/TFLite assets in `public/mediapipe/hands`)
- **Speech Recognition:** Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)
- **Text-to-Speech:** Web SpeechSynthesis API
- **Storage:** Browser `localStorage`

---

## Installation & Running Locally

### Prerequisites
- Node.js (v18+ recommended) and npm installed.
- A modern browser (Google Chrome or Microsoft Edge recommended for Web Speech API and webcam access).

### Terminal Commands

```bash
# 1. Navigate to the project directory
cd /Users/ayushkumar/Desktop/Capstone

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Academic Scope & Disclaimer

This application is an **academic demonstration prototype**, not a production-trained ISL translation engine:
- **Implemented:** Live UI, Web Speech API input, SpeechSynthesis TTS output, MediaPipe Hands 21-landmark detection with 4 rule-based gestures, announcement text diffing, adaptive display presets, and LocalStorage history.
- **Predefined:** The Text/Speech → ISL module uses a curated vocabulary of 10 English/Hindi sentences and keyframed SVG avatar poses.
- **Simulated:** Low-confidence clarification percentages and baseline dashboard counters are simulated for presentation clarity.
