import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders the command dashboard", () => {
    render(<App />);
    expect(screen.getAllByText("JARVIS").length).toBeGreaterThan(0);
    expect(screen.getByText("LIVE ACTIVITY")).toBeInTheDocument();
    expect(screen.getByText("MODEL ROUTING")).toBeInTheDocument();
  });
});
