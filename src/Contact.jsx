import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzMunZv-Q6sUf4Z9JAMJ6SYofTO8X8t_ruLKr7F0ziYcHPc3YFz8cZssc-79moG3FPnTw/exec",
        {
          method: "POST",
          mode: "no-cors", // prevents CORS errors
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error!", error);
      alert("Something went wrong.");
    }
  };

  return (
    <section className="section" id="contact">
      <h2 className="section-title">Let's Work Together</h2>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-item">
            <Mail size={24} />
            <div>
              <h4>Email</h4>
              <p>faithonwuemeri2008.com</p>
            </div>
          </div>
          <div className="contact-item">
            <Phone size={24} />
            <div>
              <h4>Phone</h4>
              <p>+234 (814) 019-0985</p>
            </div>
          </div>
          <div className="contact-item">
            <MapPin size={24} />
            <div>
              <h4>Location</h4>
              <p>Available Worldwide</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Project Subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            <Send size={20} />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
