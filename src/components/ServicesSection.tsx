import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, Code2, FileCheck2, Globe2, PanelsTopLeft, SearchCheck, ShoppingBag, Sparkles, Wallet } from "lucide-react";
import { capabilities, profile } from "@/data/portfolio";
import { businessPortfolioService, registrationServices, serviceProcess } from "@/data/services";
import { MagneticButton, Reveal, TiltCard } from "./motion/primitives";
import { useAnimationPreferences } from "./motion/preferences";
import "./ServicesSection.css";

const registrationIcons = [FileCheck2, Building2, BadgeCheck];
const developmentIcons = [Code2, ShoppingBag, PanelsTopLeft, SearchCheck, Wallet];
const enquiryUrl = (service: string) => `${profile.whatsapp}?text=${encodeURIComponent(`Hi Vasanthakumar, I'm interested in ${service}. Could we discuss the scope and pricing?`)}`;

function PortfolioPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const { reducedMotion } = useAnimationPreferences();

  return <div ref={ref} className="business-preview" data-revealed={inView} aria-hidden="true">
    <div className="preview-orbit preview-orbit-one" />
    <div className="preview-orbit preview-orbit-two" />
    <motion.div className="preview-browser" initial={reducedMotion ? false : { y: 28, rotate: 5, opacity: 0 }}
      animate={inView ? { y: 0, rotate: -3, opacity: 1 } : undefined}
      transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}>
      <div className="preview-toolbar"><span /><span /><span /><div>yourbusiness.in</div><Globe2 size={12} /></div>
      <div className="preview-page">
        <div className="preview-nav"><span className="preview-brand"><span />YOUR BRAND</span><span>About &nbsp; Work &nbsp; Contact</span></div>
        <div className="preview-hero">
          <div><span className="preview-kicker">A BUSINESS WITH A VISION</span><p>Good business.<br /><em>Great presence.</em></p><span className="preview-button">Let's connect <ArrowUpRight size={10} /></span></div>
          <div className="preview-sculpture"><span /><span /><span /><Sparkles size={26} /></div>
        </div>
        <div className="preview-projects"><span /><span /><span /></div>
        <div className="preview-footer"><span>Built around your story.</span><ArrowUpRight size={12} /></div>
      </div>
    </motion.div>
    <div className="preview-note"><span><Check size={14} /></span>Mobile-ready design</div>
    <span className="preview-caption">Example website design</span>
  </div>;
}

const ServicesSection = () => {
  const { reducedMotion } = useAnimationPreferences();

  return <section id="services" tabIndex={-1} className="business-services section-padding" aria-labelledby="services-heading">
    <div className="container-custom">
      <Reveal className="business-section-intro">
        <div>
          <h2 id="services-heading">Business Services</h2>
        </div>
        <div className="business-intro-aside">
          <p>I help businesses with registration applications and build websites that showcase their work.</p>
          <a href="#contact" className="business-text-link">Get in touch <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </Reveal>

      <div className="business-registration-grid">
        {registrationServices.map((service, index) => {
          const Icon = registrationIcons[index];
          return <TiltCard key={service.id} id={service.id} as="article" delay={index * 0.08} className="registration-card" aria-labelledby={`${service.id}-heading`}>
            <div className="registration-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></div>
            <h3 id={`${service.id}-heading`}>{service.title}</h3>
            <p className="registration-description">{service.description}</p>
            <ul className="registration-details">
              {service.details.map(detail => <li key={detail}><Check size={15} aria-hidden="true" />{detail}</li>)}
            </ul>
            <a href={enquiryUrl(service.title)} target="_blank" rel="noopener noreferrer" className="registration-link" aria-label={`Enquire on WhatsApp about ${service.title}`}>
              Enquire on WhatsApp <span><ArrowUpRight size={19} aria-hidden="true" /></span>
            </a>
          </TiltCard>;
        })}
      </div>

      <Reveal as="article" id={businessPortfolioService.id} className="business-portfolio-feature" aria-labelledby="business-portfolio-heading">
        <div className="business-portfolio-copy">
          <h3 id="business-portfolio-heading">Business Portfolio<br /><span>Websites</span></h3>
          <p className="business-portfolio-description">{businessPortfolioService.description}</p>
          <ul className="business-portfolio-details">{businessPortfolioService.details.map(detail => <li key={detail}><Check size={14} aria-hidden="true" />{detail}</li>)}</ul>
          <MagneticButton><a href={enquiryUrl(businessPortfolioService.title)} target="_blank" rel="noopener noreferrer" className="business-primary-link">{businessPortfolioService.action}<ArrowUpRight size={18} aria-hidden="true" /></a></MagneticButton>
        </div>
        <PortfolioPreview />
      </Reveal>

      <Reveal className="business-process">
        <div className="business-process-heading"><h3>How it works</h3></div>
        <ol className="business-process-steps">
          {serviceProcess.map((step, index) => <li key={step.title}>
            <div className="business-step-top"><span>{String(index + 1).padStart(2, "0")}</span>{index < serviceProcess.length - 1 && <svg viewBox="0 0 180 16" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M0 8H176M170 2L176 8L170 14" fill="none" stroke="currentColor" strokeWidth="1" initial={reducedMotion ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 1, delay: reducedMotion ? 0 : index * 0.2 }} /></svg>}</div>
            <h4>{step.title}</h4><p>{step.description}</p>
          </li>)}
        </ol>
      </Reveal>

      <div className="development-services">
        <Reveal className="development-services-heading">
          <h3>Development expertise</h3>
          <a href="#projects" className="business-text-link">Explore my work <ArrowRight size={16} aria-hidden="true" /></a>
        </Reveal>
        <div className="development-services-grid">
          {capabilities.map((capability, index) => {
            const Icon = developmentIcons[index];
            return <Reveal as="article" key={capability.title} delay={index * 0.05} className="development-service service-card">
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" /><h4>{capability.title}</h4><p>{capability.description}</p>
            </Reveal>;
          })}
        </div>
      </div>
    </div>
  </section>;
};

export default ServicesSection;
