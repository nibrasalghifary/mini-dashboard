import { useState, useEffect } from 'react';
import axios from 'axios';

export default function FilterCategory({ activeCategory, onSelectCategory }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(res => {
        setCategories(res.data.categories.slice(0, 6)); // Ambil 6 kategori saja
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <p style={{ textAlign: 'center' }}>Memuat Kategori...</p>;

  return (
    <div style={styles.container}>
      <button
        onClick={() => onSelectCategory('')}
        style={{
          ...styles.button,
          backgroundColor: activeCategory === '' ? '#e67e22' : '#f3f3f3',
          color: activeCategory === '' ? '#fff' : '#333'
        }}
      >
        All Recipes
      </button>
      {categories.map(cat => (
        <button
          key={cat.idCategory}
          onClick={() => onSelectCategory(cat.strCategory)}
          style={{
            ...styles.button,
            backgroundColor: activeCategory === cat.strCategory ? '#e67e22' : '#f3f3f3',
            color: activeCategory === cat.strCategory ? '#fff' : '#333'
          }}
        >
          {cat.strCategory}
        </button>
      ))}
    </div>
  );
}

const styles = {
  container: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' },
  button: { padding: '8px 16px', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }
};