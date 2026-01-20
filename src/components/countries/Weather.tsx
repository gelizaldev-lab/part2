import React from "react";

export const Weather = ({ weather }) => {
  return (
    <>
      <div>Weather</div>
      <p>
        Temperature {weather[0]} Celsius {weather[2]}
      </p>
      <div>
        {weather[2] >= 70
          ? "☁️"
          : weather[2] >= 50
          ? "⛅"
          : weather[2] >= 30
          ? "🌤️"
          : weather[2] >= 10
          ? "🌤️"
          : "☀️"}
      </div>
      <p>Wind {weather[1]} k/h</p>
    </>
  );
};
