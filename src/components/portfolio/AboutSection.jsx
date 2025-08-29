import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Layout, Wrench } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: "Full Stack Development",
      description:
        "Expert in both frontend and backend technologies with 7+ years of hands-on experience",
    },
    {
      icon: Database,
      title: "Database Management",
      description:
        "Proficient in MySQL database design, optimization, and complex CRUD operations",
    },
    {
      icon: Layout,
      title: "System Design",
      description:
        "Experienced in designing and architecting enterprise-level applications and systems",
    },
    {
      icon: Wrench,
      title: "Hardware Integration",
      description:
        "Unique experience combining software development with hardware systems integration",
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Passionate software developer with a proven track record of
            delivering complex enterprise solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-white mb-6">
              Building Tomorrow's Solutions Today
            </h3>

            <div className="space-y-4 text-slate-300">
              <p className="text-lg leading-relaxed">
                With over 7 years in software development, I specialize in
                creating robust, scalable applications that solve real-world
                business problems. My expertise spans the entire development
                lifecycle, from initial design concepts to production
                deployment.
              </p>

              <p className="text-lg leading-relaxed">
                I've successfully delivered enterprise systems including Network
                Monitoring, Parking Management, Visitor Management systems, and
                more. My unique combination of design skills, backend
                development expertise, and hardware integration experience sets
                me apart in today's competitive market.
              </p>

              <p className="text-lg leading-relaxed">
                Currently seeking new opportunities to contribute to innovative
                projects and continue growing as a technology professional.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-xl hover:tech-glow transition-all duration-300">
                <highlight.icon className="w-8 h-8 text-cyan-400 mb-4" />
                <h4 className="text-lg font-semibold text-white mb-2">
                  {highlight.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
