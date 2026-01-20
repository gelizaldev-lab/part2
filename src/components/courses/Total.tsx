import React from "react";

export const Total = ({ parts }) => {
  const suma = parts.reduce((suma, sig) => suma + sig.exercises, 0);
  // console.log({suma});

  return <h3>Total de {suma} ejercicios</h3>;
};
