import { parseAsString } from "nuqs";

export const deploymentSearchParams = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault("all"),
  /** Model id to preselect in the deploy dialog; opens it when set. */
  deploy: parseAsString,
};
