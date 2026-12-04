import React from "react";
import Card from "./components/Card";
import i18n from "./i18n";

const App = () => {
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div>
      <div className="flex items-center gap-x-2">
        <button
          type="button"
          className="bg-blue-400 px-4 py-1"
          onClick={() => changeLanguage("uz")}
        >
          UZ
        </button>
        <button
          type="button"
          className="bg-blue-400 px-4 py-1"
          onClick={() => changeLanguage("ru")}
        >
          RU
        </button>
        <button
          type="button"
          className="bg-blue-400 px-4 py-1"
          onClick={() => changeLanguage("en")}
        >
          EN
        </button>
      </div>

      <Card />
    </div>
  );
};

export default App;
