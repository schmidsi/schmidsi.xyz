#!/bin/sh
# Open a Chrome the agent can drive: remote debugging (CDP) on 127.0.0.1:9222, which is
# where the chrome-devtools MCP server in ~/.claude.json connects. Separate profile, so it
# never touches the normal Chrome. Detached from this shell (`open -na` on macOS, `setsid`
# on Linux), so it outlives the dev server.
# Usage: pnpm chrome [url]   (default: the dev server; $CHROME overrides the binary)
set -- \
  --remote-debugging-port=9222 \
  --user-data-dir="$HOME/.cache/ses-box-chrome-debug" \
  --no-first-run \
  "${1:-http://localhost:3000}"

if [ "$(uname)" = Darwin ] && [ -z "$CHROME" ]; then
  exec open -na "Google Chrome" --args "$@"
fi

if [ -z "$CHROME" ]; then
  for c in google-chrome-stable google-chrome chromium chromium-browser; do
    command -v "$c" >/dev/null && CHROME=$c && break
  done
fi
if [ -z "$CHROME" ]; then
  echo "No Chrome or Chromium found. Set CHROME to its binary." >&2
  exit 1
fi
setsid "$CHROME" "$@" >/dev/null 2>&1 &
