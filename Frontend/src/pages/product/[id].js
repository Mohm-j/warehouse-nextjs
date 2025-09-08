import { useRouter } from "next/router";
import { getProductById, getProducts } from "../../lib/api";
import styles from "../../styles/product.module.css";
import { useTitle } from "@/hooks/useTitle";

export default function ProductDetails({ product }) {
  useTitle("Product Details");
  const router = useRouter();

  return (
    <div className={styles.product}>
      <h1 className={styles.title}>{product.name}</h1>
      <p className={styles.price}>
        <strong>${product.price}</strong>
      </p>
      <p>
        Quantity: <span className={styles.price}>{product.quantity}</span>
      </p>
      <button className={styles.backBtn} onClick={() => router.back()}>
        back
      </button>
    </div>
  );
}

export async function getStaticPaths() {
  const data = await getProducts(1);
  const products = Array.isArray(data) ? data : data.data ?? [];

  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  try {
    const product = await getProductById(params.id);
    return {
      props: { product },
      revalidate: 60 * 60,
    };
  } catch {
    return { notFound: true };
  }
}
