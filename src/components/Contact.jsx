import React, { useState } from "react";
import { Mail, Github, Linkedin, Send, CheckCircle, XCircle, Sparkles } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setLoading(true);
    setStatus({ type: "", message: "" });

    // Simulate API call
    setTimeout(() => {
      setStatus({ 
        type: "success", 
        message: "✨ Message sent successfully! I'll get back to you soon." 
      });
      setFormData({ name: "", email: "", message: "" });
      setLoading(false);
    }, 2000);
  };

  const contactLinks = [
    {
      icon: Mail,
      title: "Email",
      subtitle: "ssanjaysuresh2003@gmail.com",
      href: "mailto:ssanjaysuresh2003@gmail.com",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      hoverColor: "hover:border-blue-500"
    },
    {
      icon: Github,
      title: "GitHub",
      subtitle: "View my projects",
      href: "https://github.com/sanjay-2003-ss",
      color: "from-gray-700 to-gray-900",
      bgColor: "bg-gray-500/10",
      hoverColor: "hover:border-gray-700"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      subtitle: "Connect professionally",
      href: "https://www.linkedin.com/in/sanjay-s-28may",
      color: "from-blue-600 to-blue-800",
      bgColor: "bg-blue-500/10",
      hoverColor: "hover:border-blue-600"
    }
  ];

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-4xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Get In Touch
            </span>
          </div>
          
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Let's Connect
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-lg">
            I'm open to freelance work, collaborations or tech discussions. Drop a message and let's build something amazing together.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16" data-aos="fade-up" data-aos-delay="100">
          {contactLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              data-aos="zoom-in"
              data-aos-delay={150 + i * 100}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 ${link.hoverColor} hover:shadow-2xl transition-all duration-500 overflow-hidden`}
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
              
              {/* Icon Container */}
              <div className="relative flex flex-col items-center gap-4">
                <div className={`p-4 rounded-2xl ${link.bgColor} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${link.color} text-white`}>
                    <link.icon size={28} />
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {link.subtitle}
                  </p>
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent transform skew-x-12 group-hover:left-full transition-all duration-1000" />
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div data-aos="fade-up" data-aos-delay="300" className="relative">
          {/* Form Container with Glass Effect */}
          <div className="relative p-8 rounded-3xl bg-gradient-to-br from-white/80 to-blue-50/80 dark:from-gray-900/80 dark:to-gray-800/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 shadow-2xl">
            
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-transparent rounded-tl-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-br-3xl" />

            <div className="relative space-y-6">
              
              {/* Name Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-gray-900 dark:text-gray-100"
                />
                {focusedField === 'name' && (
                  <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform origin-left animate-expandWidth" />
                )}
              </div>

              {/* Email Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-gray-900 dark:text-gray-100"
                />
                {focusedField === 'email' && (
                  <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform origin-left animate-expandWidth" />
                )}
              </div>

              {/* Message Textarea */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  placeholder="Tell me about your project or just say hi..."
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 resize-none text-gray-900 dark:text-gray-100"
                />
                {focusedField === 'message' && (
                  <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform origin-left animate-expandWidth" />
                )}
              </div>

              {/* Status Message */}
              {status.message && (
                <div className={`flex items-center gap-3 p-4 rounded-xl ${
                  status.type === 'success' 
                    ? 'bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400' 
                    : 'bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400'
                } animate-slideDown`}>
                  {status.type === 'success' ? (
                    <CheckCircle size={20} className="flex-shrink-0" />
                  ) : (
                    <XCircle size={20} className="flex-shrink-0" />
                  )}
                  <span className="font-medium">{status.message}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="group relative w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden transition-all duration-300"
              >
                {/* Button Background Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Button Content */}
                <span className="relative flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      Send Message
                    </>
                  )}
                </span>

                {/* Shine Effect */}
                <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent transform skew-x-12 group-hover:left-full transition-all duration-700" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes expandWidth {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-expandWidth {
          animation: expandWidth 0.3s ease-out forwards;
        }
        .animate-slideDown {
          animation: slideDown 0.4s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Contact;