import React from "react";
import { motion } from "framer-motion";
import { Code, Layout, Server, Database, Palette, Layers } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      id: 1,
      title: "Frontend Development",
      icon: <Layout className="h-6 w-6" />,
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React",
        "Vue.js",
        "Tailwind CSS",
        "Responsive Design",
        "Framer Motion",
      ],
    },
    {
      id: 2,
      title: "Backend Development",
      icon: <Server className="h-6 w-6" />,
      skills: [
        "Node.js",
        "Express",
        "RESTful APIs",
        "GraphQL",
        "Authentication",
        "Authorization",
        "Serverless Functions",
      ],
    },
    {
      id: 3,
      title: "Database",
      icon: <Database className="h-6 w-6" />,
      skills: [
        "MongoDB",
        "PostgreSQL",
        "MySQL",
        "Firebase",
        "Supabase",
        "Redis",
        "Data Modeling",
      ],
    },
    {
      id: 4,
      title: "UI/UX Design",
      icon: <Palette className="h-6 w-6" />,
      skills: [
        "Figma",
        "Adobe XD",
        "Wireframing",
        "Prototyping",
        "User Research",
        "Accessibility",
        "Design Systems",
      ],
    },
    {
      id: 5,
      title: "DevOps & Tools",
      icon: <Layers className="h-6 w-6" />,
      skills: [
        "Git",
        "GitHub",
        "CI/CD",
        "Docker",
        "AWS",
        "Vercel",
        "Netlify",
        "Testing",
      ],
    },
    {
      id: 6,
      title: "Programming Languages",
      icon: <Code className="h-6 w-6" />,
      skills: [
        "JavaScript",
        "TypeScript",
        "Python",
        "PHP",
        "Java",
        "C#",
        "Go",
        "Rust",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="section bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            My Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are the technologies and skills I've acquired throughout my
            career.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="skill-tag"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 bg-card border border-border rounded-xl p-8 shadow-md"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Continuous Learning
              </h3>
              <p className="text-muted-foreground mb-6">
                I'm passionate about staying up-to-date with the latest
                technologies and best practices in web development. I regularly
                take courses, attend workshops, and contribute to open-source
                projects to enhance my skills.
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Problem Solving</span>
                  <span className="text-sm text-muted-foreground">95%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "95%" }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Frontend Development</span>
                  <span className="text-sm text-muted-foreground">90%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "90%" }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Backend Development</span>
                  <span className="text-sm text-muted-foreground">85%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">UI/UX Design</span>
                  <span className="text-sm text-muted-foreground">80%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "80%" }}></div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 overflow-hidden rounded-lg">
                <img 
                  alt="Developer working on multiple screens with code"
                  className="w-full h-auto"
                 src="https://images.unsplash.com/photo-1636216248918-918b90e6eaeb" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;