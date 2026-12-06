import { describe, expect, it } from "vitest";
import HexletCode from "../src/index.js";

const template = { name: "rob", job: "hexlet", gender: "m" };

describe("HexletCode.formFor", () => {
    it("создаёт пустую форму с action по умолчанию", () => {
        const form = HexletCode.formFor(template, {}, () => {});

        expect(form).toBe('<form action="#" method="post"></form>');
    });

    it("использует url из параметров как action", () => {
        const form = HexletCode.formFor(template, { url: "/users" }, () => {});

        expect(form).toBe('<form action="/users" method="post"></form>');
    });

    it("использует method из параметров", () => {
        const form = HexletCode.formFor(template, { method: "get" }, () => {});

        expect(form).toBe('<form action="#" method="get"></form>');
    });
});