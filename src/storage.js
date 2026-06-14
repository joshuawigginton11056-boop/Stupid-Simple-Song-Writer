const KEY = 'sssw_song';

export function saveSong(notes, bpm) {
  localStorage.setItem(KEY, JSON.stringify({ notes, bpm }));
}

export function loadSong() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function exportSong(notes, bpm) {
  const blob = new Blob([JSON.stringify({ notes, bpm }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'my-song.json';
  a.click();
  URL.revokeObjectURL(url);
}

export function importSong(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data);
      } catch {
        reject(new Error('Invalid file'));
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}
