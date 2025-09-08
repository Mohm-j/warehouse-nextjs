import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../lib/api";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useProducts = (page, searchTerm) => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  // fetch products
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", page, searchTerm],
    queryFn: () => getProducts(page, searchTerm),
    keepPreviousData: true,
    onError: () => toast.error(t("errorLoadingProducts")),
  });

  const products = Array.isArray(data) ? data : data?.data ?? [];
  const totalPages = data?.totalPages ?? 1;

  // add product
  const addMutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      toast.success(t("productAdded"));
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: () => toast.error(t("errorAddingProduct")),
  });

  // edit product
  const editMutation = useMutation({
    mutationFn: ({ id, productData }) => updateProduct(id, productData),
    onSuccess: () => {
      toast.success(t("productUpdated"));
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: () => toast.error(t("errorUpdatingProduct")),
  });

  // delete product
  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      toast.success(t("productDeleted"));
      queryClient.invalidateQueries({
        queryKey: ["products", page, searchTerm],
      });
    },
    onError: () => toast.error(t("errorDeletingProduct")),
  });

  return {
    products,
    totalPages,
    isLoading,
    isError,
    addProduct: addMutation.mutate,
    editProduct: editMutation.mutate,
    deleteProduct: deleteMutation.mutate,
  };
};
