"use client"

import { useRef } from "react"
import { GraduationCap, Calendar, Award } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion, useScroll, useTransform, useInView } from "framer-motion"

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Lovely Professional University",
    period: "2023 - 2025 (Pursuing)",
    grade: "Pursuing",
    achievements: ["Software Development Focus", "Coding Competitions", "Technical Club Member"],
    badge: "Current",
    color: "from-blue-500 to-cyan-400",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Your University",
    period: "2019 - 2023",
    grade: "80%",
    achievements: ["Object-Oriented Programming", "E-commerce Platform Project", "Web Development Internship"],
    badge: "Completed",
    color: "from-green-500 to-teal-400",
  },
  {
    degree: "12th Grade (CBSE)",
    institution: "Your School Name",
    period: "2017 - 2019",
    grade: "75%",
    achievements: ["Science Stream", "Computer Lab Activities", "Science Fair Participation"],
    badge: "Completed",
    color: "from-purple-500 to-pink-400",
  },
]

const Education = () => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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

  // Decorative line animation
  const lineProgress = useTransform(scrollYProgress, [0, 0.3], [0, 100])

  return (
    <section ref={ref} id="education" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />

      <motion.div className="container mx-auto px-4" style={{ y: useTransform(scrollYProgress, [0, 1], [0, 30]) }}>
        <div className="max-w-5xl mx-auto">
          <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                My{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Education</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                My academic journey from high school through university
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Animated connecting line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary to-accent transform -translate-y-1/2 hidden md:block">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent to-primary"
                  style={{ width: useTransform(lineProgress, [0, 100], ["0%", "100%"]) }}
                />
              </div>

              {educationData.map((edu, index) => (
                <motion.div key={index} variants={itemVariants} className="relative z-10">
                  <div className="bg-background/80 backdrop-blur-sm rounded-xl border border-border/50 overflow-hidden h-full">
                    <div className={`h-2 bg-gradient-to-r ${edu.color}`} />

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <GraduationCap className="h-6 w-6 text-white" />
                        </div>
                        <Badge>{edu.badge}</Badge>
                      </div>

                      <h3 className="text-lg font-semibold text-foreground mb-2">{edu.degree}</h3>
                      <p className="text-sm text-foreground/70 mb-1">{edu.institution}</p>

                      <div className="flex items-center text-xs text-muted-foreground gap-4 mb-4 py-2 border-t border-primary/10">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {edu.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="h-3 w-3" />
                          {edu.grade}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {edu.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-foreground/70">
                            <span className="text-primary mt-1">•</span>
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="mt-16 flex justify-center">
              {/* Button to view projects */}
              <button
                size="lg"
                className="group"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Projects
                <span className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Education
