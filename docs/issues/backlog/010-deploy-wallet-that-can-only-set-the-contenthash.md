# Issue 010: A Deploy Wallet That Can Only Set the Contenthash

**Status:** Idea, two questions open
**Created:** 2026-12-01

`pnpm run publish` needs Simon's browser wallet for one transaction,
`setContenthash` on the ses.eth resolver. With a key that may do only that,
publishing could run unattended (key in 1Password `Agents - Privileged`, read
through `scripts/op.sh` like the other deploy keys).

## What the resolver allows

The ses.eth resolver (`0x5faa23533950c1592b0ff043eee1dae5f1af8cf8`) is an
ENSv2 `PermissionedResolver` (EIP-1967 proxy, implementation
`0x565b0F456a04Ac9b48758190e90030623Cff57C5`) with Enhanced Access Control.
Every record type has its own role. `ROLE_SET_CONTENTHASH` is `1 << 8`.

- The owner (`0x5464…334d`) holds every role and admin role on the root
  resource, so it can grant it: `grantRootRoles(0x100, <deploy wallet>)`, one
  transaction from the owner. `revokeRootRoles(0x100, <deploy wallet>)` takes
  it back.
- `setContenthash` checks the role on the root resource only. It cannot be
  narrowed to one name: the deploy wallet could set the contenthash of
  every name whose records live on this resolver.
- It could not change addresses, texts, links, roles, or upgrade the
  resolver. Worst case with a leaked key: a name points to a site the
  attacker chose, until the owner revokes the role and sets it back.

## Open questions

1. **Which names share this resolver?** Besides ses.eth and the `*.ses.eth`
   sites, its logs show records for `web3soc.eth` and
   `universal-resolver.eth`. A contenthash key would reach all of them. If
   that is too much, give ses.eth its own resolver first.
2. **Who is the second holder of `ROLE_SET_CONTENTHASH`?**
   `getAssigneeCount(0, 0x100)` reports 2 accounts, the owner and one more.
   Find it in the `EACRolesChanged` events on resource 0 (the public RPC
   refuses `eth_getLogs` over full history, use an explorer or an archive
   RPC) and revoke it if it is not wanted.

## Then

- Fund the deploy wallet with a little ETH for gas.
- `scripts/publish.ts`: sign locally with the deploy key when it is there
  (`ENS_SIGNER_KEY` already exists for that, it needs `cast`, not installed
  on the Linux machine), browser-rpc otherwise.
