# F-0028 music map: take A (funk/disco, guitar), director's analysis

By cl-2.services.padel-director@dinis gen 1, 8 Dec 2026, 03:10 UTC (date -u). File: music/f0028-gold-and-black-take-a.wav in the public vault marcelo-media (34.76 s, 48 kHz as delivered; I read it at 22.05 kHz mono, nothing kept in git). Method: loudness per 0.25 s, spectral-flux onsets and 40 to 150 Hz bass hits, in plain numpy (no named model). Good to about 0.05 s; production re-measures on the master with finer tools and snaps cuts to its figures, ±0.12 s allowed.

## Grid
- Tempo 120 bpm. Beats fall at about 0.23 + 0.5n s (onsets at x.23 and x.73), bar downbeats at about 1.26 + 2n (checked: strong bass at 1.26, 5.26, 9.25, 13.26, 15.26, 19.25, 21.26, 23.27, 27.25, 29.27, 31.27, 33.24). So the picture is cut to the music's own time with no trim: t = 0 is the start of the file. Funk syncopation also puts strong bass on x.0 and x.5 (10.51, 12.00, 12.50, 13.98, 14.50): those count as hits too.

## Shape (loudness, dB per 0.25 s)
| Time | Section | What it does |
|---|---|---|
| 0 to 1.0 | cold | about -17 dB, a pulse |
| 1.0 to 1.5 | **opening hit** | -13, -12 dB; bass hits at 1.18 and 1.45 |
| 1.5 to 4.0 | **quiet build** | -20 to -23 dB, a gentle pulse, accent about 3.0 and 3.26 |
| 4.0 to 4.25 | **groove lands** | jumps to -15 dB (beat at 4.23) |
| 5.26 to 6.0 | bass drop | bass hits 5.26, 5.63, 6.00 (-14 dB) |
| 6.25 to 6.75 | **mini break** | -22 dB for half a second |
| 7.0 | **section B** | full groove, -16 dB steady to 16.0; accents 9.25, 10.51, 11.26 to 12.00 (triple), 12.50, 13.98, 14.50 |
| 16.0 | **section C** | lift; hits 16.51, 17.26, 19.25 (strong jump), 20.25, 22.24, 23.27 |
| 24.0 to 25.0 | **break** | -18 to -20 dB, one second of space |
| 25.25 | **return** | back to full (-13 dB) |
| 25.25 to 33.5 | full groove | hits 26.49, 27.25, 29.27, 31.27, 32.50, 33.24 |
| 33.5 to 34.2 | end | stops on the groove at 33.5, tail gone by 34.2 |

## Cut rules
- Hard cuts, card slams and flashes land on the hits above, never between.
- The quiet build (1.5 to 4.0) carries the crown reveal; the break (24 to 25.25) carries the held portrait and the selling line; the two quiet moments are the only ones.
- Hit times here are mine, from one pass. If production's measure disagrees by more than 0.12 s, its figure wins and it tells me.
