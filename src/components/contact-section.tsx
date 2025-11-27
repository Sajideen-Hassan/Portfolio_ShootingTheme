import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Twitter, Send, Terminal } from 'lucide-react';

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [terminalText, setTerminalText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const fullText = '> Initializing contact protocol...\n> System ready. Awaiting transmission...';

  useEffect(() => {
    if (!isInView) return;
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTerminalText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isInView]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com', color: 'hover:text-white' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: 'hover:text-blue-400' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com', color: 'hover:text-cyan-400' },
    { icon: Mail, label: 'Email', href: 'mailto:contact@example.com', color: 'hover:text-cyan-400' }
  ];

  return (
    <section id="contact" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="text-cyan-400 mb-4 tracking-widest text-sm">TRANSMISSION CHANNEL</div>
          <h2 className="text-white mb-4">INITIATE CONTACT</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Open communication channel for collaborations, opportunities, and inquiries
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Terminal Interface */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-black border-2 border-cyan-400/50 overflow-hidden">
              {/* Terminal Header */}
              <div className="bg-slate-900 border-b border-cyan-400/30 px-6 py-4 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 text-center text-cyan-400 text-sm flex items-center justify-center gap-2">
                  <Terminal className="w-4 h-4" />
                  contact.terminal
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-sm min-h-[300px]">
                <div className="text-green-400 mb-6">
                  {terminalText}
                  {showCursor && <span className="inline-block w-2 h-4 bg-green-400 ml-1" />}
                </div>

                <div className="space-y-4 text-cyan-400">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500">$</span>
                    <span>location</span>
                    <span className="text-white">San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500">$</span>
                    <span>email</span>
                    <span className="text-white">developer@mission.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500">$</span>
                    <span>status</span>
                    <motion.span
                      className="text-green-400"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      ● AVAILABLE
                    </motion.span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500">$</span>
                    <span>response_time</span>
                    <span className="text-white">&lt; 24 hours</span>
                  </div>
                </div>

                {/* Glitch effect */}
                <motion.div
                  className="absolute inset-0 bg-cyan-400/5 pointer-events-none"
                  animate={{ opacity: [0, 0.1, 0] }}
                  transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 3 }}
                />
              </div>
            </div>

            {/* Particle signals */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                  animate={{
                    x: [0, 50],
                    opacity: [1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: 'easeOut'
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-cyan-400 text-sm mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-900/50 border border-cyan-400/30 px-6 py-4 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label className="block text-cyan-400 text-sm mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-900/50 border border-cyan-400/30 px-6 py-4 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-cyan-400 text-sm mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full bg-slate-900/50 border border-cyan-400/30 px-6 py-4 text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                  placeholder="Enter your message"
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 px-8 bg-gradient-to-r from-cyan-500 to-blue-600 text-white relative overflow-hidden group disabled:opacity-50"
                disabled={submitted}
              >
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                  style={{ opacity: 0.2 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {submitted ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        ●
                      </motion.div>
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </span>
              </motion.button>
            </form>

            {/* Success message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-sm"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: 3 }}
                    className="text-green-400 mb-4 text-6xl"
                  >
                    ✓
                  </motion.div>
                  <div className="text-white mb-2">Transmission Successful</div>
                  <div className="text-cyan-400 text-sm">Message received. Response incoming...</div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="text-cyan-400 mb-8 text-sm tracking-widest">ALTERNATIVE CHANNELS</div>
          <div className="flex justify-center gap-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.2, y: -5 }}
                className={`w-16 h-16 bg-slate-900/50 border border-cyan-400/30 flex items-center justify-center text-slate-400 ${link.color} transition-all relative group`}
              >
                <link.icon className="w-7 h-7 relative z-10" />
                <motion.div
                  className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {link.label}
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-cyan-400/50 group-hover:border-cyan-400 transition-colors" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-cyan-400/50 group-hover:border-cyan-400 transition-colors" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}