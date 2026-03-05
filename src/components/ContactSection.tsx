import { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ first: "", last: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first.trim() || !form.last.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="py-20 px-[10%] animate-fade-in max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>
      {submitted ? (
        <p className="text-primary mt-6 text-lg">Thank you for your message. We'll be in touch.</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="first"
              placeholder="First Name"
              value={form.first}
              onChange={handleChange}
              maxLength={100}
              required
              className="px-4 py-3 bg-stat-bg border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              name="last"
              placeholder="Last Name"
              value={form.last}
              onChange={handleChange}
              maxLength={100}
              required
              className="px-4 py-3 bg-stat-bg border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <input
            name="company"
            placeholder="Company (optional)"
            value={form.company}
            onChange={handleChange}
            maxLength={200}
            className="px-4 py-3 bg-stat-bg border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            maxLength={1000}
            required
            rows={5}
            className="px-4 py-3 bg-stat-bg border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          <button
            type="submit"
            className="mt-2 bg-primary text-primary-foreground font-bold py-3 px-8 rounded-md hover:opacity-90 transition-opacity self-start"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  );
};

export default ContactSection;
