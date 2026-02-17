"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CHARS = "-_~`!@#$%^&*()+=[]{}|;:,.<>?/";

export const TextScramble = ({
  children,
  className,
  delay = 0,
}: {
  children: string;
  className?: string;
  delay?: number;
}) => {
  const [displayText, setDisplayText] = useState(children);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const start = async () => {
      await new Promise((resolve) => setTimeout(resolve, delay * 1000));

      let iteration = 0;
      clearInterval(interval);

      interval = setInterval(() => {
        setDisplayText(() =>
          children
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return children[index];
              }
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );

        if (iteration >= children.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 30);
    };

    start();

    return () => clearInterval(interval);
  }, [children, delay]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {displayText}
    </motion.span>
  );
};
