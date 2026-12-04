export function speakItalian(text: string, rate = 0.9): void {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'it-IT';
    utter.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const itVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('it') && v.localService) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('it'));
    if (itVoice) utter.voice = itVoice;

    window.speechSynthesis.speak(utter);
  } catch {
    // Ignorar silenciosamente si el navegador bloquea autoplay
  }
}