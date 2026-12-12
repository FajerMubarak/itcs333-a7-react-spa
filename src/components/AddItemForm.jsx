import { useState } from 'react';
 

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
 
  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setMessage('Please enter a value before submitting.');
      return;
    }
 
    setMessage('');
    setSubmitting(true);
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch (err) {
      setMessage('Could not save the item. Try again.');
    } finally {
      setSubmitting(false);
    }
  }
 
  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>
      <div>
        <label htmlFor="item-name">Name</label>{' '}
        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      {message && <p role="alert">{message}</p>}
      <button type="submit" disabled={submitting}>
        Add item
      </button>
    </form>
  );
}