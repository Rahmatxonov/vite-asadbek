import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    uz: {
        translation: {
            title: "React dasturchi",
            text: "React yordamida zamonaviy web loyihalar yarataman",
            btn: "Batafsil",
        },
    },
    ru: {
        translation: {
            title: "React-разработчик",
            text: "Я создаю современные веб-проекты с использованием React.",
            btn: "Подробнее",
        },
    },
    en: {
        translation: {
            title: "React Developer",
            text: "I build modern web projects using React.",
            btn: "More details",
        },
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: "uz",
    fallbackLng: "uz",
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;