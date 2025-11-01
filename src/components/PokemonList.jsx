import React from "react";

export default function PokemonList({ items, onSelect }) {
  return (
    <ul className="pokemon-grid">
      {items.map((pokemon) => (
        <li key={pokemon.name} className="pokemon-item">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onSelect(pokemon.url);
            }}
          >
            {pokemon.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
