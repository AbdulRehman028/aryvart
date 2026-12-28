import { getHome, type Locale } from "@/content";

/** "recruitment.013" lists the workflow and the task numbers given to AI. */
export function encodePlan(workflow: string, ai: number[]) {
  return `${workflow}.${[...ai].sort().join("")}`;
}
/** Turns a plan from the address bar into message text. Unknown plans give "". */
export function planMessage(locale: Locale, value: string) {
  const match = /^([a-z]{1,20})\.(\d{0,9})$/.exec(value);
  if (!match) return "";
  const { split } = getHome(locale);
  const workflow = split.workflows.find((item) => item.id === match[1]);
  if (!workflow) return "";
  const isAi = (index: number) =>
    match[2].includes(String(index)) && !workflow.tasks[index].always;
  const list = (ai: boolean) =>
    workflow.tasks
      .filter((_, index) => isAi(index) === ai)
      .map((task) => `- ${task.label}`)
      .join("\n") || `- ${split.none}`;
  return `${split.messageIntro} ${workflow.label}\n\n${split.ai}\n${list(true)}\n\n${split.people}\n${list(false)}\n`;
}
