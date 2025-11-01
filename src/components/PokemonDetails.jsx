import React from "react";

export default function PokemonDetails({ stats = [] }) {
  return (
    <div className="stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat">
          <span>{stat.stat.name}</span>
          <span>{stat.base_stat}</span>
        </div>
      ))}
    </div>
  );
}
