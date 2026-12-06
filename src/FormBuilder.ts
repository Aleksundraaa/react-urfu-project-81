import type { Attributes } from "./Tag.js";

type Template = Record<string, unknown>;

type InputOptions = {
  as?: string;
  label?: string;
  labelHtml?: Attributes;
  [attribute: string]: string | number | boolean | Attributes | undefined;
};

export type FieldNode = {
  type: "input" | "textarea";
  name: string;
  value: string;
  attributes: Attributes;
  label?: string | undefined;
  labelAttributes: Attributes;
};

export type SubmitNode = {
  type: "submit";
  text: string;
};

export type FormNode = FieldNode | SubmitNode;

export default class FormBuilder {
  readonly nodes: FormNode[] = [];

  private readonly template: Template;

  constructor(template: Template) {
    this.template = template;
  }

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as, label, labelHtml = {}, ...rest } = options;

    this.nodes.push({
      type: as === "textarea" ? "textarea" : "input",
      name,
      value: String(this.template[name]),
      attributes: rest as Attributes,
      label,
      labelAttributes: labelHtml,
    });
  }

  submit(text = "Save"): void {
    this.nodes.push({ type: "submit", text });
  }
}
