"use client";

import { useEffect } from "react";

// Plays the entrance in globals.css ([data-enter]) each time the visitor changes section.
// Content is only ever hidden from here, so it stays visible without JavaScript.
const SectionMotion = () => {
  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id]");
    const blocksOf = (section: Element) =>
      section.querySelectorAll<HTMLElement>(":scope > .wrap > *");

    // Re-arm only when the whole section is off screen, so nothing blinks out while being read.
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) continue;
        blocksOf(entry.target).forEach((block) => (block.dataset.enter = "wait"));
      }
    });

    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const block = entry.target as HTMLElement;
          if (entry.isIntersecting && block.dataset.enter) block.dataset.enter = "play";
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    sections.forEach((section) => {
      leave.observe(section);
      blocksOf(section).forEach((block) => {
        // On tall screens the next section already peeks in at load; arm it here so it still plays.
        if (block.getBoundingClientRect().top > window.innerHeight * 0.85) block.dataset.enter = "wait";
        enter.observe(block);
      });
    });

    return () => {
      leave.disconnect();
      enter.disconnect();
    };
  }, []);

  return null;
};

export default SectionMotion;
