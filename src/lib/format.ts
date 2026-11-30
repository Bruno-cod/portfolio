import type { ProjectPeriod, StackItem } from "@/types/project";

// Nomes fixos (sem Intl) → mesmo resultado no servidor e no navegador.
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function formatMonth(value: string) {
  const [year, month] = value.split("-");
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : year;
}

/** "2025-08" → "ago 2025 – jun 2026" | "ago 2025 – atual" */
export function formatPeriod({ start, end }: ProjectPeriod) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "atual"}`;
}

export const stackCategoryLabels: Record<NonNullable<StackItem["category"]>, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Banco de dados",
  devops: "Infra & Deploy",
  testing: "Testes",
  tooling: "Ferramentas",
  other: "Integrações & Outros",
};

const categoryOrder = Object.keys(stackCategoryLabels) as Array<keyof typeof stackCategoryLabels>;

/** Agrupa a stack por categoria, na ordem de stackCategoryLabels. */
export function groupStack(stack: StackItem[]) {
  return categoryOrder
    .map((category) => ({
      category,
      label: stackCategoryLabels[category],
      items: stack.filter((s) => (s.category ?? "other") === category),
    }))
    .filter((group) => group.items.length > 0);
}
