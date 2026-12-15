# Download website handoff

## Release v1.4.8 metadata refresh (2026-12-13)

- Publishes from `main` on GitHub Pages to `download.bingwaflash.co.ke`.
- The verified v48 asset is `11,647,279` bytes (`11.1 MB` / `11.1 MiB` rounded to one decimal), SHA-256 `8c3f8c04c1c988d72170b3e2da2be0af1e189c124a9a35aa599a0d23b984eebe`, certificate SHA-256 `68c97236e1d977620d48c75c8f40b1c66facfbe6cfe5576e61f0385f94bfb4d9`.
- `index.html` appends `?build=8c3f8c04c1c988d7` to both APK installer buttons and displays matching size/checksum. `README.md` documents the exact bytes and hash.
- Run `node --test tests/download-metadata.test.mjs` after touching release metadata.
- Release notes cover Liquid Glass UI & Studio (frosted glass cards, traveling lens tabs, smoky spectrum wave, Classic/Premium tiers), redesigned Statistics screen, faster/more reliable USSD execution (zero post-recording PENDING delay, CLEANUP_PENDING & timeout ping-pong fixes, orphaned inFlightTxId fix), and paginated Client Management & SiteLink reliability.

## Christmas & Winter Ice seasonal theme (2026-12-08)

- Added standalone seasonal Christmas & Winter Ice styling (`christmas-theme.css` + `christmas-theme.js`) to `index.html` (`medium` intensity) and `tutorials/index.html` (`subtle` intensity), preserving all v1.4.7 Build 47 release links, checksums, `noindex` meta tags, and release-first mobile layout.
- Canvas snow, 6-arm ice crystals, and frost sparkles run on `#bf-snow-canvas` (`z-index: 45`, `pointer-events: none`, strictly below `.site-header` at `50` and `.video-modal` at `90`), adapt dynamically to `data-theme` (`dark`/`light`), pause when `document.hidden` is true, and render a calm static frame under `prefers-reduced-motion: reduce`.
- To disable after the holiday season, set `SEASONAL_CHRISTMAS_ENABLED = false` in `christmas-theme.js` (or remove the `christmas-theme.*` references).
- Verification: `node --check christmas-theme.js` passed, `node --test tests/*.test.mjs` passed 5/5 (`download-metadata.test.mjs` + `christmas-theme.test.mjs`), and `git diff --check` passed.

## Release v1.4.7 metadata refresh (2026-12-08)

- Publishes from `main` on GitHub Pages to `download.bingwaflash.co.ke`.
- The verified v47 asset is `11,188,157` bytes (`10.7 MB` / `10.7 MiB` rounded to one decimal), SHA-256 `a211ede01980ed69586078b254e4b27098ffef4f17ac611f1bddfc23b76e75e6`, certificate SHA-256 `68c97236e1d977620d48c75c8f40b1c66facfbe6cfe5576e61f0385f94bfb4d9`.
- `index.html` appends `?build=a211ede01980ed69` to both APK installer buttons and displays matching size/checksum. `README.md` documents the exact bytes and hash.
- Run `node --test tests/download-metadata.test.mjs` after touching release metadata.
- Release notes cover Full Encrypted Account Backup (`.bfb` + `BingwaFlash/` root folders), per-blocker Configurable Hold Recovery (Ask First vs Auto-Queue), Bingwa Sokoni same-day repeat routing & `ANY`/`ALL` SMS verification, Marketer built-in 5–10s SMS pacing cooldown, optional Advanced catalog mapping, offline Automation re-enable, and R8 APK size reduction (~40% smaller).

## Release v1.4.6 metadata refresh (2026-12-06)

- Publishes from `main` on GitHub Pages to `download.bingwaflash.co.ke`.
- The verified v46 asset is `18,480,246` bytes (`17.6 MB` / `17.6 MiB` rounded to one decimal), SHA-256 `493a67b95b849ca424f7773234391902eaf5f1f0dab3addfd42d6ed7feb57417`, certificate SHA-256 `68c97236e1d977620d48c75c8f40b1c66facfbe6cfe5576e61f0385f94bfb4d9`.
- `index.html` appends `?build=493a67b95b849ca4` to both APK installer buttons and displays matching size/checksum. `README.md` documents the exact bytes and hash.
- Run `node --test tests/download-metadata.test.mjs` after touching release metadata.
- Release notes cover Official Offers Catalog & smart updates, restored Commission dashboard & Safaricom weekly SMS tracking, M-PESA Reversals UI refresh, USSD Scheduler & Mapping Failure diagnostics, and EngageBot / SiteLink free-mode badge / token reset recovery fixes.

## Release v1.4.5 metadata refresh (2026-11-29)

- Publishes from `main` on GitHub Pages to `download.bingwaflash.co.ke`.
- The verified v45 asset is `18,381,878` bytes (`17.5 MB` / `17.5 MiB` rounded to one decimal), SHA-256 `51ac00ef742025096f5d1d6169ca01d1d7aaf6ebad71a3e3caea981914c966d8`, certificate SHA-256 `68c97236e1d977620d48c75c8f40b1c66facfbe6cfe5576e61f0385f94bfb4d9`.
- `index.html` appends `?build=51ac00ef74202509` to both APK installer buttons and displays matching size/checksum. `README.md` documents the exact bytes and hash.
- Run `node --test tests/download-metadata.test.mjs` after touching release metadata.
- Release notes cover Offer Mixer & named bundles, native Manage Portal device plans & coalesced checks, redesigned USSD Mapping & direct recovery/Stop drain, expanded Marketer limits & Custom Offer Triggers / Masking Auto Reply / Reversal Settings, and app-wide popup, drawer, and save-bar polish.

## Release v1.4.3 metadata refresh (2026-11-04)

- Publishes from main on GitHub Pages to download.bingwaflash.co.ke.
- The verified v43 asset is `17,791,870` bytes (17.0 MiB rounded to one decimal), SHA-256 `232636d7b9c10b93092e325e2101da8fe29e77eeb0abd5dc1bf26cb3973b7b8f`, certificate SHA-256 `68c97236e1d977620d48c75c8f40b1c66facfbe6cfe5576e61f0385f94bfb4d9`.
- `index.html` appends `?build=232636d7b9c10b93` to every APK link, and shows matching size/checksum. `README.md` documents the exact bytes and hash. Keep Build 43 / v1.4.3 and filename unchanged.
- Run `node --test tests/download-metadata.test.mjs` after touching release metadata; it checks that all installer anchors have the cache key and the displayed hash/size match the recorded release.
- Release notes cover ultra-smooth UI with bubble effects, full Relay-to-Bridge upgrade (Wi-Fi Hotspot AP, Bluetooth, SMS, Online), lightning USSD execution speed (120ms settlement), enhanced Portal integration, modified layouts, and comprehensive intake/recovery bug fixes.

## Release v1.4.2 metadata refresh (2026-10-14)

- Publishes from main on GitHub Pages to download.bingwaflash.co.ke.
- The verified existing v42 asset is `16,643,996` bytes (15.9 MiB rounded to one decimal), SHA-256 `cb486f2a5b2c0a42d0cb198705852b1367063f19b5043284e786a318e013c24d`, certificate SHA-256 `68c97236e1d977620d48c75c8f40b1c66facfbe6cfe5576e61f0385f94bfb4d9`. Keep the APK untouched; only its website metadata changed.
- `index.html` appends `?build=cb486f2a5b2c0a42` to every APK link, and shows matching size/checksum. `README.md` documents the exact bytes and hash. Keep Build 42 / v1.4.2 and filename unchanged.
- Run `node --test tests/download-metadata.test.mjs` after touching release metadata; it checks that all installer anchors have the cache key and the displayed hash/size match the recorded release.
- Release notes cover transaction actions, new-client insights/profile copying, and silent USSD admission/pending handling. Do not promise elimination of carrier errors or claim physical-device acceptance.


## Website logo payload optimization (2026-11-02)

- Preserved the 720x720 transparent PNG at its existing path and encoded a 256-color indexed palette with alpha. Download metadata and page references are unchanged.
- Before/after bytes: `logo.png` 208,654 -> 32,304 (720 x 720).
