export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

export type ChatSettings = {
  systemMessage: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  /** Generation stops before the first occurrence of any of these. */
  stop: readonly string[];
  /** Show tokens as they arrive instead of the full reply at once. */
  stream: boolean;
};

/** Cuts `text` before the earliest stop sequence. */
export function applyStopSequences(
  text: string,
  stop: readonly string[],
): string {
  const cut = stop
    .filter((sequence) => sequence !== "")
    .map((sequence) => text.indexOf(sequence))
    .filter((index) => index >= 0);
  return cut.length ? text.slice(0, Math.min(...cut)).trimEnd() : text;
}

/** Rough token estimate (~4 characters per token), at least 1 for non-empty text. */
export function estimateTokens(text: string): number {
  const trimmed = text.trim();
  return trimmed ? Math.max(1, Math.ceil(trimmed.length / 4)) : 0;
}

/** Trims `text` to at most `maxTokens` estimated tokens on a word boundary. */
export function truncateToTokens(text: string, maxTokens: number): string {
  const limit = maxTokens * 4;
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/**
 * Deterministic stand-in for a model reply. It echoes the system message's
 * role and the user's question so the transcript reads naturally.
 */
export function simulateReply(
  prompt: string,
  { systemMessage, maxTokens, stop }: ChatSettings,
  modelName: string,
): string {
  const question = prompt.trim().replace(/\s+/g, " ");
  const persona = systemMessage
    .trim()
    .split(/[.!?\n]/)[0]
    ?.trim();
  const opening = persona
    ? `Following the instruction "${persona}", here is a draft answer.`
    : "Here is a draft answer.";
  const reply = [
    opening,
    `You asked: "${question}".`,
    `${modelName} would normally answer from its training data and any grounding you connect. Connect a live endpoint to get real completions.`,
  ].join("\n\n");
  return applyStopSequences(truncateToTokens(reply, maxTokens), stop);
}

export type CodeLanguage = "curl" | "python" | "javascript";

/** Request snippets that reproduce the current playground session. */
export function requestSnippet(
  language: CodeLanguage,
  {
    endpoint,
    settings,
    messages,
  }: {
    endpoint: string;
    settings: ChatSettings;
    messages: readonly Pick<ChatMessage, "role" | "content">[];
  },
): string {
  const body = {
    messages: [
      { role: "system", content: settings.systemMessage },
      ...messages.map(({ role, content }) => ({ role, content })),
    ],
    temperature: settings.temperature,
    top_p: settings.topP,
    max_tokens: settings.maxTokens,
    ...(settings.stop.length ? { stop: settings.stop } : {}),
    stream: settings.stream,
  };
  const json = JSON.stringify(body, null, 2);
  const url = `${endpoint}?api-version=2026-10-01`;

  if (language === "python") {
    return [
      "import os",
      "import requests",
      "",
      "response = requests.post(",
      `    "${url}",`,
      '    headers={"api-key": os.environ["API_KEY"]},',
      `    json=${json
        .replace(/\n/g, "\n    ")
        .replace(/: true\b/g, ": True")
        .replace(/: false\b/g, ": False")},`,
      ")",
      'print(response.json()["choices"][0]["message"]["content"])',
    ].join("\n");
  }
  if (language === "javascript") {
    return [
      `const response = await fetch("${url}", {`,
      '  method: "POST",',
      "  headers: {",
      '    "Content-Type": "application/json",',
      '    "api-key": process.env.API_KEY,',
      "  },",
      `  body: JSON.stringify(${json.replace(/\n/g, "\n  ")}),`,
      "});",
      "const data = await response.json();",
      "console.log(data.choices[0].message.content);",
    ].join("\n");
  }
  return [
    `curl "${url}" \\`,
    '  -H "Content-Type: application/json" \\',
    '  -H "api-key: $API_KEY" \\',
    `  -d '${JSON.stringify(body).replaceAll("'", "'\\''")}'`,
  ].join("\n");
}
