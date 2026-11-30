import { LinkList, LinkListItem } from '@/components/LinkList';
import { SiteTitle } from '@/components/SiteHeader';
import { SocialLinks } from '@/components/SocialLinks';
import { SpotlightBox } from '@/components/SpotlightBox';
import { getPosts, formatDate } from '@/lib/posts';
import { alternates } from '@/lib/site';
import { getSkills, skillDate } from '@/lib/skills';
import { pickSpotlight } from '@/lib/spotlight';
import { talks, featuredTalks, talkSlug } from '@/app/speaking/talks';
import { viewsSummary } from '@/app/speaking/views';

export const metadata = { alternates: alternates('/') };

export default function HomePage() {
  const posts = getPosts();
  const skills = getSkills();
  const spotlight = pickSpotlight(posts, skills);

  return (
    <div>
      <SiteTitle />
      <SocialLinks />
      <main className="prose mt-12 mb-8">
        {spotlight && <SpotlightBox spotlight={spotlight} />}

        <h2>Writing</h2>
        <LinkList>
          {posts.map((post) => (
            <LinkListItem
              key={post.slug}
              href={`/posts/${post.slug}`}
              title={post.title}
            >
              {formatDate(post.date)}
              {post.publisher && ` · repost from ${post.publisher}`}
            </LinkListItem>
          ))}
        </LinkList>

        <h2>Speaking</h2>
        <LinkList>
          {featuredTalks.map((talk) => (
            <LinkListItem
              key={talk.href}
              href={`/speaking/${talkSlug(talk)}/`}
              title={talk.title}
            >
              {talk.event} {talk.year}
              {viewsSummary(talk) && ` · ${viewsSummary(talk)}`}
            </LinkListItem>
          ))}
          <LinkListItem
            href="/speaking"
            title={`All ${talks.length} recordings`}
          />
        </LinkList>

        <h2>Skills</h2>
        <LinkList>
          {skills.map((skill) => (
            <LinkListItem
              key={skill.name}
              href={`/skills/${skill.name}`}
              title={skill.name}
            >
              {skill.history && skillDate(skill.history, formatDate)}
            </LinkListItem>
          ))}
        </LinkList>
      </main>
    </div>
  );
}
