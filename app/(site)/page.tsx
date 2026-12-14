import { getAllCards, getContentDict, getForm } from "@/lib/db";
import SiteApp from "@/components/site/SiteApp";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const content = getContentDict();
  const cards = getAllCards();
  const form = getForm("booking");
  return <SiteApp content={content} cards={cards} form={form && form.active ? form : null} />;
}
