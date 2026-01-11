import { motion } from "framer-motion";
import { ExternalLink, Github, Zap, Brain, BarChart3, Globe, Shield, ListTodo } from "lucide-react";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  mlComponents?: string[];
  highlight: string;
  icon: React.ReactNode;
  gradient: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "AI-Powered Business Automation Platform",
    subtitle: "🔥 Flagship Project",
    description: "A comprehensive web platform that automates business workflows using AI and integrations, featuring a drag-and-drop workflow builder and intelligent decision engine.",
    features: [
      "Auto-reply emails & WhatsApp",
      "Lead qualification using ML",
      "Document parsing (PDF invoices, forms)",
      "AI decision engine with OpenAI integration",
      "Webhooks + APIs (Stripe, Twilio, Gmail)"
    ],
    techStack: ["React", "Next.js", "Node.js", "Django", "PostgreSQL", "Bull/Celery"],
    mlComponents: ["NLP classification model"],
    highlight: "Shows real automation value • Combines full-stack + ML + integrations • Looks like a real SaaS product",
    icon: <Zap className="w-6 h-6" />,
    gradient: "from-orange-500 to-red-600"
  },
  {
    id: 2,
    title: "Smart Customer Support Chatbot",
    subtitle: "ML Learning Loop",
    description: "An intelligent chatbot that evolves over time by learning from user interactions, featuring continuous improvement through admin feedback.",
    features: [
      "Web chat interface",
      "Intent classification",
      "Sentiment analysis",
      "Auto-routing to human agents",
      "Admin panel for model retraining",
      "Conversation analytics dashboard"
    ],
    techStack: ["React", "Python", "Flask", "PostgreSQL"],
    mlComponents: ["NLP intent classification", "Sentiment analysis", "Continuous learning pipeline"],
    highlight: "Demonstrates applied ML • Shows model lifecycle understanding • Production-ready solution",
    icon: <Brain className="w-6 h-6" />,
    gradient: "from-purple-500 to-pink-600"
  },
  {
    id: 3,
    title: "AI-Driven Sales & Lead Scoring System",
    subtitle: "Revenue-Focused ML",
    description: "A sophisticated system that predicts lead conversion probability using machine learning, enabling data-driven sales decisions.",
    features: [
      "CRM-style dashboard",
      "ML-powered lead scoring",
      "Automated follow-ups",
      "Email & WhatsApp automation",
      "Sales performance analytics"
    ],
    techStack: ["React", "Node.js", "Python", "PostgreSQL"],
    mlComponents: ["Classification/regression model", "Feature engineering", "Model evaluation (precision, recall)"],
    highlight: "Direct business impact • Data-driven decision making • Revenue-focused ML application",
    icon: <BarChart3 className="w-6 h-6" />,
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    id: 4,
    title: "Automated Website Builder",
    subtitle: "AI Content Generator",
    description: "A platform that creates complete websites automatically based on user input, including AI-generated layouts, copywriting, and images.",
    features: [
      "Question-based website generation",
      "AI layout & copywriting",
      "Auto-deployment to Netlify/Vercel",
      "CMS-like editor",
      "Domain & hosting automation",
      "SEO optimization"
    ],
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "OpenAI API"],
    highlight: "Combines AI + automation + frontend • Startup-quality product • Extremely portfolio-friendly",
    icon: <Globe className="w-6 h-6" />,
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    id: 5,
    title: "Fraud & Anomaly Detection System",
    subtitle: "ML-Heavy Security",
    description: "A robust system that detects unusual or fraudulent behavior in transactions using advanced machine learning algorithms.",
    features: [
      "Data ingestion pipeline",
      "Real-time alerts",
      "Admin dashboard",
      "Anomaly visualization"
    ],
    techStack: ["Python", "React", "PostgreSQL", "TensorFlow"],
    mlComponents: ["Isolation Forest", "Autoencoders", "Time-series anomaly detection"],
    highlight: "Serious ML implementation • Used in fintech & cybersecurity • High-paying domain relevance",
    icon: <Shield className="w-6 h-6" />,
    gradient: "from-red-500 to-rose-600"
  },
  {
    id: 6,
    title: "Intelligent Task & Productivity Assistant",
    subtitle: "AI-Powered Planning",
    description: "An AI assistant that intelligently plans, prioritizes, and automates tasks while learning from user behavior patterns.",
    features: [
      "Smart task management",
      "ML-powered prioritization",
      "Calendar integration",
      "Email parsing → auto-task creation",
      "Daily productivity insights"
    ],
    techStack: ["React", "Node.js", "Python", "PostgreSQL"],
    mlComponents: ["Recommendation system", "NLP for task extraction", "User behavior analysis"],
    highlight: "Shows recommendation systems • NLP for practical use • Behavior analysis expertise",
    icon: <ListTodo className="w-6 h-6" />,
    gradient: "from-cyan-500 to-blue-600"
  }
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="glass-card p-6 md:p-8 h-full hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
        {/* Gradient glow on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
        
        {/* Header */}
        <div className="flex items-start gap-4 mb-6 relative">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient} text-white shrink-0`}>
            {project.icon}
          </div>
          <div>
            <span className="text-xs font-medium text-primary uppercase tracking-wider">{project.subtitle}</span>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mt-1">{project.title}</h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

        {/* Features */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* ML Components if any */}
        {project.mlComponents && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Brain className="w-4 h-4 text-accent" />
              ML Components
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.mlComponents.map((comp, i) => (
                <span key={i} className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent-foreground border border-accent/30">
                  {comp}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, i) => (
              <span key={i} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Highlight */}
        <div className={`p-4 rounded-xl bg-gradient-to-r ${project.gradient} bg-opacity-10 border border-white/5`}>
          <p className="text-sm text-foreground/90">✨ {project.highlight}</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ExternalLink className="w-4 h-4" />
            View Project
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
          >
            <Github className="w-4 h-4" />
            Source
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of innovative solutions combining full-stack development, automation, and machine learning
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
