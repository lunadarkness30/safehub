// =========================================================================
// SafeHub — Moduły RODO (2.1–2.6) + Test RODO Zaawansowany (25 pytań)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];

window.SAFEHUB_DATA.rodo = {
  rodo_1: {
    navLabel: "2.1 RODO: Definicje, liczby i kary",
    eyebrow: "Część 2 • Moduł 2.1 (RODO)",
    title: "RODO: Definicje (art. 4, 9, 10), kluczowe liczby i kary",
    nextView: "rodo_2",
    nextLabel: "Dalej: 2.2 Siedem zasad i 6 podstaw (art. 5 i 6) →",
    html: `
      <p class="muted"><strong>RODO (Rozporządzenie UE 2016/679)</strong> obowiązuje od 25 maja 2018 r. i chroni osoby fizyczne w związku z przetwarzaniem danych osobowych (chroni też JDG, ale nie chroni danych spółek z o.o. czy S.A.).</p>
      <h2>1. Podstawowe kategorie danych</h2>
      <ul class="clean">
        <li><strong>Dane osobowe (art. 4):</strong> wszelkie informacje identyfikujące osobę bezpośrednio lub pośrednio (imię, nazwisko, PESEL, numer tablicy, adres IP, lokalizacja, pliki cookie).</li>
        <li><strong>Szczególne kategorie — dane wrażliwe (art. 9):</strong> zdrowie, niepełnosprawność, pochodzenie rasowe/etniczne, poglądy polityczne, religia, związki zawodowe, genetyka, biometria (w celu identyfikacji), orientacja seksualna. Przetwarzanie co do zasady <strong>zakazane</strong> (poza ścisłymi wyjątkami).</li>
        <li><strong>Dane karne (art. 10):</strong> wyroki skazujące i czyny zabronione — podlegają ścisłej kontroli organów władzy publicznej.</li>
        <li><strong>Przetwarzanie:</strong> każda operacja na danych — zbieranie, wgląd, zapis, przechowywanie, udostępnienie, niszczenie.</li>
      </ul>
      <h2>2. Najważniejsze liczby, terminy i kary (pigułka)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Liczba / Próg</th><th>Znaczenie w RODO</th></tr></thead>
          <tbody>
            <tr><td><strong>72 godziny</strong></td><td>Maksymalny czas na zgłoszenie naruszenia danych do Prezesa UODO od momentu jego stwierdzenia.</td></tr>
            <tr><td><strong>1 miesiąc</strong></td><td>Termin na odpowiedź na wniosek osoby (można przedłużyć o maks. 2 mies. w złożonych sprawach).</td></tr>
            <tr><td><strong>16 lat</strong></td><td>Wiek w Polsce, od którego dziecko może samodzielnie wyrazić zgodę w usługach społeczeństwa informacyjnego (poniżej: rodzic).</td></tr>
            <tr><td><strong>20 mln EUR lub 4%</strong></td><td>Maksymalna kara za najcięższe naruszenia (brak podstawy prawnej, złamanie praw osób, nielegalny transfer poza EOG).</td></tr>
            <tr><td><strong>10 mln EUR lub 2%</strong></td><td>Maksymalna kara za naruszenia organizacyjne (brak umowy powierzenia, brak RCP, brak zgłoszenia w 72h).</td></tr>
            <tr><td><strong>250 pracowników</strong></td><td>Próg bezwzględnego obowiązku prowadzenia Rejestru Czynności Przetwarzania (RCP) — poniżej też obowiązuje, jeśli przetwarzanie nie jest sporadyczne (czyli niemal w każdej firmie z pracownikami).</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  rodo_2: {
    navLabel: "2.2 RODO: 7 zasad i podstawy (5, 6)",
    eyebrow: "Część 2 • Moduł 2.2 (RODO)",
    title: "Siedem złotych zasad (art. 5) i 6 podstaw prawnych (art. 6)",
    nextView: "rodo_3",
    nextLabel: "Dalej: 2.3 Prawa osób (art. 12–22) →",
    html: `
      <h2>1. Siedem zasad przetwarzania danych (art. 5 RODO)</h2>
      <ol class="clean">
        <li><strong>Zgodność z prawem, rzetelność i przejrzystość</strong> (podstawa prawna + klauzula informacyjna).</li>
        <li><strong>Ograniczenie celu</strong> (nie używamy danych do celów niezgodnych z pierwotnym).</li>
        <li><strong>Minimalizacja danych</strong> (zbieramy wyłącznie to, co niezbędne — zakaz zbierania „na zapas”).</li>
        <li><strong>Prawidłowość</strong> (aktualizujemy lub usuwamy błędne dane).</li>
        <li><strong>Ograniczenie przechowywania / retencja</strong> (usuwamy lub anonimizujemy po ustaniu celu i terminów prawnych).</li>
        <li><strong>Integralność i poufność</strong> (odpowiednie zabezpieczenia techniczne i organizacyjne).</li>
        <li><strong>Rozliczalność (zasada nadrzędna):</strong> Administrator nie tylko przestrzega RODO, ale musi umieć to <strong>udowodnić</strong> dokumentacją i rejestrami.</li>
      </ol>
      <h2>2. Sześć podstaw prawnych (art. 6 ust. 1 RODO)</h2>
      <p class="muted">Zgoda jest tylko jedną z 6 równorzędnych przesłanek — w wielu procesach (umowa, faktura, ZUS) zgoda wręcz nie powinna być pobierana!</p>
      <ul class="clean">
        <li><strong>lit. a) Zgoda:</strong> dobrowolna, konkretna, świadoma, jednoznaczna (zakaz domyślnie zaznaczonych checkboxów!); łatwa do wycofania.</li>
        <li><strong>lit. b) Umowa:</strong> niezbędność do wykonania umowy lub działań przed jej zawarciem (np. umowa o pracę, sprzedaż).</li>
        <li><strong>lit. c) Obowiązek prawny:</strong> np. faktura VAT, ZUS, dokumentacja BHP i kadrowa.</li>
        <li><strong>lit. d) Żywotne interesy:</strong> ratowanie życia lub zdrowia (np. wezwanie karetki).</li>
        <li><strong>lit. e) Interes publiczny / władza publiczna:</strong> zadania urzędów, szkół i służb publicznych.</li>
        <li><strong>lit. f) Prawnie uzasadniony interes ADO:</strong> np. monitoring CCTV mienia, obrona przed roszczeniami, marketing własny (wymaga testu równowagi).</li>
      </ul>
    `
  },
  rodo_3: {
    navLabel: "2.3 RODO: Prawa osób (art. 12–22)",
    eyebrow: "Część 2 • Moduł 2.3 (RODO)",
    title: "Prawa osób, których dane dotyczą (art. 12–22 RODO)",
    nextView: "rodo_4",
    nextLabel: "Dalej: 2.4 Role: ADO, Procesor, IOD i PUODO →",
    html: `
      <p class="muted">Administrator ma co do zasady <strong>1 miesiąc</strong> na odpowiedź na wniosek osoby fizycznej (pierwsza kopia danych jest bezpłatna).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Prawo (artykuł)</th><th>Co oznacza w praktyce</th></tr></thead>
          <tbody>
            <tr><td><strong>Prawo do informacji (art. 13–14)</strong></td><td>Klauzula RODO: kto jest ADO, kontakt do IOD, cel, podstawa, retencja, odbiorcy i pouczenie o prawach.</td></tr>
            <tr><td><strong>Prawo dostępu (art. 15)</strong></td><td>Potwierdzenie przetwarzania i bezpłatna pierwsza kopia danych.</td></tr>
            <tr><td><strong>Prawo do sprostowania (art. 16)</strong></td><td>Poprawienie nieprawidłowych lub uzupełnienie niekompletnych danych.</td></tr>
            <tr><td><strong>Prawo do usunięcia — „bycia zapomnianym” (art. 17)</strong></td><td>Usunięcie danych po wycofaniu zgody lub ustaniu celu. <strong>Wyjątek:</strong> nie działa, gdy prawo nakazuje przechowywanie (np. faktury 5 lat, akta podatkowe/mandatowe).</td></tr>
            <tr><td><strong>Prawo do ograniczenia (art. 18)</strong></td><td>„Zamrożenie” danych (tylko przechowywanie) np. na czas wyjaśniania ich prawidłowości.</td></tr>
            <tr><td><strong>Prawo do przenoszenia (art. 20)</strong></td><td>Otrzymanie danych w formacie maszynowym (CSV/XML) — dotyczy danych zautomatyzowanych na podstawie zgody lub umowy.</td></tr>
            <tr><td><strong>Prawo do sprzeciwu (art. 21)</strong></td><td>Wobec podstawy z art. 6 ust. 1 lit. e/f. Sprzeciw wobec marketingu bezpośredniego działa <strong>natychmiast i bezwarunkowo</strong>.</td></tr>
            <tr><td><strong>Ochrona przed profilowaniem (art. 22)</strong></td><td>Zakaz w pełni zautomatyzowanych decyzji o skutkach prawnych bez udziału człowieka (np. automatyczne odrzucenie CV/kredytu).</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  rodo_4: {
    navLabel: "2.4 RODO: Role (ADO, Procesor, IOD)",
    eyebrow: "Część 2 • Moduł 2.4 (RODO)",
    title: "Role w RODO: Administrator (ADO), Procesor, IOD i PUODO",
    nextView: "rodo_5",
    nextLabel: "Dalej: 2.5 Zabezpieczenia, DPIA i transfer EOG →",
    html: `
      <div class="grid-2">
        <div class="info-box"><strong>Administrator (ADO)</strong><p class="muted">Ustala cele i sposoby przetwarzania (np. firma, urząd, gmina). Ponosi główną odpowiedzialność za zgodność, bezpieczeństwo, realizację praw osób i rozliczalność.</p></div>
        <div class="info-box teal"><strong>Podmiot przetwarzający (Procesor — art. 28)</strong><p class="muted">Działa na zlecenie ADO (biuro rachunkowe, firma hostingowa, serwis IT, firma BHP). Zawsze wymagana jest pisemna <strong>umowa powierzenia przetwarzania</strong>.</p></div>
        <div class="info-box"><strong>Inspektor Ochrony Danych (IOD / DPO)</strong><p class="muted">Niezależny doradca monitorujący zgodność, szkolący personel i stanowiący punkt kontaktowy dla osób fizycznych oraz PUODO. Obowiązkowy m.in. w organach publicznych.</p></div>
        <div class="info-box teal"><strong>Prezes UODO (PUODO)</strong><p class="muted">Polski organ nadzorczy. Prowadzi kontrole, rozpatruje skargi obywateli, przyjmuje zgłoszenia naruszeń (72h) i nakłada administracyjne kary pieniężne.</p></div>
      </div>
    `
  },
  rodo_5: {
    navLabel: "2.5 RODO: Zabezpieczenia, DPIA, EOG",
    eyebrow: "Część 2 • Moduł 2.5 (RODO)",
    title: "Zabezpieczenia, Privacy by Design, DPIA i transfer poza EOG",
    nextView: "rodo_6",
    nextLabel: "Dalej: 2.6 Monitoring wizyjny (CCTV) →",
    html: `
      <ul class="clean">
        <li><strong>Privacy by Design:</strong> wbudowywanie ochrony danych już na etapie projektowania systemu, formularza lub procesu.</li>
        <li><strong>Privacy by Default:</strong> domyślne ustawienie najwyższego poziomu prywatności (np. profil domyślnie prywatny, minimalna liczba pól).</li>
        <li><strong>Pseudonimizacja vs Anonimizacja:</strong> pseudonimizacja (zastąpienie nazwiska kodem z oddzielnym kluczem) nadal podlega RODO; pełna, nieodwracalna anonimizacja wyłącza dane spod RODO.</li>
        <li><strong>DPIA (Ocena Skutków dla Ochrony Danych — art. 35):</strong> obowiązkowa analiza przed procesami wysokiego ryzyka (masowy monitoring miejsc publicznych, biometria/genetyka na dużą skalę, nowe technologie).</li>
        <li><strong>Transfer danych poza EOG:</strong> przekazywanie poza UE + Norwegię, Islandię i Liechtenstein wymaga decyzji Komisji Europejskiej o adekwatności (np. <strong>Data Privacy Framework</strong> dla certyfikowanych firm z USA) lub <strong>Standardowych Klauzul Umownych (SCC)</strong>.</li>
        <li><strong>Higiena codziennej pracy:</strong> blokowanie ekranu (<code>Win + L</code>), niszczarka dla wydruków, szyfrowanie dysków i załączników (hasło innym kanałem), zakaz wklejania danych osobowych do publicznych chatbotów AI.</li>
      </ul>
    `
  },
  rodo_6: {
    navLabel: "2.6 RODO: Monitoring wizyjny (CCTV)",
    eyebrow: "Część 2 • Moduł 2.6 (RODO)",
    title: "Monitoring wizyjny (CCTV), wizerunek i inne formy monitoringu",
    nextView: "rodo_7",
    nextLabel: "Dalej: 2.7 Naruszenia danych (72h) →",
    html: `
      <p class="muted">Wizerunek osoby na nagraniu z kamery jest daną osobową w rozumieniu RODO. Stosowanie monitoringu wymaga spełnienia ścisłych wymogów prawnych (m.in. <strong>art. 22² Kodeksu pracy</strong>, <strong>art. 6 ust. 1 lit. c/e/f RODO</strong>).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Obszar</th><th>Zasady i ograniczenia prawne</th></tr></thead>
          <tbody>
            <tr><td><strong>Dopuszczalne cele (KP)</strong></td><td>Zapewnienie bezpieczeństwa pracowników, ochrona mienia, kontrola produkcji oraz zachowanie w tajemnicy informacji, których ujawnienie mogłoby narazić pracodawcę na szkodę. <strong>Monitoring NIE może służyć do kontroli czasu pracy czy wydajności!</strong></td></tr>
            <tr><td><strong>Miejsca ZAKAZANE</strong></td><td>Toalety, szatnie, stołówki, palarnie oraz pomieszczenia udostępniane zakładowej organizacji związkowej (chyba że w wyjątkowych sytuacjach uzasadnionych bezpieczeństwem i z zastosowaniem technik uniemożliwiających rozpoznanie osób).</td></tr>
            <tr><td><strong>Zakaz dźwięku (audio)</strong></td><td>Standardowy monitoring wizyjny (CCTV) <strong>nie może rejestrować dźwięku</strong> (rozmów). Nagrywanie foniczne jest uznawane za nadmiarowe i narusza tajemnicę komunikacji.</td></tr>
            <tr><td><strong>Okres przechowywania (retencja)</strong></td><td>Maksymalnie <strong>3 miesiące</strong> od dnia nagrania. Wyjątek: gdy nagranie stanowi dowód w postępowaniu (np. kradzież, wypadek) — wtedy termin ulega przedłużeniu do prawomocnego zakończenia sprawy. Po tym czasie dane muszą zostać nadpisane lub trwale usunięte.</td></tr>
            <tr><td><strong>Obowiązek informacyjny</strong></td><td>Czytelne <strong>tabliczki ostrzegawcze</strong> (piktogram kamery + kto jest ADO + cel + kontakt/odsyłacz do pełnej klauzuli RODO) umieszczone przed wejściem na obszar monitorowany — najpóźniej 1 dzień przed uruchomieniem kamer. Pracowników informuje się dodatkowo pisemnie <strong>2 tygodnie przed uruchomieniem</strong>.</td></tr>
            <tr><td><strong>Dostęp i udostępnianie nagrań</strong></td><td>Dostęp wyłącznie dla osób posiadających pisemne <strong>upoważnienie od ADO</strong>. Nagrania udostępnia się wyłącznie uprawnionym organom (Policja, sąd, prokuratura) lub osobom fizycznym w granicach ich praw (z <strong>anonimizacją/zamazaniem twarzy</strong> osób trzecich).</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box teal">
        <strong>Publikacja wizerunku i inne formy monitoringu (art. 22³ KP):</strong>
        <ul class="clean" style="margin-top:8px;">
          <li><strong>Zdjęcia w internecie / mediach społecznościowych:</strong> przed publikacją zdjęć z wydarzeń lub interwencji zamazujemy twarze postronnych osób oraz tablice rejestracyjne pojazdów.</li>
          <li><strong>Monitoring poczty służbowej i GPS:</strong> pracodawca może kontrolować służbową skrzynkę e-mail lub lokalizator GPS w aucie służbowym wyłącznie wtedy, gdy jest to niezbędne do organizacji pracy lub właściwego użytkowania narzędzi — <strong>bez naruszania tajemnicy korespondencji prywatnej</strong>.</li>
        </ul>
      </div>
    `
  },
  rodo_7: {
    navLabel: "2.7 RODO: Naruszenia danych (72h)",
    eyebrow: "Część 2 • Moduł 2.7 (RODO)",
    title: "Naruszenia ochrony danych (triada CIA, procedura 72h, rejestr)",
    nextView: "ext_1",
    nextLabel: "Dalej: 3.1 Moduły Rozszerzone — Prawo pracy →",
    html: `
      <h2>1. Trzy typy naruszeń ochrony danych (triada CIA)</h2>
      <ol class="clean">
        <li><strong>Naruszenie poufności:</strong> nieuprawnione ujawnienie lub dostęp do danych (np. wysłanie maila z listą płac do złego odbiorcy, kradzież niezaszyfrowanego laptopa, użycie pola DW zamiast UDW, pozostawienie dokumentów na biurku).</li>
        <li><strong>Naruszenie integralności:</strong> nieautoryzowana modyfikacja lub uszkodzenie danych (np. podmiana numeru konta bankowego w systemie kadrowym, błędne nadpisanie bazy danych).</li>
        <li><strong>Naruszenie dostępności:</strong> trwała lub czasowa utrata dostępu do danych (np. atak ransomware bez sprawnej kopii zapasowej, pożar serwerowni, przypadkowe skasowanie archiwum).</li>
      </ol>

      <h2>2. Procedura reagowania po incydencie (art. 33–34 RODO)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Krok</th><th>Działanie</th><th>Kluczowy termin / Uwaga</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Powstrzymanie i zgłoszenie</strong></td><td>Natychmiastowe przerwanie wycieku (np. odłączenie komputera od sieci) i powiadomienie IOD / przełożonego.</td><td><strong>Niezwłocznie</strong> po wykryciu incydentu.</td></tr>
            <tr><td><strong>2. Zabezpieczenie śladów</strong></td><td>Ustalenie kiedy, jak, jakie dane i ilu osób dotyczy naruszenie (np. logi, zrzut wysłanego maila).</td><td>Bez usuwania dowodów na własną rękę.</td></tr>
            <tr><td><strong>3. Ocena ryzyka</strong></td><td>Analiza, czy incydent może powodować ryzyko (lub <strong>wysokie ryzyko</strong>) dla praw i wolności osób fizycznych.</td><td>Np. wyciek PESEL, haseł, danych medycznych = wysokie ryzyko.</td></tr>
            <tr><td><strong>4. Zgłoszenie do PUODO</strong></td><td>Elektroniczne zgłoszenie naruszenia do Prezesa UODO (jeśli ryzyko jest większe niż znikome).</td><td>Maksymalnie <strong>72 godziny</strong> od stwierdzenia naruszenia (art. 33).</td></tr>
            <tr><td><strong>5. Zawiadomienie osób</strong></td><td>Bezpośrednie poinformowanie poszkodowanych osób fizycznych wraz z zaleceniem, jak mogą się chronić (np. zastrzeżenie PESEL).</td><td>Bez zbędnej zwłoki, gdy ryzyko jest <strong>wysokie</strong> (art. 34).</td></tr>
            <tr><td><strong>6. Rejestr naruszeń</strong></td><td>Wpisanie incydentu, jego skutków i podjętych działań naprawczych do wewnętrznego rejestru.</td><td><strong>Zawsze</strong> — nawet jeśli nie zgłaszano sprawy do PUODO!</td></tr>
          </tbody>
        </table>
      </div>

      <div class="info-box warn">
        <strong>Czego NIE wolno robić przy wycieku danych?</strong> Nie wolno zatajać incydentu przed przełożonym/IOD („może nikt nie zauważy”), usuwać logów systemowych ani kontaktować się z nieuprawnionym odbiorcą na własną rękę bez wiedzy IOD. Przy omyłkowym mailu prosimy odbiorcę oficjalnie o <strong>trwałe usunięcie wiadomości i pisemne potwierdzenie</strong>.
      </div>
    `
  }
};

// Rejestracja Testu RODO Zaawansowanego (25 pytań)
window.SAFEHUB_DATA.quizzes.push({
  key: "rodo",
  navLabel: "🔒 Test RODO Zaawansowany (25)",
  title: "Test RODO Zaawansowany (25 pytań)",
  isTF: false,
  questions: [
    { q: "Od kiedy w Unii Europejskiej obowiązuje rozporządzenie RODO (2016/679)?", opts: ["Od 25 maja 2018 r.", "Od 1 stycznia 2022 r.", "Od 1 maja 2004 r.", "Od 15 czerwca 2015 r."], a: 0, exp: "RODO weszło w bezpośrednie stosowanie 25 maja 2018 roku." },
    { q: "Który z podmiotów NIE jest chroniony przez RODO?", opts: ["Spółka z ograniczoną odpowiedzialnością (dane samej spółki)", "Jan Kowalski prowadzący JDG", "Pracownik zatrudniony na umowę o pracę", "Mieszkaniec składający pismo w urzędzie"], a: 0, exp: "RODO chroni wyłącznie osoby fizyczne (w tym JDG), nie osoby prawne (sp. z o.o., S.A.)." },
    { q: "Które dane należą do szczególnych kategorii danych (art. 9 RODO)?", opts: ["Stan zdrowia, biometria identyfikująca, poglądy polityczne, religia", "Imię, nazwisko i adres zamieszkania", "Numer służbowego telefonu", "Numer rejestracyjny pojazdu"], a: 0, exp: "Art. 9 wymienia m.in. zdrowie, pochodzenie, poglądy, przekonania, związki zawodowe, genetykę i biometrię." },
    { q: "Która zasada art. 5 RODO jest nazywana nadrzędną i wymaga posiadania dowodów zgodności?", opts: ["Zasada rozliczalności", "Zasada minimalizacji", "Zasada retencji", "Zasada prawidłowości"], a: 0, exp: "Rozliczalność (art. 5 ust. 2) wymaga, aby Administrator był w stanie wykazać przestrzeganie wszystkich zasad." },
    { q: "Czego dotyczy zasada minimalizacji danych?", opts: ["Zbierania wyłącznie danych adekwatnych, stosownych i niezbędnych do celu", "Trzymania danych w małych plikach ZIP", "Skasowania wszystkich baz danych", "Zmniejszania czcionki w klauzulach"], a: 0, exp: "Zakaz zbierania danych „na zapas” (art. 5 ust. 1 lit. c)." },
    { q: "Na jakiej podstawie pracodawca przetwarza dane do zgłoszenia pracownika do ZUS?", opts: ["Obowiązek prawny ciążący na Administratorze (art. 6 ust. 1 lit. c)", "Dobrowolna zgoda pracownika", "Prawnie uzasadniony interes", "Żywotne interesy"], a: 0, exp: "Zgłoszenie do ZUS wynika wprost z przepisów ustawowych — nie wymaga zgody pracownika." },
    { q: "Czy domyślnie zaznaczony checkbox w formularzu internetowym stanowi ważną zgodę RODO?", opts: ["Nie — zgoda musi wynikać z wyraźnego, dobrowolnego działania osoby", "Tak, jeśli użytkownik go nie odznaczył", "Tak, przy zapisie na newsletter", "Zależy od koloru przycisku"], a: 0, exp: "Milczenie lub domyślnie zaznaczone okienko nie jest ważną zgodą." },
    { q: "Kto decyduje o celach i sposobach przetwarzania danych osobowych?", opts: ["Administrator Danych Osobowych (ADO)", "Podmiot przetwarzający (Procesor)", "Wyłącznie programista", "Firma kurierska"], a: 0, exp: "ADO ustala „po co” i „jak” przetwarzane są dane; Procesor działa wyłącznie na jego polecenie." },
    { q: "Jaki dokument reguluje współpracę między Administratorem a Procesorem (np. zewnętrzną księgowością)?", opts: ["Umowa powierzenia przetwarzania danych (art. 28 RODO)", "Ustne porozumienie telefoniczne", "Faktura proforma", "Regulamin parkingu"], a: 0, exp: "Powierzenie danych wymaga umowy (lub innego instrumentu prawnego) zgodnej z art. 28 RODO." },
    { q: "Kim jest IOD (Inspektor Ochrony Danych)?", opts: ["Niezależnym doradcą i nadzorcą RODO w organizacji oraz punktem kontaktowym dla PUODO i obywateli", "Właścicielem bazy danych", "Pracownikiem wyłącznie od niszczenia papieru", "Przedstawicielem firmy reklamowej"], a: 0, exp: "IOD wspiera organizację, szkoli personel i współpracuje z organem nadzorczym." },
    { q: "Jaka jest maksymalna kara pieniężna za najcięższe naruszenia RODO (np. brak podstawy prawnej)?", opts: ["Do 20 mln EUR lub 4% całkowitego rocznego światowego obrotu", "Do 5000 zł", "Do 100 tys. EUR", "Do 1 mln EUR lub 0,5% obrotu"], a: 0, exp: "Górny próg kar to 20 mln EUR / 4% obrotu (a dla naruszeń organizacyjnych: 10 mln EUR / 2%)." },
    { q: "Ile wynosi podstawowy termin na realizację wniosku osoby (np. dostępu do danych z art. 15)?", opts: ["1 miesiąc", "72 godziny", "6 miesięcy", "7 dni roboczych"], a: 0, exp: "1 miesiąc (w złożonych przypadkach przedłużalny o maks. 2 miesiące po poinformowaniu wnioskodawcy)." },
    { q: "Które prawo RODO dotyczy „zamrożenia” danych (tylko przechowywanie bez innych operacji)?", opts: ["Prawo do ograniczenia przetwarzania (art. 18)", "Prawo do przenoszenia danych (art. 20)", "Prawo do sprostowania (art. 16)", "Prawo do informacji (art. 13)"], a: 0, exp: "Ograniczenie przetwarzania pozwala m.in. na wyjaśnienie spornej prawidłowości danych." },
    { q: "W jakiej sytuacji działa prawo do przenoszenia danych (art. 20 RODO)?", opts: ["Gdy dane przetwarzane są zautomatyzowanie na podstawie zgody lub umowy", "Dla każdej dokumentacji papierowej w archiwum", "Wyłącznie dla urzędów skarbowych", "Dla każdego monitoringu wizyjnego"], a: 0, exp: "Przenoszenie (np. CSV/XML) obejmuje dane przetwarzane elektronicznie na bazie zgody lub umowy." },
    { q: "Jak działa sprzeciw osoby fizycznej wobec marketingu bezpośredniego (art. 21)?", opts: ["Natychmiastowo i bezwarunkowo — ADO musi zaprzestać marketingu", "ADO może go odrzucić, jeśli ma ważny interes biznesowy", "Działa dopiero po roku", "Wymaga opłaty skarbowej"], a: 0, exp: "Sprzeciw marketingowy jest wiążący bez żadnych wyjątków." },
    { q: "Na czym polega zasada Privacy by Default?", opts: ["Domyślne ustawienie systemów i aplikacji na najwyższy poziom prywatności", "Domyślne udostępnianie profilu wszystkim użytkownikom", "Kasowanie danych co godzinę", "Brak haseł w systemie"], a: 0, exp: "Użytkownik nie powinien musieć „wyklikiwać” podstawowej prywatności w ukrytych ustawieniach." },
    { q: "Czym różni się anonimizacja od pseudonimizacji?", opts: ["Anonimizacja jest nieodwracalna (poza RODO); pseudonimizacja używa klucza i nadal podlega RODO", "To dokładnie te same pojęcia", "Pseudonimizacja usuwa dane na zawsze", "Anonimizacja wymaga klucza w Excelu"], a: 0, exp: "Dane spseudonimizowane wciąż pozwalają na pośrednią identyfikację osoby." },
    { q: "Kiedy obowiązkowo przeprowadza się DPIA (Ocenę Skutków dla Ochrony Danych)?", opts: ["Przed operacjami przetwarzania mogącymi powodować wysokie ryzyko (np. masowy monitoring, biometria)", "Przy każdym wysłaniu zwykłego maila", "Dopiero po otrzymaniu kary od PUODO", "Nigdy w sektorze publicznym"], a: 0, exp: "Art. 35 RODO wymaga DPIA przed uruchomieniem procesów wysokiego ryzyka." },
    { q: "Zaszyfrowanie bazy przez ransomware bez posiadania kopii zapasowej to naruszenie:", opts: ["Dostępności danych", "Wyłącznie poufności", "Prawa do przenoszenia", "Zasady minimalizacji"], a: 0, exp: "Triada CIA naruszeń: poufność (wyciek), integralność (zmiana), dostępność (utrata dostępu)." },
    { q: "Kiedy Administrator musi zawiadomić o wycieku danych także poszkodowane osoby fizyczne (art. 34)?", opts: ["Gdy naruszenie może powodować WYSOKIE ryzyko naruszenia ich praw lub wolności", "Zawsze, nawet przy drobnej literówce", "Nigdy — wystarczy poinformować PUODO", "Dopiero po 30 dniach"], a: 0, exp: "Wysokie ryzyko (np. wyciek PESEL, haseł, danych bankowych/medycznych) wymaga powiadomienia osób." },
    { q: "Co jest wymagane do legalnego transferu danych do państwa trzeciego spoza EOG bez decyzji o adekwatności?", opts: ["Odpowiednie zabezpieczenia, np. Standardowe Klauzule Umowne (SCC)", "Zwykłe potwierdzenie ustne", "Wystarczy użyć przeglądarki Chrome", "Transfer poza EOG jest całkowicie niemożliwy"], a: 0, exp: "Przekazywanie poza EOG wymaga decyzji (np. DPF) lub zabezpieczeń takich jak SCC." },
    { q: "Ile maksymalnie (co do zasady w Kodeksie pracy) można przechowywać nagrania z monitoringu w zakładzie pracy?", opts: ["Do 3 miesięcy od dnia nagrania (chyba że stanowią dowód w postępowaniu)", "Bezterminowo", "Minimum 5 lat", "Do 24 godzin"], a: 0, exp: "Art. 22² KP określa limit 3 miesięcy, po czym nagrania muszą być nadpisane/usunięte." },
    { q: "W jakich pomieszczeniach w zakładzie pracy monitoring wizyjny jest co do zasady zakazany?", opts: ["W toaletach, szatniach, stołówkach i palarniach (oraz pomieszczeniach związków zawodowych)", "W recepcji i na korytarzu", "Na parkingu zewnętrznym", "Przy bramie wjazdowej"], a: 0, exp: "Ochrona prywatności i godności wyklucza kamery w pomieszczeniach sanitarnych i socjalnych." },
    { q: "Wysłanie masowego maila do 50 osób z adresami w polu DW zamiast UDW stanowi naruszenie:", opts: ["Poufności danych osobowych", "Wyłącznie ergonomii", "Prawa budowlanego", "Dostępności łącza"], a: 0, exp: "Nieuprawnione ujawnienie adresów e-mail innym odbiorcom to naruszenie poufności." },
    { q: "Od jakiego progu zatrudnienia prowadzenie Rejestru Czynności Przetwarzania (RCP) jest bezwzględnie obowiązkowe?", opts: ["Od 250 pracowników (a poniżej również, gdy przetwarzanie nie jest sporadyczne — czyli w praktyce niemal zawsze)", "Od 1000 pracowników", "Tylko w bankach", "RCP nie jest wymagane w Polsce"], a: 0, exp: "Art. 30 ust. 5 RODO ustanawia próg 250 osób, ale wyjątek nie obejmuje regularnego przetwarzania (np. kadr)." }
  ]
});
