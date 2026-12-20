
import datetime
import pyttsx3
import speech_recognition as sr

engine = pyttsx3.init()
engine.setProperty("rate", 175)


def speak(text: str) -> None:
    print(f"Kalos: {text}")
    engine.say(text)
    engine.runAndWait()


def listen() -> str:
    recognizer = sr.Recognizer()
    with sr.Microphone() as source:
        print("Listening...")
        recognizer.adjust_for_ambient_noise(source, duration=0.5)
        audio = recognizer.listen(source)
    try:
        command = recognizer.recognize_google(audio)
        print(f"You: {command}")
        return command.lower()
    except sr.UnknownValueError:
        return ""
    except sr.RequestError:
        speak("Speech service is unavailable right now.")
        return ""


def handle_command(query: str) -> bool:
    if "time" in query:
        now = datetime.datetime.now().strftime("%I:%M %p")
        speak(f"Current time is {now}.")
    elif "hello" in query or "status" in query:
        speak("Kalos online. All core systems nominal.")
    elif "exit" in query or "stop" in query or "shutdown" in query:
        speak("Shutting down. Goodbye.")
        return False
    else:
        speak("Command received. Connect an LLM API to answer open questions.")
    return True


def main() -> None:
    speak("Kalos core initialized.")
    while True:
        query = listen()
        if "kalos" in query:
            if not handle_command(query):
                break


if __name__ == "__main__":
    main()
