import { motion } from "framer-motion";
import { Code2, Cpu, Sparkles, Rocket } from "lucide-react";

const highlights = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Full-Stack Excellence",
    description: "Building end-to-end solutions from intuitive frontends to robust backends"
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Automation Expert",
    description: "Streamlining workflows and eliminating repetitive tasks through intelligent systems"
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "AI Integration",
    description: "Implementing machine learning models that deliver real business value"
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Innovation Driven",
    description: "Constantly exploring new technologies to push the boundaries of what's possible"
  }
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-muted-foreground text-lg">A brief introduction to who I am and what I do</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Cover Letter Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10"
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Dear Future Collaborator,
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                I am <span className="text-foreground font-semibold">Tah Mcgbariel Okurishi</span>, a passionate 
                Full-Stack Developer and Automation Specialist with a keen interest in Machine Learning and 
                Deep Learning. My journey in technology has been driven by an unwavering curiosity to understand 
                how systems work and how they can be improved.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                With expertise spanning from frontend technologies like <span className="text-primary">React</span> and 
                <span className="text-primary"> Next.js</span> to backend frameworks including 
                <span className="text-primary"> Laravel</span>, <span className="text-primary">Django</span>, and 
                <span className="text-primary"> Flask</span>, I bring a comprehensive approach to software development. 
                My proficiency extends to database management with <span className="text-primary">PostgreSQL</span> and 
                <span className="text-primary"> MySQL</span>, and cloud deployment on 
                <span className="text-primary"> Google App Engine</span>.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                What sets me apart is my ability to integrate AI and automation into real-world applications. 
                Using tools like <span className="text-primary">TensorFlow</span>, 
                <span className="text-primary"> Scikit-learn</span>, <span className="text-primary">Pandas</span>, and 
                <span className="text-primary"> NumPy</span>, I develop intelligent solutions that not only solve 
                problems but anticipate future needs.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-6">
                I am excited about the opportunity to bring my technical skills, creative problem-solving abilities, 
                and passion for innovation to projects that make a meaningful impact.
              </p>

              <p className="text-foreground font-medium">
                Let's build something extraordinary together.
              </p>

              <p className="text-primary font-semibold mt-4">
                — Tah Mcgbariel Okurishi
              </p>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 group hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
