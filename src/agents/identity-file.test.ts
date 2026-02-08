import { describe, expect, it } from "vitest";
import { parseIdentityMarkdown } from "./identity-file.js";

describe("parseIdentityMarkdown", () => {
  it("ignores identity template placeholders", () => {
    const content = `
# IDENTITY.md - Who Am I?

- **Name:** *(pick something you like)*
- **Creature:** *(AI? robot? familiar? ghost in the machine? something weirder?)*
- **Vibe:** *(how do you come across? sharp? warm? chaotic? calm?)*
- **Emoji:** *(your signature - pick one that feels right)*
- **Avatar:** *(workspace-relative path, http(s) URL, or data URI)*
`;
    const parsed = parseIdentityMarkdown(content);
    expect(parsed).toEqual({});
  });

  it("parses explicit identity values", () => {
    const content = `
- **Name:** Samantha
- **Creature:** Robot
- **Vibe:** Warm
- **Emoji:** :robot:
- **Avatar:** avatars/openclaw.png
`;
    const parsed = parseIdentityMarkdown(content);
    expect(parsed).toEqual({
      name: "Samantha",
      creature: "Robot",
      vibe: "Warm",
      emoji: ":robot:",
      avatar: "avatars/openclaw.png",
    });
  });

  it("strips trailing descriptions after em-dash", () => {
    const content = `
- **Name:** K2
- **Avatar:** assets/avatar.jpg — Red crab-droid hybrid with circuit board background and "K2" branding
`;
    const parsed = parseIdentityMarkdown(content);
    expect(parsed).toEqual({
      name: "K2",
      avatar: "assets/avatar.jpg",
    });
  });

  it("strips backticks from values", () => {
    const content = `
- **Name:** \`K2\`
- **Avatar:** \`assets/avatar.jpg\`
`;
    const parsed = parseIdentityMarkdown(content);
    expect(parsed).toEqual({
      name: "K2",
      avatar: "assets/avatar.jpg",
    });
  });

  it("handles backticks AND description", () => {
    const content = `
- **Name:** \`K2\` — The robot
- **Avatar:** \`assets/avatar.jpg\` — Red crab-droid
`;
    const parsed = parseIdentityMarkdown(content);
    expect(parsed).toEqual({
      name: "K2",
      avatar: "assets/avatar.jpg",
    });
  });
});
