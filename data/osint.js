
SafeHub — Dział OSINT (5.1–5.12)




// =========================================================================
// SafeHub — OSINT / Biały Wywiad (Część 5, Moduły 5.1–5.12)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.osint = window.SAFEHUB_DATA.osint || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];
window.SAFEHUB_DATA.encyklopedia = window.SAFEHUB_DATA.encyklopedia || [];
​
Object.assign(window.SAFEHUB_DATA.osint, {
  osint_1: {
    navLabel: "5.1 Wprowadzenie do OSINT",
    eyebrow: "Część 5 • OSINT • Moduł 5.1",
    title: "Wprowadzenie do OSINT: cykl wywiadowczy, źródła i granice prawne",
    nextView: "osint_2",
    nextLabel: "Dalej: 5.2 OPSEC śledczego →",
    html: `
      <p class="muted"><strong>OSINT (Open-Source Intelligence)</strong> to pozyskiwanie, weryfikacja i korelacja informacji z jawnych, legalnie dostępnych źródeł. W cyberbezpieczeństwie służy m.in. do mapowania powierzchni ataku (ASM), threat intelligence, weryfikacji dezinformacji oraz dochodzeń compliance.</p>
      <h2>1. Cykl wywiadowczy w praktyce</h2>
      <ol class="clean">
        <li><strong>Direction (Cel i zakres):</strong> zdefiniowanie pytania badawczego, mandatu prawnego i kryteriów akceptacji.</li>
        <li><strong>Collection:</strong> zbieranie artefaktów z rejestrów, archiwów, telemetrii i mediów z zachowaniem kontekstu.</li>
        <li><strong>Processing &amp; Analysis:</strong> normalizacja, weryfikacja krzyżowa (<em>corroboration</em>) i oddzielenie faktów od hipotez.</li>
        <li><strong>Dissemination:</strong> raport z oceną pewności (np. skale prawdopodobieństwa) i ograniczeniami źródeł.</li>
      </ol>
      <h2>2. Granice etyczne i prawne</h2>
      <ul class="clean">
        <li><strong>Legalność dostępu:</strong> OSINT nie obejmuje omijania uwierzytelniania, skanowania podatności bez zgody ani pozyskiwania danych z niejawnych wycieków w sposób naruszający prawo.</li>
        <li><strong>Prywatność i RODO:</strong> w śledztwach biznesowych i compliance należy stosować minimalizację, retencję oraz unikać publikacji danych wrażliwych (doxxing/stalking).</li>
      </ul>
    `
  },
  osint_2: {
    navLabel: "5.2 OPSEC śledczego",
    eyebrow: "Część 5 • OSINT • Moduł 5.2",
    title: "OPSEC w OSINT: separacja tożsamości, środowiska i telemetrii",
    nextView: "osint_3",
    nextLabel: "Dalej: 5.3 Dorking i wyszukiwarki →",
    html: `
      <ul class="clean">
        <li><strong>Separacja środowisk:</strong> dedykowane profile przeglądarki lub maszyny wirtualne oddzielające badania od tożsamości prywatnej i służbowej.</li>
        <li><strong>Konta badawcze (sock puppets):</strong> stosowane wyłącznie tam, gdzie wymaga tego metodologia i polityka organizacji; unikanie wycieku metadanych lub powiązań z głównym kontem.</li>
        <li><strong>Kontrola wycieków:</strong> świadomość logowania zapytań przez dostawców, DNS, WebRTC oraz unikanie przypadkowego przesyłania poufnych artefaktów do publicznych usług.</li>
      </ul>
    `
  },
  osint_3: {
    navLabel: "5.3 Dorking i wyszukiwarki",
    eyebrow: "Część 5 • OSINT • Moduł 5.3",
    title: "Zaawansowane wyszukiwanie, operatory i alternatywne indeksy",
    nextView: "osint_4",
    nextLabel: "Dalej: 5.4 SOCMINT i archiwa →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Operator / Podejście</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><code>site:</code> / <code>intitle:</code> / <code>inurl:</code></td><td>Zawężanie wyników do domeny, tytułu lub ścieżki.</td></tr>
            <tr><td><code>filetype:</code></td><td>Wyszukiwanie dokumentów publicznych (PDF, XLSX, raportów) pod kątem polityk i wycieków konfiguracji.</td></tr>
            <tr><td>Wyszukiwarki alternatywne</td><td>Różnice w indeksowaniu, wynikach regionalnych i cache (np. archiwa treści).</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  osint_4: {
    navLabel: "5.4 SOCMINT i archiwa",
    eyebrow: "Część 5 • OSINT • Moduł 5.4",
    title: "SOCMINT: analiza sieci powiązań, harmonogramów i archiwów WWW",
    nextView: "osint_5",
    nextLabel: "Dalej: 5.5 IMINT i GEOINT →",
    html: `
      <ul class="clean">
        <li><strong>Weryfikacja autentyczności:</strong> analiza niespójności czasowych, botów, skoordynowanych kampanii oraz manipulacji kontekstem.</li>
        <li><strong>Archiwa historyczne:</strong> porównywanie dawnych wersji regulaminów, struktur organizacyjnych i komunikacji (z uwzględnieniem wyłączeń <code>robots.txt</code> i luk w indeksowaniu).</li>
      </ul>
    `
  },
  osint_5: {
    navLabel: "5.5 IMINT i GEOINT",
    eyebrow: "Część 5 • OSINT • Moduł 5.5",
    title: "Analiza zdjęć i wideo (IMINT / GEOINT): geolokalizacja i chronolokalizacja",
    nextView: "osint_6",
    nextLabel: "Dalej: 5.6 Metadane i analiza plików →",
    html: `
      <ul class="clean">
        <li><strong>Geolokalizacja:</strong> korelacja architektury, oznakowania, rzeźby terenu, układów sieci energetycznych i zdjęć satelitarnych.</li>
        <li><strong>Chronolokalizacja:</strong> analiza cieni, kąta padania światła, warunków pogodowych i sezonowości roślinności.</li>
        <li><strong>Obrona przed AI/manipulacją:</strong> zwracanie uwagi na artefakty generatywne, niespójne odbicia i brak niezależnego potwierdzenia.</li>
      </ul>
    `
  },
  osint_6: {
    navLabel: "5.6 Metadane i analiza plików",
    eyebrow: "Część 5 • OSINT • Moduł 5.6",
    title: "Metadane (EXIF/XMP/OOXML), hasze i higieniczne udostępnianie",
    nextView: "osint_7",
    nextLabel: "Dalej: 5.7 Infrastruktura, DNS i CT →",
    html: `
      <ul class="clean">
        <li><strong>Analiza:</strong> znaczniki czasu, modele urządzeń, wersje generatorów PDF/DOCX oraz hasze plików do korelacji w raportach.</li>
        <li><strong>Sanityzacja:</strong> usuwanie metadanych i komentarzy przed publikacją dokumentów (szczególnie w przetargach i materiałach prasowych).</li>
      </ul>
    `
  },
  osint_7: {
    navLabel: "5.7 Infrastruktura, DNS i CT",
    eyebrow: "Część 5 • OSINT • Moduł 5.7",
    title: "OSINT domen, IP i infrastruktury: WHOIS, DNS, CT i pasywny rekonesans",
    nextView: "osint_8",
    nextLabel: "Dalej: 5.8 Tożsamości i wycieki →",
    html: `
      <ul class="clean">
        <li><strong>Mapowanie:</strong> rekordy DNS (A/AAAA/MX/TXT/NS), pasywne DNS, logi Certificate Transparency oraz ASN/prefiksy.</li>
        <li><strong>Zastosowanie defensywne:</strong> wykrywanie typosquattingu, nieautoryzowanych subdomen i ekspozycji usług zarządzania.</li>
      </ul>
    `
  },
  osint_8: {
    navLabel: "5.8 Tożsamości i wycieki",
    eyebrow: "Część 5 • OSINT • Moduł 5.8",
    title: "Korelacja identyfikatorów, powiadomienia o incydentach i higiena kont",
    nextView: "osint_9",
    nextLabel: "Dalej: 5.9 FININT i rejestry publiczne →",
    html: `
      <ul class="clean">
        <li><strong>Weryfikacja incydentów:</strong> korzystanie z renomowanych serwisów powiadomień o naruszeniach zamiast niezweryfikowanych paczek z forów.</li>
        <li><strong>Ryzyko reużycia:</strong> korelacja aliasów zwiększa skuteczność targetowanego phishingu i credential stuffing.</li>
      </ul>
    `
  },
  osint_9: {
    navLabel: "5.9 FININT i rejestry publiczne",
    eyebrow: "Część 5 • OSINT • Moduł 5.9",
    title: "Śledztwa biznesowe (FININT): rejestry, beneficjenci i zamówienia",
    nextView: "osint_10",
    nextLabel: "Dalej: 5.10 Transport i dane przestrzenne →",
    html: `
      <ul class="clean">
        <li><strong>Źródła:</strong> rejestry spółek, rejestry beneficjentów rzeczywistych, BIP, zamówienia publiczne i sankcje.</li>
        <li><strong>Due diligence:</strong> ocena ryzyk powiązań kapitałowych, konfliktu interesów i AML/KYC.</li>
      </ul>
    `
  },
  osint_10: {
    navLabel: "5.10 Transport i dane przestrzenne",
    eyebrow: "Część 5 • OSINT • Moduł 5.10",
    title: "Telemetria otwarta: ADS-B, AIS, kamery miejskie i teledetekcja",
    nextView: "osint_11",
    nextLabel: "Dalej: 5.11 Dark Web i Tor →",
    html: `
      <ul class="clean">
        <li><strong>Ograniczenia:</strong> opóźnienia, martwe strefy odbioru, spoofing sygnałów (GNSS/AIS) oraz konieczność weryfikacji z innymi źródłami.</li>
      </ul>
    `
  },
  osint_11: {
    navLabel: "5.11 Dark Web i Tor",
    eyebrow: "Część 5 • OSINT • Moduł 5.11",
    title: "Bezpieczne badanie sieci nakładkowych (Tor) i ryzyk prawnych",
    nextView: "osint_12",
    nextLabel: "Dalej: 5.12 Raportowanie i wizualizacja →",
    html: `
      <ul class="clean">
        <li><strong>Ryzyka:</strong> złośliwe węzły/usługi, dezinformacja, fałszywe dane oraz zakazy prawne związane z posiadaniem lub przetwarzaniem nielegalnych materiałów.</li>
      </ul>
    `
  },
  osint_12: {
    navLabel: "5.12 Raportowanie i wizualizacja",
    eyebrow: "Część 5 • OSINT • Moduł 5.12",
    title: "Warsztat analityka: grafy powiązań, macierze dowodowe i raportowanie",
    nextView: "quiz_osint",
    nextLabel: "Dalej: Test OSINT (8) →",
    html: `
      <ul class="clean">
        <li><strong>Struktura raportu:</strong> streszczenie wykonawcze, oś czasu, graf powiązań, źródła z datą pobrania, poziom ufności i rekomendacje.</li>
      </ul>
    `
  }
});
​
window.SAFEHUB_DATA.quizzes.push({
  key: "osint",
  navLabel: "🕵️ Test OSINT (8)",
  title: "Test OSINT — Biały Wywiad (8 pytań)",
  isTF: false,
  questions: [
    { q: "Co jest kluczową cechą źródeł OSINT?", opts: ["Jawny i legalny dostęp bez omijania zabezpieczeń", "Wykorzystywanie exploitów do pobrania baz", "Przechwytywanie ruchu na łączu ISP", "Fałszowanie rejestrów urzędowych"], a: 0, exp: "OSINT opiera się na jawnych, legalnie dostępnych źródłach i ich korelacji." },
    { q: "Co oznacza zasada corroboration w analizie wywiadowczej?", opts: ["Potwierdzanie ustaleń w niezależnych źródłach", "Ukrywanie daty pobrania dowodów", "Usuwanie metadanych z raportu końcowego", "Automatyczne uznawanie treści z mediów społecznościowych za fakt"], a: 0, exp: "Weryfikacja krzyżowa ogranicza wpływ dezinformacji i błędów pojedynczego źródła." },
    { q: "Na czym polega chronolokalizacja w IMINT/GEOINT?", opts: ["Ustalaniu przybliżonego czasu wykonania materiału m.in. przez cienie i warunki", "Szyfrowaniu pliku EXIF", "Skanowaniu portów serwera DNS", "Wyszukiwaniu numeru KRS"], a: 0, exp: "Analiza cieni, oświetlenia i sezonowości pomaga oszacować czas zdarzenia." },
    { q: "Jaki jest główny cel sanityzacji metadanych przed publikacją dokumentu?", opts: ["Zapobieganie wyciekowi informacji o autorach, urządzeniach i ścieżkach", "Zwiększenie rozdzielczości zdjęć", "Przyspieszenie indeksowania w DNS", "Wymuszenie certyfikatu HSTS"], a: 0, exp: "Metadane potrafią ujawnić wewnętrzne nazwy, narzędzia lub lokalizację." },
    { q: "Dlaczego w śledztwach w sieci Tor wymagana jest szczególna ostrożność?", opts: ["Ze względu na ryzyko dezinformacji, złośliwych zasobów i ograniczeń prawnych", "Ponieważ ruch w Torze jest zawsze szyfrowany na poziomie aplikacji bez ryzyka", "Ponieważ wyszukiwarki automatycznie weryfikują tożsamość autorów", "Ponieważ nie występują tam fałszywe zgłoszenia"], a: 0, exp: "Anonimowość warstwy transportowej nie gwarantuje wiarygodności treści ani legalności materiału." },
    { q: "Co wnosi Certificate Transparency do rekonesansu infrastruktury?", opts: ["Jawny wgląd w historię wystawionych certyfikatów i powiązanych nazw domenowych", "Możliwość unieważnienia cudzego certyfikatu", "Bezpośredni dostęp do panelu administracyjnego CA", "Zastąpienie strefy DNSSEC"], a: 0, exp: "Logi CT pomagają wykrywać nowe lub nieoczekiwane subdomeny i certyfikaty." },
    { q: "Jakie ryzyko wiąże się z nadmierną korelacją aliasów (username enumeration)?", opts: ["Ułatwienie profilowania, targetowanego phishingu i ataków na poświadczenia", "Zmniejszenie liczby fałszywych alarmów w SIEM", "Automatyczne włączenie FIDO2 na kontach", "Poprawa integralności rekordów WHOIS"], a: 0, exp: "Łączenie profili zwiększa ryzyko dla prywatności i bezpieczeństwa kont." },
    { q: "Co powinno znaleźć się w rzetelnym raporcie OSINT?", opts: ["Źródła, daty pozyskania, ocena ufności, ograniczenia i oś czasu", "Wyłącznie zrzuty ekranu bez kontekstu", "Surowe hasła znalezione w sieci", "Dane wrażliwe bez uzasadnienia celu"], a: 0, exp: "Przejrzystość metodyki i ograniczeń pozwala ocenić wartość dowodową raportu." }
  ]
});
​
window.SAFEHUB_DATA.encyklopedia.push(
  { t: "OSINT", c: "OSINT", d: "Open-Source Intelligence — pozyskiwanie, weryfikacja i korelacja informacji z jawnych, legalnych źródeł." },
  { t: "SOCMINT", c: "OSINT", d: "Analiza aktywności, treści i powiązań w mediach społecznościowych z oceną autentyczności." },
  { t: "IMINT / GEOINT", c: "OSINT", d: "Analiza obrazów, wideo i danych przestrzennych w celu identyfikacji obiektów, lokalizacji i czasu." },
  { t: "FININT", c: "OSINT", d: "Analiza jawnych rejestrów gospodarczych, powiązań kapitałowych, zamówień i przepływów." },
  { t: "OPSEC (OSINT)", c: "OSINT", d: "Separacja środowisk, tożsamości i telemetrii badawczej chroniąca przed ujawnieniem intencji lub tożsamości." }
);
// =========================================================================
// SafeHub — OSINT / Biały Wywiad (Część 5, Moduły 5.1–5.12)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.osint = window.SAFEHUB_DATA.osint || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];
window.SAFEHUB_DATA.encyklopedia = window.SAFEHUB_DATA.encyklopedia || [];

Object.assign(window.SAFEHUB_DATA.osint, {
  osint_1: {
    navLabel: "5.1 Wprowadzenie do OSINT",
    eyebrow: "Część 5 • OSINT • Moduł 5.1",
    title: "Wprowadzenie do OSINT: cykl wywiadowczy, źródła i granice prawne",
    nextView: "osint_2",
    nextLabel: "Dalej: 5.2 OPSEC śledczego →",
    html: `
      <p class="muted"><strong>OSINT (Open-Source Intelligence)</strong> to pozyskiwanie, weryfikacja i korelacja informacji z jawnych, legalnie dostępnych źródeł. W cyberbezpieczeństwie służy m.in. do mapowania powierzchni ataku (ASM), threat intelligence, weryfikacji dezinformacji oraz dochodzeń compliance.</p>
      <h2>1. Cykl wywiadowczy w praktyce</h2>
      <ol class="clean">
        <li><strong>Direction (Cel i zakres):</strong> zdefiniowanie pytania badawczego, mandatu prawnego i kryteriów akceptacji.</li>
        <li><strong>Collection:</strong> zbieranie artefaktów z rejestrów, archiwów, telemetrii i mediów z zachowaniem kontekstu.</li>
        <li><strong>Processing &amp; Analysis:</strong> normalizacja, weryfikacja krzyżowa (<em>corroboration</em>) i oddzielenie faktów od hipotez.</li>
        <li><strong>Dissemination:</strong> raport z oceną pewności (np. skale prawdopodobieństwa) i ograniczeniami źródeł.</li>
      </ol>
      <h2>2. Granice etyczne i prawne</h2>
      <ul class="clean">
        <li><strong>Legalność dostępu:</strong> OSINT nie obejmuje omijania uwierzytelniania, skanowania podatności bez zgody ani pozyskiwania danych z niejawnych wycieków w sposób naruszający prawo.</li>
        <li><strong>Prywatność i RODO:</strong> w śledztwach biznesowych i compliance należy stosować minimalizację, retencję oraz unikać publikacji danych wrażliwych (doxxing/stalking).</li>
      </ul>
    `
  },
  osint_2: {
    navLabel: "5.2 OPSEC śledczego",
    eyebrow: "Część 5 • OSINT • Moduł 5.2",
    title: "OPSEC w OSINT: separacja tożsamości, środowiska i telemetrii",
    nextView: "osint_3",
    nextLabel: "Dalej: 5.3 Dorking i wyszukiwarki →",
    html: `
      <ul class="clean">
        <li><strong>Separacja środowisk:</strong> dedykowane profile przeglądarki lub maszyny wirtualne oddzielające badania od tożsamości prywatnej i służbowej.</li>
        <li><strong>Konta badawcze (sock puppets):</strong> stosowane wyłącznie tam, gdzie wymaga tego metodologia i polityka organizacji; unikanie wycieku metadanych lub powiązań z głównym kontem.</li>
        <li><strong>Kontrola wycieków:</strong> świadomość logowania zapytań przez dostawców, DNS, WebRTC oraz unikanie przypadkowego przesyłania poufnych artefaktów do publicznych usług.</li>
      </ul>
    `
  },
  osint_3: {
    navLabel: "5.3 Dorking i wyszukiwarki",
    eyebrow: "Część 5 • OSINT • Moduł 5.3",
    title: "Zaawansowane wyszukiwanie, operatory i alternatywne indeksy",
    nextView: "osint_4",
    nextLabel: "Dalej: 5.4 SOCMINT i archiwa →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Operator / Podejście</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><code>site:</code> / <code>intitle:</code> / <code>inurl:</code></td><td>Zawężanie wyników do domeny, tytułu lub ścieżki.</td></tr>
            <tr><td><code>filetype:</code></td><td>Wyszukiwanie dokumentów publicznych (PDF, XLSX, raportów) pod kątem polityk i wycieków konfiguracji.</td></tr>
            <tr><td>Wyszukiwarki alternatywne</td><td>Różnice w indeksowaniu, wynikach regionalnych i cache (np. archiwa treści).</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  osint_4: {
    navLabel: "5.4 SOCMINT i archiwa",
    eyebrow: "Część 5 • OSINT • Moduł 5.4",
    title: "SOCMINT: analiza sieci powiązań, harmonogramów i archiwów WWW",
    nextView: "osint_5",
    nextLabel: "Dalej: 5.5 IMINT i GEOINT →",
    html: `
      <ul class="clean">
        <li><strong>Weryfikacja autentyczności:</strong> analiza niespójności czasowych, botów, skoordynowanych kampanii oraz manipulacji kontekstem.</li>
        <li><strong>Archiwa historyczne:</strong> porównywanie dawnych wersji regulaminów, struktur organizacyjnych i komunikacji (z uwzględnieniem wyłączeń <code>robots.txt</code> i luk w indeksowaniu).</li>
      </ul>
    `
  },
  osint_5: {
    navLabel: "5.5 IMINT i GEOINT",
    eyebrow: "Część 5 • OSINT • Moduł 5.5",
    title: "Analiza zdjęć i wideo (IMINT / GEOINT): geolokalizacja i chronolokalizacja",
    nextView: "osint_6",
    nextLabel: "Dalej: 5.6 Metadane i analiza plików →",
    html: `
      <ul class="clean">
        <li><strong>Geolokalizacja:</strong> korelacja architektury, oznakowania, rzeźby terenu, układów sieci energetycznych i zdjęć satelitarnych.</li>
        <li><strong>Chronolokalizacja:</strong> analiza cieni, kąta padania światła, warunków pogodowych i sezonowości roślinności.</li>
        <li><strong>Obrona przed AI/manipulacją:</strong> zwracanie uwagi na artefakty generatywne, niespójne odbicia i brak niezależnego potwierdzenia.</li>
      </ul>
    `
  },
  osint_6: {
    navLabel: "5.6 Metadane i analiza plików",
    eyebrow: "Część 5 • OSINT • Moduł 5.6",
    title: "Metadane (EXIF/XMP/OOXML), hasze i higieniczne udostępnianie",
    nextView: "osint_7",
    nextLabel: "Dalej: 5.7 Infrastruktura, DNS i CT →",
    html: `
      <ul class="clean">
        <li><strong>Analiza:</strong> znaczniki czasu, modele urządzeń, wersje generatorów PDF/DOCX oraz hasze plików do korelacji w raportach.</li>
        <li><strong>Sanityzacja:</strong> usuwanie metadanych i komentarzy przed publikacją dokumentów (szczególnie w przetargach i materiałach prasowych).</li>
      </ul>
    `
  },
  osint_7: {
    navLabel: "5.7 Infrastruktura, DNS i CT",
    eyebrow: "Część 5 • OSINT • Moduł 5.7",
    title: "OSINT domen, IP i infrastruktury: WHOIS, DNS, CT i pasywny rekonesans",
    nextView: "osint_8",
    nextLabel: "Dalej: 5.8 Tożsamości i wycieki →",
    html: `
      <ul class="clean">
        <li><strong>Mapowanie:</strong> rekordy DNS (A/AAAA/MX/TXT/NS), pasywne DNS, logi Certificate Transparency oraz ASN/prefiksy.</li>
        <li><strong>Zastosowanie defensywne:</strong> wykrywanie typosquattingu, nieautoryzowanych subdomen i ekspozycji usług zarządzania.</li>
      </ul>
    `
  },
  osint_8: {
    navLabel: "5.8 Tożsamości i wycieki",
    eyebrow: "Część 5 • OSINT • Moduł 5.8",
    title: "Korelacja identyfikatorów, powiadomienia o incydentach i higiena kont",
    nextView: "osint_9",
    nextLabel: "Dalej: 5.9 FININT i rejestry publiczne →",
    html: `
      <ul class="clean">
        <li><strong>Weryfikacja incydentów:</strong> korzystanie z renomowanych serwisów powiadomień o naruszeniach zamiast niezweryfikowanych paczek z forów.</li>
        <li><strong>Ryzyko reużycia:</strong> korelacja aliasów zwiększa skuteczność targetowanego phishingu i credential stuffing.</li>
      </ul>
    `
  },
  osint_9: {
    navLabel: "5.9 FININT i rejestry publiczne",
    eyebrow: "Część 5 • OSINT • Moduł 5.9",
    title: "Śledztwa biznesowe (FININT): rejestry, beneficjenci i zamówienia",
    nextView: "osint_10",
    nextLabel: "Dalej: 5.10 Transport i dane przestrzenne →",
    html: `
      <ul class="clean">
        <li><strong>Źródła:</strong> rejestry spółek, rejestry beneficjentów rzeczywistych, BIP, zamówienia publiczne i sankcje.</li>
        <li><strong>Due diligence:</strong> ocena ryzyk powiązań kapitałowych, konfliktu interesów i AML/KYC.</li>
      </ul>
    `
  },
  osint_10: {
    navLabel: "5.10 Transport i dane przestrzenne",
    eyebrow: "Część 5 • OSINT • Moduł 5.10",
    title: "Telemetria otwarta: ADS-B, AIS, kamery miejskie i teledetekcja",
    nextView: "osint_11",
    nextLabel: "Dalej: 5.11 Dark Web i Tor →",
    html: `
      <ul class="clean">
        <li><strong>Ograniczenia:</strong> opóźnienia, martwe strefy odbioru, spoofing sygnałów (GNSS/AIS) oraz konieczność weryfikacji z innymi źródłami.</li>
      </ul>
    `
  },
  osint_11: {
    navLabel: "5.11 Dark Web i Tor",
    eyebrow: "Część 5 • OSINT • Moduł 5.11",
    title: "Bezpieczne badanie sieci nakładkowych (Tor) i ryzyk prawnych",
    nextView: "osint_12",
    nextLabel: "Dalej: 5.12 Raportowanie i wizualizacja →",
    html: `
      <ul class="clean">
        <li><strong>Ryzyka:</strong> złośliwe węzły/usługi, dezinformacja, fałszywe dane oraz zakazy prawne związane z posiadaniem lub przetwarzaniem nielegalnych materiałów.</li>
      </ul>
    `
  },
  osint_12: {
    navLabel: "5.12 Raportowanie i wizualizacja",
    eyebrow: "Część 5 • OSINT • Moduł 5.12",
    title: "Warsztat analityka: grafy powiązań, macierze dowodowe i raportowanie",
    nextView: "quiz_osint",
    nextLabel: "Dalej: Test OSINT (8) →",
    html: `
      <ul class="clean">
        <li><strong>Struktura raportu:</strong> streszczenie wykonawcze, oś czasu, graf powiązań, źródła z datą pobrania, poziom ufności i rekomendacje.</li>
      </ul>
    `
  }
});

window.SAFEHUB_DATA.quizzes.push({
  key: "osint",
  navLabel: "🕵️ Test OSINT (8)",
  title: "Test OSINT — Biały Wywiad (8 pytań)",
  isTF: false,
  questions: [
       { q: "Co jest kluczową cechą źródeł OSINT?", opts: ["Jawny i legalny dostęp bez omijania zabezpieczeń", "Wykorzystywanie exploitów do pobrania baz", "Przechwytywanie ruchu na łączu ISP", "Fałszowanie rejestrów urzędowych"], a: 0, exp: "OSINT opiera się na jawnych, legalnie dostępnych źródłach i ich korelacji." },
    { q: "Co oznacza zasada corroboration w analizie wywiadowczej?", opts: ["Potwierdzanie ustaleń w niezależnych źródłach", "Ukrywanie daty pobrania dowodów", "Usuwanie metadanych z raportu końcowego", "Automatyczne uznawanie treści z mediów społecznościowych za fakt"], a: 0, exp: "Weryfikacja krzyżowa ogranicza wpływ dezinformacji i błędów pojedynczego źródła." },
    { q: "Na czym polega chronolokalizacja w IMINT/GEOINT?", opts: ["Ustalaniu przybliżonego czasu wykonania materiału m.in. przez cienie i warunki", "Szyfrowaniu pliku EXIF", "Skanowaniu portów serwera DNS", "Wyszukiwaniu numeru KRS"], a: 0, exp: "Analiza cieni, oświetlenia i sezonowości pomaga oszacować czas zdarzenia." },
    { q: "Jaki jest główny cel sanityzacji metadanych przed publikacją dokumentu?", opts: ["Zapobieganie wyciekowi informacji o autorach, urządzeniach i ścieżkach", "Zwiększenie rozdzielczości zdjęć", "Przyspieszenie indeksowania w DNS", "Wymuszenie certyfikatu HSTS"], a: 0, exp: "Metadane potrafią ujawnić wewnętrzne nazwy, narzędzia lub lokalizację." },
    { q: "Dlaczego w śledztwach w sieci Tor wymagana jest szczególna ostrożność?", opts: ["Ze względu na ryzyko dezinformacji, złośliwych zasobów i ograniczeń prawnych", "Ponieważ ruch w Torze jest zawsze szyfrowany na poziomie aplikacji bez ryzyka", "Ponieważ wyszukiwarki automatycznie weryfikują tożsamość autorów", "Ponieważ nie występują tam fałszywe zgłoszenia"], a: 0, exp: "Anonimowość warstwy transportowej nie gwarantuje wiarygodności treści ani legalności materiału." },
    { q: "Co wnosi Certificate Transparency do rekonesansu infrastruktury?", opts: ["Jawny wgląd w historię wystawionych certyfikatów i powiązanych nazw domenowych", "Możliwość unieważnienia cudzego certyfikatu", "Bezpośredni dostęp do panelu administracyjnego CA", "Zastąpienie strefy DNSSEC"], a: 0, exp: "Logi CT pomagają wykrywać nowe lub nieoczekiwane subdomeny i certyfikaty." },
    { q: "Jakie ryzyko wiąże się z nadmierną korelacją aliasów (username enumeration)?", opts: ["Ułatwienie profilowania, targetowanego phishingu i ataków na poświadczenia", "Zmniejszenie liczby fałszywych alarmów w SIEM", "Automatyczne włączenie FIDO2 na kontach", "Poprawa integralności rekordów WHOIS"], a: 0, exp: "Łączenie profili zwiększa ryzyko dla prywatności i bezpieczeństwa kont." },
    { q: "Co powinno znaleźć się w rzetelnym raporcie OSINT?", opts: ["Źródła, daty pozyskania, ocena ufności, ograniczenia i oś czasu", "Wyłącznie zrzuty ekranu bez kontekstu", "Surowe hasła znalezione w sieci", "Dane wrażliwe bez uzasadnienia celu"], a: 0, exp: "Przejrzystość metodyki i ograniczeń pozwala ocenić wartość dowodową raportu." }
  ]
});

window.SAFEHUB_DATA.encyklopedia.push(
  { t: "OSINT", c: "OSINT", d: "Open-Source Intelligence — pozyskiwanie, weryfikacja i korelacja informacji z jawnych, legalnych źródeł." },
  { t: "SOCMINT", c: "OSINT", d: "Analiza aktywności, treści i powiązań w mediach społecznościowych z oceną autentyczności." },
  { t: "IMINT / GEOINT", c: "OSINT", d: "Analiza obrazów, wideo i danych przestrzennych w celu identyfikacji obiektów, lokalizacji i czasu." },
  { t: "FININT", c: "OSINT", d: "Analiza jawnych rejestrów gospodarczych, powiązań kapitałowych, zamówień i przepływów." },
  { t: "OPSEC (OSINT)", c: "OSINT", d: "Separacja środowisk, tożsamości i telemetrii badawczej chroniąca przed ujawnieniem intencji lub tożsamości." },
  { t: "Corroboration", c: "OSINT", d: "Weryfikacja krzyżowa ustaleń w co najmniej dwóch niezależnych źródłach przed uznaniem hipotezy za fakt." },
  { t: "ADS-B / AIS", c: "OSINT", d: "Otwarte systemy telemetrii pozycji odpowiednio statków powietrznych (ADS-B) oraz jednostek morskich (AIS)." }
);
