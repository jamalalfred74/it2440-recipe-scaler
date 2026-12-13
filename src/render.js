import { formatLine } from "./formatting.js";

export function render(recipe, servings) {
  const output = document.querySelector("#output");
  output.textContent = recipe.map(item => formatLine(item, servings)).join("\n");
  output.style.whiteSpace = "pre-line";
}
