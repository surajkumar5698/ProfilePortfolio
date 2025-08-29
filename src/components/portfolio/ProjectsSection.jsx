import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Monitor,
  Car,
  Users,
  Ticket,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: "Network Monitoring System (NMS)",
      icon: Monitor,
      shortDescription:
        "Enterprise-grade network monitoring and management system",
      technologies: ["Java", "JSP", "MySQL", "JavaScript", "CSS"],
      role: "Full Stack Developer & UI Designer",
      highlights: [
        "Real-time network monitoring dashboard",
        "Custom alert management system",
        "Performance analytics and reporting",
        "User authentication and role management",
      ],
      category: "enterprise",
    },
    {
      id: 2,
      title: "Parking Management System (PMS)",
      icon: Car,
      shortDescription: "Comprehensive parking facility management solution",
      technologies: ["Java", "MySQL", "JSP", "Maven", "Bootstrap"],
      role: "Lead Developer & System Architect",
      highlights: [
        "Automated parking space allocation",
        "Real-time occupancy tracking",
        "Payment integration and billing",
        "Mobile-responsive admin dashboard",
      ],
      category: "enterprise",
    },
    {
      id: 3,
      title: "Visitor Management System (VMS)",
      icon: Users,
      shortDescription: "Digital visitor registration and tracking system",
      technologies: ["Java", "JSP", "MySQL", "JavaScript", "HTML5"],
      role: "Full Stack Developer",
      highlights: [
        "Digital visitor check-in/check-out",
        "Badge printing integration",
        "Host notification system",
        "Visitor analytics and reporting",
      ],
      category: "enterprise",
    },
    {
      id: 4,
      title: "Parking Ticketing System",
      icon: Ticket,
      shortDescription: "Automated parking violation detection and ticketing",
      technologies: ["Java", "MySQL", "JSP", "Hardware APIs"],
      role: "Backend Developer & Integration Specialist",
      highlights: [
        "Automated violation detection",
        "Digital ticket generation",
        "Payment processing system",
        "Hardware sensor integration",
      ],
      category: "system",
    },
    {
      id: 5,
      title: "School Attendance System",
      icon: GraduationCap,
      shortDescription: "Hardware-integrated student attendance tracking",
      technologies: ["Java", "MySQL", "Hardware Integration", "JSP"],
      role: "Full Stack Developer & Hardware Integration",
      highlights: [
        "RFID/Biometric integration",
        "Real-time attendance tracking",
        "Parent notification system",
        "Attendance analytics dashboard",
      ],
      category: "hardware",
    },
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case "enterprise":
        return "bg-blue-100 text-blue-800";
      case "system":
        return "bg-green-100 text-green-800";
      case "hardware":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Showcasing enterprise-level systems and solutions I've built
            throughout my career
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}>
              <Card className="glass-effect border-slate-700 hover:tech-glow transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg">
                        <project.icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <CardTitle className="text-white text-xl">
                          {project.title}
                        </CardTitle>
                        <Badge
                          className={getCategoryColor(project.category)}
                          variant="secondary">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-300 mt-3">
                    {project.shortDescription}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-cyan-400 font-semibold mb-2">Role:</h4>
                    <p className="text-slate-300">{project.role}</p>
                  </div>

                  <div>
                    <h4 className="text-cyan-400 font-semibold mb-2">
                      Technologies:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-slate-600 text-slate-300">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-cyan-400 font-semibold mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="text-slate-300 text-sm flex items-start">
                          <span className="text-cyan-400 mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white mt-4">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
