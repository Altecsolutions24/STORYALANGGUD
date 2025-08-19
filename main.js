let filipinoVoice = null;

function loadVoices() {
  const voices = speechSynthesis.getVoices();
  
  // Try to find Filipino / Tagalog voices
  filipinoVoice = voices.find(v =>
    v.lang.toLowerCase().includes("fil") || 
    v.lang.toLowerCase().includes("tl") || 
    v.name.toLowerCase().includes("filipino") || 
    v.name.toLowerCase().includes("tagalog")
  );

  // If not found, still set language to Filipino
  if (!filipinoVoice) {
    filipinoVoice = voices[0]; // fallback to first available
  }
}

window.speechSynthesis.onvoiceschanged = loadVoices;

function speakText() {
  const msg = new SpeechSynthesisUtterance(text.innerText);
  msg.lang = "fil-PH";   // Force Filipino language
  if (filipinoVoice) msg.voice = filipinoVoice;
  msg.rate = 1;
  window.speechSynthesis.speak(msg);
}
