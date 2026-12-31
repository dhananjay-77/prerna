import { Header, Footer } from '@/components/SiteChrome';

export const metadata = {
  title: 'Credits',
  description: 'Website development and management acknowledgements for Prerna Foundation.',
  alternates: { canonical: '/credits/' },
};

export default function Credits() {
  return <><Header/><main><section className="page-hero"><div className="shell"><span className="eyebrow">Acknowledgements</span><h1>Credits</h1></div></section><article className="shell section prose"><h2>Website development & management</h2><p>This site developed and managed by Dhananjay.</p><h2>Technology & content</h2><p>The platform uses a secure, content-managed architecture designed for the Prerna Foundation team to maintain their public information, projects, programs and communications.</p></article></main><Footer/></>;
}
