import { scaleAmount } from "./calc.js";
export function formatAmount(n) {
        return Number.isInteger(n) ? String(n) : n.toFixed(2);
      }

export function formatLine(ingredient, servings) {
        const scaled = scaleAmount(ingredient.amount, servings);
        const unit = ingredient.unit ? " " + ingredient.unit : "";
        return formatAmount(scaled) + unit + " " + ingredient.name;
      }

