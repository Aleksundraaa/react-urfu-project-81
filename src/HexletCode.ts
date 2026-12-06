import Tag from "./Tag.js";

type FormOptions = {
    url?: string;
    method?: string;
};

export default class HexletCode {
    static formFor(
        _template: Record<string, unknown>,
        options: FormOptions = {},
        _callback?: (form: unknown) => void,
    ): string {
        const { url = "#", method = "post" } = options;

        return new Tag("form", { action: url, method }, "").toString();
    }
}