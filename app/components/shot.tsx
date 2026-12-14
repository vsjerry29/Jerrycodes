import Image from "next/image";
import type { Project } from "../projects";

export function Shot({ project, sizes, eager = false, decorative = false }: {
  project: Project;
  sizes: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  const alt = decorative ? "" : `Live website screenshot of ${project.name}`;
  return <Image className="shot-image" src={project.image} alt={alt} width={1800} height={1125} sizes={sizes} loading={eager ? "eager" : undefined} />;
}

