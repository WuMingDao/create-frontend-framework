export function init(container, component) {
  const dom = document.getElementById(container);
  const app = document.createElement(component.type);
  const textNode = document.createTextNode(component.template);

  app.append(textNode);
  dom.append(app);
}
