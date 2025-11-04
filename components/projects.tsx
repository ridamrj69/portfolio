"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Temporary placeholder image URL
const placeholderImage = "/placeholder.svg?key=6se5y"

// Placeholder project data - replace with your actual projects
const projectData = [
  {
    type: "featured",
    title: "MCA Projects Portal",
    description:
      "A comprehensive web portal for managing and showcasing MCA student projects with admin dashboard and student authentication.",
    longDescription:
      "Built as part of my MCA curriculum, this project involved creating a full-stack web application that enables students to submit their projects, view other students' work, and allows faculty members to review and grade submissions. The application features a real-time dashboard for project submissions, comments, and collaboration.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "REST API", "Material UI"],
    image: placeholderImage,
    link: "#",
    github: "https://github.com/ridamraj",
    category: "Web Development",
  },
  {
    type: "featured",
    title: "Real-time Network Monitoring System",
    description:
      "A C++ based application for monitoring network traffic and visualizing performance metrics in real-time.",
    longDescription:
      "Developed as a networking project, this application captures network packets, analyzes them, and displays real-time statistics. It was implemented in C++ using socket programming and includes features like protocol analysis, bandwidth visualization, and alert notifications for unusual network activity.",
    technologies: ["C++", "Socket Programming", "Qt Framework", "System Design", "Networking"],
    image: placeholderImage,
    link: "#",
    github: "https://github.com/ridamraj",
    category: "System Programming",
  },
  {
    type: "personal",
    title: "Linux System Optimization Script",
    description: "A bash script that automates the optimization and security hardening of Linux systems.",
    technologies: ["Bash", "Linux", "Security", "Automation", "System Administration"],
    image: placeholderImage,
    link: "#",
    github: "https://github.com/ridamraj",
    category: "DevOps",
  },
  {
    type: "personal",
    title: "Video Editing Pipeline",
    description:
      "Automated video editing pipeline built with FFmpeg that processes raw footage, applies filters, and exports videos.",
    technologies: ["FFmpeg", "Python", "Bash", "Media Processing"],
    image: placeholderImage,
    link: "#",
    github: "https://github.com/ridamraj",
    category: "Media Production",
  },
  {
    type: "portfolio",
    title: "Network Analyzer",
    description: "Real-time network traffic analyzer with packet inspection capabilities.",
    technologies: ["C++", "Networking", "Packet Analysis"],
    image: placeholderImage,
    github: "https://github.com/ridamraj",
  },
  {
    type: "portfolio",
    title: "System Monitor",
    description: "Linux system monitoring application with resource usage visualization.",
    technologies: ["C", "Linux", "System Calls"],
    image: placeholderImage,
    github: "https://github.com/ridamraj",
  },
]

const Projects = () => {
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
      transition: {
        duration: 0.5,
        ease: [0.43, 0.13, 0.23, 0.96],
      },
    },
  }

  // Featured projects
  const featuredProjects = projectData.filter((project) => project.type === "featured")
  const personalProjects = projectData.filter((project) => project.type === "personal")
  const portfolioProjects = projectData.filter((project) => project.type === "portfolio")

  return (
    <section ref={ref} id="projects" className="py-20 bg-background/50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <motion.div className="container mx-auto px-4" style={{ y: useTransform(scrollYProgress, [0, 1], [0, 50]) }}>
        <div className="max-w-6xl mx-auto">
          <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
                  My Projects
                </span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore some of my most challenging and rewarding projects
              </p>
            </motion.div>

            <Tabs defaultValue="featured" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
              </TabsList>

              <TabsContent value="featured">
                <div className="space-y-16">
                  {featuredProjects.map((project, index) => (
                    <motion.div key={index} variants={itemVariants}>
                      <div
                        className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 0 ? "md:grid-flow-dense" : ""}`}
                      >
                        {/* Image */}
                        <motion.div
                          className={`relative overflow-hidden rounded-xl border border-border/50 ${index % 2 === 1 ? "md:order-2" : ""}`}
                          whileHover={{ scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                          <div className="relative h-80">
                            <Image
                              src={project.image || "/placeholder.svg"}
                              alt={project.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        </motion.div>

                        {/* Content */}
                        <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                          <Badge className="mb-4">{project.category}</Badge>
                          <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                          <p className="text-muted-foreground mb-4">{project.description}</p>
                          <p className="text-sm mb-6">{project.longDescription}</p>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies.map((tech, i) => (
                              <Badge key={i} variant="secondary" className="bg-background">
                                <tech className="w-3 h-3 mr-1" />
                                {tech}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-4">
                            {project.link && (
                              <Button asChild variant="default" className="group">
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                  Live Demo
                                  <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                              </Button>
                            )}

                            <Button asChild variant="outline">
                              <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="mr-2 h-4 w-4" />
                                Source Code
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="personal">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {personalProjects.map((project, index) => (
                    <motion.div key={index} variants={itemVariants} whileHover={{ y: -8 }} className="h-full">
                      <div className="relative overflow-hidden rounded-xl border border-border/50 group h-full flex flex-col">
                        {/* Image */}
                        <div className="relative h-48">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </div>

                        {/* Content */}
                        <div className="p-6 bg-background flex-grow flex flex-col">
                          <div className="mb-auto">
                            <Badge className="mb-3 bg-accent/10 text-accent">{project.category}</Badge>
                            <h3 className="font-bold text-xl mb-2">{project.title}</h3>
                            <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {project.technologies.map((tech, i) => (
                                <Badge key={i} variant="secondary" className="bg-background text-xs">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-3 mt-4">
                            {project.link && (
                              <Button size="sm" variant="default" asChild>
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-3.5 w-3.5 mr-1" />
                                  Demo
                                </a>
                              </Button>
                            )}
                            <Button size="sm" variant="outline" asChild>
                              <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="h-3.5 w-3.5 mr-1" />
                                Code
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="portfolio">
                <motion.div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
                  variants={containerVariants}
                >
                  {portfolioProjects.map((project, index) => (
                    <motion.div key={index} variants={itemVariants} className="group">
                      <div className="relative overflow-hidden rounded-xl border border-border/50 bg-background/80 backdrop-blur-sm aspect-square">
                        {/* Image */}
                        <div className="absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                          />
                        </div>

                        {/* Content overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <h3 className="font-medium text-sm mb-1">{project.title}</h3>
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{project.description}</p>

                            <div className="flex justify-between items-center">
                              <div className="flex flex-wrap gap-1">
                                {project.technologies.slice(0, 2).map((tech, i) => (
                                  <Badge key={i} variant="secondary" className="bg-accent/10 text-accent text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>

                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all"
                                asChild
                              >
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-4 w-4" />
                                </a>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            </Tabs>

            <motion.div variants={itemVariants} className="mt-16 flex justify-center">
              <Button size="lg" asChild>
                <Link href="/contact" className="group">
                  Contact Me
                  <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Projects
