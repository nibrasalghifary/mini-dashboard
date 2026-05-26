import { useState, useEffect } from 'react';
import axios from 'axios';
import MealCard from './MealCard';
import FilterCategory from './FilterCategory';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  
  // FITUR TAMBAHAN: State untuk mengatur jumlah resep yang tampil (Pagination Lokal)
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchMeals();
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  useEffect(() => {
    setVisibleCount(6); // Reset jumlah tampilan setiap kali kategori berubah
    if (category !== '') {
      setLoading(true);
      setError(null);
      axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        .then(res => {
          setMeals(res.data.meals || []);
          setLoading(false);
        })
        .catch(() => {
          setError('Gagal memfilter menu makanan.');
          setLoading(false);
        });
    } else {
      fetchMeals();
    }
  }, [category]);

  const fetchMeals = async () => {
    setLoading(true);
    setError(null);
    try {
      const query = searchTerm ? searchTerm : 'chicken';
      const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      setMeals(response.data.meals || []);
    } catch (err) {
      setError('Koneksi bermasalah. Gagal memuat data.');
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk menambah baris card yang tampil (Load More)
  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + 6);
  };

  return (
    <div className={styles.container}>
      <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>🍽️ Food Recipe Dashboard</h2>
      
      <div className={styles.searchBox}>
        <input
          type="text"
          className={styles.input}
          placeholder="Cari makanan... (contoh: beef, cake, pie)"
          value={searchTerm}
          onChange={(e) => {
            setCategory('');
            setSearchTerm(e.target.value);
          }}
        />
      </div>

      <FilterCategory activeCategory={category} onSelectCategory={setCategory} />

      {loading && <div className={styles.textCenter}>Sedang meracik resep masakan...</div>}
      {error && <div className={styles.textCenter} style={{ color: 'red' }}>{error}</div>}

      {!loading && !error && (
        <>
          <div className={styles.grid}>
            {/* Hanya me-render data dari indeks 0 hingga batas visibleCount */}
            {meals.slice(0, visibleCount).map(meal => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>

          {/* Tombol Load More akan muncul jika data yang tersedia lebih banyak dari yang tampil */}
          {meals.length > visibleCount && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <button 
                onClick={handleLoadMore}
                style={{
                  padding: '10px 24px',
                  backgroundColor: '#2c3e50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Muat Lebih Banyak ({meals.length - visibleCount} resep tersisa)
              </button>
            </div>
          )}
          
          {meals.length === 0 && <div className={styles.textCenter}>Resep tidak ditemukan.</div>}
        </>
      )}
    </div>
  );
}