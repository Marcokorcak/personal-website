"use client";

import { useEffect, useState } from "react";

const sections = ["Home", "Work", "Projects", "Experience", "Contact"];

export function SectionNav({ resume }: { resume: string }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const header = document.querySelector(".mast");
    const targets = sections.map(name => document.getElementById(name.toLowerCase()));
    let frame = 0;
    function update() {
      frame = 0;
      const boundary = Math.max(header?.getBoundingClientRect().bottom ?? 0, 0) + 110;
      const current = targets.filter(target => target && target.getBoundingClientRect().top <= boundary).pop();
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
      setActive(atEnd ? "contact" : current?.id ?? "home");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <nav aria-label="Primary">
    {sections.map(label => {
      const id = label.toLowerCase();
      return <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{label}</a>;
    })}
    <a className="nav-resume" href={resume}>Résumé</a>
  </nav>;
}
