const createElement =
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

const div = createElement("div");

const firstName = "Hello";
const lastName = "World";
const { type } = div`Hello ${firstName} ${lastName} !`;

console.log(type);
