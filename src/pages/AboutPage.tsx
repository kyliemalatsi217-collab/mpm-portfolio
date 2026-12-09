import { motion } from "framer-motion";
import { profile } from "@/data/content";
import portrait from "@/assets/paul-malatsi.jpeg";
import PageShell from "@/components/PageShell";
import ContactCta from "@/components/ContactCta";

const AboutPage = () => (
  <PageShell eyebrow="About" title={profile.name} intro={profile.intro}>
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-start">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
        <div className="space-y-5">
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="text-foreground/80 leading-relaxed text-lg">
              {paragraph}
            </p>
          ))}
        </div>
        <div>
          <h2 className="label-uppercase mb-5">How he works</h2>
          <div className="divide-y divide-foreground/15 border-y border-foreground/15">
            {profile.principles.map((p) => (
              <div key={p.title} className="py-5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-6">
                <h3 className="font-bold text-2xl text-foreground">{p.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="lg:sticky lg:top-28 rounded-lg overflow-hidden aspect-[4/5] bg-muted"
      >
        <img src={portrait} alt={`Portrait of ${profile.name}`} className="w-full h-full object-cover object-center" />
      </motion.div>
    </div>
    <ContactCta heading="Get in touch with Paul" />
  </PageShell>
);

export default AboutPage;
