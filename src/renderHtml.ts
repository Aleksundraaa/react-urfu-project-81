import type { FormNode } from "./FormBuilder.js";
import Tag from "./Tag.js";

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

const renderNode = (node: FormNode): string => {
  if (node.type === "submit") {
    return new Tag("input", { type: "submit", value: node.text }).toString();
  }

  const label = new Tag(
    "label",
    { for: node.name, ...node.labelAttributes },
    node.label ?? capitalize(node.name),
  ).toString();
  const field =
    node.type === "textarea"
      ? new Tag("textarea", { cols: 20, rows: 40, name: node.name, ...node.attributes }, node.value)
      : new Tag("input", {
          name: node.name,
          type: "text",
          value: node.value,
          ...node.attributes,
        });

  return `${label}${field.toString()}`;
};

export const renderNodes = (nodes: readonly FormNode[]): string => nodes.map(renderNode).join("");
