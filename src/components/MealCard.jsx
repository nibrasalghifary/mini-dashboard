export default function MealCard({ meal }) {
  return (
    <div style={styles.card}>
      <img src={meal.strMealThumb} alt={meal.strMeal} style={styles.image} />
      <div style={styles.info}>
        <span style={styles.badge}>Delicious</span>
        <h3 style={styles.title}>{meal.strMeal}</h3>
      </div>
    </div>
  );
}

const styles = {
  card: { backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  info: { padding: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' },
  badge: { backgroundColor: '#f1c40f', color: '#333', padding: '3px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', alignSelf: 'flex-start' },
  title: { fontSize: '16px', margin: 0, color: '#2c3e50', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }
};