import { describe, expect, it } from "vitest";
import { workserGlobalDir } from "../src/config";

// 3 Dec 2026: the CLI always used ~/.workser, so a development app's agent synced through the installed app.
describe("workserGlobalDir", () => {
  it("keeps ~/.workser outside the dev scripts", () => {
    expect(workserGlobalDir({}, "/h")).toBe("/h/.workser");
    expect(workserGlobalDir({ NODE_ENV: "development" }, "/h")).toBe("/h/.workser");
  });
  it("uses ~/.workser-dev for a run the dev scripts started", () => {
    expect(workserGlobalDir({ NODE_ENV: "development", WORKSER_ENV: "dev" }, "/h")).toBe("/h/.workser-dev");
    expect(workserGlobalDir({ NODE_ENV: "development", WORKSER_ENV: "local" }, "/h")).toBe("/h/.workser-dev");
  });
  it("lets WORKSER_HOME win", () => {
    expect(workserGlobalDir({ WORKSER_HOME: "/x/.workser-dev", NODE_ENV: "production" }, "/h")).toBe("/x/.workser-dev");
  });
});
