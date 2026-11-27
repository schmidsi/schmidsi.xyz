import Link from 'next/link';

const name = (
  <>
    <span className="initial">S</span>imon <br />
    <span className="initial">E</span>manuel <br />
  </>
);

// The bare wordmark, for pictures (OG images, slides)
export function SiteName() {
  return (
    <div className="t-site-title">
      {name}
      ses.eth
    </div>
  );
}

// The landing page title.
export function SiteTitle() {
  return (
    <h1 className="t-site-title">
      {name}
      <a
        href="https://app.ens.domains/ses.eth"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        ses.eth
      </a>
    </h1>
  );
}

// Small version of the landing page title, linking home from subpages.
export function SiteHeader() {
  return (
    <Link href="/">
      <header className="t-site-title t-site-title-small">
        {name}
        ses.eth
      </header>
    </Link>
  );
}
