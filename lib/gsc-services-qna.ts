import type { QnaItem } from "@/components/interactive-sections";
import {
  type MetaOverride,
  serviceCategoryMetaOverrides,
  serviceCategoryQna,
  subServiceMetaOverridesA,
  subServiceQnaPartA,
} from "./gsc-services-qna-a";
import {
  subServiceMetaOverridesB,
  subServiceQnaPartB,
} from "./gsc-services-qna-b";

export type { MetaOverride };
export { serviceCategoryMetaOverrides, serviceCategoryQna };

export const subServiceMetaOverrides: Record<string, MetaOverride> = {
  ...subServiceMetaOverridesA,
  ...subServiceMetaOverridesB,
};

export const subServiceQna: Record<string, readonly QnaItem[]> = {
  ...subServiceQnaPartA,
  ...subServiceQnaPartB,
};
