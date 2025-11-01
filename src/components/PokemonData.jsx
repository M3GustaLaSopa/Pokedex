import React from "react";

export default function PokemonData({ name, sprite, height, weight }) {
  return (
    <>
      <h2>{name}</h2>
      <img src={sprite} alt={name} />
      <p>Altura: {height}</p>
      <p>Peso: {weight}</p>
    </>
  );
}
