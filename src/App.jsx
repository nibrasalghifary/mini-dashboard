import { useState, useEffect } from 'react';
import Card from './components/Card';
import Pagination from './components/Pagination';

function App() {
  const [characters, setCharacters] = useState([]);
  const [globalStats, setGlobalStats] = useState({ episodes: 0, locations: 0 }); 
  
  // States untuk Search, Filter, dan Pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState({}); 
  
  // States untuk Status UI
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Endpoint 1: Fetch Karakter
        const charRes = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}&name=${searchTerm}&status=${statusFilter}`);
        
        // Endpoint 2: Fetch Info Episode & Lokasi (Untuk memenuhi syarat tugas)
        const epRes = await fetch('https://rickandmortyapi.com/api/episode');
        const locRes = await fetch('https://rickandmortyapi.com/api/location');

        if (!charRes.ok) throw new Error('Karakter tidak ditemukan');

        const charData = await charRes.json();
        const epData = await epRes.json();
        const locData = await locRes.json();

        setCharacters(charData.results);
        setInfo(charData.info);
        setGlobalStats({ episodes: epData.info.count, locations: locData.info.count });
        
      } catch (err) {
        setError(err.message);
        setCharacters([]);
        setInfo({});
      } finally {
        setIsLoading(false);
      }
    };

    // Debouncing agar tidak spam API saat mengetik
    const timeoutId = setTimeout(() => fetchData(), 500);
    return () => clearTimeout(timeoutId);
    
  }, [searchTerm, statusFilter, page]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); // Reset ke halaman 1 tiap kali pencarian berubah
  };

  const handleFilterChange = (e) => {
    setStatusFilter(e.target.value);
    setPage(1); // Reset ke halaman 1 tiap kali filter berubah
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 font-sans">
      <header className="mb-8 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-400 mb-2">Rick & Morty Dashboard</h1>
        <p className="text-gray-400">Total Episodes: {globalStats.episodes} | Total Locations: {globalStats.locations}</p>
      </header>

      {/* Input Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-center max-w-3xl mx-auto">
        <input 
          type="text" 
          placeholder="Cari nama karakter..." 
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 w-full md:w-2/3 focus:outline-none focus:border-blue-400"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <select 
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 w-full md:w-1/3 focus:outline-none focus:border-blue-400"
          value={statusFilter}
          onChange={handleFilterChange}
        >
          <option value="">Semua Status</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {/* Handling Loading dan Error */}
      {isLoading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : error ? (
        <p className="text-center text-red-400 text-xl font-semibold bg-red-900/20 p-4 rounded-lg max-w-md mx-auto">{error}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {characters.map(char => (
              <Card key={char.id} character={char} />
            ))}
          </div>
          
          <Pagination 
            onPrev={() => setPage(prev => prev - 1)}
            onNext={() => setPage(prev => prev + 1)}
            prevDisabled={!info.prev}
            nextDisabled={!info.next}
          />
        </>
      )}
    </div>
  );
}

export default App;