export function refId(ref: string | { id: string }) {
  return typeof ref === "string" ? ref : ref.id;
}

export function entrySlug(id: string) {
  return id.replace(/\.(md|mdx)$/i, "");
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export const copyabilityLabels: Record<string, string> = {
  "copy-directly": "可直接照做",
  "copy-with-adjustment": "适合照做后调整",
  "reference-only": "更适合参考",
};

export const difficultyLabels: Record<string, string> = {
  beginner: "入门",
  intermediate: "进阶",
  advanced: "高级",
};
