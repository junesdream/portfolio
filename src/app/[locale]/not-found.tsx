import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <>
      <h1 className="mx-6 mt-12 text-3xl font-semibold">{t("title")}</h1>
      <Link href="/" className="mx-6 mt-4 inline-block text-primary underline underline-offset-4">
        {t("back")}
      </Link>
    </>
  );
}
