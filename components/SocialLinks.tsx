import Link from 'next/link';

const socialLinks = [
  { label: 'Telegram', href: 'https://t.me/schmidsi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/schmidsi/' },
  { label: 'GitHub', href: 'https://github.com/schmidsi' },
  { label: 'Mail', href: 'mailto:simon@schmid.io' },
  { label: 'X', href: 'https://x.com/schmidsi', hint: 'Twitter' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/ses.eth.limo' },
  { label: 'Farcaster', href: 'https://farcaster.xyz/ses.eth' },
  { label: 'Substack', href: 'https://schmidsi.substack.com' },
  { label: 'YouTube', href: 'https://www.youtube.com/@schmid_si' },
  { label: 'Instagram', href: 'https://www.instagram.com/simonkwe/' },
  { label: 'ENS', href: 'https://app.ens.domains/ses.eth', hint: 'ses.eth' },
];

export function SocialLinks() {
  return (
    <div className="mt-6 flex flex-wrap gap-1">
      {socialLinks.map(({ label, href, hint }) => (
        <div
          key={label}
          className="t-chip bg-neutral-200 hover:bg-transparent border border-neutral-200"
        >
          {/* No external link icon: a social profile obviously leaves the site */}
          {href.startsWith('mailto:') ? (
            <Link href={href}>{label}</Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
              {hint && <span className="text-secondary text-xs"> {hint}</span>}
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
