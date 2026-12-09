import { parseAsString } from "nuqs";

export const modelSearchParams = {
  q: parseAsString.withDefault(""),
  task: parseAsString.withDefault("all"),
  provider: parseAsString.withDefault("all"),
  sort: parseAsString.withDefault("newest"),
};
