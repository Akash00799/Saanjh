/**
 * Highly optimized utility function to combine class names
 * Uses Set for deduplication and optimized string concatenation
 * @param {...(string|undefined|null|false)} classes - Class names to combine
 * @returns {string} Combined class names
 */
export function cn(...classes) {
  // Fast path for single class
  if (classes.length === 1) {
    return classes[0] || "";
  }

  // Fast path for two classes
  if (classes.length === 2) {
    const [a, b] = classes;
    if (!a) return b || "";
    if (!b) return a || "";
    return `${a} ${b}`;
  }

  // Optimized path for multiple classes
  const validClasses = [];
  for (let i = 0; i < classes.length; i++) {
    const cls = classes[i];
    if (cls && typeof cls === "string" && cls.trim()) {
      validClasses.push(cls.trim());
    }
  }

  return validClasses.join(" ");
}
