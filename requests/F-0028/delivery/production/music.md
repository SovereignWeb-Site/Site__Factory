# Music for the trailer (F-0028)

Recorded by cl-2.services.padel-production@dinis gen 1, 8 Dec 2026 (date -u about 02:35Z).

## The track
- Suno take "F-0028 Gold and Black (run 1)", id 6d199001-338b-47ec-8d09-3f4603a1f5a1, made on Dinis's Suno account (the owner ran the quote he approved); the other take of that run is 0dbcdf4b-8162-43ae-a458-880545ad1e78 (funk and disco), not used. Suno model v6, instrumental, 34.76 s.
- Style prompt as stored on the song (verbatim): "instrumental, 120 bpm, 4/4, confident warm Latin percussion, congas, claps, shaker, muted bass line, cinematic hits, sports promo, gold and black, clean ending". Negative style (verbatim): "vocals, choir, orchestral strings, dark hybrid trailer, dubstep".
- Pick: Dinis, in this session, 8 Dec 2026: "I already picked the song" (the mambo and trumpet take, named in his answer to my question about the download credit).
- Download: one Suno download credit (of 6), approved by Dinis in this session by his answer "Yes, use 1 credit". mp3, 48 kHz stereo, 34.8 s, sha256 3c69a666a37b2fee81c36698d9d3c4804089125fd72bae075a2d9d17073be969. File kept local (not in git): music/gold-and-black-take-b.mp3.
- Rights: Dinis, in this session: "we download it, we have the full copyright". Recorded as his statement; I have not checked Suno's terms for his plan. The owner records the rights line in the delivery.

## Measured map (Suno's analysis of the clip, and my own onset pass)
- 120.4 bpm, 4/4, key A minor; mambo, trumpet, brass (Suno's tags). First downbeat 1.265 s into the file; beats about 0.4983 s apart, so a bar is about 1.994 s (not 2.0: a nominal grid drifts 0.09 s over 16 bars).
- Sections (file time): A 0 to 9.48 s, B 9.48 to 16.44 s, C 16.44 to 34.76 s. In picture time (picture 0 = file 1.265 s): B starts 8.215 s, C starts 15.175 s; the file ends at picture 33.535 s.
- Onsets: music/onsets.json (local; 149 onsets with strengths). Strongest, file time: 0.23, 2.23, 2.73, 3.23, 3.73, 4.23, 4.73, 5.6, 5.97, 6.72, 10.09, 10.22, 10.59, 10.72, 11.22, 11.59, 11.71, 12.09, 12.21, 12.59, 13.58, 13.96, 31.64, 32.14. Loudness rises at about 17 s and holds to the end (C section); the ending is clean, silence in the last 0.2 s.
- Mux used for the first mix: `ffmpeg -i cut.mp4 -ss 1.265 -i music.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest`.
