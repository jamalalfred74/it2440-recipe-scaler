import recipe from "./recipes.js";
import { render } from "./render.js";
document.querySelector("#scaleBtn").addEventListener("click", () => {
  const output = document.querySelector("#output");
  try {
    render(recipe, Number(document.querySelector("#servings").value));
    output.classList.remove("err");
  } catch (error) {
    output.textContent = error.message;
    output.classList.add("err");
  }
});
