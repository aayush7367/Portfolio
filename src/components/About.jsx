import React from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="about" className="section bg-muted/30">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <motion.span
            custom={0}
            variants={fadeIn}
            className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
          >
            About Me
          </motion.span>
          <motion.h2
            custom={1}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            My Background & Experience
          </motion.h2>
          <motion.p
            custom={2}
            variants={fadeIn}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Get to know more about me, my background, and what I do.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl">
              <img 
                alt="Professional portrait of Alex Johnson"
                className="w-full h-auto object-cover"
               src="https://images.unsplash.com/photo-1665113361900-b9720957d41a" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
              </TabsList>
              <TabsContent value="about" className="space-y-4">
                <h3 className="text-xl font-semibold">Who I Am</h3>
                <p className="text-muted-foreground">
                  I'm a passionate developer with over 5 years of experience
                  creating beautiful, functional websites and applications. I
                  specialize in front-end development with a strong focus on
                  user experience and accessibility.
                </p>
                <p className="text-muted-foreground">
                  When I'm not coding, you can find me exploring new
                  technologies, contributing to open-source projects, or enjoying
                  outdoor activities like hiking and photography.
                </p>
                <div className="pt-4">
                  <h4 className="text-lg font-medium mb-3">Connect With Me</h4>
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="" alt="Alex Johnson" />
                      <AvatarFallback>AJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">Alex Johnson</p>
                      <p className="text-sm text-muted-foreground">
                        alex.johnson@example.com
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="experience" className="space-y-6">
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="text-lg font-semibold">
                    Senior Frontend Developer
                  </h3>
                  <p className="text-primary">TechCorp Inc. | 2021 - Present</p>
                  <p className="text-muted-foreground mt-2">
                    Led development of responsive web applications, improved
                    performance by 40%, and mentored junior developers.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="text-lg font-semibold">Web Developer</h3>
                  <p className="text-primary">
                    Digital Solutions Agency | 2018 - 2021
                  </p>
                  <p className="text-muted-foreground mt-2">
                    Developed and maintained client websites, implemented modern
                    UI/UX designs, and collaborated with design teams.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="text-lg font-semibold">
                    Junior Web Developer
                  </h3>
                  <p className="text-primary">
                    StartUp Innovations | 2016 - 2018
                  </p>
                  <p className="text-muted-foreground mt-2">
                    Built responsive websites, fixed bugs, and assisted in
                    implementing new features.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="education" className="space-y-6">
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="text-lg font-semibold">
                    Master's in Computer Science
                  </h3>
                  <p className="text-primary">
                    Tech University | 2014 - 2016
                  </p>
                  <p className="text-muted-foreground mt-2">
                    Specialized in Human-Computer Interaction and Web
                    Technologies.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="text-lg font-semibold">
                    Bachelor's in Software Engineering
                  </h3>
                  <p className="text-primary">
                    State University | 2010 - 2014
                  </p>
                  <p className="text-muted-foreground mt-2">
                    Graduated with honors. Focused on web development and
                    software architecture.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4 py-2">
                  <h3 className="text-lg font-semibold">
                    Certifications & Courses
                  </h3>
                  <ul className="text-muted-foreground mt-2 space-y-1">
                    <li>• Advanced Frontend Development (2022)</li>
                    <li>• UI/UX Design Fundamentals (2020)</li>
                    <li>• Responsive Web Design (2019)</li>
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;