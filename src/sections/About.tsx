import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { fadeUp } from "@/animations/fadeUp";
import { staggerContainer, staggerItem } from "@/animations/stagger";
import { Code2, Smartphone, Layout, Sparkles } from "lucide-react";

export function About() {
  return (
    <Container id="about" className="border-t border-border/50">
      <SectionTitle title="About Me" subtitle="Introduction" />
      
      <div className="grid md:grid-cols-2 gap-12 lg:gap-24 mb-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="prose prose-invert prose-lg text-muted-foreground">
            <p className="lead text-foreground text-2xl font-light">
              I am a precision-focused frontend engineer building modern, interactive web applications that leave a lasting impression.
            </p>
            <p>
              Based in Pakistan, I am currently pursuing my BSc in Software Engineering while working as a professional Frontend Developer at Learn2Earn. I specialize in the React and Angular ecosystems, wielding tools like TypeScript and Framer Motion to craft experiences that are both technically robust and visually striking.
            </p>
            <p>
              My approach to development is akin to a watchmaker's discipline: every pixel earns its place, every animation serves a purpose, and performance is never an afterthought. From enterprise dashboards to gamified educational apps like my current STEM Learning App (built with Ionic Angular), I believe in shipping code that is deliberate and purposeful.
            </p>
          </div>
        </motion.div>
        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <div className="aspect-square max-w-md bg-card border border-border p-8 relative flex flex-col justify-end overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
            <div className="absolute -right-20 -top-20 w-64 h-64 border border-primary/20 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <h3 className="text-6xl font-bold text-foreground mb-2">1+</h3>
              <p className="text-primary tracking-widest uppercase text-sm mb-6">Years at Learn2Earn</p>
              
              <div className="space-y-4">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Projects Delivered</span>
                  <span className="text-foreground font-medium">10+</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Live Production Apps</span>
                  <span className="text-foreground font-medium">5+</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Current Role</span>
                  <span className="text-foreground font-medium">Frontend Dev @ Learn2Earn</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* What I Do - Services Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mb-24"
      >
        <h3 className="text-2xl font-bold text-foreground mb-10 text-center">What I Do</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Code2 className="w-8 h-8" />,
              title: "Frontend Development",
              desc: "React, Angular, TypeScript apps"
            },
            {
              icon: <Smartphone className="w-8 h-8" />,
              title: "Mobile Development",
              desc: "Ionic cross-platform apps"
            },
            {
              icon: <Layout className="w-8 h-8" />,
              title: "UI/UX Implementation",
              desc: "Pixel-perfect responsive design"
            },
            {
              icon: <Sparkles className="w-8 h-8" />,
              title: "Animation & Motion",
              desc: "Framer Motion, GSAP animations"
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="bg-card border-x border-b border-border border-t-2 border-t-transparent hover:border-t-primary transition-all p-6 group"
            >
              <div className="text-muted-foreground group-hover:text-primary transition-colors mb-6">
                {service.icon}
              </div>
              <h4 className="text-lg font-bold text-foreground mb-2">{service.title}</h4>
              <p className="text-sm text-muted-foreground">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Career Journey Timeline */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-4xl mx-auto"
      >
        <h3 className="text-2xl font-bold text-foreground mb-12 text-center">My Journey So Far</h3>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {[
            {
              title: "Started Freelancing",
              status: "2023",
              desc: "Began taking on freelance frontend projects, building responsive websites and landing pages for clients on Fiverr."
            },
            {
              title: "Joined Learn2Earn as Frontend Developer",
              status: "2024 — Present",
              desc: "Joined Learn2Earn full-time, building production-grade React and Angular web apps and contributing to live platforms used by real users."
            },
            {
              title: "Built Gamified STEM Learning App",
              status: "2024",
              desc: "Led the frontend development of an Ionic Angular gamified learning platform for children — complete with XP systems, badges, leaderboards, and animated quizzes."
            },
            {
              title: "Delivered Servayni & Dalab Suite",
              status: "2024 — Present",
              desc: "Shipped four live production apps — Servayni customer app, and the full Dalab suite (business dashboard, customer app, rider app) — all deployed and actively used."
            },
            {
              title: "Expanding into Full-Stack",
              status: "Now",
              desc: "Growing beyond frontend — learning backend integration, REST API design, and system architecture to deliver complete end-to-end solutions."
            }
          ].map((item, i) => (
            <motion.div key={i} variants={staggerItem} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(201,162,39,0.2)] group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(201,162,39,0.5)] transition-all">
                <div className="w-2 h-2 bg-primary rounded-full" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-sm border border-border bg-card hover:border-primary/30 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-foreground text-lg">{item.title}</h4>
                </div>
                <div className="text-primary text-xs uppercase tracking-widest mb-2 font-medium">{item.status}</div>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Container>
  );
}