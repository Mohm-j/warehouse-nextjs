import { useRouter } from "next/router";

export const useLogout = () => {
  const router = useRouter();
  return () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
    router.push("/auth");
  };
};
