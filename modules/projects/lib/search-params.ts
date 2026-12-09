import { parseAsStringLiteral } from "nuqs";

export const settingsTabs = ["general", "members", "connections"] as const;

export const settingsSearchParams = {
  tab: parseAsStringLiteral(settingsTabs).withDefault("general"),
};
