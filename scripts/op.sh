#!/bin/sh
# `op` (1Password CLI) with the service account token, so deploys need no
# prompt and can read only the vaults the account is granted, not all of
# 1Password. The token comes from OP_SERVICE_ACCOUNT_TOKEN, or else from the
# system keyring, stored once with:
#   secret-tool store --label="1Password service account <name>" service 1password-service-account
# Without either, `op` falls back to the 1Password desktop app (asks to approve).
if [ -z "${OP_SERVICE_ACCOUNT_TOKEN:-}" ] && command -v secret-tool >/dev/null; then
  token="$(secret-tool lookup service 1password-service-account 2>/dev/null)"
  [ -n "$token" ] && export OP_SERVICE_ACCOUNT_TOKEN="$token"
  unset token
fi
exec op "$@"
