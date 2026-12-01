#!/usr/bin/env bash
set -euo pipefail

# Deploy the static site to IPFS via Filebase and Filecoin with Omnipin, then
# print the Root CID.
#
# The Filecoin funding key (testoor.eth) is pulled from 1Password at the moment
# of use and lives only in this process's memory — never in .env or on disk.
# Read with the 1Password service account, see scripts/op.sh.
#
# ENS is NOT touched here. `pnpm run publish` runs this, then points ses.eth
# at the printed CID.
#
# SITE_DIR=sites/<label> pins that folder as is instead of building the blog
# (`pnpm run site <label>` sets it).
#
# Pass extra Omnipin flags through, e.g:
#   pnpm run deploy --filecoin-chain=calibration   # free testnet dry run

if [ -z "${SITE_DIR:-}" ]; then
  pnpm build
  bash scripts/check-pack.sh   # fail before touching secrets if files went missing
fi

key="$(sh scripts/op.sh read 'op://Agents - Privileged/testoor.eth/private key' --no-newline)"
export OMNIPIN_FILECOIN_TOKEN="0x${key#0x}"   # normalize to a single 0x prefix
unset key

# Filebase: omnipin wants base64("<access key>:<secret>") and creates the
# bucket if it does not exist yet.
fb_key="$(sh scripts/op.sh read 'op://Agents - Privileged/Filebase/username' --no-newline)"
fb_secret="$(sh scripts/op.sh read 'op://Agents - Privileged/Filebase/credential' --no-newline)"
export OMNIPIN_FILEBASE_TOKEN="$(printf '%s:%s' "$fb_key" "$fb_secret" | base64 | tr -d '\n')"
export OMNIPIN_FILEBASE_BUCKET_NAME=ses-eth
unset fb_key fb_secret

# Order matters: omnipin uploads the files to the first provider only, the
# others pin by CID. Filecoin always uploads its own copy. Filebase first means
# a Filecoin outage no longer blocks the deploy. Override with PROVIDERS=….
PROVIDERS="${PROVIDERS:-Filebase,Filecoin}"

# Local, patched omnipin (see patches/): upstream drops dot-paths like .well-known.
# No --strict: with several providers, one outage must not block the deploy.
# omnipin still fails if every provider fails.
exec pnpm exec omnipin deploy "${SITE_DIR:-out}" --providers "$PROVIDERS" "$@"
