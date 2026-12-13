import { formatLine } from "./formatting.js";
export function render(recipe, servings) {
        const out = document.querySelector("#output");
        out.textContent = recipe
          .map(function (item) { return formatLine(item, servings); })
          .join("\n");
        out.style.whiteSpace = "pre-line";
      }

