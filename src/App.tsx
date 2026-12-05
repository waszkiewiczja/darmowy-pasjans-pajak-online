import Board from "./Board";
import SeoArticle from "./SeoArticle";

function App({ pathname }: { pathname: string }) {
  if (/^\/graj(?:\/+|\/index\.html)?$/.test(pathname)) {
    return <Board />;
  }

  return (
    <div className="landing-page">
      <header className="landing-header">
        <a
          className="landing-brand"
          href="/"
          aria-label="Pasjans Pająk – strona główna"
        >
          <span className="brand-mark" aria-hidden="true">
            ♠
          </span>
          <span>
            Pasjans <strong>Pająk</strong>
          </span>
        </a>
        <a className="landing-header-link" href="/graj/">
          Zagraj <span aria-hidden="true">→</span>
        </a>
      </header>
      <main>
        <SeoArticle />
      </main>
      <footer className="landing-footer">
        <span>♠ &nbsp; Pasjans Pająk</span>
        <span>Darmowa gra w Twojej przeglądarce</span>
      </footer>
    </div>
  );
}

export default App;
