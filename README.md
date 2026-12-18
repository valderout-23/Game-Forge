# Set Sail Survive

Voxel sailing, fishing and trading game in a single HTML file (Three.js, optional PeerJS multiplayer).

Open `set-sail-survive.html` in a modern browser. Keyboard, gamepad and touch are supported.

## Linux

Download `Set Sail Survive-*.AppImage` from the latest Release, then:

    chmod +x "Set Sail Survive-1.0.0.AppImage" && ./"Set Sail Survive-1.0.0.AppImage"

or install the `.deb`. F11 toggles fullscreen. Build locally with `npm install && npm run dist`.

### If the AppImage shows a blank window

Use the browser launcher instead (needs python3 and any browser; it uses your browser's GPU support):

    chmod +x set-sail-survive-linux.sh && ./set-sail-survive-linux.sh

The AppImage also accepts `--software` to force software rendering, and writes a log to `~/.config/set-sail-survive/log.txt`.
