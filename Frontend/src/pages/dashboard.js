import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import styles from "../styles/dashboard.module.css";

import Modal from "../components/Modal/Modal";
import ProductList from "../components/ProductList/ProductList";
import { useProducts } from "../hooks/useProducts";
import { useTitle } from "../hooks/useTitle";
import { useTranslation } from "react-i18next";

const DashboardPage = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  const { products, totalPages, deleteProduct } = useProducts(page, searchTerm);

  useTitle("Admin Dashboard");

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/auth");
    }
  }, [router]);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setModalType("add");
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setModalType("edit");
    setShowModal(true);
  };

  const handleDeleteProduct = (product) => {
    setSelectedProduct(product);
    setModalType("delete");
    setShowModal(true);
  };

  const handleConfirmDelete = (productId) => {
    deleteProduct(productId, {
      onSuccess: () => {
        if (products.length === 1 && page > 1) {
          setPage(page - 1);
        }
        setShowModal(false);
      },
    });
  };

  return (
    <div className={styles.adminDash}>
      <div className={styles.searchBox}>
        <div className={styles.search}>
          <img src="./search.svg" alt="search-icon" />
          <input
            type="text"
            placeholder={t("searchProducts")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className={styles.userInfo}>
          <img src="/user.png" alt="user-icon" />
          <div className={styles.userInfoText}>
            <p>{t("Milad")}</p>
            <p>{t("Owner")}</p>
          </div>
        </div>
      </div>

      <div className={styles.titles}>
        <div className={styles.title}>
          <img src="/setting.svg" alt="setting icon" />
          <p>{t("managingProducts")}</p>
        </div>
        <button className={styles.addBtn} onClick={handleAddProduct}>
          {t("addProduct")}
        </button>
      </div>

      <div className={styles.tableContainer}>
        <ProductList
          products={products}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />
      </div>

      {showModal && (
        <Modal
          setShowModal={setShowModal}
          type={modalType}
          product={selectedProduct}
          handleConfirmDelete={handleConfirmDelete}
        />
      )}

      <div className={styles.pagination}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={page === i + 1 ? styles.active : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
