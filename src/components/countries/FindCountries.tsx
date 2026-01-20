import { useEffect, useState } from "react";
import serviceCountry from "../../services/countries";
import { View } from "./View";
export const FindCountries = () => {
  const [countryView, setCountryView] = useState("");
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [showView, setShowView] = useState<boolean>(false);
  const [active, setActive] = useState(null);
  const [weather, setWeather] = useState([]);

  useEffect(() => {
    serviceCountry.findAll().then((response) => {
      setCountries(response);
      //   console.log({ response });
    });
  }, []);

  const handleInput = (event) => {
    // event.preventDefault();
    // console.log(event.target.value);
    // setCountry(event.target.value);
    // const country = event.target.value;
    setShowView(false);
    const findCountries = countries.filter((country) =>
      country.name.common
        .toLowerCase()
        .includes(event.target.value.toLowerCase())
    );
    // console.log(findCountries[0].name.common);
    setFilteredCountries(findCountries);
    // if (findCountries.length === 1) {
    //   console.log("findCountries.flags ", findCountries[0].flags);
    //   serviceCountry.getFlag(findCountries[0].flags.png).then((response) => {
    //     console.log({ response });

    //     setFlag(response);
    //   });
    // }
  };

  const handleView = (country) => {
    if (active?.name.common === country.name.common) {
      setActive(null);
    } else {
      setActive(country);
    }
    setShowView(!showView);
    setCountryView(country);

    serviceCountry.getWeather(country.name.common).then((response) => {
      console.log({ response });

      setWeather([
        response.current.temp_c,
        response.current.wind_kph,
        response.current.cloud,
      ]);
    });
    // console.log({ country });
  };

  return (
    <>
      <h2>FindCountries</h2>
      <div>
        find countries <input type="text" onChange={handleInput} />
        {filteredCountries.length > 10 ? (
          <p>Too many matches, specify another filter</p>
        ) : filteredCountries.length !== 1 ? (
          filteredCountries.map((country) => (
            <div>
              {country.name.common}
              <button onClick={() => handleView(country)}>
                {showView && active?.name.common === country.name.common
                  ? "Hide"
                  : "Show"}
              </button>
            </div>
          ))
        ) : (
          filteredCountries.map((country) => {
            return <View country={country} />;
          })
        )}
        {showView && filteredCountries.length !== 1 ? (
          <View country={countryView} weather={weather} />
        ) : (
          ""
        )}
      </div>
    </>
  );
};
