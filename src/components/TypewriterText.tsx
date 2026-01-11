import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const titles = [
  "Full-Stack Developer",
  "Automation Specialist",
  "Machine Learning Engineer",
  "Deep Learning Engineer"
];

const TypewriterText = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentTitle.length) {
          setDisplayedText(currentTitle.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTitleIndex]);

  return (
    <div className="h-12 md:h-14 flex items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={displayedText}
          className="text-2xl md:text-3xl lg:text-4xl font-semibold gradient-text font-mono"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.8 }}
        >
          {displayedText}
          <span className="typewriter-cursor text-primary ml-1">|</span>
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default TypewriterText;
