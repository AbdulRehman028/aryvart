import { getRequestConfig } from "next-intl/server";
import { getMessages } from "@/content";
import { notFound } from "next/navigation";
export default getRequestConfig(async ({ requestLocale }) => {
  const value = await requestLocale;
  if (value && value !== "en" && value !== "fr") notFound();
  const locale = value === "fr" ? "fr" : "en";
  return { locale, messages: getMessages(locale) };
});
