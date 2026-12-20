<div align="center">

# ✦ KALOS VOICE ASSISTANT

**Jarvis-inspired AI voice engine • Wake-word listening • Speech-to-text • Neural replies**

![Status](https://img.shields.io/badge/STATUS-ACTIVE-0ea5e9?style=for-the-badge&labelColor=090d16)
![Python](https://img.shields.io/badge/PYTHON-3.10%2B-e2e8f0?style=for-the-badge&logo=python&logoColor=38bdf8&labelColor=090d16)
![Theme](https://img.shields.io/badge/UI-STAR%20BLUE%20%2F%20DARK-0284c7?style=for-the-badge&labelColor=090d16)

<svg width="100%" height="110" viewBox="0 0 800 110" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050811"/>
      <stop offset="50%" stop-color="#0b172a"/>
      <stop offset="100%" stop-color="#050811"/>
    </linearGradient>
    <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
      <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="798" height="108" rx="14" fill="url(#bgGrad)" stroke="#1e3a5f" stroke-width="1.5"/>
  <circle cx="110" cy="55" r="28" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="8 5"/>
  <circle cx="110" cy="55" r="14" fill="#0ea5e9" fill-opacity="0.25" stroke="#e0f2fe" stroke-width="1.5"/>
  <text x="165" y="48" fill="#f8fafc" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="3">KALOS // CORE ONLINE</text>
  <text x="165" y="76" fill="#7dd3fc" font-family="Consolas, monospace" font-size="13">VOICE TELEMETRY · WAKE ["KALOS"] · READY</text>
  <rect x="165" y="90" width="560" height="2" fill="url(#beam)"/>
</svg>

</div>

---

### Architecture Overview

| Module | Role | Current Stack |
| :--- | :--- | :--- |
| **Ears** | Continuous mic capture & STT | `SpeechRecognition` / Google API |
| **Voice** | Low-latency spoken output | `pyttsx3` (upgradeable to neural TTS) |
| **Core** | Wake-word loop & routing | `main.py` |

### Quick Start

```bash
git clone [https://github.com/its-gaurav-singh/Kalos-voice-assistant.git](https://github.com/its-gaurav-singh/Kalos-voice-assistant.git)
cd Kalos-voice-assistant
python -m venv venv
# Windows: venv\Scripts\activate | macOS/Linux: source venv/bin/activate
pip install SpeechRecognition pyttsx3 pyaudio
python main.py
