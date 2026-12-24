export default function Card({ title, category, description, children }) {
  return (
    <article className="card">
      {category && <span className="badge">{category}</span>}
      <h3>{title}</h3>
      <p className="card-desc">{description}</p>
      {children && <div className="card-actions">{children}</div>}
    </article>
  );
}
