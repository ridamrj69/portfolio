"use client"

import { useRef } from "react"
import { Code, Monitor, Terminal, Wifi, FileText } from "lucide-react"
import { motion, useInView } from "framer-motion"

const skillCategories = [
  {
    name: "Programming",
    icon: Code,
    skills: ["C++", "C", "Object-Oriented Programming"],
  },
  {
    name: "Networking",
    icon: Wifi,
    skills: ["TCP/IP", "OSI Model", "Network Security"],
  },
  {
    name: "Operating Systems",
    icon: Monitor,
    skills: ["Linux", "Shell Scripting", "System Admin"],
  },
  {
    name: "Development",
    icon: Terminal,
    skills: ["SDLC", "Algorithms", "Data Structures"],
  },
  {
    name: "Multimedia",
    icon: FileText,
    skills: ["Video Editing", "Adobe Suite", "Graphic Design"],
  },
]

const Skills = () => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section ref={ref} id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Skills &{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and professional expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {skillCategories.map((category) => {
              const Icon = category.icon
              return (
                <motion.div key={category.name} variants={itemVariants}>
                  <div className="h-full bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-primary/20 p-6 hover:border-primary/50 transition-colors">
                    <Icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold mb-4 text-foreground">{category.name}</h3>
                    <ul className="space-y-2">
                      {category.skills.map((skill) => (
                        <li key={skill} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
