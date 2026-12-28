import { expect, it } from "vitest";
import { getHome } from "../../src/content/home";
import { encodePlan, planMessage } from "../../src/lib/plan";

it("writes the visitor's split into the message", () => {
  const text = planMessage("en", encodePlan("recruitment", [2, 0]));
  expect(text).toContain("Recruitment");
  const [ai, people] = text.split("Your people keep");
  expect(ai).toContain("Invite candidates to interview");
  expect(ai).toContain("Summarise the answers");
  expect(people).toContain("Ask the first-round questions");
});
it("never gives a protected task to AI, even from an edited link", () => {
  const [ai, people] = planMessage("en", "recruitment.012345").split(
    "Your people keep",
  );
  expect(ai).not.toContain("Make the hiring decision");
  expect(people).toContain("Make the hiring decision");
});
it.each(["", "unknown.01", "recruitment", "<script>.1", "recruitment.0a"])(
  "ignores the unknown plan %j",
  (value) => expect(planMessage("en", value)).toBe(""),
);
it("keeps the French homepage in step with the English one", () => {
  const en = getHome("en"),
    fr = getHome("fr");
  expect(fr.moments.map((item) => item.id)).toEqual(
    en.moments.map((item) => item.id),
  );
  const shape = (home: typeof en) =>
    home.split.workflows.map((item) => [
      item.id,
      item.tasks.map((task) => [Boolean(task.ai), Boolean(task.always)]),
    ]);
  expect(shape(fr)).toEqual(shape(en));
});
it("never offers staffing", () => {
  for (const locale of ["en", "fr"] as const)
    expect(JSON.stringify(getHome(locale))).not.toMatch(
      /staffing|offshore|outsourc|externalis/i,
    );
});
