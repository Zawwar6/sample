import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function WorkCard() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("work-card");
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.div
        id="work-card"
        className="work-card-container"
        initial={{ opacity: 0, y: 100 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Left Content Section */}
        <motion.div
          className="work-card-content"
          initial={{ opacity: 0, x: -100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h2
            className="work-title"
            initial={{ opacity: 0, y: -50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Our Work
          </motion.h2>
          <motion.p
            className="work-description"
            initial={{ opacity: 0, y: -30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We have built amazing websites using cutting-edge technologies. Our work is inspired by the best sources, ensuring quality and performance.
          </motion.p>
          <motion.ul
            className="work-list"
            initial={{ opacity: 0, y: 10 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <li>React & Next.js</li>
            <li>Tailwind CSS for sleek design</li>
            <li>Framer Motion for animations</li>
            <li>Optimized for performance</li>
          </motion.ul>
        </motion.div>

        {/* Right Video Section */}
        <motion.div
          className="work-card-video"
          initial={{ opacity: 0, x: 100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.video
            src="/sample.mp4" // Replace with actual video source
            className="work-video"
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} // Zoom effect on hover
            whileTap={{ scale: 0.95 }} // Tap effect
            loop
            autoPlay
            muted
          />
        </motion.div>
      </motion.div>

      <motion.div
        id="work-card"
        className="work-card-container"
        initial={{ opacity: 0, y: 100 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Left Content Section */}
        <motion.div
          className="work-card-content"
          initial={{ opacity: 0, x: -100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h2
            className="work-title"
            initial={{ opacity: 0, y: -50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Our Work
          </motion.h2>
          <motion.p
            className="work-description"
            initial={{ opacity: 0, y: -30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We have built amazing websites using cutting-edge technologies. Our work is inspired by the best sources, ensuring quality and performance.
          </motion.p>
          <motion.ul
            className="work-list"
            initial={{ opacity: 0, y: 10 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <li>React & Next.js</li>
            <li>Tailwind CSS for sleek design</li>
            <li>Framer Motion for animations</li>
            <li>Optimized for performance</li>
          </motion.ul>
        </motion.div>

        {/* Right Video Section */}
        <motion.div
          className="work-card-video"
          initial={{ opacity: 0, x: 100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.video
            src="/sample.mp4" // Replace with actual video source
            className="work-video"
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }} // Zoom effect on hover
            whileTap={{ scale: 0.95 }} // Tap effect
            loop
            autoPlay
            muted
          />
        </motion.div>
      </motion.div>
    </>
  );
}
