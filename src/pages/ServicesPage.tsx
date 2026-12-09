import { motion } from "framer-motion";
import { services } from "@/data/content";
import PageShell from "@/components/PageShell";
import ContactCta from "@/components/ContactCta";

const ServicesPage = () => (
  <PageShell
    eyebrow="Services"
    title="Advice for every stage of your financial life"
    intro="Each engagement starts with a conversation about what matters to you. These are the areas Paul most often helps with."
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground/15 border border-foreground/15 rounded-lg overflow-hidden">
      {services.map((service, index) => (
        <motion.article
          key={service.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.06 }}
          className="bg-background p-8 md:p-10"
        >
          <p className="text-foreground/60 text-lg font-semibold mb-6">{String(index + 1).padStart(2, "0")}</p>
          <h2 className="font-bold text-3xl text-foreground mb-4">{service.title}</h2>
          <p className="text-foreground/70 leading-relaxed mb-6">{service.summary}</p>
          <ul className="space-y-2">
            {service.includes.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                <span className="h-px w-4 bg-foreground/40" />
                {item}
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
    <ContactCta heading="Not sure where to begin? Start with a conversation." />
  </PageShell>
);

export default ServicesPage;
