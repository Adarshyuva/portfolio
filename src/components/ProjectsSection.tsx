import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Customer Churn Prediction",
    desc: "End-to-end ML pipeline with data preprocessing, EDA, and feature engineering. Models: Logistic Regression, Decision Tree, Random Forest. Evaluated with accuracy, precision, recall, and confusion matrix.",
    tags: ["Python", "Scikit-learn", "EDA"],
  },
  {
    title: "Cloud Visualizer",
    desc: "Simulation of Kubernetes as an OS — pod lifecycle management, service discovery, scheduling, Prometheus metrics, and Grafana dashboards.",
    tags: ["Kubernetes", "Prometheus", "Grafana"],
  },
  {
    title: "LSTM Next Word Prediction",
    desc: "NLP preprocessing with sequence padding and vocabulary generation. LSTM model capturing long-term language dependencies for next-word prediction.",
    tags: ["TensorFlow", "Keras", "NLP"],
  },
  {
    title: "Underwater Image Enhancement",
    desc: "College design project applying image processing techniques to improve underwater image clarity and quality.",
    tags: ["Image Processing", "Python", "Research"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-primary font-medium text-sm uppercase tracking-wide mb-3">Portfolio</p>
        <h2 className="text-3xl sm:text-4xl font-bold">
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="project-card group"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-heading font-bold text-xl">{p.title}</h3>
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-all shrink-0 ml-4">
                  <ArrowUpRight size={18} />
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
