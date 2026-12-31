'use client';

export default function DonationForm() {
  return (
    <form className="form card" onSubmit={(event) => event.preventDefault()}>
      <h2>Make a secure donation</h2>
      <p className="payment-notice" id="payment-limit">
        Online payments are unavailable on this static website. Razorpay order creation and payment verification require a secure server. Please use the bank transfer details or contact us for donation assistance.
      </p>
      <label>Full name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Mobile number<input name="mobile" required /></label>
      <label>Address<input name="address" /></label>
      <label>PAN number (optional)<input name="pan" /></label>
      <label>Donation amount (₹)<input name="amount" type="number" min="1" required defaultValue="1000" /></label>
      <label>Donation purpose
        <select name="purpose">
          <option>General Donation</option>
          <option>Education</option>
          <option>Health</option>
          <option>Skill Development</option>
          <option>Women Empowerment</option>
          <option>Water Conservation</option>
          <option>Rural Development</option>
          <option>Environment</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={3} /></label>
      <label className="consent-label"><input type="checkbox" required /> I consent to the processing of my donation details.</label>
      <button className="btn orange" type="button" disabled aria-describedby="payment-limit">Proceed to payment</button>
    </form>
  );
}
