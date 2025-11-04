"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, Mail, Github, Linkedin, MapPin } from "lucide-react"
import { motion, useInView } from "framer-motion"

const Contact = () => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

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

  const contactLinks = [
    { icon: Mail, label: "Email", value: "ridamraj@example.com", href: "mailto:ridamraj@example.com" },
    { icon: Linkedin, label: "LinkedIn", value: "/in/ridamraj", href: "https://linkedin.com/in/ridamraj" },
    { icon: Github, label: "GitHub", value: "github.com/RidamRaj", href: "https://github.com/RidamRaj" },
    { icon: MapPin, label: "Location", value: "Punjab, India", href: "#" },
  ]

  return (
    <section ref={ref} id="contact" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Get in{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Feel free to reach out for collaborations or just a friendly hello
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-xl border border-primary/20 p-8">
                <h3 className="text-2xl font-bold mb-6 text-foreground">Send Me a Message</h3>
                <form className="space-y-4">
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border-primary/20"
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-primary/20"
                  />
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="border-primary/20 h-32"
                  />
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <div className="space-y-4">
                {contactLinks.map((contact, index) => {
                  const Icon = contact.icon
                  return (
                    <a key={index} href={contact.href} target="_blank" rel="noopener noreferrer" className="block">
                      <div className="bg-white rounded-xl border border-primary/20 p-6 hover:border-primary/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{contact.label}</p>
                            <p className="text-sm text-muted-foreground">{contact.value}</p>
                          </div>
                        </div>
                      </div>
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
