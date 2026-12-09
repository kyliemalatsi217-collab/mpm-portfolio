import { motion } from "framer-motion";
import { credentials, type Credential } from "@/data/content";
import PageShell from "@/components/PageShell";
import ContactCta from "@/components/ContactCta";

const groups: Credential["group"][] = ["Qualifications", "Professional memberships", "Licences"];

const CredentialsPage = () => (
  <PageShell
    eyebrow="Credentials"
    title="Qualified, licensed and accountable"
    intro="The qualifications, memberships and licences behind Paul's advice."
  >
    <div className="space-y-14">
      {groups.map((group, groupIndex) => {
        const items = credentials.filter((c) => c.group === group);
        if (items.length === 0) return null;
        return (
          <motion.section
            key={group}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
            className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10"
          >
            <h2 className="label-uppercase pt-2">{group}</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <article key={item.id} className="glass-card p-6">
                  <h3 className="font-bold text-2xl text-foreground">{item.title}</h3>
                  <p className="text-foreground/60 text-sm font-medium mt-1 mb-3">{item.issuer}</p>
                  <p className="text-foreground/70 text-sm leading-relaxed">{item.detail}</p>
                </article>
              ))}
            </div>
          </motion.section>
        );
      })}
    </div>
    <ContactCta />
  </PageShell>
);

export default CredentialsPage;
