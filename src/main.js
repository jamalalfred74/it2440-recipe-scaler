import recipe from "./recipes.js";
import { render } from "./render.js";
document.querySelector("#scaleBtn").addEventListener("click", () => {
  render(recipe, Number(document.querySelector("#servings").value));
});
