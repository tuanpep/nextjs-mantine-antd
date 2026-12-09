import { parseAsInteger, parseAsString } from "nuqs";

export const evaluationSearchParams = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault("all"),
  page: parseAsInteger.withDefault(1),
};

/** Runs per page in the evaluation list. */
export const EVALUATIONS_PAGE_SIZE = 10;
/** Result rows per page on the evaluation detail. */
export const RESULTS_PAGE_SIZE = 8;
