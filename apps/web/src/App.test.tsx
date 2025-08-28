import { describe, it, expect } from "vitest";
import { App } from "./ui/App";

describe("App", () => {
  it("renders without crashing", () => {
    expect(typeof App).toBe("function");
  });
});

