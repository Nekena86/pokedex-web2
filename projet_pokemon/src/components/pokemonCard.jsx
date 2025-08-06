import { Link } from "react-router-dom";

function PokemonCard({ pokemon }) {
        const typeColors = {
normal:"#A8A77A",
fire:	"#EE8130",
water:	"#6390F0",
electric:	"#F7D02C",
grass:	"#7AC74C",
ice:	"#96D9D6",
fighting:	"#C22E28",
poison:"#A33EA1",
ground:	"#E2BF65",
flying:	"#A98FF3",
psychic:	"#F95587",
bug:	"#A6B91A",
rock:	"#B6A136",
ghost:	"#735797",
dragon:	"#6F35FC",
dark:	"#705746",
steel:	"#B7B7CE",
fairy:	"#D685AD"
};
  return(
<Link to={`/pokemon/${pokemon.name}`}>
  <div className=" bg-black rounded-2xl p-4 text-center hover:scale-105 transition duration-300 shadow-md w-60 h-60">
    <img src={pokemon.image} alt={pokemon.name} className="mx-auto w-24 h-24"/>
    <h3  className="text-lg font-semibold capitalize text-white my-2">{pokemon.name}</h3>

    <div className="flex justify-center flex-wrap gap-2">
      {pokemon.types.map((type) => (
        <button
          key={type}
              className={`px-3 py-1 rounded-full text-sm font-medium text-white`}
          style={{ backgroundColor: typeColors[type] || "#888" }}
        >
          {type}
        </button>
      ))}
    </div>

  </div>
</Link>
  );
}

export default PokemonCard;