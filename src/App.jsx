import { useState, useEffect, useCallback, useRef } from 'react';
import VirtualPiano from './components/VirtualPiano.jsx';
import PianoRoll from './components/PianoRoll.jsx';
import Toolbar from './components/Toolbar.jsx';
import { KEY_NOTE_MAP } from './notes.js';
import { playNote, playSong, stopSong, isPlaying } from './audio.js';
import { saveSong, loadSong, exportSong, importSong } from './storage.js';
import './App.css';

const DEFAULT_BPM = 100;
const NOTE_DURATION = 4;

export default function App() {
  const [notes, setNotes] = useState([]);
  const [bpm, setBpm] = useState(DEFAULT_BPM);
  const [playing, setPlaying] = useState(false);
  const [activeKeys, setActiveKeys] = useState(new Set());
  const [recordMode, setRecordMode] = useState(true);
  const beatCursorRef = useRef(0);
  const playCheckRef = useRef(null);

  useEffect(() => {
    const saved = loadSong();
    if (saved) {
      setNotes(saved.notes || []);
      setBpm(saved.bpm || DEFAULT_BPM);
    }
  }, []);

  useEffect(() => {
    saveSong(notes, bpm);
  }, [notes, bpm]);

  const getNextBeat = useCallback((currentNotes) => {
    if (currentNotes.length === 0) return 0;
    return Math.max(...currentNotes.map(n => n.beat + 1));
  }, []);

  const handleKeyPress = useCallback((note) => {
    playNote(note, '4n');
    setActiveKeys(prev => new Set([...prev, note]));
    setTimeout(() => setActiveKeys(prev => {
      const s = new Set(prev);
      s.delete(note);
      return s;
    }), 200);

    if (recordMode) {
      const beat = beatCursorRef.current;
      const id = `${Date.now()}-${Math.random()}`;
      setNotes(prev => {
        const updated = [...prev, { id, note, beat, duration: NOTE_DURATION }];
        beatCursorRef.current = beat + 1;
        return updated;
      });
    }
  }, [recordMode]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.repeat || e.target.tagName === 'INPUT') return;
      const note = KEY_NOTE_MAP[e.key.toLowerCase()];
      if (note) handleKeyPress(note);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyPress]);

  async function handlePlay() {
    if (notes.length === 0) return;
    setPlaying(true);
    const songNotes = notes.map(n => ({
      note: n.note,
      beat: n.beat / 16,
      duration: n.duration,
    }));
    await playSong(songNotes, bpm);
    playCheckRef.current = setInterval(() => {
      if (!isPlaying()) {
        setPlaying(false);
        clearInterval(playCheckRef.current);
      }
    }, 300);
  }

  function handleStop() {
    stopSong();
    setPlaying(false);
    clearInterval(playCheckRef.current);
  }

  function handleClear() {
    if (notes.length === 0) return;
    if (window.confirm('Clear all notes?')) {
      setNotes([]);
      beatCursorRef.current = 0;
    }
  }

  async function handleImport(file) {
    try {
      const data = await importSong(file);
      setNotes(data.notes || []);
      setBpm(data.bpm || DEFAULT_BPM);
      beatCursorRef.current = getNextBeat(data.notes || []);
    } catch {
      alert('Could not read file.');
    }
  }

  const nextBeat = getNextBeat(notes);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Stupid Simple Song Writer</h1>
        <p className="subtitle">Press keys to play — notes land on the timeline. Drag to rearrange.</p>
      </header>

      <main className="app-main">
        <Toolbar
          bpm={bpm}
          onBpmChange={setBpm}
          playing={playing}
          onPlay={handlePlay}
          onStop={handleStop}
          onClear={handleClear}
          onExport={() => exportSong(notes, bpm)}
          onImport={handleImport}
        />

        <section className="piano-section">
          <div className="section-header">
            <span className="section-title">Keyboard</span>
            <label className="record-toggle">
              <input
                type="checkbox"
                checked={recordMode}
                onChange={e => {
                  setRecordMode(e.target.checked);
                  if (e.target.checked) beatCursorRef.current = nextBeat;
                }}
              />
              Record to timeline
            </label>
          </div>
          <div className="piano-scroll-wrapper">
            <VirtualPiano activeKeys={activeKeys} onKeyPress={handleKeyPress} />
          </div>
        </section>

        <section className="roll-section">
          <div className="section-header">
            <span className="section-title">Timeline</span>
            <span className="section-hint">Click empty space to add · Drag to move · Hover + × to delete</span>
          </div>
          <PianoRoll notes={notes} onChange={setNotes} beatCount={Math.max(32, nextBeat + 8)} />
        </section>
      </main>
    </div>
  );
}
