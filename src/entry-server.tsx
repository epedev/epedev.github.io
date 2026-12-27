import { renderToString } from "react-dom/server";
import App, { paths, resolve } from "./App";

export { paths };
export const render = (path: string) => {
  const { title, description } = resolve(path);
  return { title, description, html: renderToString(<App path={path} />) };
};
