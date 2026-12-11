# Portfolio background video playback

Tested the Vite production build against the production build from commit `082f246` on 10 December 2026.

## What caused the delay

The opaque cinematic greeting covers the hero. Under it, the hero and the map previously started two MP4 transfers within 1 ms of each other. Both used automatic preloading. Their CSS supplied a dark base color, and neither had a frame from the artwork to show during buffering.

The map reused one element but assigned it a different source at Education, Projects and Contact. Returning to About restarted the map clip. In one desktop trace the playhead went from 1.944 s to 0.161 s across the trip. With a persistent element per scene it resumed from 0.833 s at 0.884 s. Selecting destinations, scrolling, resizing and pausing no longer require reassigning that element's source.

## Mobile results

Medians of three Chrome runs on Windows, at 390 × 844 with device scale factor 2, 10 Mbit/s download, 2.4 Mbit/s upload and 60 ms simulated latency. Both production builds used the same local HTTP range server. The server applied the Vercel cache policy for each URL path. Each run started with a new browser context. Repeat visits used a new tab in the same context with the browser cache enabled.

| Measurement | Before | After |
| --- | ---: | ---: |
| Cold hero artwork / moving frame | 1,568 / 1,568 ms | 1,507 / 1,507 ms |
| Repeat hero artwork / moving frame | 1,037 / 1,037 ms | 1,072 / 1,072 ms |
| Cold map artwork / moving frame after opening the map | 6 / 6 ms | 8 / 594 ms |
| Repeat map artwork / moving frame after opening the map | 6 / 6 ms | 5 / 39 ms |
| Direct entry to `/#map`, artwork / moving frame, warm cache | 1,070 / 1,070 ms | 1,052 / 1,052 ms |
| Cold visit, media transferred | 2.37 MB | 3.18 MB |
| Repeat visit, media transferred | 2.17 MB | 0.45 MB |
| Direct map visit, media transferred | 2.82 MB | 1.33 MB |

The flow skipped the intro, opened the map, visited About, selected Education and returned to About. Transfer totals count MP4 and poster data observed by Chrome through 500 ms after returning. These are short, interaction-paced visits. The cold flow transferred more bytes with posters and the smaller streams. On repeat visits the hero and posters came from browser cache, and partially buffered island videos still needed some network data.

Hero and direct-entry times start at navigation and include the greeting exit. The map-button times start at the click. Artwork is the first sampled animation frame after the intro is gone with a decoded poster or presented video visible. Motion is the first such sample with a presented video frame. The previous implementation had already started playing the map beneath the hero.

## Media inspection

Sizes are decimal MB. The original masters are in `media-masters/`. Desktop outputs preserve all five original video streams. The compact H.264 encodes are 1600 × 900 and use the original playback speed. All shipped MP4s have the index before the media data and carry video only.

| Scene | Original picture and rate | Original audio | Original index | Master / desktop / compact MB | Poster KB |
| --- | --- | --- | --- | ---: | ---: |
| Hero | H.264, 2048 × 1152, 30 fps | None | Front | 11.54 / 11.54 / 1.78 | 95 |
| Map, About, Skills, Social | H.264, 3840 × 2160, 30 fps | None | Front | 46.81 / 46.81 / 22.01 | 141 |
| Education | HEVC, 4096 × 2304, about 60 fps | None | End | 29.95 / 29.95 / 7.67 | 144 |
| Projects | HEVC, 4096 × 2304, about 60 fps | None | End | 39.33 / 39.33 / 12.11 | 171 |
| Contact | H.264, 1920 × 1080, 30 fps | AAC stereo | End | 21.40 / 21.15 / 4.71 | 109 |

The mobile rendition reduced full-file size by 53–85% across the five videos. Comparing the first source and mobile frames at a 780 × 1688 center crop gave 35.8–45.4 dB PSNR. The first-frame WebPs use the same crop and overlay as the video. Visual inspection included dark hair, the water highlights, the sunset gradient and first/last frames. Desktop uses the compact H.264 alternative when native HEVC playback is unavailable.

## Request and frame trace

One unthrottled 1920 × 1080 journey through all five backgrounds. Times are in milliseconds relative to navigation, rounded. Request start uses Chrome's network trace and frame presentation uses its video-frame callback. The intro can still cover an already-presented frame.

| Clip | Before request / frame | After request / frame |
| --- | ---: | ---: |
| Hero | 391 / 1,149 | 326 / 379 |
| Map | 390 / 1,149 | 1,238 / 1,295 |
| Education | 2,873 / 2,964 | 2,519 / 2,560 |
| Projects | 3,176 / 3,314 | 2,772 / 2,827 |
| Contact | 3,513 / 3,813 | 3,108 / 3,193 |

The original Education, Projects and Contact clips requested the tail before returning to earlier offsets. Those 206 responses fetched different byte ranges. After remuxing, the desktop trace showed one request start for each of those three clips. The map's later request began at byte 3,145,728 during the initial visit. Returning to About resumed the existing player.

## Implementation and verification

- `index.html` exposes the hero poster to the preload scanner at low priority while the greeting is on screen.
- `src/App.tsx`, `src/components/Voyage.tsx` and `src/components/SeaSurface.tsx` select scenes, preserve their players and use the existing pause control. `src/components/SceneVideo.tsx` selects one rendition, waits for the first frame, and pauses hidden or inactive scenes. `src/voyage.css` places posters and videos in the same bounds.
- `src/data/mediaPreferences.ts` handles reduced motion and supported Data Saver preferences. `src/data/scene-media.json` lists the content-hashed assets in `public/assets/media/`.
- Tested intro skip, island navigation, direct map entry, reverse navigation, blocked autoplay, explicit playback with reduced motion or Data Saver, and the fallback with the video-frame callback disabled. Chrome requested zero MP4s before opt-in in both preference tests. Direct map entry on mobile selected one compact map stream. A manual pause survived an island change and a simulated tab visibility change.
- The production build, TypeScript compilation and lint passed. The repository has no separate automated test script.
- All five desktop videos crossed their loop boundary at normal playback speed. Their posters and video elements matched in position, size, object fit and object position. Resizing from desktop to phone preserved the Contact source and playhead. With every MP4 request blocked, the mobile Projects poster appeared and all four project action links remained in the document.

## Deployment verification

The existing Vercel rule for `/assets/` already sends `Cache-Control: public, max-age=31536000, immutable`. A live fingerprinted JavaScript response confirmed that policy. A 64-byte GET against the old live map video returned `206`, `video/mp4`, `Content-Range: bytes 0-63/46811548` and a Vercel CDN hit. Its mutable URL had `max-age=0, must-revalidate`. Browser cache reuse was measured separately in the repeat visits above.

The local production preview returned the correct MIME type, a matching 64-byte body and a valid 206 Content-Range for all ten optimized videos and five posters. All 15 filenames matched the first 12 hex digits of their file's SHA-256 digest.

On 11 December 2026, the live production domain serving commit `b25c3f6` returned 206, the requested 64-byte range, the expected MIME type and one-year immutable caching for all 15 assets. At a 390 × 844 emulated phone viewport, direct entry to `/#map` opened About 10 px below the 211 px map. The document width matched the viewport, and selecting Projects opened its section. Physical iOS and Android playback, hardware decoding and real cellular conditions remain unverified.
