import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import HexletCode from "../src/index.js";

const readFixture = (name: string): string =>
  readFileSync(fileURLToPath(new URL(`../__fixtures__/${name}`, import.meta.url)), "utf-8").trim();
const template = { name: "rob", job: "hexlet", gender: "m" };

describe("HexletCode.formFor", () => {
  it("создаёт пустую форму с action по умолчанию", () => {
    const form = HexletCode.formFor(template, {}, () => {});

    expect(form).toBe('<form method="post" action="#"></form>');
  });

  it("использует url из параметров как action", () => {
    const form = HexletCode.formFor(template, { url: "/users" }, () => {});

    expect(form).toBe('<form method="post" action="/users"></form>');
  });

  it("использует method из параметров", () => {
    const form = HexletCode.formFor(template, { method: "get" }, () => {});

    expect(form).toBe('<form method="get" action="#"></form>');
  });

  it("создаёт поля input и textarea", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(readFixture("form-with-fields.html"));
  });

  it("добавляет дополнительные атрибуты полям", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name", { class: "user-input" });
      f.input("job");
    });

    expect(form).toBe(readFixture("form-with-attributes.html"));
  });

  it("использует значения textarea по умолчанию", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(readFixture("form-with-textarea.html"));
  });

  it("позволяет переопределить значения textarea", () => {
    const form = HexletCode.formFor(template, { url: "#" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    });

    expect(form).toBe(readFixture("form-with-textarea-override.html"));
  });

  it("выбрасывает ошибку, если поля нет в шаблоне", () => {
    expect(() =>
      HexletCode.formFor(template, { url: "/users" }, (f) => {
        f.input("name");
        f.input("age");
      }),
    ).toThrow("Field 'age' does not exist in the template.");
  });

  it("добавляет кнопку отправки с текстом по умолчанию", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit();
    });

    expect(form).toBe(readFixture("form-with-submit.html"));
  });

  it("позволяет задать текст кнопки отправки", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit("Wow");
    });

    expect(form).toBe(readFixture("form-with-custom-submit.html"));
  });

  it("поддерживает текст и атрибуты лейбла", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name", { label: "User", labelHtml: { class: "form-label", id: "name-label" } });
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="name" class="form-label" id="name-label">User</label><input name="name" type="text" value="rob"></form>',
    );
  });
});
