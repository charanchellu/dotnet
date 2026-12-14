/** Logs a method when it is decorated and every time it is called. */
export const LogMethod: MethodDecorator = (
  _target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): void => {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

  console.log(`[LogMethod] Decorator applied to method: ${String(propertyKey)}`);

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[LogMethod] Executing method: ${String(propertyKey)}`);
    return originalMethod.apply(this, args);
  };
};
