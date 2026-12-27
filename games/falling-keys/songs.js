// Traditional, public-domain songs. Easiest first, six to a page.
// notes: "pitch:length" in units, "-" is a rest.
// every: a left-hand chord is given for every so many units (default 2).
// unit: seconds for one unit before the turtle or rabbit speed in game.js.
const SONGS = [
  { id: 'rain', name: 'Rain, Rain', pic: '☔', unit: .68,
    notes: 'G4:2 E4:2 G4 G4 E4:2 G4 G4 E4 A4 G4 G4 E4:2 G4 G4 E4 A4 G4 G4 E4:2 G4:2 E4:2 G4 G4 E4:2',
    chords: 'C C C C C C C C C C C C C C C C' },
  { id: 'buns', name: 'Hot Cross Buns', pic: '🍞', unit: .62,
    notes: 'E4:2 D4:2 C4:4 E4:2 D4:2 C4:4 C4 C4 C4 C4 D4 D4 D4 D4 E4:2 D4:2 C4:4',
    chords: 'C G C C C G C C C C G G C G C C' },
  { id: 'moon', name: 'Au Clair de la Lune', pic: '🌙', unit: .7,
    notes: 'C4 C4 C4 D4 E4:2 D4:2 C4 E4 D4 D4 C4:4 C4 C4 C4 D4 E4:2 D4:2 C4 E4 D4 D4 C4:4',
    chords: 'C C C G C G C C C C C G C G C C' },
  { id: 'mary', name: 'Mary’s Little Lamb', pic: '🐑', unit: .8,
    notes: 'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4',
    chords: 'C C C C G G C C C C C C G G C C' },
  { id: 'mice', name: 'Three Blind Mice', pic: '🐭', unit: .42, every: 3,
    notes: 'E4:3 D4:3 C4:6 E4:3 D4:3 C4:6 G4:3 F4:2 F4 E4:6 G4:3 F4:2 F4 E4:6 E4:3 D4:3 C4:6',
    chords: 'C G C C C G C C C G C C C G C C C G C C' },
  { id: 'bee', name: 'Buzz, Buzz, Buzz', pic: '🐝', unit: .66,
    notes: 'G4:2 F4:2 E4:4 D4 E4 F4 D4 C4:4 E4 F4 G4 E4 D4 E4 F4 D4 E4 F4 G4 E4 D4 E4 F4 D4 G4:2 F4:2 E4:4 D4 E4 F4 D4 C4:4',
    chords: 'C G C C G G C C C C G G C C G G C G C C G G C C' },

  { id: 'farm', name: 'Old MacDonald', pic: '🐮', unit: .8,
    notes: 'F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:3 C4 F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:4',
    chords: 'F F Bb F F C F F F F Bb F F C F F' },
  { id: 'jingle', name: 'Jingle Bells', pic: '🔔', unit: .64,
    notes: 'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4 D4 E4:4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4:2 G4:2 E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4 D4 E4:4 F4 F4 F4 F4 F4 E4 E4 E4 G4 G4 F4 D4 C4:4',
    chords: 'C C C C C C C C F F C C G G G G C C C C C C C C F F C C G G C C' },
  { id: 'lightly', name: 'Lightly Row', pic: '🛶', unit: .66,
    notes: 'G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4',
    chords: 'C C G G C C C C C C G G C C C C G G G G C C C C C C G G C C C C' },
  { id: 'rhody', name: 'Aunt Rhody', pic: '🦢', unit: .66,
    notes: 'E4:2 E4 D4 C4:2 C4:2 D4:2 D4:2 F4 E4 D4 C4 G4:2 G4 F4 E4:2 E4:2 D4 C4 D4 E4 C4:4',
    chords: 'C C C C G G G G C C C C G G C C' },
  { id: 'joy', name: 'Ode to Joy', pic: '😊', unit: .7,
    notes: 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4 C4 C4:2',
    chords: 'C C C G C G C G C C C G C G G C' },
  { id: 'saints', name: 'When the Saints', pic: '🎺', unit: .58, every: 4,
    notes: '-:1 C4 E4 F4 G4:5 C4 E4 F4 G4:5 C4 E4 F4 G4:2 E4:2 C4:2 E4:2 D4:5 E4 E4 D4 C4:3 C4 E4:2 G4 G4 F4:6 E4 F4 G4:2 E4:2 C4:2 D4:2 C4:4',
    chords: 'C C C C C C C G G C C F F C G C' },

  { id: 'star', name: 'Twinkle Twinkle', pic: '🌟', unit: .8,
    notes: 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2',
    chords: 'C C F C F C G C C F C G C F C G C C F C F C G C' },
  { id: 'bridge', name: 'London Bridge', pic: '🌉', unit: .8,
    notes: 'G4 A4 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4 A4 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3',
    chords: 'C C C C G G C C C C C C G G C C' },
  { id: 'ducks', name: 'All My Ducklings', pic: '🦆', unit: .66,
    notes: 'C4 D4 E4 F4 G4:2 G4:2 A4 A4 A4 A4 G4:4 A4 A4 A4 A4 G4:4 F4 F4 F4 F4 E4:2 E4:2 D4 D4 D4 D4 C4:4',
    chords: 'C C C C F F C C F F C C G G C C G G C C' },
  { id: 'baa', name: 'Baa, Baa, Black Sheep', pic: '🐏', unit: .44, every: 4,
    notes: 'C4:2 C4:2 G4:2 G4:2 A4 A4 A4 A4 G4:4 F4:2 F4:2 E4:2 E4:2 D4:2 D4:2 C4:4 G4:2 G4 G4 F4:2 F4:2 E4:2 E4 E4 D4:4 G4:2 G4 G4 F4:2 F4:2 E4:2 E4 E4 D4:4 C4:2 C4:2 G4:2 G4:2 A4 A4 A4 A4 G4:4 F4:2 F4:2 E4:2 E4:2 D4:2 D4:2 C4:4',
    chords: 'C C F C F C G C C F C G C F C G C C F C F C G C' },
  { id: 'frere', name: 'Frère Jacques', pic: '⏰', unit: .48, every: 4,
    notes: 'C4:2 D4:2 E4:2 C4:2 C4:2 D4:2 E4:2 C4:2 E4:2 F4:2 G4:4 E4:2 F4:2 G4:4 G4 A4 G4 F4 E4:2 C4:2 G4 A4 G4 F4 E4:2 C4:2 C4:2 G4:2 C4:4 C4:2 G4:2 C4:4',
    chords: 'C C C C C C C C C C C C C C C C' },
  { id: 'nick', name: 'Jolly Old St Nicholas', pic: '🎅', unit: .66,
    notes: 'A4 A4 A4 A4 G4 G4 G4:2 F4 F4 F4 F4 A4:4 D4 D4 D4 D4 C4 C4 F4:2 G4 F4 G4 A4 G4:4 A4 A4 A4 A4 G4 G4 G4:2 F4 F4 F4 F4 A4:4 D4 D4 D4 D4 C4 C4 F4:2 G4 F4 G4 A4 F4:4',
    chords: 'F F C C Dm Dm F F Bb Bb F F C C C C F F C C Dm Dm F F Bb Bb F F C C F F' },

  { id: 'oldman', name: 'This Old Man', pic: '👴', unit: .46, every: 4,
    notes: 'G4:2 E4:2 G4:4 G4:2 E4:2 G4:4 A4:2 G4:2 F4:2 E4:2 D4:2 E4:2 F4:2 E4 F4 G4:2 C4:2 C4 C4 C4:2 C4 D4 E4 F4 G4:4 G4:2 D4:2 D4:2 F4:2 E4:2 D4:2 C4:4',
    chords: 'C C C C F F G G C C C C G G C C' },
  { id: 'lou', name: 'Skip to My Lou', pic: '🕺', unit: .44, every: 4,
    notes: 'E4:4 C4:4 E4:2 E4 E4 G4:4 D4:4 B3:4 D4:2 D4 D4 F4:4 E4:4 C4:4 E4:2 E4 E4 G4:4 D4:2 E4 F4 E4:2 D4:2 C4:4 C4:4',
    chords: 'C C C C G G G G C C C C G C C C' },
  { id: 'spider', name: 'Itsy Bitsy Spider', pic: '🕷️', unit: .44, every: 3,
    notes: '-:5 G3 C4:2 C4 C4:2 D4 E4:3 E4:2 E4 D4:2 C4 D4:2 E4 C4:6 E4:3 E4:2 F4 G4:5 G4 F4:2 E4 F4:2 G4 E4:6 C4:3 C4:2 D4 E4:5 E4 D4:2 C4 D4:2 E4 C4:5 G3 C4:2 C4 C4:2 D4 E4:3 E4:2 E4 D4:2 C4 D4:2 E4 C4:6',
    chords: 'C C C C C C G G C C C C C C G G C C C C C C G G C C C C C C G G C C' },
  { id: 'boat', name: 'Row Your Boat', pic: '🚣', unit: .46, every: 3,
    notes: 'C4:3 C4:3 C4:2 D4 E4:3 E4:2 D4 E4:2 F4 G4:6 C5 C5 C5 G4 G4 G4 E4 E4 E4 C4 C4 C4 G4:2 F4 E4:2 D4 C4:6',
    chords: 'C C C C C C C C C C C C G C C C' },
  { id: 'dell', name: 'Farmer in the Dell', pic: '🚜', unit: .44, every: 3,
    notes: '-:5 G3 C4:2 C4 C4:2 C4 C4:5 D4 E4:2 E4 E4:2 E4 E4:6 G4:3 G4:2 A4 G4:2 E4 C4:2 D4 E4:2 E4 D4:2 D4 C4:6',
    chords: 'C C C C C C C C C C C C C C C G C C' },
  { id: 'bear', name: 'The Bear Went Over', pic: '🐻', unit: .46, every: 3,
    notes: '-:5 C4 E4:2 E4 E4 D4 E4 F4:3 E4:2 E4 D4:2 D4 D4 C4 D4 E4:3 C4:2 C4 E4:2 E4 E4 D4 E4 F4:3 A4:2 A4 G4:2 G4 F4:2 D4 C4:6',
    chords: 'C C C C F C G G C C C C F F C G C C' },
];

const SEMITONE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (p) => SEMITONE[p[0]] + 12 * (Number(p.slice(1)) + 1);

for (const s of SONGS) {
  let at = 0;
  const every = s.every || 2;
  // The upper notes of a chord follow its low note by this many units.
  s.after = every === 4 ? 2 : 1;
  s.chords = s.chords.split(' ');
  s.notes = s.notes.split(' ').flatMap((n) => {
    const [pitch, len = 1] = n.split(':'), when = at;
    at += Number(len);
    if (pitch === '-') return [];
    return [{ midi: midi(pitch), at: when, chord: when % every === 0 ? s.chords[when / every] : null }];
  });
  s.length = at;
  // Only the keys the song needs, low to high.
  s.keys = [...new Set(s.notes.map((n) => n.midi))].sort((a, b) => a - b);
  for (const n of s.notes) n.lane = s.keys.indexOf(n.midi);
}
