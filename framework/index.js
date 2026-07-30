import * as snabbdom from "snabbdom";

export function init(container, component) {
  const dom = document.getElementById(container);

  const patch = snabbdom.init([]);
  patch(dom, component.template);
}
