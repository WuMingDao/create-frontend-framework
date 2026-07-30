import { div } from "../framework/element";

export function App({ firstName, lastName }) {
  return div`Hello ${firstName} ${lastName}`;
}
