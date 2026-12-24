import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Form from './components/Form';

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Cadence — Multi-Tenant Workforce OS',
    category: 'Next.js & Prisma',
    description:
      'HRMS-lite platform with 6-digit OTP + HS256 JWT auth, server-side RBAC, and transactional scheduling.',
  },
  {
    id: 2,
    title: 'FixGrid — AI Service Dispatch & Escrow',
    category: 'RAG & Geospatial',
    description:
      'Hyperlocal service marketplace with OpenAI RAG diagnosis, Leaflet GPS matching, and HMAC-SHA256 escrow.',
  },
  {
    id: 3,
    title: 'StudyFlow — Dual-Mode Student OS',
    category: 'MERN Stack',
    description:
      'Academic ERP paired with a gamified Personal OS featuring Pomodoro Focus Arena and XP streaks.',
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
        title="Akash Kumar — React Components Practice"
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

      <Footer author="Akash Kumar" year={2026} />
    </div>
  );
}
