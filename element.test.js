import { describe } from "vitest";
import { expect } from "vitest";
import { it } from "vitest";
import { createElement } from "./framework/element";
import * as snabbdom from "snabbdom";

it("JavaScript Template Literals", () => {
  function div(string, ...args) {
    return {
      string,
      args,
    };
  }

  const value = "wu dao";

  expect(div`Hello ${value}`).toMatchInlineSnapshot(
    `
    {
      "args": [
        "wu dao",
      ],
      "string": [
        "Hello ",
        "",
      ],
    }
  `,
  );
});

describe("createElement()", () => {
  it("should return have type", () => {
    const div = createElement("div");

    // console.log(div`Hello`);

    expect(div`Hello`).toEqual({
      template: snabbdom.h("div", {}, "Hello"),
      type: "element",
    });
  });
});
