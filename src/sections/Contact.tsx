import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="content-shell contact-shell">
      <ScrollReveal>
        <p className="eyebrow">Get in touch</p>
        <h2>Let’s talk about the problem you’re solving.</h2>
        <p className="contact-copy">For full-stack engineering, backend and database work, or a relevant opportunity, you can reach me here.</p>
      </ScrollReveal>
      <ScrollReveal className="contact-links" direction="right" delay={0.12}>
        <a className="contact-link contact-email" href="mailto:sonaglio3@gmail.com"><Mail size={18} /> Email me <ArrowUpRight size={16} /></a>
        <a className="contact-link" href="https://www.linkedin.com/in/fernandosonaglio/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
        <a className="contact-link" href="https://github.com/fersonaglio" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
      </ScrollReveal>
    </div>
  </section>
);

export default Contact;
