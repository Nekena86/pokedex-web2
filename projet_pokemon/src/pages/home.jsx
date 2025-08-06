import { useEffect, useState } from "react";
import axios from "axios";
import PokemonCard from "../components/PokemonCard";
import logo from '../assets/images.png';

function Home() {

  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=30");
      const results = res.data.results;

      const details = await Promise.all(
        results.map(async (p) => {
          const r = await axios.get(p.url);
          return {
            name: r.data.name,
            image: r.data.sprites.front_default,
            types: r.data.types.map(t => t.type.name),
          };
        })
      );

      setPokemons(details);
    };

    fetchPokemons();
  }, []);

  return (

    <div className="bg-gradient-to-br from-purple-100 to-purple-200">
      <nav className="fixed top-0 left-0 w-full backdrop-blur-lg bg-white/10 border-b border-white/20 z-50 flex justify-center py-4">
      <img src={logo} alt="logo" className="w-40 h-auto"></img></nav>
      <div className="flex flex-wrap  gap-8 pt-28 px-70 pt-35 pb-20" >
        {pokemons.map((p) => (
          <PokemonCard key={p.name} pokemon={p} 
          />
        ))}
      </div>
    </div>
  );
}

export default Home;