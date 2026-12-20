import Site from '@/components/Site';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
export const metadata = { title: 'Contact' };
export default function Contact() { return (<Site><PageHero kicker="Contact" title="Say hello." lead="Questions, feedback or billing help: we read everything." color="#dc4a7a" /><section className="wrap max-w-xl py-20"><ContactForm /></section></Site>); }
