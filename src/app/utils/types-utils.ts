export const pokemonTypeClass = (type: string): string => {
  const classes: Record<string, string> = {
    normal: 'bg-gray-400 text-white',
    fighting: 'bg-red-700 text-white',
    flying: 'bg-sky-400 text-white',
    poison: 'bg-purple-600 text-white',
    ground: 'bg-yellow-700 text-white',
    rock: 'bg-stone-500 text-white',
    bug: 'bg-lime-600 text-white',
    ghost: 'bg-indigo-700 text-white',
    steel: 'bg-gray-500 text-white',
    fire: 'bg-orange-500 text-white',
    water: 'bg-blue-500 text-white',
    grass: 'bg-green-500 text-white',
    electric: 'bg-yellow-400 text-black',
    psychic: 'bg-pink-500 text-white',
    ice: 'bg-cyan-400 text-black',
    dragon: 'bg-indigo-600 text-white',
    dark: 'bg-gray-800 text-white',
    fairy: 'bg-rose-400 text-white',
    unknown: 'bg-neutral-500 text-white',
    shadow: 'bg-violet-900 text-white',
  };

  return classes[type.toLowerCase()] ?? 'bg-gray-300 text-black';
};