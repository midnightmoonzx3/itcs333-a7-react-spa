import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    
    if (res.ok) {
      const newItem = await res.json();
      onAdd(newItem);
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name </label>
      <input 
        id="name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <button type="submit">Add</button>
    </form>
  );
}