import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "C++", "C", "HTML/CSS", "JavaScript"],
  },
  {
    title: "ML & AI",
    skills: ["Linear Regression", "Logistic Regression", "KNN", "Decision Tree", "Random Forest", "LSTM", "Deep Learning"],
  },
  {
    title: "NLP & Data",
    skills: ["Tokenization", "Text Preprocessing", "Sequence Modeling", "EDA", "Feature Engineering"],
  },
  {
    title: "Libraries",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "TensorFlow", "Keras"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "SQLite", "Firebase"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Jupyter", "Google Colab", "Kaggle"],
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures", "Algorithms", "OOP", "REST APIs", "Data Visualization"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-24">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-primary font-medium text-sm uppercase tracking-wide mb-3">My Skills</p>
        <h2 className="text-3xl sm:text-4xl font-bold">
          Technologies & <span className="gradient-text">Expertise</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="skill-card"
          >
            <h3 className="font-heading font-semibold text-lg mb-4 gradient-text">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground transition-all cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
