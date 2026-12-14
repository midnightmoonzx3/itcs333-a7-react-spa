export default function ItemDetail({ item, onBack }) {
  return (
    <div>
      <h2>{item.name}</h2>
      <p>Price: {item.price}</p>
      <button onClick={onBack}>Back</button>
    </div>
  );
}