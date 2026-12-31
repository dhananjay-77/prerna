'use client';

import { useState, type FormEvent } from 'react';
import { Header, Footer } from '@/components/SiteChrome';

export default function Contact() {
  const [state, setState] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Address: ${values.address}`,
      `Enquiry type: ${values.type}`,
      '',
      String(values.message || ''),
    ].join('\n');
    const subject = `${values.type}: ${values.subject}`;
    window.location.href = `mailto:foundn.prerana@gmail.com?subject=${encodeURIComponent(String(subject))}&body=${encodeURIComponent(body)}`;
    setState('Your email app will open with your enquiry ready to send.');
  }

  return <><Header/><main><section className="page-hero"><div className="shell"><span className="eyebrow">Get in touch</span><h1>Contact us</h1></div></section><section className="shell section contact-layout"><form className="form card" onSubmit={submit}><h2>Send an enquiry</h2>{[['name','Name'],['email','Email'],['phone','Phone'],['address','Address'],['subject','Subject']].map(([n,l])=><label key={n}>{l}<input required={n!=='address'} name={n} type={n==='email'?'email':'text'}/></label>)}<label>Enquiry type<select name="type"><option>General</option><option>Volunteer</option><option>Donation</option><option>CSR</option><option>Partnership</option><option>Project</option><option>Media</option><option>Other</option></select></label><label>Message<textarea name="message" required rows={5}/></label><button className="btn" type="submit">Submit enquiry</button>{state&&<p className="form-status" role="status">{state}</p>}</form><div className="contact-copy"><h2>Let’s create impact together.</h2><p>Whether you wish to volunteer, partner, contribute or learn more about our work, we would love to hear from you.</p><h3>Contact no.</h3><p>7020724172</p><h3>Email</h3><p><a href="mailto:foundn.prerana@gmail.com">foundn.prerana@gmail.com</a></p><h3>Address</h3><p>Plot No 104-A, Shastri Nagar, Near Jawahar Colony, Chhatrapati Sambhajinagar, 431001.</p></div></section></main><Footer/></>;
}
