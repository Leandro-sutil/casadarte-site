import type { Locale } from "../i18n";
import pt from "./pt";
import en from "./en";

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : { [K in keyof T]: Widen<T[K]> };

export type Dict = Widen<typeof pt>;

const dictionaries: Record<Locale, Dict> = { pt, en };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

/** Substitui marcadores {chave} numa string do dicionário. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => (key in vars ? String(vars[key]) : `{${key}}`));
}
