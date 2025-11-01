import logo from "./logo.png";
import "./App.css";
import pokemonData from "./pokemonapi.json";
import React, { useState } from "react";

import PokemonList from "./components/PokemonList";
import PokemonData from "./components/PokemonData";
import PokemonDetails from "./components/PokemonDetails";

function App() {
  const [pokemonList] = useState(pokemonData.results);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  const filteredPokemonList = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const showPokemon = async (url) => {
    setLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        console.error(`Error fetching Pokemon: ${response.statusText}`);
        return;
      }
      const data = await response.json();
      setSelectedPokemon(data);
    } catch (err) {
      console.error("Error de red:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <img alt="react logo" className="logo" src={logo} />
      </header>

      <main>
        <div className="search-container">
          <label htmlFor="search" className="sr-only">
            Buscar Pokémon
          </label>
          <input
            id="search"
            className="search-box"
            type="text"
            placeholder="Busca por nombre..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        {selectedPokemon && (
          <div className="pokemon-details" role="region" aria-live="polite">
            <PokemonData
              name={selectedPokemon.name}
              sprite={selectedPokemon.sprites.front_default}
              height={selectedPokemon.height}
              weight={selectedPokemon.weight}
            />
            <PokemonDetails stats={selectedPokemon.stats} />
          </div>
        )}

        <PokemonList items={filteredPokemonList} onSelect={showPokemon} />
      </main>

      {loading && (
        <div className="loading-overlay">
          <div className="lds-dual-ring" />
        </div>
      )}
    </div>
  );
}

export default App;
