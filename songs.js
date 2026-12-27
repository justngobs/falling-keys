// Traditional, public-domain children's songs.
// notes: "pitch:length" in units. chords: one for every 2 units.
// unit: seconds for one unit before the turtle or rabbit speed in game.js.
const SONGS = [
  { id: 'rain', name: 'Rain, Rain', pic: '☔', unit: .68,
    notes: 'G4:2 E4:2 G4 G4 E4:2 G4 G4 E4 A4 G4 G4 E4:2 G4 G4 E4 A4 G4 G4 E4:2 G4:2 E4:2 G4 G4 E4:2',
    chords: 'C C C C C C C C C C C C C C C C' },
  { id: 'buns', name: 'Hot Cross Buns', pic: '🍞', unit: .62,
    notes: 'E4:2 D4:2 C4:4 E4:2 D4:2 C4:4 C4 C4 C4 C4 D4 D4 D4 D4 E4:2 D4:2 C4:4',
    chords: 'C G C C C G C C C C G G C G C C' },
  { id: 'mary', name: 'Mary’s Little Lamb', pic: '🐑', unit: .8,
    notes: 'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4',
    chords: 'C C C C G G C C C C C C G G C C' },
  { id: 'farm', name: 'Old MacDonald', pic: '🐮', unit: .8,
    notes: 'F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:3 C4 F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:4',
    chords: 'F F Bb F F C F F F F Bb F F C F F' },
  { id: 'star', name: 'Twinkle Twinkle', pic: '🌟', unit: .8,
    notes: 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2',
    chords: 'C C F C F C G C C F C G C F C G C C F C F C G C' },
  { id: 'bridge', name: 'London Bridge', pic: '🌉', unit: .8,
    notes: 'G4 A4 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4 A4 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3',
    chords: 'C C C C G G C C C C C C G G C C' },
];

const SEMITONE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (p) => SEMITONE[p[0]] + 12 * (Number(p.slice(1)) + 1);

for (const s of SONGS) {
  let at = 0;
  s.chords = s.chords.split(' ');
  s.notes = s.notes.split(' ').map((n) => {
    const [pitch, len = 1] = n.split(':');
    const note = { midi: midi(pitch), at, chord: at % 2 === 0 ? s.chords[at / 2] : null };
    at += Number(len);
    return note;
  });
  s.length = at;
  // Only the keys the song needs, low to high.
  s.keys = [...new Set(s.notes.map((n) => n.midi))].sort((a, b) => a - b);
  for (const n of s.notes) n.lane = s.keys.indexOf(n.midi);
}
