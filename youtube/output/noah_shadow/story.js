// Timeline: the single source of truth (picture, lamps, foley and music cues). 96 BPM: 1 beat = 0.625 s.
export const BEAT = .625;
export const DUR = 61.4;
export const T = {
  clap: .15, lamp0: .45, noahIn: 1.0, heaven: 2.2, pose: 2.8,
  titleIn: 3.0, titleSet: 3.8, titleOut: 7.4,
  parts: [6.25, 7.5, 8.75, 10.0, 11.25], hammer0: 5.95, hammer1: 12.5,
  parade0: 14.0, pairs: [14.2, 15.45, 16.7, 17.95], birds: 18.9, beckon: 21.2, noahUp: 21.6, noahGone: 22.2,
  rampOff: 22.25, doorShut: 22.5, clouds: [23.0, 23.4, 23.8], heavenOff: 23.3, snuff: [23.6, 24.6],
  flash: [26.0, 28.9, 31.3, 32.6], rain0: 26.0, rain1: 33.5, rise: [26.4, 27.9, 29.4, 30.9], crash: 29.4, whip: 31.3,
  stop: 33.5, flute: 36.2, creak: 38.4,
  shutter: 40.5, doveOut: 40.8, doveAway: 42.4, doveBack: 43.3, doveHome: 44.4, relight1: 44.5, cloudsOff: 41.0,
  birdsCall: 46.5, fall: [47.0, 47.7, 48.4, 49.1], relight2: 49.0, doorOff: 50.15, rampOn: 50.25, noahOut: 50.5, out: [50.9, 51.4, 51.9, 52.4], birdsOut: 50.7, relight3: 51.5,
  hush: 52.0, rainbow: 52.5, glory: [52.5, 52.8, 53.1], lookUp: 53.6, arms: 56.0,
  pull0: 57.0, endIn: 57.6, endSet: 58.6, clap2: 60.6, dark: 60.65
};
export const SHOTS = [
  [0, 5.5, 'open'], [5.5, 14, 'build'], [14, 22, 'parade'], [22, 26, 'door'], [26, 34, 'storm'],
  [34, 40, 'calm'], [40, 47, 'dove'], [47, 52, 'recede'], [52, 57, 'rainbow'], [57, 61.4, 'house']
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
