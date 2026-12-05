# Darmowy Pasjans Pająk Online

Zagraj: [Darmowy Pasjans Pająk Online](https://darmowy-pasjans-pajak-online.pl/)

Strona główna jest renderowana do statycznego HTML podczas budowania projektu,
a następnie hydratowana przez React w przeglądarce. Dzięki temu jej treść jest
dostępna również bez JavaScript. GitHub Pages nie obsługuje renderowania na
serwerze przy każdym żądaniu; gra pod `/graj/` działa w przeglądarce.

Po zbudowaniu projektu można sprawdzić wygenerowany HTML za pomocą
`npm run test:prerender`.

## SEO i indeksacja

Strona główna (`/`) jest jedynym adresem docelowym dla frazy „darmowy pasjans
pająk online”. Mapa witryny zawiera tylko ten adres. Plansza (`/graj/`) ma
dyrektywę `noindex`, ale nie jest blokowana w `robots.txt`, żeby robot mógł
odczytać tę dyrektywę.

Po publikacji zgłoś `sitemap.xml` w Google Search Console. W inspekcji URL
sprawdź, czy Google wybrał stronę główną jako kanoniczną, a planszę wykluczył
z indeksu. W raporcie skuteczności ustaw filtr zapytania na dokładną frazę
„darmowy pasjans pająk online” i sprawdź kartę „Strony”. Porównaj kliknięcia,
wyświetlenia i CTR w dwóch porównywalnych okresach (np. po 28 dni).
