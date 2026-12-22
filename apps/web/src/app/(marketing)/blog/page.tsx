import { Pill } from '@dentabill/ui';
import type { Metadata } from 'next';
import * as React from 'react';

import { PageHero } from '../../../components/marketing/page-hero.js';
import { getAllPosts, type BlogPost } from '../../../lib/blog.js';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes from the DentaBill team on dental billing automation, payer IVR drift, and the engineering behind the voice agent.',
  alternates: { canonical: '/blog' },
};

/**
 * /blog — index page.
 *
 * Phase 2 ships the skeleton with zero posts. The empty state
 * deliberately does not say "Coming soon" or run a countdown timer;
 * it offers the newsletter signup and the contact path so a visitor
 * here for content has somewhere to go.
 *
 * When the first post lands in `apps/web/content/blog/`, the empty
 * branch unmounts and the listing renders. Pagination + tag pages
 * are deferred until the post catalog actually needs them.
 */
export default function BlogIndexPage(): React.ReactElement {
  const posts = getAllPosts();

  return (
    <main id="main-content">
      <PageHero
        title={posts.length === 0 ? 'Notes on dental billing.' : 'Notes from the DentaBill team.'}
      >
        <p>
          When we have something concrete to say about dental billing automation, payer IVR drift,
          or the engineering choices behind DentaBill, it will appear here.
        </p>
      </PageHero>

      {posts.length === 0 ? <EmptyState /> : <PostList posts={posts} />}
    </main>
  );
}

function EmptyState(): React.ReactElement {
  return (
    <section aria-labelledby="empty-blog-heading" className="page-container page-section split">
      <h2 id="empty-blog-heading">Our first notes are on the way.</h2>
      <div className="reading">
        <p>
          No posts yet. In the meantime, our FAQ covers how DentaBill works, supported payers, and
          getting started.
        </p>
        <Pill href="/faq" variant="whiteShadow" withArrow>
          Explore the FAQ
        </Pill>
      </div>
    </section>
  );
}

interface PostListProps {
  readonly posts: readonly BlogPost[];
}

function PostList({ posts }: PostListProps): React.ReactElement {
  return (
    <section aria-labelledby="post-list-heading" className="page-container page-section">
      <h2 id="post-list-heading" className="sr-only">
        Posts
      </h2>
      <div className="max-w-3xl">
        <ul className="divide-brand border-brand divide-y border-y">
          {posts.map((post) => (
            <li key={post.slug}>
              <a
                href={`/blog/${post.slug}`}
                className="focus-visible:ring-ring-blue block py-8 hover:bg-white/40 focus-visible:rounded-md focus-visible:bg-white/40 focus-visible:outline-none focus-visible:ring-2"
              >
                <p className="text-caption text-gray-warm mb-2">
                  {post.publishedAt} · {String(post.minutesToRead)} min
                </p>
                <h3 className="font-display text-card-heading mb-2 text-balance font-semibold text-black">
                  {post.title}
                </h3>
                <p className="text-body text-gray-dark">{post.summary}</p>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Pill href="/sign-up" variant="black" withArrow>
            Get started free
          </Pill>
        </div>
      </div>
    </section>
  );
}
