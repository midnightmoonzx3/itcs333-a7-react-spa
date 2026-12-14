export default function ItemList({ items, onSelect }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <button 
            onClick={() => onSelect(item)} 
            style={{ background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer', padding: 0, font: 'inherit' }}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}