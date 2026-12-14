let cachedVoices = [];

const getVoices = () =>
  new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();

    if (voices.length) {
      cachedVoices = voices;
      resolve(voices);
      return;
    }

    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices();
      resolve(cachedVoices);
    };
  });

export const speakQuestion = async (text, onEnd) => {
  if (!("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }

  const voices = cachedVoices.length
    ? cachedVoices
    : await getVoices();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.voice =
    voices.find(v => v.name.includes("Samantha")) ||
    voices.find(v => v.name.includes("Google")) ||
    voices.find(v => v.lang.startsWith("en")) ||
    voices[0];

  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  utterance.onstart = () => {
    console.log("🎤 Speech started");
  };

  utterance.onend = () => {
    console.log("✅ Speech ended");
    onEnd?.();
  };

  utterance.onerror = (e) => {
    console.error("Speech error", e);
    onEnd?.();
  };

  // Wait a tiny bit before speaking
  setTimeout(() => {
    window.speechSynthesis.speak(utterance);
  }, 100);
};

export const cancelSpeech = () => {
  window.speechSynthesis.cancel();
};