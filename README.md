# Chess Openings

Android app to learn chess openings and gambits, step by step — in English and Italian.
App Android per imparare aperture e gambetti, passo passo — in italiano e inglese.

- Lessons with explained main lines and variations; move any piece (both sides) to see what happens.
- Drill as White or Black: take back the opponent's move, try alternatives, find the right reply.
- Play from any position against Stockfish, with move-by-move judgement.
- Historic games illustrating each opening.
- Fully offline: no internet permission, no ads, no trackers.

## Build

No Gradle: `android/build.sh` uses the Android SDK build-tools 34 (aapt2, d8, zipalign, apksigner)
and a JDK 17. Paths are set at the top of the script. Output: `android/build/ChessOpenings.apk`.

## License

GPL-3.0-or-later (see `LICENSE`), required by the bundled Stockfish engine.

Third-party components:

| Component | Author | License |
|---|---|---|
| Stockfish 10 (`stockfish.js`), compiled to JS by Niklas Fiekas — https://github.com/niklasf/stockfish.js | T. Romstad, M. Costalba, J. Kiiski, G. Linscott and contributors | GPL-3.0 |
| chess.js 0.10.3 (`chess.min.js`) — https://github.com/jhlywa/chess.js | Jeff Hlywa | BSD-2-Clause |
| "cburnett" piece set (`pieces.css`), via chessground — https://github.com/lichess-org/chessground | Colin M.L. Burnett | CC BY-SA 3.0 |
