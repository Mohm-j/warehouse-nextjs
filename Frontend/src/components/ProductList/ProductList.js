import styles from "./ProductList.module.css";
import { useTranslation } from "react-i18next";

const ProductList = ({ products, onEdit, onDelete }) => {
  const { t } = useTranslation();

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>{t("name")}</th>
          <th>{t("quantity")}</th>
          <th>{t("price")}</th>
          <th>{t("id")}</th>
          <th>{t("actions")}</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              {t("noProducts")}
            </td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
              <td>{p.id}</td>
              <td>
                <div className={styles.actions}>
                  <img
                    onClick={() => onEdit(p)}
                    src="/edit.svg"
                    alt="edit icon"
                  />
                  <img
                    onClick={() => onDelete(p)}
                    src="/trash.svg"
                    alt="delete icon"
                  />
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ProductList;
