"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type FocusEvent } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLenis } from "lenis/react";
import CardDoodles from "@/components/CardDoodles";
import { projects } from "@/lib/content";

type Project = (typeof projects)[number];

function Card({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const behind = projects.length - 1 - index;
  // Each card shrinks a little as the ones after it slide over.
  const scale = useTransform(progress, [index / projects.length, 1], [1, reduce ? 1 : 1 - behind * 0.05]);

  // A card under the stack is hidden, so keyboard focus scrolls back to where it sits on top.
  function reveal(event: FocusEvent<HTMLElement>) {
    if (!event.target.matches(":focus-visible")) return;
    const card = event.currentTarget;
    const list = card.parentElement!;
    let top = list.getBoundingClientRect().top + window.scrollY;
    for (let el = list.firstElementChild; el && el !== card; el = el.nextElementSibling) {
      top += (el as HTMLElement).offsetHeight + parseFloat(getComputedStyle(list).rowGap);
    }
    top -= parseFloat(getComputedStyle(card).top);
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top });
  }

  return (
    <article className="project" id={project.id} style={{ "--i": index } as CSSProperties} onFocus={reveal}>
      <motion.div className={`card ${project.tone}`} style={{ scale }}>
        <div className="project-info">
          <h3 translate="no">{project.name}</h3>
          <p>{project.kind}</p>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">
            {project.domain}
          </a>
        </div>
        <CardDoodles index={index} />
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="frame" aria-label={`Visit ${project.name}`}>
          {project.screens.map((screen, i) => (
            <motion.div
              key={screen.src}
              className={screen.width > screen.height ? "screen-wide" : "screen-phone"}
              initial={{ y: 90 + i * 90 }}
              whileInView={{ y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: i * 0.08 }}
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                width={screen.width}
                height={screen.height}
                sizes={screen.width > screen.height ? "(max-width: 900px) 85vw, 800px" : "300px"}
              />
            </motion.div>
          ))}
        </a>
      </motion.div>
    </article>
  );
}

export default function WorkStack() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start start", "end end"] });

  return (
    <MotionConfig reducedMotion="user">
      <div className="work" ref={list}>
        {projects.map((project, index) => (
          <Card key={project.id} project={project} index={index} progress={scrollYProgress} />
        ))}
      </div>
    </MotionConfig>
  );
}
