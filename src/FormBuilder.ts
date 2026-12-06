import Tag from "./Tag.js";

type Template = Record<string, unknown>;

type InputOptions = {
  as?: string;
  [attribute: string]: string | number | boolean | undefined;
};

export default class FormBuilder {
  private readonly template: Template;

  private readonly fields: string[] = [];

  constructor(template: Template) {
    this.template = template;
  }

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as, ...attributes } = options;
    const value = String(this.template[name]);

    if (as === "textarea") {
      const tag = new Tag("textarea", { cols: 20, rows: 40, name, ...attributes }, value);
      this.fields.push(tag.toString());
      return;
    }

    const tag = new Tag("input", { name, type: "text", value, ...attributes });
    this.fields.push(tag.toString());
  }

  render(): string {
    return this.fields.join("");
  }
}
