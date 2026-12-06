"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import {
  fadeUp,
  reducedMotionVariants,
  revealTransition,
  softScale,
  staggerContainer,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade" | "scale";
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const variants =
    reduce
      ? reducedMotionVariants
      : variant === "scale"
        ? softScale
        : variant === "fade"
          ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
          : fadeUp;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.18, margin: "0px 0px -40px 0px" }}
      variants={variants}
      transition={reduce ? { duration: 0 } : revealTransition(delay)}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={reduce ? reducedMotionVariants : staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduce ? reducedMotionVariants : fadeUp}
      transition={reduce ? { duration: 0 } : revealTransition()}
    >
      {children}
    </motion.div>
  );
}
