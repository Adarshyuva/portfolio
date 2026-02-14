import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, Github, Linkedin, Code2, Download, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-portrait.png";

const roles = ["Machine Learning Intern", "Data Science Enthusiast", "AI Explorer", "Problem Solver"];

const useTypingEffect = (texts: string[], speed = 80, pause = 2000) => {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    const timeout = deleting ? speed / 2 : speed;

    if (!deleting && charIdx === current.length) {
      setTimeout(() => setDeleting(true), pause);
      return;
    }
    if (deleting && charIdx === 0) {
      setDeleting(false);
      setIdx((prev) => (prev + 1) % texts.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplay(current.substring(0, deleting ? charIdx - 1 : charIdx + 1));
      setCharIdx((prev) => prev + (deleting ? -1 : 1));
    }, timeout);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, texts, speed, pause]);

  return display;
};

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(count, target, { duration: 2, ease: "easeOut" });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => { controls.stop(); unsub(); };
  }, [target, count, rounded]);

  return <>{display}{suffix}</>;
};

const stats = [
  { value: 4, suffix: "+", label: "Projects Built" },
  { value: 7, suffix: "+", label: "Technologies" },
  { value: 1, suffix: "", label: "NVIDIA Cert" },
];

const socials = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com", label: "LeetCode" },
];

const HeroSection = () => {
  const typedRole = useTypingEffect(roles);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/8 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/8 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {/* Floating particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/40"
            style={{ top: `${20 + i * 15}%`, left: `${10 + i * 18}%` }}
            animate={{ y: [-20, 20, -20], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left content - 7 cols */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-primary font-medium">Available for opportunities</span>
              <Sparkles size={14} className="text-primary" />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block"
              >
                Hello, I'm
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="block gradient-text"
              >
                Annepu Adarsh
              </motion.span>
            </h1>

            {/* Typing effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="h-8 mb-6"
            >
              <p className="text-lg sm:text-xl font-heading text-muted-foreground">
                {typedRole}
                <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse align-middle" />
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-muted-foreground mb-8 max-w-xl leading-relaxed text-base sm:text-lg"
            >
              A passionate Computer Science undergraduate building data-driven solutions and exploring intelligent systems to solve real-world problems.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#projects"
                className="group relative px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-2 overflow-hidden transition-all hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a
                href="#contact"
                className="group px-7 py-3.5 rounded-full border border-border text-foreground font-medium hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center gap-2"
              >
                <Download size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                Contact Me
              </a>
            </motion.div>

            {/* Social + stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap items-center gap-8"
            >
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all"
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>

              <div className="w-px h-8 bg-border hidden sm:block" />

              <div className="flex items-center gap-6">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-2xl font-heading font-bold">
                      <CountUp target={s.value} suffix={s.suffix} />
                    </p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Portrait - 5 cols */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Decorative rings */}
              <motion.div
                className="absolute -inset-6 rounded-full border border-primary/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-12 rounded-full border border-primary/5"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 w-2 h-2 rounded-full bg-primary/60 -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 rounded-full bg-accent/60 -translate-x-1/2 translate-y-1/2" />
              </motion.div>

              {/* Glow */}
              <div className="absolute -inset-4 rounded-full bg-primary/15 blur-2xl animate-glow-pulse" />

              {/* Portrait */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-full overflow-hidden border-2 border-primary/30 shadow-[0_0_60px_hsl(var(--primary)/0.15)]">
                <img
                  src={heroImg}
                  alt="Annepu Adarsh"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-2 -left-4 px-4 py-2.5 rounded-xl bg-card border border-border shadow-lg"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-xs text-muted-foreground">NVIDIA Certified</p>
                <p className="text-sm font-heading font-semibold gradient-text">Deep Learning</p>
              </motion.div>

              {/* Floating badge right */}
              <motion.div
                className="absolute -top-2 -right-4 px-4 py-2.5 rounded-xl bg-card border border-border shadow-lg"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-xs text-muted-foreground">B.Tech CSE</p>
                <p className="text-sm font-heading font-semibold">IIIT Vadodara</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
