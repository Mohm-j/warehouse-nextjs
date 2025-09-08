import Link from "next/link";
import styles from "../styles/Home.module.css";
import { getAllProducts } from "../lib/api";
import { useTitle } from "@/hooks/useTitle";

export default function Home({ products }) {

   useTitle("HomePage");

  return (
    <div className={styles.home}>
      <h1 className={styles.title}>Products List</h1>
      <div className={styles.grid}>
        {products.length > 0 ? (
          products.map((product) => (
            <Link
              key={product.id}
              className={styles.card}
              href={`/product/${product.id}`}
            >
              <h3>{product.name}</h3>
              {product.description && <p>{product.description}</p>}
              <p>
                <strong>${product.price}</strong>
              </p>
            </Link>
          ))
        ) : (
          <p className={styles.noProducts}>No products found</p>
        )}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const data = await getAllProducts();
  return {
    props: {
      products: Array.isArray(data) ? data : data.data ?? [],
    },
    revalidate: 30 * 60,
  };
}
