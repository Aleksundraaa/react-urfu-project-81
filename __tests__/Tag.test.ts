import { describe, expect, it } from "vitest";
import Tag from "../src/Tag.js";

describe("Tag", () => {
  it("одинарный тег без атрибутов", () => {
    expect(new Tag("br").toString()).toBe("<br>");
  });

  it("одинарный тег с атрибутом", () => {
    expect(new Tag("img", { src: "path/to/image" }).toString()).toBe('<img src="path/to/image">');
  });

  it("сохраняет порядок атрибутов", () => {
    expect(new Tag("input", { type: "submit", value: "Save" }).toString()).toBe(
      '<input type="submit" value="Save">',
    );
  });

  it("парный тег с содержимым", () => {
    expect(new Tag("label", {}, "Email").toString()).toBe("<label>Email</label>");
  });

  it("парный тег с атрибутом и содержимым", () => {
    expect(new Tag("label", { for: "email" }, "Email").toString()).toBe(
      '<label for="email">Email</label>',
    );
  });

  it("парный тег без содержимого", () => {
    expect(new Tag("div").toString()).toBe("<div></div>");
  });

  it("пропускает undefined и false, а true выводит как булев атрибут", () => {
    expect(new Tag("input", { disabled: true, hidden: false, value: undefined }).toString()).toBe(
      "<input disabled>",
    );
  });
});
