import { motion } from "framer-motion";
import { GraduationCap, Award, Users } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "B.Tech CSE", value: "IIIT Vadodara – ICD" },
  { icon: Award, label: "CGPA", value: "6.4 / 10" },
  { icon: Users, label: "Leadership", value: "President, Cultural Committee" },
];

const AboutSection = () => (
  <section id="about" className="py-24">
    <div className="section-container grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-primary font-medium text-sm uppercase tracking-wide mb-3">About Me</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          CS Undergraduate & <span className="gradient-text">ML Enthusiast</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          I'm a Computer Science Engineering undergraduate at IIIT Vadodara – International Campus Diu (2023–2027) with a strong interest in Machine Learning, Data Science, and AI technologies.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8">
          I enjoy building data-driven solutions, exploring intelligent systems, and applying programming and analytical skills to solve real-world problems. With hands-on experience in ML projects and deep learning training from NVIDIA, I'm continuously learning and improving my technical expertise.
        </p>
        <a
          href="#contact"
          className="inline-flex px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
        >
          Hire Me
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid gap-6"
      >
        {highlights.map((h) => (
          <div key={h.label} className="flex items-center gap-5 p-5 rounded-xl bg-card border border-border glow-border">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <h.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{h.label}</p>
              <p className="font-heading font-semibold text-lg">{h.value}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
