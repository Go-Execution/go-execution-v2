import type { QnaItem } from "@/components/interactive-sections";
import { blogPostQnaPartA } from "./gsc-blog-qna-a";
import { blogMetaOverrides, blogPostQnaPartB } from "./gsc-blog-qna-b";

export { blogMetaOverrides };

export const blogPostQna: Record<string, readonly QnaItem[]> = {
  ...blogPostQnaPartA,
  ...blogPostQnaPartB,
};
