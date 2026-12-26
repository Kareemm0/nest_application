/**
 * Use as the type of a constructor parameter injected with `forwardRef()`.
 *
 * `emitDecoratorMetadata` emits a direct reference to a parameter's class, which
 * throws a ReferenceError in ESM when the two files import each other. Going
 * through a type alias makes TypeScript emit `Object` instead.
 */
export type WrapperType<T> = T;
