import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { HONEYPOT_FIELD, getSpamDecision } from "../../lib/spamGuard";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const startedAt = useRef(Date.now());

  const sendEmail = (e) => {
    e.preventDefault();
    const form = e.target;

    const decision = getSpamDecision({
      honeypot: form[HONEYPOT_FIELD]?.value,
      startedAt: startedAt.current,
      text: [
        form.name.value,
        form.email.value,
        form.phone.value,
        form.subject.value,
        form.message.value,
      ].join("\n"),
    });

    if (decision === "bot") {
      form.reset();
      startedAt.current = Date.now();
      setStatus({ type: "ok", text: "Message sent. We'll get back to you soon." });
      return;
    }

    if (decision === "spam") {
      setStatus({
        type: "error",
        text: "That message looks like spam. Remove extra links or promotional text and try again.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    const message = `
      Contact Form\n
      Name: ${form.name.value}\n
      Subject: ${form.subject.value}\n
      Phone: ${form.phone.value}\n
      Email: ${form.email.value}\n
      Message: ${form.message.value}
    `;

    const templateParams = {
      form_name: form.name.value,
      from_email: form.email.value,
      message: message,
    };

    emailjs
      .send(
        "service_4u1ihn6",
        "template_5t7xttq",
        templateParams,
        "U3QkgQwCe1fFMJR6c"
      )
      .then(
        () => {
          setLoading(false);
          form.reset();
          startedAt.current = Date.now();
          setStatus({ type: "ok", text: "Message sent. We'll get back to you soon." });
        },
        () => {
          setLoading(false);
          setStatus({ type: "error", text: "Failed to send the message, please try again." });
        }
      );
  };

  return (
    <form onSubmit={sendEmail} style={{ position: "relative" }}>
      <div className="hp-field" aria-hidden="true">
        <label>
          Company website
          <input
            type="text"
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="form-grp">
            <input type="text" name="name" placeholder="Your Name" required />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-grp">
            <input type="email" name="email" placeholder="Email address" required />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-grp">
            <input type="text" name="phone" placeholder="Phone number" />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-grp">
            <input type="text" name="subject" placeholder="Subject" required />
          </div>
        </div>
      </div>
      <div className="form-grp">
        <textarea name="message" placeholder="Write message" required></textarea>
      </div>

      <button type="submit" className="btn" disabled={loading}>
        {loading ? "Sending..." : "Send a message"}
      </button>
      {status && (
        <p className={`form-status form-status-${status.type}`} role="status">
          {status.text}
        </p>
      )}
    </form>
  );
};

export default ContactForm;
