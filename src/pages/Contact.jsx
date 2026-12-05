
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Leaf
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/Contact.css";

// by madhu - contact page component

function Contact() {

  // by madhu - form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // by madhu - success message
  const [success, setSuccess] = useState("");

  // by madhu - handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // by madhu - handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">

        <section className="contact-container">

          {/* by madhu - left contact information */}
          <div className="contact-left">

            <div className="contact-label">
              <Leaf size={16} />
              <span>GET IN TOUCH</span>
            </div>

            <h1>
              Contact <span>Us</span>
            </h1>

            <h2>We'd love to hear from you!</h2>

            <p className="contact-description">
              Have a question, suggestion, or need help with your order?
              We're always happy to hear from you. Get in touch with us
              and our friendly team will assist you.
            </p>

            {/* by madhu - contact details */}
            <div className="contact-details">

              <div className="contact-detail-item">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>

                <div>
                  <h3>Call Us</h3>
                  <p>+91 98765 43210</p>
                  <span>Mon - Sat, 9 AM - 8 PM</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>

                <div>
                  <h3>Email Us</h3>
                  <p>hello@freshmart.com</p>
                  <span>We'll reply as soon as possible</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>

                <div>
                  <h3>Visit Us</h3>
                  <p>123 Green Park, Kolkata - 700029</p>
                  <span>India</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon">
                  <Clock size={20} />
                </div>

                <div>
                  <h3>Working Hours</h3>
                  <p>Monday - Saturday</p>
                  <span>9:00 AM - 8:00 PM</span>
                </div>
              </div>

            </div>

            {/* by madhu - grocery image */}
            <div className="contact-image">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh vegetables and healthy groceries"
              />

              <div className="contact-image-text">
                <Leaf size={20} />
                <div>
                  <h3>Freshness Delivered With Care</h3>
                  <p>Your health and happiness matter to us.</p>
                </div>
              </div>
            </div>

          </div>

          {/* by madhu - right contact form */}
          <div className="contact-form-wrapper">

            <div className="form-heading">
              <span>WE ARE HERE FOR YOU</span>
              <h2>Send Us a Message</h2>
              <p>
                Fill out the form below and we'll get back to you shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject *</label>

                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Subject</option>
                  <option value="Order Enquiry">Order Enquiry</option>
                  <option value="Delivery Support">Delivery Support</option>
                  <option value="Product Information">Product Information</option>
                  <option value="Returns and Refunds">Returns & Refunds</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Your Message *</label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {success && (
                <div className="contact-success">
                  {success}
                </div>
              )}

              <button type="submit" className="contact-submit">
                Send Message
                <Send size={17} />
              </button>

              <p className="form-note">
                <Leaf size={14} />
                We care about your experience with FreshMart.
              </p>

            </form>

          </div>

        </section>

        {/* by madhu - bottom banner */}
        <section className="contact-bottom-banner">
          <div>
            <span>FRESH FOOD, HAPPY YOU</span>
            <h2>We're Always Here to Help!</h2>
            <p>
              Your satisfaction is our priority. Let's make healthy
              shopping easier together.
            </p>
          </div>

          <Leaf size={65} />
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Contact;
