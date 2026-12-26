# Chess Openings

Android app to learn chess openings and gambits, step by step — in English and Italian.
App Android per imparare aperture e gambetti, passo passo — in italiano e inglese.

- Lessons with explained main lines and variations; move any piece (both sides) to see what happens.
- Drill as White or Black: take back the opponent's move, try alternatives, find the right reply.
- Play from any position against Stockfish, with move-by-move judgement.
- Review your own games: move both sides or paste a PGN; every move is judged, opening and defence are named and opening slips corrected.
- Historic games illustrating each opening.
- Backup: export and restore all your data as a .json file, manually or automatically in a folder you choose.
- Fully offline: no internet permission, no ads, no trackers.

## Build

Standard Gradle project in `android/` (JDK 17, Android SDK 34):

    cd android && ./gradlew assembleRelease

`android/build.sh` does the same and signs the APK with a local key for side-loading.

## License

GPL-3.0-or-later (see `LICENSE`), required by the bundled Stockfish engine.

Third-party components:

| Component | Author | License |
|---|---|---|
| Stockfish 10 (`stockfish.js`), compiled to JS by Niklas Fiekas — https://github.com/niklasf/stockfish.js | T. Romstad, M. Costalba, J. Kiiski, G. Linscott and contributors | GPL-3.0 |
| chess.js 0.10.3 (`chess.min.js`) — https://github.com/jhlywa/chess.js | Jeff Hlywa | BSD-2-Clause |
| Opening names (`book.js`), generated from https://github.com/lichess-org/chess-openings | lichess.org | CC0-1.0 |
| "cburnett" piece set (`pieces.css`), via chessground — https://github.com/lichess-org/chessground | Colin M.L. Burnett | CC BY-SA 3.0 |
| "merida" piece set (`pieces.css`), via lichess — https://github.com/lichess-org/lila | Armando Hernandez Marroquin | GPL-2.0-or-later |
| "chessnut" piece set (`pieces.css`) — https://github.com/LexLuengas/chessnut-pieces | Alexis Luengas | Apache-2.0 |
| "fantasy", "celtic", "spatial" piece sets (`pieces.css`) — https://github.com/maurimo/chess-art | Maurizio Monge | MIT |
| "mpchess" piece set (`pieces.css`), via lichess | Maxime Chupin | GPL-3.0-or-later |
| "rhosgfx" pixel piece set (`pieces.css`), via lichess | RhosGFX | CC0-1.0 |

Full license texts for the piece sets: `android/assets/www/pieces-LICENSE.txt`.
