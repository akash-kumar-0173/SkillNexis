export default function Header({ title, subtitle, itemCount }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        <span className="pill">{itemCount} Items</span>
      </div>
    </header>
  );
}
