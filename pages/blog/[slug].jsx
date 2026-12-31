import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import SEOHead from '../../components/SEOHead';
import { articleMap, articles } from '../../data/articles';
import SocialLinks from '../../components/SocialLinks';

const base = 'https://www.edubridgeerp.in';
const author = 'EduBridge Team';
const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Turns [text](/path) into a link.
const rich = (text) => text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
  const link = /^\[([^\]]+)\]\((.+)\)$/.exec(part);
  return link ? <Link key={i} href={link[2]} className="font-bold text-orange-700 underline underline-offset-2 hover:text-orange-800">{link[1]}</Link> : part;
});

function Block({ block }) {
  if (block.p) return <p className="leading-8 text-slate-700">{rich(block.p)}</p>;
  if (block.h3) return <h3 className="pt-2 text-xl font-black text-slate-950">{block.h3}</h3>;
  if (block.note) return <p className="break-words rounded-2xl bg-orange-50 p-5 leading-7 text-slate-800">{rich(block.note)}</p>;
  if (block.ul) return <ul className="space-y-3">{block.ul.map((item) => <li key={item} className="flex gap-3 leading-7 text-slate-700"><CheckCircle2 size={18} className="mt-1.5 shrink-0 text-orange-500" /><span className="min-w-0">{rich(item)}</span></li>)}</ul>;
  if (block.ol) return <ol className="list-decimal space-y-2 pl-6 leading-7 text-slate-700 marker:font-black marker:text-orange-600">{block.ol.map((item) => <li key={item}>{rich(item)}</li>)}</ol>;
  if (block.table) return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50"><tr>{block.table.head.map((h) => <th key={h} className="px-4 py-3 font-black text-slate-900">{h}</th>)}</tr></thead>
        <tbody>{block.table.rows.map((row) => <tr key={row.join('|')} className="border-t border-slate-200">{row.map((cell, i) => <td key={i} className="px-4 py-3 text-slate-700">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
  return null;
}

export default function Article({ article, more }) {
  const path = `/blog/${article.slug}`;
  const url = `${base}${path}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        dateModified: article.updated || article.date,
        mainEntityOfPage: url,
        image: `${base}/og-image.png`,
        author: { '@type': 'Organization', name: author, url: `${base}/` },
        publisher: { '@id': `${base}/#organization` },
      },
      { '@type': 'FAQPage', mainEntity: article.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${base}/blog` },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ] },
    ],
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={article.seoTitle || `${article.title} | EduBridge`} description={article.description} path={path} exactTitle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <article>
          <header className="bg-slate-950 py-14 text-white md:py-20">
            <div className="mx-auto max-w-3xl px-5 md:px-8">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
                <Link href="/" className="hover:text-white">Home</Link><span>/</span>
                <Link href="/blog" className="hover:text-white">Blog</Link>
              </nav>
              <h1 className="mt-6 text-3xl font-black leading-tight tracking-[-.02em] md:text-5xl">{article.title}</h1>
              <p className="mt-5 text-lg leading-8 text-slate-300">{article.description}</p>
              <p className="mt-6 text-sm font-semibold text-slate-400">{author} · <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readMinutes} min read</p>
            </div>
          </header>

          <div className="mx-auto max-w-3xl space-y-12 px-5 py-14 md:px-8">
            {article.sections.map((section, i) => (
              <section key={section.h2 || i} className="space-y-5">
                {section.h2 && <h2 className="text-2xl font-black text-slate-950 md:text-3xl">{section.h2}</h2>}
                {section.blocks.map((block, j) => <Block key={j} block={block} />)}
              </section>
            ))}

            <aside className="rounded-3xl bg-slate-950 p-7 text-white">
              <p className="text-sm font-black uppercase tracking-wider text-orange-300">EduBridge</p>
              <h2 className="mt-3 text-2xl font-black">See how EduBridge does this for you</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={article.relatedPath} className="btn-primary">{article.relatedLabel} <ArrowRight size={18} /></Link>
                <Link href="/contact" className="btn-secondary-dark">Book a free demo</Link>
              </div>
            </aside>

            <section>
              <h2 className="text-2xl font-black text-slate-950 md:text-3xl">Frequently asked questions</h2>
              <div className="mt-6 space-y-4">
                {article.faqs.map((f) => (
                  <details key={f.q} className="rounded-2xl border border-slate-200 p-5">
                    <summary className="cursor-pointer font-bold text-slate-950">{f.q}</summary>
                    <p className="mt-4 leading-7 text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-bold text-slate-950">Follow EduBridge ERP for updates and tutorials</p>
              <SocialLinks variant="light" className="shrink-0" />
            </div>
          </div>
        </article>

        {more.length > 0 && (
          <section className="bg-slate-50 py-14">
            <div className="mx-auto max-w-5xl px-5 md:px-8">
              <h2 className="text-2xl font-black text-slate-950">More from the blog</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {more.map((a) => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-orange-300 hover:shadow-lg">
                    <h3 className="font-black leading-6 text-slate-950">{a.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-orange-700">Read article <ArrowRight size={15} /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export async function getStaticPaths() {
  return { paths: articles.map((a) => ({ params: { slug: a.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const article = articleMap[params.slug];
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 4).map(({ slug, title }) => ({ slug, title }));
  return { props: { article, more } };
}
