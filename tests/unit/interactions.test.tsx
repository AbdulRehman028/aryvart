import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { it, expect, vi } from "vitest";
import { ContactForm } from "../../src/components/ContactForm";
import { ProductDirectory } from "../../src/components/ProductDirectory";

it("filters products without mixing marketplace and AI products", () => {
  render(<ProductDirectory locale="en" />);
  fireEvent.click(screen.getByRole("button", { name: "Marketplace" }));
  expect(screen.getByRole("heading", { name: "BestKaam" })).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Easy Interviewer" }),
  ).not.toBeInTheDocument();
});

it("renders French product directory copy when locale is fr", () => {
  render(<ProductDirectory locale="fr" />);
  fireEvent.click(screen.getByRole("button", { name: "Place de marché" }));
  expect(screen.getByRole("heading", { name: "BestKaam" })).toBeInTheDocument();
});

it("locks the placeholder form so typed text is never lost", () => {
  render(<ContactForm locale="en" loading />);
  expect(screen.getByLabelText("Your name")).toBeDisabled();
});

it("shows delivery unavailability instead of false success", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(JSON.stringify({ error: "not_configured" }), { status: 503 }),
  );
  const { container } = render(<ContactForm brand="aryvart" locale="en" />);
  fireEvent.change(screen.getByLabelText("Your name"), {
    target: { value: "Alex Martin" },
  });
  fireEvent.change(screen.getByLabelText("Work email"), {
    target: { value: "alex@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Company"), {
    target: { value: "Example Company" },
  });
  fireEvent.click(screen.getByRole("combobox", { name: "I’m interested in" }));
  fireEvent.click(screen.getByRole("option", { name: "Product enquiry" }));
  fireEvent.change(screen.getByLabelText("What would you like to explore?"), {
    target: { value: "We would like to discuss a software implementation." },
  });
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.submit(container.querySelector("form")!);
  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent("not available yet"),
  );
  expect(screen.queryByText(/has been delivered/)).not.toBeInTheDocument();
});
