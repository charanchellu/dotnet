/**
 * Property decorator for fields that must contain a non-empty value.
 * Legacy TypeScript property decorators cannot directly read instance values,
 * so this decorator records the property name for validation after construction.
 */
const requiredProperties = new WeakMap<object, string[]>();

export const Required: PropertyDecorator = (
  target: object,
  propertyKey: string | symbol
): void => {
  const propertyName = String(propertyKey);
  const properties = requiredProperties.get(target) ?? [];

  if (!properties.includes(propertyName)) {
    properties.push(propertyName);
  }

  requiredProperties.set(target, properties);
  console.log(`[Required] Required validation registered for: ${propertyName}`);
};

/** Validates all fields marked with @Required on the instance's prototype. */
export function validateRequiredProperties(instance: object): void {
  // Walk the prototype chain so decorated properties inherited by subclasses
  // (for example, Manager extends Employee) are validated as well.
  const required = new Set<string>();
  let prototype: object | null = Object.getPrototypeOf(instance) as object | null;

  while (prototype && prototype !== Object.prototype) {
    for (const propertyName of requiredProperties.get(prototype) ?? []) {
      required.add(propertyName);
    }
    prototype = Object.getPrototypeOf(prototype) as object | null;
  }

  const requiredNames = [...required];
  const missing = requiredNames.filter((propertyName) => {
    const value = (instance as Record<string, unknown>)[propertyName];
    return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
  });

  if (missing.length > 0) {
    throw new Error(`Required field validation failed: ${missing.join(", ")}`);
  }

  console.log(`[Required] Validation passed for: ${requiredNames.join(", ")}`);
}
