export const BASE_SERVINGS = 4;
export function scaleAmount(amount, servings) {
  return (amount * servings) / BASE_SERVINGS;
}
