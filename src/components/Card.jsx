const Card = ({ character }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <img src={character.image} alt={character.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-bold text-white truncate">{character.name}</h2>
        <div className="flex items-center gap-2 mt-2">
          <span className={`w-3 h-3 rounded-full ${character.status === 'Alive' ? 'bg-green-500' : character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'}`}></span>
          <p className="text-gray-300">{character.status} - {character.species}</p>
        </div>
        <p className="text-sm text-gray-400 mt-2">Asal: {character.origin.name}</p>
      </div>
    </div>
  );
};

export default Card;