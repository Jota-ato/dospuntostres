"use client";
import { motion, Variants } from "motion/react";
import { Container } from "../layout/container";
import { Highlighted } from "../ui/highlighted";

interface Memory {
  image: string;
  orientation: "left" | "right";
}

const memories: Memory[] = Array.from({ length: 8 }, (_, idx) => ({
  image: `/img/memories/memory${idx + 1}.webp`,
  orientation: idx % 2 === 0 ? "left" : "right",
}));

const cardClipPath =
  'path("M 0 303.5 C 0 292.454 8.995 285.101 20 283.5 L 460 219.5 C 470.085 218.033 480 228.454 480 239.5 L 500 430 C 500 441.046 491.046 450 480 450 L 20 450 C 8.954 450 0 441.046 0 430 Z")';

const imageVariants: Variants = {
  offscreen: {
    y: 300,
    rotate: 0,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
  onscreen: (orientation: "left" | "right") => ({
    y: 24,
    rotate: orientation === "left" ? -8 : 8,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.5,
    },
  }),
};

export function Memories() {
  return (
    <section className="py-12 mb-12 min-h-screen">
      <Container>
        <h2 className="mb-8 text-xl font-semibold">
          No han sido tres años perdidos,{" "}
          <Highlighted>
            han sido los tres años más felices de mi vida.
          </Highlighted>
        </h2>

        <div className="mx-auto flex max-w-lg flex-col">
          {memories.map(({ image, orientation }, idx) => (
            <motion.div
              key={`memory-${idx}`}
              custom={orientation}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ amount: 0.35 }}
              className="relative -mb-24 flex items-center justify-center overflow-hidden pt-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-surface"
                style={{
                  clipPath: cardClipPath,
                }}
              />

              <motion.img
                src={image}
                alt={`Memory ${idx + 1}`}
                variants={imageVariants}
                custom={orientation}
                style={{
                  transformOrigin:
                    orientation === "left" ? "10% 60%" : "90% 60%",
                }}
                className="relative z-10 aspect-3/4 w-70 sm:w-[320px] rounded-2xl object-cover shadow-lg"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
