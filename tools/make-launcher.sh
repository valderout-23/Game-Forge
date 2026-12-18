#!/bin/bash
# Builds a single self-extracting Linux launcher that serves the game locally and opens it in the default browser.
set -e
OUT=${1:-set-sail-survive-linux.sh}
cat > "$OUT" <<'HEAD'
#!/bin/bash
# Set Sail Survive launcher: serves the game on localhost and opens your browser.
D="${XDG_CACHE_HOME:-$HOME/.cache}/set-sail-survive"; mkdir -p "$D"
sed -n '/^#__PAYLOAD__$/,$p' "$0" | tail -n +2 | base64 -d > "$D/index.html"
PORT=${PORT:-8765}
command -v python3 >/dev/null || { echo "python3 is required"; exit 1; }
cd "$D"; python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT INT TERM; sleep 1
URL="http://127.0.0.1:$PORT/index.html"
echo "Set Sail Survive running at $URL  (close this window or press Ctrl+C to stop)"
for B in google-chrome chromium chromium-browser firefox; do
  if command -v $B >/dev/null; then
    if [[ $B == firefox ]]; then $B "$URL" >/dev/null 2>&1 & else $B --app="$URL" >/dev/null 2>&1 & fi
    break
  fi
done || true
command -v $B >/dev/null 2>&1 || xdg-open "$URL" >/dev/null 2>&1 &
wait $SRV
exit 0
#__PAYLOAD__
HEAD
base64 set-sail-survive.html >> "$OUT"
chmod +x "$OUT"
