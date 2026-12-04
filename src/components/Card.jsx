import React from "react";
import { useTranslation } from "react-i18next";

const Card = () => {
  const { t } = useTranslation();

  return (
    <div className="w-[300px] h-[300px] bg-amber-400 text-center">
      <h2>{t("title")}</h2>
      <p>{t("text")}</p>
      <button>{t("btn")}</button>
    </div>
  );
};

export default Card;
