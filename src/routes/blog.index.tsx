import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SiteLayout, SectionTitle } from "@/components/SiteLayout";
import { posts, readingTime } from "@/lib/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Travel Blog | Mangalore Travel Cabs And Taxi Services" },
      { name: "description", content: "Travel guides and tips for Mangaluru, temple yatras, Coorg, Chikmagalur and road trips across South India." },
      { property: "og:title", content: "Travel Blog | Mangalore Travel Cabs And Taxi Services" },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [category, setCategory] = useState("All guides");
  const categories = ["All guides", ...new Set(posts.map((post) => post.tag))];
  const visiblePosts = category === "All guides" ? posts : posts.filter((post) => post.tag === category);
  return (
    <SiteLayout>
      <section className="bg-navy-deep py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle as="h1" light center kicker="Blog" title="Travel Guides and Tips" sub="Find your next coastal escape, temple visit or hill-country break. Practical guides to help you plan from Mangalore." />
        </div>
      </section>
      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div aria-label="Filter travel guides" className="mb-8 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-primary hover:bg-secondary"}`}>{item}</button>
            ))}
          </div>
          <p role="status" className="mb-5 text-sm text-muted-foreground">{visiblePosts.length} travel guides</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} data-spotlight className="group card-elevate flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={p.img} alt={p.imgAlt} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.07]" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                {p.photoCredit && <p className="mb-3 text-[11px] text-muted-foreground">Photo © {p.photoCredit.author} · {p.photoCredit.license}</p>}
                <p className="text-xs font-bold uppercase tracking-wider text-gold">{p.tag}</p>
                <h2 className="mt-2 font-display text-lg font-bold text-primary">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{readingTime(p)}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-primary">Read Guide <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </div>
            </Link>
          ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
