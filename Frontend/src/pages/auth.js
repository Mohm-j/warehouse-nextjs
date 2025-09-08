import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema, signupSchema } from "../validations/validationSchemas";
import { useLogin, useSignup } from "../hooks/useAuth";
import { useRouter } from "next/router";
import { useSetAuthUser } from "../hooks/useAuthUser";
import { toast } from "react-toastify";
import { useTitle } from "../hooks/useTitle";
import styles from "../styles/auth.module.css";

const Auth = () => {
  const { t } = useTranslation();
  const [signState, setSignState] = useState("login");
  const router = useRouter();
  const setAuthUser = useSetAuthUser();

  useTitle("Auth");

  const schema = signState === "login" ? loginSchema(t) : signupSchema(t);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    reset();
  }, [signState, reset]);

  const loginMutation = useLogin();
  const signupMutation = useSignup();

  const onSubmit = (data) => {
    const payload = {
      username: data.name,
      password: data.password,
    };

    if (signState === "login") {
      loginMutation.mutate(payload, {
        onSuccess: (res) => {
          if (res?.token) {
            if (typeof window !== "undefined") {
              localStorage.setItem("token", res.token);
            }
            setAuthUser(res.user);
            toast.success(t("loginSuccess"));
            router.push("/");
          } else {
            toast.error(t("loginFailedNoToken"));
          }
        },
        onError: () => {
          toast.error(t("loginFailed"));
        },
      });
    } else {
      signupMutation.mutate(payload, {
        onSuccess: (res) => {
          if (res?.token) {
            if (typeof window !== "undefined") {
              localStorage.setItem("token", res.token);
            }
            setAuthUser(res.user);
            toast.success(t("signupSuccess"));
            router.push("/dashboard");
          } else {
            toast.success(t("signupSuccessPleaseLogin"));
            setSignState("login");
          }
        },
        onError: () => {
          toast.error(t("signupFailed"));
        },
      });
    }
  };

  return (
    <div className={styles.login}>
      <div className={styles.loginForm}>
        <div className={styles.loginTitle}>
          <img src="login_icon.svg" alt="login icon" />
          <h1>{t(signState)}</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input type="text" placeholder={t("name")} {...register("name")} />
          <p className={styles.error}>{errors.name?.message}</p>

          <input
            type="password"
            placeholder={t("password")}
            {...register("password")}
          />
          <p className={styles.error}>{errors.password?.message}</p>

          {signState === "signup" && (
            <>
              <input
                type="password"
                placeholder={t("repeatPassword")}
                {...register("repeatPassword")}
              />
              <p className={styles.error}>{errors.repeatPassword?.message}</p>
            </>
          )}

          <button
            type="submit"
            disabled={loginMutation.isLoading || signupMutation.isLoading}
          >
            {signState === "login"
              ? loginMutation.isLoading
                ? t("loading")
                : t("login")
              : signupMutation.isLoading
              ? t("loading")
              : t("signup")}
          </button>
        </form>

        <div className={styles.formSwitch}>
          {signState === "login" ? (
            <p onClick={() => setSignState("signup")}>{t("createAccount")}</p>
          ) : (
            <p onClick={() => setSignState("login")}>{t("alreadyAccount")}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
