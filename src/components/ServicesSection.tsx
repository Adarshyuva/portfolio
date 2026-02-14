import { motion } from "framer-motion";
import { Brain, Database, BarChart3, Award } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "ML Model Development",
    desc: "Model training, evaluation, and optimization for predictive and analytical solutions.",
  },
  {
    icon: Database,
    title: "Data Preprocessing",
    desc: "Data cleaning, feature engineering, and transformation pipelines for ML-ready datasets.",
  },
  {
    icon: BarChart3,
    title: "Data Analysis & Visualization",
    desc: "Exploratory data analysis with insightful visualizations and actionable reporting.",
  },
  {
    icon: Award,
    title: "Deep Learning Solutions",
    desc: "NVIDIA-certified deep learning — from CNNs to LSTMs for complex pattern recognition.",
  },
];

const certifications = [
  "Fundamentals of Deep Learning – NVIDIA DLI",
  "Machine Learning Intern Experience",
  "President, Cultural Committee",
];

const ServicesSection = () => (
  <section id="services" className="py-24">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-primary font-medium text-sm uppercase tracking-wide mb-3">What I Offer</p>
        <h2 className="text-3xl sm:text-4xl font-bold">
          Services & <span className="gradient-text">Certifications</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="skill-card text-center group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <s.icon size={24} />
            </div>
            <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-4"
      >
        {certifications.map((c) => (
          <span
            key={c}
            className="px-5 py-2.5 rounded-full border border-border bg-card text-sm text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all"
          >
            {c}
          </span>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
