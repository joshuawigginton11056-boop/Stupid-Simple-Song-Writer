import * as Tone from 'tone';

let synth = null;

function getSynth() {
  if (!synth) {
    synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.02, decay: 0.1, sustain: 0.5, release: 0.8 },
    }).toDestination();
  }
  return synth;
}

export async function playNote(note, duration = '8n') {
  await Tone.start();
  getSynth().triggerAttackRelease(note, duration);
}

export async function playSong(notes, bpm) {
  await Tone.start();
  Tone.getTransport().stop();
  Tone.getTransport().cancel();
  Tone.getTransport().bpm.value = bpm;

  const s = getSynth();
  notes.forEach(({ note, beat, duration }) => {
    Tone.getTransport().schedule((time) => {
      s.triggerAttackRelease(note, `${duration}n`, time);
    }, `${beat}m`);
  });

  const lastBeat = notes.reduce((max, n) => Math.max(max, n.beat + 1 / n.duration), 0);
  Tone.getTransport().schedule(() => {
    Tone.getTransport().stop();
  }, `${lastBeat}m`);

  Tone.getTransport().start();
}

export function stopSong() {
  Tone.getTransport().stop();
  Tone.getTransport().cancel();
}

export function isPlaying() {
  return Tone.getTransport().state === 'started';
}
