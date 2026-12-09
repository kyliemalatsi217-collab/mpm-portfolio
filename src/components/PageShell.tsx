import { motion } from "framer-motion";

const PageShell = ({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) => (
  <div className="min-h-screen bg-background pt-24 pb-16 px-6">
    <div className="max-w-5xl mx-auto">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 border-b border-foreground/15 pb-10"
      >
        <p className="label-uppercase mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-foreground/40" />
          {eyebrow}
        </p>
        <h1 className="font-bold text-4xl md:text-5xl text-foreground leading-tight">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-foreground/70 leading-relaxed">{intro}</p>}
      </motion.header>
      {children}
    </div>
  </div>
);

export default PageShell;
