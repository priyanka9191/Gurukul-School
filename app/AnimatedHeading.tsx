"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import styles from "./AnimatedHeading.module.css";

type HeadingTag = "h1" | "h2" | "h3";
type AnimatedHeadingProps = {
  as?: HeadingTag;
  children: ReactNode;
  className?: string;
  hero?: boolean;
  id?: string;
};

function splitText(children: ReactNode, nextIndex: { value: number }): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child !== "string" && typeof child !== "number") return child;

    return String(child)
      .split(/(\s+)/)
      .map((token) => {
        if (/^\s+$/.test(token)) return token;

        return (
          <span className={styles.word} key={`word-${nextIndex.value}`}>
            {Array.from(token).map((character) => {
              const index = nextIndex.value++;
              return (
                <span
                  className={styles.character}
                  key={`character-${index}`}
                  style={{ transitionDelay: `${Math.min(index * 16, 480)}ms` }}
                >
                  {character}
                </span>
              );
            })}
          </span>
        );
      });
  });
}

export default function AnimatedHeading({
  as: Tag = "h2",
  children,
  className,
  hero = false,
  id,
}: AnimatedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    heading.classList.add(styles.armed);
    if (!("IntersectionObserver" in window)) {
      heading.classList.add(styles.visible);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        heading.classList.add(styles.visible);
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -24px 0px" },
    );
    observer.observe(heading);

    return () => observer.disconnect();
  }, []);

  const classes = [
    styles.heading,
    hero ? styles.heroHeading : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  const content = hero ? children : splitText(children, { value: 0 });

  return <Tag ref={headingRef} id={id} className={classes}>{content}</Tag>;
}
