import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      period: "2018 - January 2025",
      title: "Senior Software Developer",
      company: "Enterprise Solutions Provider",
      location: "India",
      responsibilities: [
        "Led design and development of enterprise-level applications including NMS, PMS, and VMS",
        "Implemented complete CRUD operations using Java and MySQL databases",
        "Created responsive user interfaces with HTML, CSS, JavaScript, and JSP",
        "Integrated hardware components with software systems for attendance and ticketing solutions",
        "Developed user authentication and authorization systems",
        "Collaborated with cross-functional teams to deliver projects on time",
        "Mentored junior developers and conducted code reviews",
      ],
      technologies: [
        "Java",
        "JSP",
        "MySQL",
        "HTML/CSS",
        "JavaScript",
        "Maven",
        "Git",
      ],
      achievements: [
        "Successfully delivered 5+ enterprise systems serving hundreds of users",
        "Reduced system response time by 40% through database optimization",
        "Implemented security features that eliminated unauthorized access incidents",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            7+ years of dedicated software development experience
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 to-blue-500"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-12 ${
                index % 2 === 0
                  ? "md:pr-1/2 md:text-right"
                  : "md:pl-1/2 md:ml-8"
              }`}>
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full border-4 border-slate-950 z-10"></div>

              <div className="glass-effect p-8 rounded-xl ml-16 md:ml-0">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">
                  {exp.title}
                </h3>

                <div className="flex items-center gap-2 text-slate-300 mb-4">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-lg">{exp.company}</span>
                </div>

                <div className="mb-6">
                  <h4 className="text-cyan-400 font-semibold mb-3">
                    Key Responsibilities:
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="text-slate-300 flex items-start">
                        <span className="text-cyan-400 mr-2 mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-cyan-400 font-semibold mb-3">
                    Key Achievements:
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-slate-300 flex items-start">
                        <span className="text-cyan-400 mr-2 mt-1">★</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-cyan-400 font-semibold mb-3">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm border border-slate-600">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
