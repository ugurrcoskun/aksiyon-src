import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "../.prerender/app.js";

const output = new URL("../dist/index.html", import.meta.url);
const template = await readFile(output, "utf8");
const root = '<div id="root"></div>';

if (!template.includes(root)) {
  throw new Error("Cannot find the page root in the production HTML.");
}

const markup = renderToString(createElement(App));
await writeFile(output, template.replace(root, () => '<div id="root">' + markup + '</div>'));
