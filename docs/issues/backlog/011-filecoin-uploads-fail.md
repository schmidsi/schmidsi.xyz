# Issue 011: Filecoin Uploads Fail Since 2026-12-01

**Status:** Open
**Created:** 2026-12-01

Four deploys in a row on 2026-12-01 pinned on Filebase but not on Filecoin
(data set 1995 on `pdp.lotus.dedyn.io`), all with `TypeError: fetch failed`:

- `bafybeidywibzo5hxdi7azktrmyruzefr7nrq5c6wqp3jr5hl3i6wazqedu`, twice:
  `NGHTTP2_REFUSED_STREAM`
- `bafybeihewq6qrzk5neyopckxrwkbim4ydh4hm5h6xwzbshfsp4zvjrnp2i`:
  `HTTP/2: stream half-closed (remote)`
- `bafybeiethui6hji52gvtlyjeulgo7juqllff46xpc5rlo7gjmgoepvq5vm` (the live one)

`pnpm run storage` reports the provider up, paid until 2027-03-06. The
deploy just before (`bafybeib3vgdd2q44…`, same evening, same Linux machine)
still reached Filecoin.

Since then Filebase is the only copy of the live site. Find out whether the
provider or the upload (HTTP/2, size, Node 26) is at fault, then retry with
`PROVIDERS=Filecoin pnpm run deploy` (same build, same CID).
