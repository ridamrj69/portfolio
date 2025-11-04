"use client";

import { useRef } from "react";
import Image from "next/image";
import { Trophy, Gamepad, Monitor, Mail, Code, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";

const profileImage = "/ridham_profile_picture.jpeg";

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 bg-gradient-to-b from-white to-blue-50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div variants={itemVariants} className="flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl" />
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-primary/30">
                  <Image
                    src={
                      profileImage ||
                      "/placeholder.svg?height=400&width=400&query=professional%20portrait"
                    }
                    alt="Ridam Raj"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                About{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Me
                </span>
              </h2>

              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                I'm Ridam Raj, an ambitious MCA student at Lovely Professional
                University with a strong foundation in Computer Applications. My
                passion for technology and problem-solving drives me to
                constantly expand my knowledge in areas like C++, SDLC,
                Networking, Linux, and Video Editing.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white rounded-lg p-4 border border-primary/10 hover:border-primary/30 transition-colors">
                  <Monitor className="h-6 w-6 text-primary mb-2" />
                  <h3 className="font-semibold text-sm mb-1 text-foreground">
                    Technical Skills
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    C++, SDLC, Linux, Video Editing
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-primary/10 hover:border-primary/30 transition-colors">
                  <Trophy className="h-6 w-6 text-primary mb-2" />
                  <h3 className="font-semibold text-sm mb-1 text-foreground">
                    Achievements
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    MOTOGP Competition
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-primary/10 hover:border-primary/30 transition-colors">
                  <Gamepad className="h-6 w-6 text-primary mb-2" />
                  <h3 className="font-semibold text-sm mb-1 text-foreground">
                    Hobbies
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Gaming, Traveling, Riding
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-primary/10 hover:border-primary/30 transition-colors">
                  <Code className="h-6 w-6 text-primary mb-2" />
                  <h3 className="font-semibold text-sm mb-1 text-foreground">
                    Hackathon
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    TechBuzz Participant
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Button className="bg-primary hover:bg-primary/90">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </Button>
                <Button
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary/5 bg-transparent"
                >
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
