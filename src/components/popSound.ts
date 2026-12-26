/* Short sounds: the pop for each letter landing and the tap for each drawing bumped. Browsers stay silent until the visitor has clicked or pressed
   a key, so nothing is heard before then. */

export function createPop(src: string) {
  const context = new AudioContext();
  let sound: AudioBuffer | undefined;
  let onset = 0;

  fetch(src)
    .then((response) => response.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((decoded) => {
      sound = decoded;
      // Skip the silence at the head of the file, so the pop lands with the letter.
      const first = decoded.getChannelData(0).findIndex((v) => Math.abs(v) > 0.02);
      onset = Math.max(0, first) / decoded.sampleRate;
    })
    .catch(() => {});

  const unlock = () => context.resume();
  window.addEventListener("pointerdown", unlock);
  window.addEventListener("keydown", unlock);
  window.addEventListener("touchend", unlock); // iPhones count a lifted finger, not a swipe's start

  return {
    unlock,
    audible: () => context.state === "running",
    // Each letter a little higher than the one before.
    play(i: number, loudness = 0.55) {
      if (!sound || context.state !== "running") return;
      const source = context.createBufferSource();
      const volume = context.createGain();
      source.buffer = sound;
      source.playbackRate.value = 1 + i * 0.06;
      volume.gain.value = loudness;
      source.connect(volume).connect(context.destination);
      source.start(0, onset);
    },
    close() {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchend", unlock);
      context.close();
    },
  };
}
