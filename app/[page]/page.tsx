import Clinic from "../components/Clinic";
import { notFound } from "next/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  if (
    ![
      "hizmetler",
      "hakkimizda",
      "sik-sorulanlar",
      "iletisim",
      "randevu",
    ].includes(page)
  )
    notFound();
  return <Clinic page={page} />;
}
