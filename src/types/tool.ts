export type ToolStatus = "coming-soon" | "beta" | "live";

export type ImageOutputFormat = "jpeg" | "png" | "webp";

export type Tool = {
  id: string;
  name: string;
  description: string;
  status: ToolStatus;
  /** App Router path when the tool ships, e.g. "/tools/json-formatter" */
  href?: string;
  icon: "code" | "image" | "text" | "shield" | "zap" | "palette";
};
