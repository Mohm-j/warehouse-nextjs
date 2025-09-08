import "@/translation/i18n";
import { I18nextProvider } from "react-i18next";
import i18n from "@/translation/i18n";
import Layout from "../Layout/Layout";
import "@/styles/globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();

function MyApp({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <Layout>
          <Component {...pageProps} />
          <ToastContainer position="top-right" autoClose={1000} />
        </Layout>
      </I18nextProvider>
    </QueryClientProvider>
  );
}

export default MyApp;
