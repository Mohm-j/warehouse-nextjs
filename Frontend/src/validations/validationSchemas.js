import * as yup from "yup";

export const loginSchema = (t) =>
  yup.object().shape({
    name: yup.string().required(t("nameRequired")),
    password: yup.string().required(t("passwordRequired")),
  });

export const signupSchema = (t) =>
  yup.object().shape({
    name: yup
      .string()
      .required(t("nameRequired"))
      .min(4, t("nameMin"))
      .max(10, t("nameMax")),
    password: yup.string().required(t("passwordRequired")),
    repeatPassword: yup
      .string()
      .oneOf([yup.ref("password")], t("passwordsMustMatch"))
      .required(t("confirmPasswordRequired")),
  });

export const productSchema = (t) =>
  yup.object().shape({
    name: yup.string().required(t("productNameRequired")),
    quantity: yup
      .number()
      .typeError(t("quantityMustBeNumber"))
      .required(t("quantityRequired"))
      .positive(t("quantityPositive")),
    price: yup
      .number()
      .typeError(t("priceMustBeNumber"))
      .required(t("priceRequired"))
      .positive(t("pricePositive")),
  });
