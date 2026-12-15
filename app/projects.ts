import source from "./projects.json";

const categories: Record<string, string> = {
  auroville: "Interactive storytelling",
  "a-day-on-earth": "Scroll-driven film",
  "auro-perfect-vision": "Wellness and booking",
  iris: "Photography and WebGL",
  "psalt-studios": "Creative studio",
  "little-orbit": "Interactive 3D",
  "duffy-boats": "Marine website",
  "red-key-realtors": "Real estate",
};

const projectStack: Record<string, string> = {
  auroville: "React, Next.js, GSAP",
  "auro-perfect-vision": "Next.js, React, Tailwind CSS",
  iris: "Next.js, Three.js, GSAP, WebGL",
  "little-orbit": "React, Three.js, WebGL, GSAP",
};

const recorded = new Set(["auroville", "a-day-on-earth", "iris", "little-orbit"]);

export const projects = source.map((project) => {
  const slug = project.name.split(" — ")[0].toLowerCase().replaceAll(" ", "-");

  return {
    ...project,
    slug,
    category: categories[slug],
    image: `/work/${slug}.webp`,
    mobileImage: `/work/${slug}-mobile.webp`,
    interiorImage: slug === "iris" ? "/work/iris-gallery.webp" : `/work/${slug}-interior.webp`,
    motion: recorded.has(slug) ? `/work/${slug}-motion.mp4` : undefined,
    motionPoster: slug === "little-orbit" ? "/work/little-orbit-configurator.webp" : undefined,
    stack: projectStack[slug],
  };
});

export const featured = ["iris", "a-day-on-earth", "auroville", "little-orbit", "psalt-studios", "auro-perfect-vision", "duffy-boats", "red-key-realtors"]
  .map((slug) => projects.find((project) => project.slug === slug)!);
export type Project = (typeof projects)[number];
export const github = "https://github.com/vsjerry29";
