export default function SeoArticle() {
  return (
    <article className="seo-article">
      <div className="landing-hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span aria-hidden="true">✦</span> CHWILA DLA SIEBIE
          </span>
          <h1>Darmowy pasjans pająk online</h1>
          <p>
            Zagraj prosto w przeglądarce, bez rejestracji i pobierania. Wybierz
            1, 2 lub 4 kolory i ułóż osiem sekwencji od króla do asa.
          </p>
          <div className="hero-actions">
            <a className="play-link" href="/graj/">
              Zagraj w pasjansa <span aria-hidden="true">→</span>
            </a>
            <a className="rules-link" href="#zasady">
              Poznaj zasady <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <div className="art-card art-card-back">
            <span>♠</span>
          </div>
          <div className="art-card art-card-middle">
            <span className="art-corner">
              K<br />♠
            </span>
            <span className="art-suit">♠</span>
          </div>
          <div className="art-card art-card-front">
            <span className="art-corner">
              A<br />♠
            </span>
            <span className="art-suit">♠</span>
            <span className="art-corner art-corner-bottom">
              A<br />♠
            </span>
          </div>
          <span className="art-sparkle art-sparkle-one">✦</span>
          <span className="art-sparkle art-sparkle-two">✧</span>
        </div>
      </div>

      <div className="article-content">
        <h2 id="zasady">Jak grać w pasjansa pająka?</h2>
        <p>
          W pasjansie pająku (ang. <span lang="en">Spider Solitaire</span>)
          zaczynasz z 54 kartami w 10 kolumnach. Pozostałe 50 kart czeka w
          zapasie. Wygrywasz, gdy usuniesz ze stołu wszystkie osiem sekwencji od
          króla do asa.
        </p>
        <ol>
          <li>
            <strong>Układaj karty malejąco.</strong> Połóż szóstkę na siódemce,
            niezależnie od ich kolorów. Pusta kolumna przyjmie dowolną kartę.
          </li>
          <li>
            <strong>Przenoś sekwencje w jednym kolorze.</strong> Na przykład
            siódemkę i szóstkę pik przeniesiesz razem na ósemkę dowolnego
            koloru. Przeciągnij kartę lub wybierz ją, a potem kliknij cel.
          </li>
          <li>
            <strong>Kończ sekwencje od króla do asa.</strong> Gdy wszystkie 13
            kart w sekwencji jest w tym samym kolorze, gra automatycznie je
            usunie.
          </li>
          <li>
            <strong>Dobieraj karty z zapasu.</strong> Przycisk „Rozdaj” kładzie
            po jednej karcie w każdej kolumnie. Zadziała tylko wtedy, gdy żadna
            kolumna nie jest pusta.
          </li>
        </ol>

        <h2 id="poziomy">Pasjans pająk na 1, 2 lub 4 kolory</h2>
        <ul>
          <li>
            <strong>1 kolor – łatwy.</strong> Wszystkie karty to piki, więc
            wystarczy zwracać uwagę na kolejność kart.
          </li>
          <li>
            <strong>2 kolory – średni.</strong> Piki i kiery można układać na
            sobie, ale nie przeniesiesz ich razem jako jednej sekwencji.
          </li>
          <li>
            <strong>4 kolory – trudny.</strong> Piki, kiery, kara i trefle.
            Ułożenie długiej sekwencji w jednym kolorze wymaga więcej
            planowania.
          </li>
        </ul>

        <h2 id="strategia">Jak zwiększyć szanse na wygraną?</h2>
        <ul>
          <li>
            <strong>Najpierw odkrywaj zakryte karty.</strong> Każda odsłonięta
            karta to nowa możliwość ruchu.
          </li>
          <li>
            <strong>Wykorzystaj pustą kolumnę.</strong> Przenieś do niej
            fragment sekwencji, żeby dostać się do kart pod spodem albo
            rozdzielić dwa kolory.
          </li>
          <li>
            <strong>Nie dobieraj kart zbyt wcześnie.</strong> Nowe karty mogą
            zablokować końce sekwencji. Najpierw wykonaj ruchy, które odsłaniają
            karty albo łączą sekwencje w tym samym kolorze.
          </li>
        </ul>

        <h2 id="pytania">Najczęstsze pytania o pasjansa pająka</h2>
        <h3>Czy można grać na telefonie?</h3>
        <p>
          Tak. Otwórz grę w przeglądarce, dotknij karty, a następnie ostatniej
          karty w kolumnie docelowej lub pustego pola. Nie musisz instalować
          aplikacji.
        </p>
        <h3>Ile kart ma pasjans pająk?</h3>
        <p>
          W każdym trybie gra wykorzystuje 104 karty, czyli tyle, ile dwie
          standardowe talie bez jokerów. Liczba kolorów zmienia skład talii, ale
          nie liczbę kart.
        </p>
        <h3>Czym pająk różni się od klasycznego pasjansa?</h3>
        <p>
          W klasycznym pasjansie (Klondike) budujesz stosy od asa do króla. W
          pająku układasz sekwencje od króla do asa bezpośrednio w kolumnach, a
          gotowe sekwencje znikają ze stołu.
        </p>
        <p>
          Chcesz spróbować klasycznej wersji? Zagraj w{" "}
          <a href="https://darmowy-pasjans-online.pl/">
            darmowy pasjans online
          </a>
          .
        </p>

        <a className="play-link article-play-link" href="/graj/">
          Rozpocznij rozgrywkę <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}
