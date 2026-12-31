import { Header, Footer } from '@/components/SiteChrome';
import DonationForm from '@/components/DonationForm';

export const metadata = {
  title: 'Support our work',
  description: 'Support Prerna Foundation education, health, skill development, women empowerment, water conservation, rural development and environment initiatives.',
  alternates: { canonical: '/donate-now/' },
};

export default function Donate() {
  return <><Header/><main><section className="page-hero"><div className="shell"><span className="eyebrow">Appeal for donation</span><h1>Support our work</h1><p>Your donation supports education, health, skill development, women empowerment, water conservation, rural development and environment.</p></div></section><section className="shell section donation-layout"><DonationForm/><div className="donation-copy"><h2>Why donate?</h2><p>At Prerna Foundation, we believe in the power of human compassion to create lasting change. We work to improve lives through education, healthcare and community development.</p><h3>Bank transfer details</h3><p>Bank of India<br/>Garkheda Branch, Aurangabad, Maharashtra<br/>Account Number: 068220110000851<br/>IFSC: BKID0000582</p><p>Your gift, no matter the size, will make a significant difference. Contact us if you need donation assistance.</p><p><a className="btn" href="/contact">Contact us</a></p></div></section></main><Footer/></>;
}
