import { h } from "snabbdom";

export const createElement =
  (tagName) =>
  (strings, ...grgs) => {
    let res = "";

    strings.forEach((string, index) => {
      res += string + (grgs[index] || "");
    });

    return {
      type: "element",
      template: h(tagName, {}, res),
    };
  };

export const div = createElement("div");
export const p = createElement("p");
