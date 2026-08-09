import { motion } from 'framer-motion';
import { Mail, Send, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { HERO_DATA } from '../data/portfolioData';

export function Contact() {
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
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-nav">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-white border border-[#CBD5E1] rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-nav">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-white border border-[#CBD5E1] rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-nav">Subject</label>
              <input 
                type="text" 
                id="subject" 
                className="w-full bg-white border border-[#CBD5E1] rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                placeholder="Project Inquiry"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-nav">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full bg-white border border-[#CBD5E1] rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                placeholder="Hello Alex, I'd like to discuss..."
              />
            </div>
            <Button type="submit" className="w-full">
              Send Message
              <Send className="w-4 h-4 ml-2" />
            </Button>
          </form>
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
            <a href="mailto:contact@example.com" className="flex items-center gap-4 text-nav hover:text-primary transition-colors group">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium text-text group-hover:text-primary transition-colors">contact@example.com</span>
            </a>
            
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-nav hover:text-primary transition-colors group">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <FaGithub className="w-5 h-5" />
              </div>
              <span className="font-medium text-text group-hover:text-primary transition-colors">github.com/alexmercer</span>
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-nav hover:text-primary transition-colors group">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </div>
              <span className="font-medium text-text group-hover:text-primary transition-colors">linkedin.com/in/alexmercer</span>
            </a>

            <div className="flex items-center gap-4 text-nav">
              <div className="w-12 h-12 bg-background border border-border shadow-sm rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="font-medium text-text">San Francisco, CA</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
