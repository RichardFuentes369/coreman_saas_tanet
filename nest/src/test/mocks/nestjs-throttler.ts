/** Stub de `@nestjs/throttler` para Jest (CJS/ESM). */
export class ThrottlerGuard {}
export class ThrottlerException extends Error {}
export class ThrottlerModule {
  static forRoot(..._args: unknown[]) { return { module: class {} }; }
}
export const Throttle = (..._args: unknown[]) => () => undefined;
