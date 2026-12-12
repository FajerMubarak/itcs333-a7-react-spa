import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

const API = '/api/items';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true); // loading shown on first render
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);


  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error('Request failed: ' + res.status);
        const data = await res.json();
        if (!cancelled) setItems(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);


  async function addItem(payload) {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Request failed: ' + res.status);
    const created = await res.json();
    setItems((prev) => [...prev, created]);
  }

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading...</p>}

      {error && <p role="alert">Error: failed to load items.</p>}

      {!loading && !error && (
        <>
          <ItemList
            items={items}
            selectedId={selected?.id}
            onSelect={setSelected}
          />
          <ItemDetail item={selected} onClose={() => setSelected(null)} />
          <AddItemForm onAdd={addItem} />
        </>
      )}
    </div>
  );
}