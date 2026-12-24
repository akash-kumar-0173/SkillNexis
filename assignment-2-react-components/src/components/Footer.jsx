export default function Footer({ author, year }) {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          &copy; {year} {author} &bull; Built with 5 Reusable React Components
        </p>
      </div>
    </footer>
  );
}
