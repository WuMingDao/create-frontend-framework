export const createElement =
  (tagName) =>
  (strings, ...grgs) => {
    let res = "";

    strings.forEach((string, index) => {
      res += string + (grgs[index] || "");
    });

    return {
      template: res,
      type: tagName,
    };
  };

export const div = createElement("div");
export const p = createElement("p");
export const span = createElement("span");
export const h1 = createElement("h1");
export const h2 = createElement("h2");
export const h3 = createElement("h3");
export const h4 = createElement("h4");
export const h5 = createElement("h5");
export const h6 = createElement("h6");
