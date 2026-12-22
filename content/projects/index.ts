import type { Project } from "../types";
import { envpass } from "./envpass";
import { studentos } from "./studentos";
import { cision } from "./cision";
import { wardrobeAi } from "./wardrobe-ai";
import { watchwave } from "./watchwave";
import { hack49Global } from "./hack49-global";
import { chessbrain } from "./chessbrain";
import { dermai } from "./dermai";
import { inventyPantryTracker } from "./inventy-pantry-tracker";
import { tubeassist } from "./tubeassist";
import { qrCodeGenerator } from "./qr-code-generator";
import { ipAddressTracker } from "./ip-address-tracker";
import { clipboardApp } from "./clipboard-app";
import { frontendMentor } from "./frontend-mentor";
import { toteCo } from "./tote-co";
import { googleClone } from "./google-clone";
import { justDoIt } from "./just-do-it";
import { markdownPreviewer } from "./markdown-previewer";

/** Every project, in display order. Set `hidden: true` on one to unlist it. */
export const allProjects: Project[] = [
  envpass,
  studentos,
  cision,
  wardrobeAi,
  watchwave,
  hack49Global,
  chessbrain,
  dermai,
  inventyPantryTracker,
  tubeassist,
  qrCodeGenerator,
  ipAddressTracker,
  clipboardApp,
  frontendMentor,
  toteCo,
  googleClone,
  justDoIt,
  markdownPreviewer,
];

export const projects = allProjects.filter((project) => !project.hidden);

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}
