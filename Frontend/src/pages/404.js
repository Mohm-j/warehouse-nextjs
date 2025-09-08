import Link from "next/link";
import { useTranslation } from "react-i18next";
import styles from "../styles/404.module.css";
import { useTitle } from "@/hooks/useTitle";

const notFound = () => {
  useTitle("404");
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      <h1>404</h1>
      <h2>{t("pageNotFound")}</h2>
      <p>{t("pageNotFoundText")}</p>
      <Link href="/" className={styles.backButton}>
        {t("backToHome")}
      </Link>
    </div>
  );
};

export default notFound;
