import { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        setItems(data);
      } catch (err) {
        setError('Error loading items');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const handleAddItem = (newItem) => {
    setItems([...items, newItem]);
  };

  if (selectedItem) {
    return (
      <div>
        <h1>Items</h1>
        <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
      </div>
    );
  }

  return (
    <div>
      <h1>Items</h1>
      
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      
      {!loading && !error && (
        <>
          <ItemList items={items} onSelect={setSelectedItem} />
          <AddItemForm onAdd={handleAddItem} />
        </>
      )}
    </div>
  );
}