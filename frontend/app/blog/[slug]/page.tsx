import { getEntries, getEntryBySlug, getStrapiImageUrl, formatDate } from '@/lib/cms';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import CMSRenderer from '@/components/CMSRenderer';
import type { Metadata } from 'next';

export const revalidate = 60;

const blogUrl = (slug: string) => `https://helpables.io/blog/${slug}`;

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const blogs = await getEntries('blogs');
  
  return blogs.map((blog) => ({
    slug: blog.attributes.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const blog = await getEntryBySlug('blogs', params.slug);
  
  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  const { title, excerpt, coverImage, author, publishedAt, tags } = blog.attributes;
  const url = blogUrl(blog.attributes.slug);
  const imageUrl = getStrapiImageUrl(coverImage);
  const description = excerpt || title;

  return {
    title: `${title} - Helpables LLC`,
    description,
    alternates: { canonical: url },
    authors: author ? [{ name: author }] : undefined,
    keywords: tags?.split(',').map((tag: string) => tag.trim()).filter(Boolean),
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      publishedTime: publishedAt,
      authors: author ? [author] : undefined,
      images: imageUrl
        ? [{ url: imageUrl, alt: coverImage?.data?.attributes?.alternativeText || title }]
        : [],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const blog = await getEntryBySlug('blogs', params.slug);

  if (!blog) {
    notFound();
  }

  const { title, subtitle, excerpt, coverImage, author, createdAt, publishedAt, updatedAt } = blog.attributes;
  const coverImageUrl = getStrapiImageUrl(coverImage);
  const coverAlt = coverImage?.data?.attributes?.alternativeText || title;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: excerpt,
    author: author ? { '@type': 'Person', name: author } : undefined,
    publisher: { '@type': 'Organization', name: 'Helpables LLC' },
    datePublished: publishedAt || createdAt,
    dateModified: updatedAt,
    mainEntityOfPage: blogUrl(blog.attributes.slug),
    image: coverImageUrl ? [coverImageUrl] : undefined,
  };

  return (
    <article className="min-h-screen bg-light dark:bg-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container-custom">
          <Link
            href="/blog"
            className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 max-w-4xl">
            {blog.attributes.title}
          </h1>
          {(subtitle || excerpt) && (
            <p className="text-xl text-white/90 mb-4 max-w-3xl">
              {subtitle || excerpt}
            </p>
          )}
          <div className="text-white/80 text-lg">
            {author && <span className="block">By {author}</span>}
            <time dateTime={publishedAt || createdAt}>{formatDate(publishedAt || createdAt)}</time>
          </div>
          {blog.attributes.tags && (
            <div className="flex flex-wrap gap-2 mt-6">
              {blog.attributes.tags.split(',').map((tag: string) => (
                <span
                  key={tag.trim()}
                  className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cover Image */}
      {coverImageUrl && (
        <div className="container-custom -mt-16 mb-12">
          <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={coverImageUrl}
              alt={coverAlt}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-12">
        <div className="container-custom max-w-4xl">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-8 md:p-12">
            <CMSRenderer content={blog.attributes.body} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-heading font-bold text-dark dark:text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help transform your business.
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </article>
  );
}
