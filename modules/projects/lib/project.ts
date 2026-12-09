import { z } from "zod/v4";

export type ProjectSettings = {
  name: string;
  description: string;
  defaultRegion: string;
};

export const projectRegions = [
  "East US",
  "West Europe",
  "Sweden Central",
  "Southeast Asia",
  "Japan East",
] as const;

export const projectFixture: ProjectSettings = {
  name: "Support Copilot",
  description: "Customer support assistant for the help center and live chat.",
  defaultRegion: "East US",
};

export const projectSettingsSchema = z.object({
  name: z.string().trim().min(3, "name").max(60, "name"),
  description: z.string().trim().max(280, "description"),
  defaultRegion: z.enum(projectRegions),
});

export const memberRoles = ["owner", "contributor", "reader"] as const;
export type MemberRole = (typeof memberRoles)[number];

export type Member = {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  /** Invited but not yet signed in. */
  pending: boolean;
};

/** The signed-in demo user. */
export const CURRENT_USER_ID = "u-you";

export const memberFixtures: readonly Member[] = [
  {
    id: CURRENT_USER_ID,
    name: "You",
    email: "you@example.com",
    role: "owner",
    pending: false,
  },
  {
    id: "u-linh",
    name: "Linh Tran",
    email: "linh.tran@example.com",
    role: "owner",
    pending: false,
  },
  {
    id: "u-minh",
    name: "Minh Nguyen",
    email: "minh.nguyen@example.com",
    role: "contributor",
    pending: false,
  },
  {
    id: "u-an",
    name: "An Pham",
    email: "an.pham@example.com",
    role: "contributor",
    pending: false,
  },
  {
    id: "u-quynh",
    name: "Quynh Le",
    email: "quynh.le@example.com",
    role: "reader",
    pending: false,
  },
];

const emailSchema = z.email();

export const inviteSchema = z.object({
  emails: z.array(z.string()).min(1, "emails"),
  role: z.enum(memberRoles),
});

/** Splits emails into valid new addresses and the ones that are invalid or already members. */
export function partitionInvites(
  emails: readonly string[],
  members: readonly Member[],
) {
  const existing = new Set(members.map((member) => member.email.toLowerCase()));
  const valid: string[] = [];
  const invalid: string[] = [];
  for (const raw of emails) {
    const email = raw.trim().toLowerCase();
    if (!email) continue;
    if (!emailSchema.safeParse(email).success || existing.has(email)) {
      invalid.push(raw.trim());
    } else if (!valid.includes(email)) {
      valid.push(email);
    }
  }
  return { valid, invalid };
}

export function createInvitedMember(email: string, role: MemberRole): Member {
  return {
    id: `u-${email}`,
    name: email.split("@")[0] ?? email,
    email,
    role,
    pending: true,
  };
}

export const connectionTypes = ["search", "storage", "safety"] as const;
export type ConnectionType = (typeof connectionTypes)[number];

export type Connection = {
  id: string;
  name: string;
  type: ConnectionType;
  endpoint: string;
  /** Only the last four characters are kept after saving. */
  keyHint: string;
};

export const connectionFixtures: readonly Connection[] = [
  {
    id: "conn-help-center",
    name: "help-center-index",
    type: "search",
    endpoint: "https://help-center.search.example.com",
    keyHint: "7f3a",
  },
  {
    id: "conn-transcripts",
    name: "chat-transcripts",
    type: "storage",
    endpoint: "https://transcripts.blob.example.com",
    keyHint: "c91d",
  },
];

export const connectionSchema = z.object({
  name: z
    .string()
    .trim()
    .regex(/^[a-z][a-z0-9-]{2,63}$/, "name"),
  type: z.enum(connectionTypes),
  endpoint: z.url({ protocol: /^https$/, error: "endpoint" }),
  key: z.string().min(8, "key"),
});

export type ConnectionInput = z.infer<typeof connectionSchema>;

export function createConnection(input: ConnectionInput): Connection {
  return {
    id: `conn-${input.name.trim()}`,
    name: input.name.trim(),
    type: input.type,
    endpoint: input.endpoint,
    keyHint: input.key.slice(-4),
  };
}
