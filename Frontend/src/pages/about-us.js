import { useTitle } from "@/hooks/useTitle";
import styles from "../styles/about-us.module.css";
import { useTranslation } from "react-i18next";

export default function AboutUs({ team }) {
   useTitle("About Us");
  const { t } = useTranslation();
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>{t("aboutUs")}</h1>
      <p>{t("aboutUsText")}</p>

      <h2 className={styles.title}>{t("ourTeam")}</h2>
      <ul>
        {team.map((member) => (
          <li key={member.id}>
            <strong>{t(member.name)}</strong> – {t(member.role)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function getStaticProps() {
  const team = [
    { id: 1, name: "Milad", role: "Founder" },
    { id: 2, name: "Mohammad", role: "Developer" },
    { id: 3, name: "Ali", role: "Designer" },
  ];

  return {
    props: {
      team,
    },
  };
}
