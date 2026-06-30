import { type ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
};

export default function SplitText({
  text,
  as: Tag = "span",
  className,
  charClassName,
  delay = 0,
  stagger = 0.035,
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Tag aria-label={text} className={cn("inline-block", className)}>
      {Array.from(text).map((character, index) => (
        <motion.span
          aria-hidden="true"
          className={cn("inline-block will-change-transform", charClassName)}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26, rotateX: -32 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: delay + index * stagger,
            duration: 0.72,
            ease: [0.22, 1, 0.36, 1],
          }}
          key={`${character}-${index}`}
        >
          {character === " " ? "\u00A0" : character}
        </motion.span>
      ))}
    </Tag>
  );
}