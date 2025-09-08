import { useTranslation } from "react-i18next";
import styles from "./Layout.module.css";
import { useLogout } from "../hooks/useLogout";
import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useState } from "react";

const Layout = ({ children }) => {
  const { i18n, t } = useTranslation();
  const logout = useLogout();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    }
  }, [router.pathname]);

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className={styles.container}>
      <header dir="ltr">
        <div className={styles.navbar}>
          <Link href="/" className={styles.navLeft}>
            <img src="/login_icon.svg" alt="logo icon" />
            <p>
              Boto<span>Start.</span>
            </p>
          </Link>

          <div className={styles.navMiddle}>
            <ul>
              <li>
                <Link href="/">{t("home")}</Link>
              </li>
              <li>
                <Link href={isLoggedIn ? "/dashboard" : "/auth"}>
                  {t("dashboard")}
                </Link>
              </li>
              <li>
                <Link href="/about-us">{t("aboutUs")}</Link>
              </li>
            </ul>
          </div>

          <div className={styles.navRight}>
            <div className={styles.optionBox}>
              <select value={i18n.language} onChange={handleLanguageChange}>
                <option value="en">🇺🇸 English</option>
                <option value="fa">🇮🇷 فارسی</option>
              </select>
            </div>
            <div className={styles.logout}>
              {router.pathname !== "/auth" && isLoggedIn && (
                <button onClick={logout}>{t("logout")}</button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main
        className={styles.mainContent}
        dir={i18n.language === "fa" ? "rtl" : "ltr"}
        lang={i18n.language}
      >
        {children}
      </main>

      <footer dir="ltr" className={styles.footer}>
        <p>© 2025 Copyright: Botostart.com</p>
      </footer>
    </div>
  );
};

export default Layout;
