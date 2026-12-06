import type { Metadata } from "next";

import AntalyaServicePage from "@/app/components/seo/AntalyaServicePage";
import { getAntalyaPage } from "@/app/content/antalyaPages";
import { socialMetadata } from "@/app/lib/socialMetadata";

const PAGE = getAntalyaPage("antalya-kurumsal-kimlik");

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  ...socialMetadata({
    title: PAGE.title,
    description: PAGE.description,
    path: "/antalya-kurumsal-kimlik",
  }),
};

export default function Page() {
  return <AntalyaServicePage page={PAGE} />;
}
