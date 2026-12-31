import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Header, Footer } from '@/components/SiteChrome';
import { programStories } from '@/lib/content';

export function generateStaticParams() {
  return programStories.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = programStories.find((item) => item.slug === slug);
  return {
    title: program?.title || 'Programs',
    description: program?.story,
    alternates: { canonical: `/programs/${slug}/` },
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = programStories.find((item) => item.slug === slug);
  if (!program) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="shell">
            <span className="eyebrow">{program.category}</span>
            <h1>{program.title}</h1>
          </div>
        </section>
        <article className="shell section prose">
          <p>{program.story}</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
