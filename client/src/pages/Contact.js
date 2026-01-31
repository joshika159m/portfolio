import { useState } from "react";
import API from "../services/api";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await API.post("/messages", form);
      setStatus("Message sent successfully 🚀");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Something went wrong ❌");
    }
  };

  return (
    <div className="contact-container">
      <form className="contact-card" onSubmit={submitForm}>
        <h2>Contact Me</h2>
        <p>Let’s build something amazing together ✨</p>

        <div className="input-group">
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
          />
          <label>Name</label>
        </div>

        <div className="input-group">
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <label>Email</label>
        </div>

        <div className="input-group">
          <textarea
            name="message"
            rows="4"
            required
            value={form.message}
            onChange={handleChange}
          />
          <label>Message</label>
        </div>

        <button type="submit">Send Message</button>

        {status && <span className="status">{status}</span>}
      </form>
    </div>
  );
}

export default Contact;
