"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Download, GraduationCap, Trophy, Code } from "lucide-react"
import { motion, useScroll, useInView } from "framer-motion"

const Resume = () => {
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
      transition: {
        staggerChildren: 0.15,
      },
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

  // Resume sections with data
  const sections = [
    {
      title: "Education",
      icon: GraduationCap,
      items: [
        { title: "MCA", detail: "Lovely Professional University • 2023-2025 • Pursuing" },
        { title: "BCA", detail: "University of Your Graduation • 2019-2023 • 80%" },
        { title: "12th Grade", detail: "Your School • 2017-2019 • 75%" },
      ],
    },
    {
      title: "Skills",
      icon: Code,
      items: [
        { title: "Languages", detail: "C++, C, Python, Bash" },
        { title: "Systems", detail: "Linux, Networking, SDLC" },
        { title: "Multimedia", detail: "Video Editing, Adobe Suite" },
      ],
    },
    {
      title: "Achievements",
      icon: Trophy,
      items: [
        { title: "MOTOGP Competition", detail: "International • 2024" },
        { title: "TechBuzz Hackathon", detail: "48-hour Event • 2023" },
        { title: "Coding Excellence", detail: "University Competition Winner" },
      ],
    },
  ]

  return (
    <section ref={ref} id="resume" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <motion.div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
                <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
                  Resume & Qualifications
                </span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A comprehensive overview of my education, skills, and achievements
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
              {sections.map((section, index) => {
                const IconComponent = section.icon
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <div className="bg-background/80 backdrop-blur-sm rounded-xl border border-border/50 p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
                      </div>
                      <div className="space-y-3">
                        {section.items.map((item, i) => (
                          <div key={i} className="bg-white rounded-lg p-3">
                            <p className="font-medium text-sm text-foreground">{item.title}</p>
                            <p className="text-xs text-muted-foreground">{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <motion.div variants={itemVariants} className="mt-16 flex justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Download className="mr-2 h-5 w-5" />
                Download Full Resume
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Resume
