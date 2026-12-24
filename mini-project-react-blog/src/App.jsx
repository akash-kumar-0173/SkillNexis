import { useMemo, useState } from 'react';
import postsData from './data/posts.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(postsData.map((post) => post.category));
    return ['All', ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return postsData.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="app">
      <header className="blog-header">
        <div className="container">
          <h1>SkillNexis Dev Blog</h1>
          <p>Articles on HTML5, CSS3, JavaScript ES6+, and React.js</p>
        </div>
      </header>

      <main className="container main">
        <section className="controls">
          <input
            type="search"
            className="search-input"
            placeholder="Search posts by title or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search blog posts"
          />

          <div className="filter-pills" role="group" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {filteredPosts.length === 0 ? (
          <div className="empty-state">
            <p>No posts match your search or filter.</p>
          </div>
        ) : (
          <section className="posts-grid">
            {filteredPosts.map((post) => (
              <article key={post.id} className="post-card">
                <div className="post-meta">
                  <span className="category-tag">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2>{post.title}</h2>
                <p className="excerpt">{post.excerpt}</p>
                <footer className="post-footer">
                  <span>By {post.author}</span>
                  <span>{post.date}</span>
                </footer>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
