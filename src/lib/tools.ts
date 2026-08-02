import type { Tool } from "@/types/tool";

/** Central registry for NexaTools — extend when adding new tools. */
export const tools: Tool[] = [
  {
    id: "image-converter",
    name: "Image Converter",
    description: "Convert JPG, PNG, and WEBP locally — fast, private, no upload.",
    status: "live",
    href: "/tools/image-converter",
    icon: "image",
  },
  {
    id: "json-formatter",
    name: "JSON Formatter",
    description: "Validate, prettify, and minify JSON in the browser.",
    status: "coming-soon",
    href: "/tools/json-formatter",
    icon: "code",
  },
  {
    id: "markdown-preview",
    name: "Markdown Preview",
    description: "Write Markdown and see a live preview side by side.",
    status: "coming-soon",
    href: "/tools/markdown-preview",
    icon: "text",
  },
  {
    id: "password-generator",
    name: "Password Generator",
    description: "Create strong, customizable passwords locally.",
    status: "coming-soon",
    href: "/tools/password-generator",
    icon: "shield",
  },
  {
    id: "regex-tester",
    name: "Regex Tester",
    description: "Test regular expressions with instant match highlights.",
    status: "coming-soon",
    href: "/tools/regex-tester",
    icon: "zap",
  },
  {
    id: "color-palette",
    name: "Color Palette",
    description: "Generate accessible palettes from a single seed color.",
    status: "coming-soon",
    href: "/tools/color-palette",
    icon: "palette",
  },
];

export function getLiveTools(): Tool[] {
  return tools.filter((tool) => tool.status === "live" || tool.status === "beta");
}

export function getComingSoonTools(): Tool[] {
  return tools.filter((tool) => tool.status === "coming-soon");
}

export function getToolById(id: string): Tool | undefined {
  return tools.find((tool) => tool.id === id);
}
