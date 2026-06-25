import { useState } from "react";
import NoCity from "./components/NoCity/NoCity";

import "./App.css";

function App() {
  const cities = [
    { name: "تهران", temperatue: "36", description: "صاف و آفتابی" },
    { name: "مشهد", temperatue: "34", description: "صاف و آفتابی" },
    { name: "تبریز", temperatue: "30", description: "کمی ابری تا نیمه ابری" },
    { name: "اصفهان", temperatue: "37", description: "صاف و وزش باد" },
    { name: "شیراز", temperatue: "38", description: "صاف و خشک" },
    { name: "رشت", temperatue: "25", description: "ابری با احتمال بارش باران" },
    {
      name: "ساری",
      temperatue: "27",
      description: "نیمه ابری با احتمال رگبار",
    },
    {
      name: "اهواز",
      temperatue: "46",
      description: "آفتابی و بسیار داغ و غبارآلود",
    },
    { name: "بندرعباس", temperatue: "36", description: "شرجی و صاف" },
    { name: "کرمانشاه", temperatue: "25", description: "صاف و وزش باد ملایم" },
    { name: "ارومیه", temperatue: "29", description: "کمی ابری" },
    { name: "یزد", temperatue: "40", description: "صاف و سوزان" },
    { name: "اردبیل", temperatue: "22", description: "نیمه ابری تا ابری" },
  ];

  const [city, setCity] = useState("");
  const [cityTemp, setCityTemp] = useState({});
  const [modal, setModal] = useState(false);

  const showCityTemp = () => {
    const mainCity = cities.find((item) => {
      return item.name == city;
    });

    if (mainCity) {
      setCityTemp(mainCity);
      setModal(false);
    } else {
      setCityTemp({});
      setModal(true);
    }
  };

  return (
    <>
      <main className={modal?"show-modal":""}>
        <article>
          <h2 className="city">
            ایران، {cityTemp?.name ? cityTemp.name : cities[0].name}
          </h2>
          <h1 className="temperature">
            {cityTemp?.temperatue ? cityTemp.temperatue : cities[0].temperatue}
            °c
          </h1>
          <h4 className="status">
            {cityTemp?.description
              ? cityTemp.description
              : cities[0].description}
          </h4>
          <div>
            <button
              onClick={() => {
                showCityTemp();
                setCity("");
              }}
            >
              جستجو
            </button>
            <input
              type="text"
              placeholder="نام شهر خود را وارد کنید"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              onKeyUp={(event) => {
                if (event.key == "Enter") {
                  showCityTemp();
                  setCity("");
                }
              }}
            />
          </div>
        </article>
      </main>

      {modal && (
        <NoCity
          closeModal={() => {
            setModal(false);
            setCity("");
          }}
        ></NoCity>
      )}
    </>
  );
}

export default App;
