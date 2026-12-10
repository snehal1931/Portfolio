import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { Section } from '../components/Section';
import { Button } from '../components/Button';

const SERVICE_ID  = 'service_2ciga3c';
const TEMPLATE_ID = 'template_40f05ng';
const PUBLIC_KEY  = 'dgO75P_dOJqwPVYID';

// Initialize EmailJS with public key
emailjs.init(PUBLIC_KEY);

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('loading');

    try {
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          title: formData.subject,
          message: formData.message,
        }
      );
      console.log('EmailJS success:', result.status, result.text);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error status:', err.status);
      console.error('EmailJS error text:', err.text);
      console.error('EmailJS full error:', err);
      setStatus('error');
    }
  };

  const inputClass = (field) =>
    `w-full bg-background border rounded-xl px-4 py-3 text-text placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
      errors[field] ? 'border-red-400 focus:ring-red-400' : 'border-border'
    }`;

  return (
    <Section id="contact" title="Get in Touch" description="I'm always open to discussing new opportunities, collaborations, or open-source projects.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card/50 backdrop-blur-xl border border-border p-8 rounded-3xl"
        >
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full py-16 text-center space-y-4"
            >
              <CheckCircle className="w-16 h-16 text-green-500" />
              <h3 className="text-2xl font-bold text-text">Message Sent!</h3>
              <p className="text-nav">Thanks for reaching out. I'll get back to you soon.</p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 text-primary underline text-sm hover:opacity-70 transition-opacity"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium text-nav">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass('name')}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium text-nav">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass('email')}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="subject" className="text-sm font-medium text-nav">Subject</label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass('subject')}
                  placeholder="Project Inquiry"
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="message" className="text-sm font-medium text-nav">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={inputClass('message') + ' resize-none'}
                  placeholder="Hi Snehal, I'd like to discuss..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-300 text-sm bg-red-500/10 border border-red-400/20 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Something went wrong. Please try again or email me directly.</span>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          )}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center space-y-8"
        >
          <div>
            <h3 className="text-2xl font-heading font-bold text-text mb-4">Let's Connect</h3>
            <p className="text-nav leading-relaxed max-w-md">
              Whether you have a question or just want to say hi, I'll try my best to get back to you! My inbox is always open.
            </p>
          </div>

          <div className="space-y-6">
            <a href="mailto:snehaldhanaji1996@gmail.com" className="flex items-center gap-4 text-nav hover:text-primary transition-colors group">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium text-text group-hover:text-primary transition-colors">snehaldhanaji1996@gmail.com</span>
            </a>

            <a href="https://github.com/snehal1931" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-nav hover:text-primary transition-colors group">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <FaGithub className="w-5 h-5" />
              </div>
              <span className="font-medium text-text group-hover:text-primary transition-colors">github.com/snehal1931</span>
            </a>

            <a href="https://www.linkedin.com/in/snehal-patil-762373376/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-nav hover:text-primary transition-colors group">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </div>
              <span className="font-medium text-text group-hover:text-primary transition-colors">linkedin.com/in/snehal-patil</span>
            </a>

            <div className="flex items-center gap-4 text-nav">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="font-medium text-text">Sangli, India</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
