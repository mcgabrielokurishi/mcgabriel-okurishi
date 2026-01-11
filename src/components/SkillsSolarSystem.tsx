import { useState, useRef } from "react";
import { motion } from "framer-motion";

interface SkillOrbit {
  name: string;
  icon: string;
  orbitRadius: number;
  duration: number;
  startAngle: number;
  category: "language" | "frontend" | "backend" | "database" | "tool" | "ml";
}

const skills: SkillOrbit[] = [
  // Inner orbit - Core Languages
  { name: "Python", icon: "🐍", orbitRadius: 100, duration: 20, startAngle: 0, category: "language" },
  { name: "JavaScript", icon: "⚡", orbitRadius: 100, duration: 20, startAngle: 90, category: "language" },
  { name: "TypeScript", icon: "💎", orbitRadius: 100, duration: 20, startAngle: 180, category: "language" },
  { name: "PHP", icon: "🐘", orbitRadius: 100, duration: 20, startAngle: 270, category: "language" },
  
  // Second orbit - Frontend
  { name: "React", icon: "⚛️", orbitRadius: 160, duration: 25, startAngle: 30, category: "frontend" },
  { name: "Next.js", icon: "▲", orbitRadius: 160, duration: 25, startAngle: 120, category: "frontend" },
  { name: "HTML", icon: "📄", orbitRadius: 160, duration: 25, startAngle: 210, category: "frontend" },
  { name: "CSS", icon: "🎨", orbitRadius: 160, duration: 25, startAngle: 300, category: "frontend" },
  
  // Third orbit - Backend
  { name: "Node.js", icon: "🟢", orbitRadius: 220, duration: 30, startAngle: 15, category: "backend" },
  { name: "Laravel", icon: "🔺", orbitRadius: 220, duration: 30, startAngle: 90, category: "backend" },
  { name: "Django", icon: "🎸", orbitRadius: 220, duration: 30, startAngle: 165, category: "backend" },
  { name: "Flask", icon: "🧪", orbitRadius: 220, duration: 30, startAngle: 240, category: "backend" },
  { name: "REST API", icon: "🔗", orbitRadius: 220, duration: 30, startAngle: 315, category: "backend" },
  
  // Fourth orbit - ML/AI
  { name: "TensorFlow", icon: "🧠", orbitRadius: 280, duration: 35, startAngle: 0, category: "ml" },
  { name: "Pandas", icon: "🐼", orbitRadius: 280, duration: 35, startAngle: 72, category: "ml" },
  { name: "NumPy", icon: "🔢", orbitRadius: 280, duration: 35, startAngle: 144, category: "ml" },
  { name: "Sklearn", icon: "📊", orbitRadius: 280, duration: 35, startAngle: 216, category: "ml" },
  { name: "ML", icon: "🤖", orbitRadius: 280, duration: 35, startAngle: 288, category: "ml" },
  
  // Outer orbit - Tools & Databases
  { name: "PostgreSQL", icon: "🐘", orbitRadius: 340, duration: 40, startAngle: 20, category: "database" },
  { name: "MySQL", icon: "🗄️", orbitRadius: 340, duration: 40, startAngle: 80, category: "database" },
  { name: "Git", icon: "📦", orbitRadius: 340, duration: 40, startAngle: 140, category: "tool" },
  { name: "Linux", icon: "🐧", orbitRadius: 340, duration: 40, startAngle: 200, category: "tool" },
  { name: "GCP", icon: "☁️", orbitRadius: 340, duration: 40, startAngle: 260, category: "tool" },
  { name: "VS Code", icon: "💻", orbitRadius: 340, duration: 40, startAngle: 320, category: "tool" },
];

const categoryColors = {
  language: "from-cyan-400 to-blue-500",
  frontend: "from-purple-400 to-pink-500",
  backend: "from-green-400 to-emerald-500",
  database: "from-orange-400 to-amber-500",
  tool: "from-slate-400 to-slate-500",
  ml: "from-rose-400 to-red-500",
};

const OrbitRing = ({ radius }: { radius: number }) => (
  <div
    className="absolute rounded-full border border-primary/10"
    style={{
      width: radius * 2,
      height: radius * 2,
      left: `calc(50% - ${radius}px)`,
      top: `calc(50% - ${radius}px)`,
    }}
  />
);

const SkillNode = ({ 
  skill, 
  onHover, 
  onLeave,
  onClick,
}: { 
  skill: SkillOrbit; 
  onHover: (skill: SkillOrbit, element: HTMLDivElement) => void;
  onLeave: () => void;
  onClick: (skill: SkillOrbit, element: HTMLDivElement) => void;
}) => {
  const startAngleRad = (skill.startAngle * Math.PI) / 180;
  
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 pointer-events-none"
      style={{
        width: skill.orbitRadius * 2,
        height: skill.orbitRadius * 2,
        marginLeft: -skill.orbitRadius,
        marginTop: -skill.orbitRadius,
      }}
      animate={{
        rotate: [0, 360],
      }}
      transition={{
        duration: skill.duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <motion.div
        className={`absolute flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${categoryColors[skill.category]} shadow-lg cursor-pointer pointer-events-auto`}
        style={{
          left: skill.orbitRadius + Math.cos(startAngleRad) * skill.orbitRadius - 20,
          top: skill.orbitRadius + Math.sin(startAngleRad) * skill.orbitRadius - 20,
        }}
        whileHover={{ scale: 1.3 }}
        onHoverStart={(e) => onHover(skill, e.target as HTMLDivElement)}
        onHoverEnd={onLeave}
        onClick={(e) => onClick(skill, e.currentTarget as HTMLDivElement)}
        animate={{
          rotate: [0, -360],
        }}
        transition={{
          duration: skill.duration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="text-lg">{skill.icon}</span>
      </motion.div>
    </motion.div>
  );
};

const SkillsSolarSystem = () => {
  const orbitRadii = [100, 160, 220, 280, 340];
  const [activeSkill, setActiveSkill] = useState<SkillOrbit | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [isClicked, setIsClicked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateTooltipPosition = (element: HTMLDivElement) => {
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();
      setTooltipPosition({
        x: elementRect.left + elementRect.width / 2 - containerRect.left,
        y: elementRect.bottom - containerRect.top + 10,
      });
    }
  };

  const handleHover = (skill: SkillOrbit, element: HTMLDivElement) => {
    if (!isClicked) {
      setActiveSkill(skill);
      updateTooltipPosition(element);
    }
  };

  const handleLeave = () => {
    if (!isClicked) {
      setActiveSkill(null);
    }
  };

  const handleClick = (skill: SkillOrbit, element: HTMLDivElement) => {
    if (isClicked && activeSkill?.name === skill.name) {
      setIsClicked(false);
      setActiveSkill(null);
    } else {
      setIsClicked(true);
      setActiveSkill(skill);
      updateTooltipPosition(element);
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Tech Universe</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A constellation of technologies orbiting around my core expertise
          </p>
        </motion.div>

        <div 
          ref={containerRef}
          className="relative w-full h-[700px] md:h-[800px] flex items-center justify-center"
        >
          {/* Orbit rings */}
          {orbitRadii.map((radius) => (
            <OrbitRing key={radius} radius={radius} />
          ))}

          {/* Center core */}
          <motion.div
            className="absolute z-10 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect"
            animate={{
              boxShadow: [
                "0 0 20px hsl(var(--primary) / 0.4), 0 0 40px hsl(var(--primary) / 0.2)",
                "0 0 30px hsl(var(--primary) / 0.6), 0 0 60px hsl(var(--primary) / 0.3)",
                "0 0 20px hsl(var(--primary) / 0.4), 0 0 40px hsl(var(--primary) / 0.2)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="text-3xl font-bold text-primary-foreground">TM</span>
          </motion.div>

          {/* Skill nodes */}
          {skills.map((skill) => (
            <SkillNode 
              key={skill.name} 
              skill={skill}
              onHover={handleHover}
              onLeave={handleLeave}
              onClick={handleClick}
            />
          ))}

          {/* Fixed tooltip */}
          {activeSkill && (
            <motion.div
              className="absolute z-50 whitespace-nowrap text-sm font-semibold text-foreground bg-card/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-xl border border-primary/30 pointer-events-none"
              style={{
                left: tooltipPosition.x,
                top: tooltipPosition.y,
                transform: "translateX(-50%)",
              }}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
            >
              <span className="mr-2">{activeSkill.icon}</span>
              {activeSkill.name}
            </motion.div>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {Object.entries(categoryColors).map(([category, color]) => (
            <div key={category} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded bg-gradient-to-br ${color}`} />
              <span className="text-sm text-muted-foreground capitalize">{category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSolarSystem;
