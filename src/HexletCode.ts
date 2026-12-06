import FormBuilder from "./FormBuilder.js";
import { renderNodes } from "./renderHtml.js";
import Tag from "./Tag.js";

type FormOptions = {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    template: Record<string, unknown>,
    options: FormOptions = {},
    callback: (form: FormBuilder) => void = () => {},
  ): string {
    const { url = "#", method = "post" } = options;
    const builder = new FormBuilder(template);

    callback(builder);

    return new Tag("form", { action: url, method }, renderNodes(builder.nodes)).toString();
  }
}
