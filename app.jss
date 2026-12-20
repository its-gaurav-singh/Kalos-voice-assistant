const orbBtn = document.getElementById("orbBtn");
const orbLabel = document.getElementById("orbLabel");
const statusPill = document.getElementById("statusPill");
const transcriptText = document.getElementById("transcriptText");
const responseText = document.getElementById("responseText");
const cmdForm = document.getElementById("cmdForm");
const cmdInput = document.getElementById("cmdInput");
const canvas = document.getElementById("waveCanvas");
const ctx = canvas.getContext("2d");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;
let phase = 0;

function speak(text) {
  responseText.textContent = text;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.02;
    utter.pitch = 0.95;
    window.speechSynthesis.speak(utter);
  }
}

function handleCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  transcriptText.textContent = raw;

  if (cmd.includes("time")) {
    speak(`Current local time is ${new Date().toLocaleTimeString()}.`);
  } else if (cmd.includes("hello") || cmd.includes("kalos")) {
    speak("Kalos online. How can I assist you?");
  } else if (cmd.includes("status")) {
    speak("All subsystems nominal. Star-blue HUD active.");
  } else {
    speak(`Command received: "${raw}". Connect your Python backend API to execute custom actions.`);
  }
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;

  recognition.onstart = () => {
    isListening = true;
    orbBtn.classList.add("listening");
    orbLabel.textContent = "ACTIVE";
    statusPill.textContent = "LISTENING";
  };

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    handleCommand(text);
  };

  recognition.onend = () => {
    isListening = false;
    orbBtn.classList.remove("listening");
    orbLabel.textContent = "SPEAK";
    statusPill.textContent = "STANDBY";
  };
} else {
  statusPill.textContent = "TEXT MODE";
}

orbBtn.addEventListener("click", () => {
  if (!recognition) {
    speak("Browser speech recognition is unavailable. Use the command bar below.");
    return;
  }
  if (isListening) recognition.stop();
  else recognition.start();
});

cmdForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleCommand(cmdInput.value);
  cmdInput.value = "";
});

function drawWave() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 2;
  ctx.strokeStyle = isListening ? "#e0f2fe" : "#38bdf8";
  ctx.beginPath();

  const amp = isListening ? 24 : 7;
  for (let x = 0; x <= canvas.width; x += 4) {
    const y =
      canvas.height / 2 +
      Math.sin(x * 0.035 + phase) * amp * Math.sin((x / canvas.width) * Math.PI);
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  phase += isListening ? 0.18 : 0.05;
  requestAnimationFrame(drawWave);
}

drawWave();
