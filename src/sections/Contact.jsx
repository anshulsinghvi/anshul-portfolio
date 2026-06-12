import { FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import ContactCard from '../components/ui/ContactCard';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import SocialLinks from '../components/ui/SocialLinks';



export default function Contact() {
return ( <section
   id="contact"
   className="section-shell container-responsive min-h-[60vh] scroll-mt-28"
 > <div className="pointer-events-none absolute left-8 top-24 h-72 w-72 rounded-full bg-cyan-300/[0.09] blur-[90px]" /> <div className="pointer-events-none absolute bottom-10 right-0 h-80 w-80 rounded-full bg-purple-500/[0.12] blur-[100px]" />

  <SectionHeader
    eyebrow="Contact"
    title="Let's Connect"
    copy="Feel free to reach out through email, phone, or social media."
  />

  <div className="mx-auto max-w-3xl space-y-6">
    <Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        <ContactCard
          icon={FiMail}
          label="Email"
          value="anshulsinghvi13@gmail.com"
          href="mailto:anshulsinghvi13@gmail.com"
        />
        

        <ContactCard
          icon={FiPhone}
          label="Phone"
          value="+91 7506288752"
          href="tel:+917506288752"
        />

        <ContactCard
          icon={FiMapPin}
          label="Location"
          value="Mumbai, India"
        />
      </div>
    </Reveal>

    <Reveal delay={0.12}>
      <div className="glass-panel rounded-2xl p-6">
        <h3 className="mb-4 text-2xl font-black text-white">
          Social Links
        </h3>

        <SocialLinks />
      </div>
    </Reveal>
  </div>
</section>


);
}
