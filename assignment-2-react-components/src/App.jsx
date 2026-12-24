import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Form from './components/Form';

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Header Component',
    category: 'UI',
    description: 'Displays the app title, subtitle, and dynamic item count via props.',
  },
  {
    id: 2,
    title: 'Card Component',
    category: 'Frontend',
    description: 'Reusable container for structured content with optional action buttons.',
  },
  {
    id: 3,
    title: 'Form Component',
    category: 'State',
    description: 'Controlled form using React state to add new cards dynamically.',
  },
];

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  function handleAddItem(newItem) {
    setItems((prev) => [newItem, ...prev]);
  }

  function handleDeleteItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="app-shell">
      <Header
        title="React Components Practice"
        subtitle="5 Reusable Components: Header, Footer, Card, Button, Form"
        itemCount={items.length}
      />

      <main className="container main-content">
        <Form onAddItem={handleAddItem} />

        <section className="cards-grid">
          {items.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              category={item.category}
              description={item.description}
            >
              <Button
                label="Remove"
                variant="danger"
                onClick={() => handleDeleteItem(item.id)}
              />
            </Card>
          ))}
        </section>
      </main>

      <Footer author="Akash" year={2026} />
    </div>
  );
}
