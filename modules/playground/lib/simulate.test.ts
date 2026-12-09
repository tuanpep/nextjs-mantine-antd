import { expect, it } from "vitest";

import {
  applyStopSequences,
  type ChatSettings,
  estimateTokens,
  requestSnippet,
  simulateReply,
  truncateToTokens,
} from "./simulate";

it("estimates about four characters per token", () => {
  expect(estimateTokens("")).toBe(0);
  expect(estimateTokens("hi")).toBe(1);
  expect(estimateTokens("a".repeat(40))).toBe(10);
});

it("truncates on a word boundary", () => {
  expect(truncateToTokens("short", 10)).toBe("short");
  expect(truncateToTokens("one two three four five", 3)).toBe("one two…");
});

it("echoes the question and model, within max tokens", () => {
  const settings: ChatSettings = {
    systemMessage: "Be concise. Use bullet points.",
    temperature: 0.7,
    maxTokens: 800,
    topP: 1,
    stop: [],
    stream: true,
  };
  const reply = simulateReply("Reset   my password?", settings, "Nimbus 4");
  expect(reply).toContain('"Be concise"');
  expect(reply).toContain('"Reset my password?"');
  expect(reply).toContain("Nimbus 4");
  expect(
    estimateTokens(simulateReply("x", { ...settings, maxTokens: 5 }, "M")),
  ).toBeLessThanOrEqual(6);
});

it("cuts the reply before the earliest stop sequence", () => {
  expect(applyStopSequences("one. two END three", ["END", "two"])).toBe("one.");
  expect(applyStopSequences("no match", ["zzz", ""])).toBe("no match");
});

it("builds request snippets that carry the session settings", () => {
  const settings: ChatSettings = {
    systemMessage: "It's me",
    temperature: 0.2,
    maxTokens: 64,
    topP: 0.9,
    stop: ["###"],
    stream: false,
  };
  const options = {
    endpoint: "https://example.test/chat",
    settings,
    messages: [{ role: "user" as const, content: "Hi" }],
  };
  const curl = requestSnippet("curl", options);
  expect(curl).toContain("It'\\''s me");
  expect(curl).toContain('"top_p":0.9');
  const python = requestSnippet("python", options);
  expect(python).toContain('"stream": False');
  expect(python).not.toContain("false");
  expect(requestSnippet("javascript", options)).toContain('"stop": [');
});
