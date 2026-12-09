import { motion } from "framer-motion";
import { experience } from "@/data/content";
import PageShell from "@/components/PageShell";
import ContactCta from "@/components/ContactCta";

const ExperiencePage = () => (
  <PageShell
    eyebrow="Experience"
    title="A career spent helping people plan well"
    intro="From a bank's planning desk to an independent practice, Paul has advised clients through every kind of market."
  >
    <div>
      {experience.map((role, index) => (
        <motion.article
          key={role.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-10 border-b border-foreground/15 first:pt-0"
        >
          <p className="label-uppercase pt-2">{role.period}</p>
          <div>
            <h2 className="font-bold text-3xl md:text-4xl text-foreground">{role.title}</h2>
            <p className="text-foreground/60 font-medium mt-1 mb-4">{role.organisation}</p>
            <p className="text-foreground/70 leading-relaxed mb-5 max-w-2xl">{role.summary}</p>
            <ul className="space-y-2">
              {role.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                  <span className="h-px w-4 bg-foreground/40" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
    <ContactCta />
  </PageShell>
);

export default ExperiencePage;
