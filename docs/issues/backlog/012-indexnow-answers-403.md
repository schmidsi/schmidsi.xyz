# Issue 012: IndexNow Answers 403

**Status:** Open
**Created:** 2026-12-01

Two manual pings on 2026-12-01 (`submitToIndexNow` from `scripts/indexnow.ts`
with the hiring post and the omarchy-on-a-mac skill) got `403` from
`api.indexnow.org`, although the key file
`https://ses.eth.limo/d4de7b7939858e420af1bd44296bcabe.txt` answers 200 with
the key.

403 means IndexNow considers the key invalid for the host. Likely causes: its
verifier can't fetch the key file through eth.limo (bot protection), or
`ses.eth.limo` as a host was never verified. Check whether any ping ever
succeeded (the `pnpm run publish` output), and try Bing Webmaster Tools,
which shows IndexNow errors per host.

Not urgent: Bing still finds changes through the sitemap.
