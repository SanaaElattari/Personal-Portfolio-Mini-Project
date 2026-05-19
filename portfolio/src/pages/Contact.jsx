import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section>
      <h1>Contact Me</h1>

      <p className="section-intro">
        Use the form below to leave a message.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Message</label>
        <textarea placeholder="Write your message" rows="5" required></textarea>

        <button type="submit" className="button">
          Submit
        </button>
      </form>

      {submitted && (
        <p className="success-message">
          Thank you! Your message has been submitted.
        </p>
      )}
    </section>
  );
}

export default Contact;