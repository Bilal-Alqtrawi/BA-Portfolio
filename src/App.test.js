import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.setItem("portfolio_locale", "en");
});

test("renders portfolio shell", async () => {
  render(<App />);
  await waitFor(
    () => {
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        /Bilal Alqatrawi/i
      );
    },
    { timeout: 8000 }
  );
}, 10000);

test("offers the CV and opens a featured project in Arabic", async () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("download");
  fireEvent.click(screen.getByRole("button", { name: /العربية/ }));
  expect(document.documentElement.dir).toBe("rtl");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("بلال القطراوي");
  fireEvent.click(screen.getByRole("button", { name: "شهرزاد للسياحة" }));
  expect(await screen.findByRole("dialog", { name: "شهرزاد للسياحة" })).toBeInTheDocument();
});

test("filters the skills list and restores all tools", () => {
  render(<App />);
  const daily = screen.getByRole("button", { name: "Daily tools" });
  expect(screen.getByText("Supabase")).toBeInTheDocument();
  fireEvent.click(daily);
  expect(daily).toHaveAttribute("aria-pressed", "true");
  expect(screen.queryByText("Supabase")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "All tools" }));
  expect(screen.getByText("Supabase")).toBeInTheDocument();
});
