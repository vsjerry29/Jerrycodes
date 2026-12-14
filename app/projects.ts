import source from "./projects.json";

const categories = [
  "Interactive storytelling",
  "Scroll-driven film",
  "Wellness and booking",
  "Photography and WebGL",
  "Creative studio",
  "Interactive 3D",
  "Marine website",
  "Education",
  "School website",
  "Real estate",
];

const projectStack: Record<string, string> = {
  auroville: "React, Next.js, GSAP",
  "auro-perfect-vision": "Next.js, React, Tailwind CSS",
  iris: "Next.js, Three.js, GSAP, WebGL",
  "little-orbit": "React, Three.js, WebGL, GSAP",
  "mother-glory": "React",
};

const recorded = new Set(["auroville", "a-day-on-earth", "iris", "little-orbit"]);

export const projects = source.map((project, index) => {
  const slug = project.name.split(" — ")[0].toLowerCase().replaceAll(" ", "-");

  return {
    ...project,
    slug,
    category: categories[index],
    image: `/work/${slug}.webp`,
    mobileImage: `/work/${slug}-mobile.webp`,
    interiorImage: `/work/${slug}-interior.webp`,
    motion: recorded.has(slug) ? `/work/${slug}-motion.mp4` : undefined,
    stack: projectStack[slug],
  };
});

export const featured = [projects[0], projects[1], projects[3], projects[5]];
export type Project = (typeof projects)[number];
export const email = "vs.suriya2908@gmail.com";
export const linkedin = "https://www.linkedin.com/in/v-suriya-179b31242";
export const github = "https://github.com/vsjerry29";
