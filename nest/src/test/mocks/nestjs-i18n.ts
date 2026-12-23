/** Stub de `nestjs-i18n` para Jest (CJS/ESM). */
export class I18nService {
  t(key: string, _options?: unknown): string { return key; }
  translate(key: string, _options?: unknown): string { return key; }
}
export class I18nContext {}
export class QueryResolver {}
export class AcceptLanguageResolver {}
export class HeaderResolver {}
export class CookieResolver {}
export class I18nModule {
  static forRoot(..._args: unknown[]) { return { module: class {} }; }
}
