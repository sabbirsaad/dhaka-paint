import "server-only";
import { cookies } from "next/headers";
import { ADMIN_LANG_COOKIE, isAdminLang, makeT, type AdminLang, type T } from "./i18n";

/** The admin's chosen interface language (cookie), English by default. */
export async function getAdminLang(): Promise<AdminLang> {
  const v = (await cookies()).get(ADMIN_LANG_COOKIE)?.value;
  return isAdminLang(v) ? v : "en";
}

export async function getT(): Promise<T> {
  return makeT(await getAdminLang());
}
