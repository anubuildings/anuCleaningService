import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { HONEYPOT_FIELD, getSpamDecision } from "../../lib/spamGuard";

const EstimateForm = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const startedAt = useRef(Date.now());

  const sendEstimateEmail = (e) => {
    e.preventDefault();
    const form = e.target;

    const decision = getSpamDecision({
      honeypot: form[HONEYPOT_FIELD]?.value,
      startedAt: startedAt.current,
      text: [
        form.company_name.value,
        form.contact_name.value,
        form.contact_role.value,
        form.phone.value,
        form.email.value,
        form.best_time.value,
        form.comments.value,
      ].join("\n"),
    });

    if (decision === "bot") {
      form.reset();
      startedAt.current = Date.now();
      setStatus({ type: "ok", text: "Request sent. We'll get back to you soon." });
      return;
    }

    if (decision === "spam") {
      setStatus({
        type: "error",
        text: "That request looks like spam. Remove extra links or promotional text and try again.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    const message = `
      Qotation Request\n
      Contact Person's Name: ${form.contact_name.value}\n
      Selected Service: ${form.service.value}\n
      Type of Client: ${form.client.value}\n
      Company Name: ${form.company_name.value}\n
      Contact Person's Role: ${form.contact_role.value}\n
      Phone Number: ${form.phone.value}\n
      Email: ${form.email.value}\n
      Best Time to Reach You: ${form.best_time.value}\n
      Scope of Work: ${form.comments.value}\n
      Key Dates or Timelines/Anticipated Start Date: ${form.start_date.value}\n
    `;

    const templateParams = {
      form_name: form.company_name.value,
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
          setStatus({ type: "ok", text: "Request sent. We'll get back to you soon." });
        },
        () => {
          setLoading(false);
          setStatus({
            type: "error",
            text: "Failed to send the estimate request, please try again.",
          });
        }
      );
  };

  return (
    <form onSubmit={sendEstimateEmail} style={{ position: "relative" }}>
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
        <div className="col-sm-12">
          <div className="form-grp select-grp">
            <select id="service" name="service" required>
              <option value="">Select Services*</option>
              <option>Retail Store Cleaning</option>
              <option>Carpet Steam Wash Cleaning</option>
              <option>Office Cleaning</option>
              <option>Disinfecting Cleaning</option>
              <option>Tile and Grout Cleaning</option>
              <option>Construction Cleaning</option>
            </select>
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp select-grp">
            <select id="client" name="client" required>
              <option value="">Type of Client*</option>
              <option>New</option>
              <option>Existing</option>
            </select>
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp">
            <input type="text" name="company_name" placeholder="Company Name*" required />
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp">
            <input type="text" name="contact_name" placeholder="Contact Person's Name*" required />
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp">
            <input type="text" name="contact_role" placeholder="Contact Person's Role*" required />
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-grp">
            <input type="text" name="phone" placeholder="Phone number*" required />
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-grp">
            <input type="email" name="email" placeholder="Email*" required />
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp">
            <input type="text" name="best_time" placeholder="Best Time to Reach you*" required />
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp">
            <textarea name="comments" placeholder="Scope of Work. To better serve you*" required></textarea>
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-grp">
            <input type="date" name="start_date" placeholder="Key dates or Timelines/ Anticipated Start Date" />
          </div>
        </div>
      </div>
      <button type="submit" className="btn btn-two" disabled={loading}>
        {loading ? "Sending..." : "Submit Now"}
      </button>
      {status && (
        <p className={`form-status form-status-${status.type}`} role="status">
          {status.text}
        </p>
      )}
    </form>
  );
};

export default EstimateForm;
