import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const AGENTS_DIR = join(process.cwd(), ".github", "agents");

function readMarkdown(path: string): string {
  return readFileSync(path, "utf-8");
}

describe("agents-consistency", () => {
  it("все профили .agent.md присутствуют в ABOUT.md", () => {
    const about = readMarkdown(join(process.cwd(), "ABOUT.md"));
    const agents = readdirSync(AGENTS_DIR)
      .filter((f) => f.endsWith(".agent.md"))
      .map((f) => f.replace(".agent.md", ""));

    for (const agent of agents) {
      expect(about).toContain(agent);
    }
  });

  it("все профили .agent.md присутствуют в ABOUT_RU.md", () => {
    const about = readMarkdown(join(process.cwd(), "ABOUT_RU.md"));
    const agents = readdirSync(AGENTS_DIR)
      .filter((f) => f.endsWith(".agent.md"))
      .map((f) => f.replace(".agent.md", ""));

    for (const agent of agents) {
      expect(about).toContain(agent);
    }
  });

  it("раздел Agents присутствует в ABOUT.md", () => {
    const about = readMarkdown(join(process.cwd(), "ABOUT.md"));
    expect(about).toMatch(/##\s+Agents\s+/);
  });

  it("раздел Агенты присутствует в ABOUT_RU.md", () => {
    const about = readMarkdown(join(process.cwd(), "ABOUT_RU.md"));
    expect(about).toMatch(/##\s+Агенты\s+/);
  });
});
