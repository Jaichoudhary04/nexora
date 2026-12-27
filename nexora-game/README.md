# NEXORA — The Last Signal | Final Build

Project creator and creative direction · Jai Choudhary

A third-person sci-fi exploration adventure with four districts, independent reality switching, shared co-op puzzles, and cinematic ORION recordings.

## Play solo

Open `NEXORA-Final.html` or `dist/index.html` in Chrome or Edge. The standalone file contains all graphics, music and voice recordings and works offline. WebGL is required. On a phone, open the hosted game address in a modern WebGL-capable browser. Landscape orientation is recommended. Touch controls appear automatically and can be forced on or off in Settings.

## Play online together

Online co-op needs the included game server. On a computer with Node.js 20.11 or later, open this folder and run

```text
node tools/serve.mjs
```

Open `http://127.0.0.1:4173` on that computer. Select **Online Co-op**, choose a name, and host a game. Friends open the same server address, choose **Join Game**, and enter the five-character code. A lobby supports 2–4 explorers. The host starts the expedition and advances completed districts.

For friends on different networks, deploy the included Node server to a hosting provider that supports long-lived HTTP event streams. Set `HOST=0.0.0.0` and use the provider's `PORT`. Run `node tools/serve.mjs` as the start command. Serve the game at the root of the host's HTTPS address. The prebuilt `dist/` folder is included and no package installation is needed to run the server. A static-only host cannot run co-op. A localhost address only works on the host computer.

On Windows, `Start-NEXORA.cmd` starts the local server if Node.js is installed. The server keeps lobbies in memory. Restarting it ends active lobbies. A disconnected player can use Rejoin in the same browser tab while the server retains the lobby.

## Publish a solo version on Netlify

Open Netlify Drop and upload the included `dist` folder. Its `index.html` contains the full solo game. The resulting address can be shared with phone and computer players. A static upload does not run the co-op server. For public co-op, deploy the complete Node server as described above.

## Controls

| Key | Action |
| --- | --- |
| W A S D / Arrow keys | Move |
| Mouse | Look. Click the view to capture the pointer, or right-drag |
| Space | Jump |
| Shift | Sprint |
| C | Hold to crouch. Press while moving forward to slide |
| Q | Switch reality independently |
| E | Interact, collect or operate a console |
| F | Scan nearby signals and recover harmonic codes |
| M | Open the field atlas |
| P | Ping your position in co-op |
| H | Field guide |
| Escape | Pause or release the mouse |

On a touchscreen, move with the left joystick and drag the view to look. Tap JUMP, USE, LAYER and SCAN. Hold RUN or CROUCH while moving. MAP, PING and pause are at the top right. Multiplayer uses the same lobby code on phones and computers connected to the hosted game server.

Each district has two arrays in separate plazas. Activate the physical and digital arrays, scan beside either one, and use the harmonizer in the central hub to select the recovered code. In co-op two different explorers must activate the arrays. The field atlas shows the routes connecting the plazas to the spine. Rooftop surveys and a low service passage reward exploration.

Recover archive recordings to watch animated memories with ORION's recorded narration and subtitles. The Memory Theater replays recovered scenes. Use Skip or Replay Voice during playback. Audio and graphics settings are available from the main menu and pause screen.

Progress, cosmetic unlocks and personal records are stored in the current browser. Co-op progress belongs to the live lobby. Solo progress is kept separately. Local file storage behavior depends on browser settings.

## Development

The source entry is `index.html`. The procedural game modules are in `src/`, server code in `server/`, and the bundled Three.js library in `vendor/`. Three.js is MIT licensed. The ORION voice clips were synthesized for this project and embedded in `src/voices.js`. The soundtrack and effects are generated with Web Audio.

```text
node tools/build.mjs
node tools/serve.mjs
```

The build writes a standalone `dist/index.html`. The server serves the production game at `/` and the modular source at `/dev/`. To run the automated tests, install the development dependency with `npm install`, then run `npm test`. Tests cover movement routes, district puzzles, local records and a two-player HTTP/event-stream session across all four districts.

The optional `node tools/generate-voices.mjs` regenerates the narration on Windows using the installed System.Speech voice. The included recordings are ready to use.

