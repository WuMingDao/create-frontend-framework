import { init } from "./framework";
import { App } from "./src/App";

const firstName = "Marvin";
const lastName = "Frachet";

init("#root", App({ firstName, lastName }));
// init("#app", p`Hello ${firstName} ${lastName}`); works as simply as moving div to p
