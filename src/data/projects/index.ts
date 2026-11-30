import type { ProjectCase } from "@/types/project";
import { amentoria } from "./amentoria";
import { avoidGame } from "./avoid-game";
import { deiTilti } from "./dei-tilti";
import { gomesCachacaria } from "./gomes-cachacaria";
import { petRoutine } from "./pet-routine";

/**
 * Estudos de caso — um arquivo por projeto nesta pasta.
 * Narrativas em 1ª pessoa, estruturadas em Problema → Solução →
 * Arquitetura → Desafios → Resultados (requisito CESAR School).
 * A ordem de exibição segue o campo `order`.
 */
const cases: ProjectCase[] = [amentoria, gomesCachacaria, petRoutine, deiTilti, avoidGame];

export const projects: ProjectCase[] = [...cases].sort(
  (a, b) => (a.order ?? Infinity) - (b.order ?? Infinity),
);

export const projectSlugs = projects.map((p) => p.slug);
