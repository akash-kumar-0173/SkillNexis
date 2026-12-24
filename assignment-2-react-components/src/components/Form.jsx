import { useState } from 'react';
import Button from './Button';

export default function Form({ onAddItem }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [description, setDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onAddItem({
      id: Date.now(),
      title: title.trim(),
      category,
      description: description.trim(),
    });

    setTitle('');
    setDescription('');
  }

  return (
    <form className="form card" onSubmit={handleSubmit}>
      <h2>Add a New Component / Topic</h2>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Custom Modal"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Frontend">Frontend</option>
          <option value="State">State</option>
          <option value="UI">UI</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what it does..."
          required
        />
      </div>

      <Button type="submit" label="Add Card" variant="primary" />
    </form>
  );
}
