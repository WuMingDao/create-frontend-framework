import { it } from "vitest";
import { App } from "./src/App";
import { expect } from "vitest";
import * as snabbdom from "snabbdom";

it("should work by App component", () => {
  const AppComponent = App({ firstName: "wu", lastName: "dao" });

  expect(AppComponent).toEqual({
    template: snabbdom.h("div", {}, "Hello wu dao"),
    type: "element",
  });
});
