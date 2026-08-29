import { EASY_BODIES } from "@/src/features/problems/data/details/easy";
import { HARD_BODIES } from "@/src/features/problems/data/details/hard";
import { MEDIUM_BODIES } from "@/src/features/problems/data/details/medium";
import type { ProblemBodyMap } from "@/src/features/problems/data/details/types";

export const PROBLEM_BODIES: ProblemBodyMap = {
  ...EASY_BODIES,
  ...MEDIUM_BODIES,
  ...HARD_BODIES,
};
