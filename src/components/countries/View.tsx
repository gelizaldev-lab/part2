import { Weather } from "./Weather";

export const View = ({ country, weather }) => {
  return (
    <div>
      <h3>{country.name.common}</h3>
      <p>Capital {country.capital}</p>
      <p>Area {country.area}</p>
      <h3>Language</h3>
      {Object.entries(country.languages).map(([key, name]) => (
        <p>{name}</p>
      ))}
      <img src={country.flags.png} alt={country.flags.alt} />
      <Weather weather={weather} />
    </div>
  );
};
