import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";

const ContactSection = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          alert("Failed to send message. Please try again.");
          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Let's Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from
            you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Get In Touch
              </h3>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <p className="text-foreground font-medium">
                    mcgabrielokurishi@gmail.com
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <p className="text-foreground font-medium">
                    +234 810 3193 341
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <p className="text-foreground font-medium">
                    Available Worldwide (Remote)
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex gap-4">
                <a
                  href="https://github.com/mcgabrielokurishi"
                  target="_blank"
                  className="social-btn"
                >
                  <Github />
                </a>
                <a
                  href="https://www.linkedin.com/in/mcgabriel-tah-05463a306"
                  target="_blank"
                  className="social-btn"
                >
                  <Linkedin />
                </a>
                <a
                  href="https://x.com/mcgabriel8899"
                  target="_blank"
                  className="social-btn"
                >
                  <Twitter />
                </a>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="glass-card p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  name="from_name"
                  required
                  placeholder="First Name"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:ring-primary"
                />
                <input
                  name="last_name"
                  required
                  placeholder="Last Name"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:ring-primary"
                />
              </div>

              <input
                type="email"
                name="from_email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:ring-primary"
              />

              <input
                name="subject"
                required
                placeholder="Project Inquiry"
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:ring-primary"
              />

              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border resize-none focus:ring-primary"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full px-6 py-4 rounded-lg bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 glow-effect"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
