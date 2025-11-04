"use client"

import { useRef } from "react"
import { Trophy, Users, Briefcase, GraduationCap, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion, useInView } from "framer-motion"

const experiences = [
  {
    type: "achievement",
    title: "Selected for MOTOGP International Competition",
    organization: "MOTOGP",
    date: "2024",
    description:
      "Qualified for and participated in the prestigious international MOTOGP competition, showcasing technical expertise in motorsports engineering and innovation.",
    icon: Trophy,
  },
  {
    type: "certificate",
    title: "TechBuzz Hackathon",
    organization: "TechBuzz",
    date: "2023",
    description:
      "Participated in a 48-hour hackathon where I developed innovative solutions collaborating with cross-functional teams.",
    icon: Users,
  },
  {
    type: "hackathon",
    title: "Hackathon Experience",
    organization: "Multiple Events",
    date: "2022-Present",
    description:
      "Regular participant in various hackathons including MOTOGP-related challenges, improving problem-solving and team collaboration skills.",
    icon: Briefcase,
  },
  {
    type: "education",
    title: "MCA Studies",
    organization: "Lovely Professional University",
    date: "2023-2025",
    description:
      "Currently pursuing Master of Computer Applications with focus on software development methodologies, algorithms, and system design.",
    icon: GraduationCap,
  },
]

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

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

  return (
    <section ref={ref} id="experience" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Experience &{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Achievements
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My journey includes notable achievements, hackathon participation, and academic pursuits
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {experiences.map((experience, index) => {
              const Icon = experience.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <div className="bg-white rounded-xl border border-primary/20 p-6 hover:border-primary/50 transition-all h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <Badge variant="outline" className="mb-2">
                          {experience.type}
                        </Badge>
                        <h3 className="text-lg font-semibold text-foreground">{experience.title}</h3>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-muted-foreground mb-4 gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{experience.date}</span>
                      <span>•</span>
                      <span>{experience.organization}</span>
                    </div>

                    <p className="text-foreground/70 text-sm leading-relaxed">{experience.description}</p>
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

export default Experience
