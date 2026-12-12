import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteLayout, GoldLink } from "@/components/SiteLayout";
import { getPost, formatDate, readingTime, posts } from "@/lib/blog";
import { BRAND, whatsappLink as wa } from "@/lib/booking";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.post.title} | Mangalore Travel Cabs And Taxi Services` : "Blog | Mangalore Travel Cabs And Taxi Services" },
      { name: "description", content: loaderData?.post.excerpt ?? "Travel guides from Mangalore." },
    ],
  }),
  component: BlogPostPage,
  notFoundComponent: () => (
    <SiteLayout>
      <section className="bg-background px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-primary">Post not found</h1>
        <Link to="/blog" className="mt-6 inline-flex rounded-full bg-gold px-5 py-2 text-sm font-bold text-gold-foreground">See all posts</Link>
      </section>
    </SiteLayout>
  ),
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  return (
    <SiteLayout>
      <article className="bg-background pb-16">
        <div className="relative min-h-80 overflow-hidden sm:min-h-[420px]">
          <img src={post.img} alt={post.imgAlt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/40 to-transparent" />
          <div className="relative mx-auto max-w-3xl px-4 pb-8 pt-40 sm:pt-56 text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-wider text-gold">{post.tag}</p>
            <h1 className="mt-2 font-display text-2xl font-bold sm:text-4xl">{post.title}</h1>
            <p className="mt-2 text-sm text-primary-foreground/80">{formatDate(post.date)} · {readingTime(post)}</p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 pt-10">
          {post.photoCredit && <p className="mb-5 text-xs text-muted-foreground">Photo by <a href={post.photoCredit.source} target="_blank" rel="noopener noreferrer" className="underline">{post.photoCredit.author}</a> · <a href={post.photoCredit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{post.photoCredit.license}</a> · Cropped for display</p>}
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold"><ArrowLeft className="h-4 w-4" />All posts</Link>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
          <nav aria-label="In this guide" className="mt-8 rounded-2xl border border-border bg-secondary p-5">
            <h2 className="font-display text-lg font-bold text-primary">In this guide</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {post.sections.map((section, index) => section.heading && <li key={index}><a href={`#section-${index}`} className="text-sm text-primary underline-offset-4 hover:underline">{section.heading}</a></li>)}
            </ul>
          </nav>
          {post.sections.map((s, i) => (
            <section key={i} id={`section-${i}`} className="mt-10 scroll-mt-28">
              {s.heading && <h2 className="font-display text-xl font-bold text-primary">{s.heading}</h2>}
              {s.body.map((para) => <p key={para} className="mt-3 leading-8 text-muted-foreground">{para}</p>)}
            </section>
          ))}

          {post.sources && <aside className="mt-10 border-t border-border pt-6">
            <h2 className="font-display text-lg font-bold text-primary">Useful planning links</h2>
            <ul className="mt-3 space-y-2">{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4">{source.label}</a></li>)}</ul>
          </aside>}
          <div className="mt-12 rounded-2xl bg-secondary p-6 text-center">
            <h2 className="font-display text-lg font-bold text-primary">Planning this trip?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Book a clean AC cab with a local driver.</p>
            <GoldLink href={wa(`Hi ${BRAND}, I read "${post.title}" and would like to plan a trip.`)} className="mt-4">Ask on WhatsApp</GoldLink>
          </div>
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-2xl font-bold text-primary">Keep exploring</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {posts.filter((item) => item.slug !== post.slug).sort((a, b) => Number(b.tag === post.tag) - Number(a.tag === post.tag)).slice(0, 2).map((item) => (
                <Link key={item.slug} to="/blog/$slug" params={{ slug: item.slug }} className="overflow-hidden rounded-2xl border border-border transition hover:shadow-md">
                  <img src={item.img} alt={item.imgAlt} loading="lazy" className="aspect-video w-full object-cover" />
                  <h3 className="p-4 font-display font-bold text-primary">{item.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </SiteLayout>
  );
}
