import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/content";

const ContactCta = ({ heading = "Start a conversation" }: { heading?: string }) => (
  <section className="mt-20 glass-card p-8 md:p-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
    <div>
      <p className="label-uppercase mb-4">Contact</p>
      <h2 className="font-bold text-3xl md:text-4xl leading-tight text-foreground">{heading}</h2>
    </div>
    <a
      href={`mailto:${profile.email}`}
      className="inline-flex shrink-0 items-center gap-2 self-start md:self-auto btn-primary"
    >
      {profile.email}
      <ArrowUpRight className="w-4 h-4" />
    </a>
  </section>
);

export default ContactCta;
