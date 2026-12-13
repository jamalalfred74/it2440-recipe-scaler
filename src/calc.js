export const BASE_SERVINGS = 4;
export function scaleAmount(amount, servings) {
  if (!Number.isFinite(amount) || amount < 0) throw new Error("Ingredient amount must be zero or more.");
  if (!Number.isFinite(servings) || servings < 1) throw new Error("Please enter at least one serving.");
  const scaled = (amount * servings) / BASE_SERVINGS;
  if (!Number.isFinite(scaled)) throw new Error("Please enter a smaller number of servings.");
  return scaled;
}
