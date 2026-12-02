// Tiny sound effects made with the Web Audio API (no audio files needed)
let ctx;

export function playSound(type) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = {
      correct: [660, 880],
      wrong: [220, 160],
      click: [500],
      finish: [523, 659, 784],
    }[type] || [500];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.12;
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.15, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.16);
    });
  } catch (e) {
    /* sound is optional, ignore errors */
  }
}
