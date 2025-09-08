import { useQueryClient } from "@tanstack/react-query";

export const useSetAuthUser = () => {
  const queryClient = useQueryClient();
  return (userData) => {
    queryClient.setQueryData(["authUser"], userData);
  };
};
