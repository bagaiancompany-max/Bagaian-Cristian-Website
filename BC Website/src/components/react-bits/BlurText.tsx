import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

type BlurTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  animateBy?: "words" | "letters";
};

export default function BlurText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  animateBy = "words",
}: BlurTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const parts = animateBy === "letters" ? Array.from(text) : text.split(" ");

  return (
    <span aria-label={text} className={cn("inline-flex flex-wrap justify-center", className)}>
      {parts.map((part, index) => (
        <motion.span
          aria-hidden="true"
          className="inline-block will-change-[filter,opacity,transform]"
          initial={shouldReduceMotion ? false : { opacity: 0, filter: "blur(12px)", y: 10 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            delay: delay + index * stagger,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          key={`${part}-${index}`}
        >
          {part === " " ? "\u00A0" : part}
          {animateBy === "words" && index < parts.length - 1 ? "\u00A0" : null}
        </motion.span>
      ))}
    </span>
  );
}