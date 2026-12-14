/** Logs the name of a class when the decorator is applied. */
export const LogClass: ClassDecorator = (target: Function): void => {
  console.log(`[LogClass] Class decorated: ${target.name}`);
};
