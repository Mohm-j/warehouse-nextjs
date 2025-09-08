import styles from "./Modal.module.css";
import { useProducts } from "../../hooks/useProducts";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { productSchema } from "../../validations/validationSchemas";
import { t } from "i18next";

const Modal = ({ setShowModal, type, product, handleConfirmDelete }) => {
  const { addProduct, editProduct } = useProducts();

  const closeModal = () => setShowModal(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchema(t)),
    defaultValues: {
      name: product?.name || "",
      quantity: product?.quantity || "",
      price: product?.price || "",
    },
  });

  const onSubmit = (data) => {
    if (type === "add") {
      addProduct({
        name: data.name,
        quantity: Number(data.quantity),
        price: Number(data.price),
      });
    }
    if (type === "edit") {
      editProduct({
        id: product.id,
        productData: {
          name: data.name,
          quantity: Number(data.quantity),
          price: Number(data.price),
        },
      });
    }
    closeModal();
  };

  const handleDelete = () => {
    if (handleConfirmDelete) {
      handleConfirmDelete(product.id);
    } else {
      closeModal();
    }
  };

  const renderContent = () => {
    switch (type) {
      case "delete":
        return (
          <div className={styles.modalDelete}>
            <img
              src="/modal.png"
              alt="modal icon"
              className={styles.modalIcon}
            />
            <p className={styles.modalText}>{t("areYouSureDelete")}</p>
            <div className={styles.modalActions}>
              <button className={styles.confirmBtn} onClick={handleDelete}>
                {t("delete")}
              </button>
              <button className={styles.cancelBtn} onClick={closeModal}>
                {t("cancel")}
              </button>
            </div>
          </div>
        );

      case "add":
      case "edit":
        return (
          <form className={styles.modalForm} onSubmit={handleSubmit(onSubmit)}>
            <h2>{type === "add" ? t("addProduct") : t("editProduct")}</h2>

            <label>{t("productName")}</label>
            <input
              type="text"
              placeholder={t("productName")}
              {...register("name")}
            />
            {errors.name && (
              <span className={styles.error}>{errors.name.message}</span>
            )}

            <label>{t("quantity")}</label>
            <input
              type="number"
              placeholder={t("quantity")}
              {...register("quantity")}
            />
            {errors.quantity && (
              <span className={styles.error}>{errors.quantity.message}</span>
            )}

            <label>{t("price")}</label>
            <input
              type="number"
              placeholder={t("price")}
              {...register("price")}
            />
            {errors.price && (
              <span className={styles.error}>{errors.price.message}</span>
            )}

            <div className={styles.modalActions}>
              <button type="submit" className={styles.confirmBtn}>
                {type === "add" ? t("addProduct") : t("editProduct")}
              </button>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={closeModal}
              >
                {t("cancel")}
              </button>
            </div>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>{renderContent()}</div>
    </div>
  );
};

export default Modal;
