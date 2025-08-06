import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const typeColors = {
  grass: "bg-green-700",
  poison: "bg-purple-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400",
  bug: "bg-lime-500",
  flying: "bg-indigo-400",
  normal: "bg-gray-400",
  ground: "bg-yellow-600",
  fairy: "bg-pink-400",
  psychic: "bg-pink-600",
  rock: "bg-yellow-800",
  ghost: "bg-purple-800",
  dragon: "bg-indigo-800",
  ice: "bg-cyan-300",
  fighting: "bg-red-600",
  dark: "bg-gray-700",
  steel: "bg-gray-500",
};

function PokemonDetails() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then(res => {
        setPokemon(res.data);
      });
  }, [name]);

  if (!pokemon) return <div>Chargement...</div>;

  return (
    <div className="bg-gradient-to-br from-purple-100 to-purple-200">

      
      <div className="pt-15 px-6">
      
        <div>
          <Link to="/" className="bg-purple-600 text-white px-4 py-2 rounded-lg ">Retour</Link>
        </div>

        
        <div className=" flex gap-20 pt-15">
           <img src={pokemon.sprites.front_default} alt={pokemon.name} className=" p-5 w-64 rounded-2xl w-64 animate-spin-slow"/>
           <div className="pt-10">
          <h1 className="text-4xl font-bold text-black capitalize mb-6">{pokemon.name}</h1>
        
          <div className="flex  gap-4 mb-6">
            {pokemon.types.map((typeInfo) => (
              <span
                key={typeInfo.slot}
                className={`px-4 py-1 rounded-full text-white text-sm font-semibold ${typeColors[typeInfo.type.name]}`}
              >
                {typeInfo.type.name}
              </span>
            ))}
          </div>
    
          <div className="flex gap-8 text-black text-lg mb-8">
            <div>
              <span className="font-bold">Poids:</span> {pokemon.weight}
            </div>
            <div>
              <span className="font-bold">Taille:</span> {pokemon.height}
            </div>
          </div>
          </div>
          </div>


          <div className=" rounded-2xl p-2 text-black py-5 pt-7 pb-15">
            <h2 className="text-2xl font-bold mb-4">Stats</h2>
            <div className="space-y-3 text-left">
              <div><span className="font-semibold">HP:</span> {pokemon.stats[0].base_stat}
  <div className="w-full bg-white rounded-full h-3 mt-1 my-7">
    <div
      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
      style={{ width: `${pokemon.stats[0].base_stat / 2}%` }}
    ></div>
  </div></div>
              <div><span className="font-semibold">Attack:</span> {pokemon.stats[1].base_stat}
  <div className="w-full bg-white rounded-full h-3 mt-1 my-7">
    <div
      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
      style={{ width: `${pokemon.stats[1].base_stat / 2}%` }}
    ></div>
  </div></div>
              <div className="text-black"><span className="font-semibold">Defense:</span> {pokemon.stats[2].base_stat}
  <div className="w-full bg-white rounded-full h-3 mt-1 my-7">
    <div
      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
      style={{ width: `${pokemon.stats[2].base_stat / 2}%` }}
    ></div>
  </div></div>
              <div className="text-black"><span className="font-semibold">Sp. Attack:</span> {pokemon.stats[3].base_stat}
  <div className="w-full bg-white rounded-full h-3 mt-1 my-7">
    <div
      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
      style={{ width: `${pokemon.stats[3].base_stat / 2}%` }}
    ></div>
  </div></div>
              <div className="text-black"><span className="font-semibold ">Sp. Defense:</span> {pokemon.stats[4].base_stat}
              <div className="w-full bg-white rounded-full h-3 mt-1 my-7">
    <div
      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
      style={{ width: `${pokemon.stats[4].base_stat / 2}%` }}
    ></div>
  </div></div>
              <div className="text-black"><span className="font-semibold">Speed:</span> {pokemon.stats[5].base_stat}
              <div className="w-full bg-white rounded-full h-3 mt-1 my-7">
    <div
      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
      style={{ width: `${pokemon.stats[5].base_stat / 2}%` }}
    ></div>
  </div> </div>
              </div>
              </div>
             </div>
            </div>
  );
}


export default PokemonDetails;

