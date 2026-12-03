import "server-only";
import en from "@/content/en";
import es from "@/content/es";
import type { Locale } from "./i18n";

const dicts = { en, es };
export const getDict = (locale: Locale) => dicts[locale];
