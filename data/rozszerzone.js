// =========================================================================
// SafeHub — Moduły Rozszerzone (3.1–3.15) + Test Rozszerzony (15 pytań)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];

window.SAFEHUB_DATA.rozszerzone = {
  ext_1: {
    navLabel: "3.1 Prawo pracy w pigułce",
    eyebrow: "Moduł Rozszerzony • 3.1",
    title: "Prawo pracy w pigułce",
    nextView: "ext_2",
    nextLabel: "Dalej: 3.2 Praca zdalna i hybrydowa →",
    html: `
      <p class="muted">Znajomość podstaw Kodeksu pracy chroni zarówno pracownika, jak i pracodawcę przed nieporozumieniami i naruszeniami prawa.</p>
      <h2>1. Rodzaje umów o pracę i wypowiedzenie</h2>
      <ul class="clean">
        <li><strong>Na okres próbny:</strong> maks. 3 miesiące (zależnie od planowanego czasu kolejnej umowy).</li>
        <li><strong>Na czas określony:</strong> limit <strong>33 miesięcy</strong> i maksymalnie <strong>3 umowy</strong> między tymi samymi stronami (powyżej automatycznie przechodzi w czas nieokreślony).</li>
        <li><strong>Na czas nieokreślony:</strong> najbardziej stabilna forma zatrudnienia.</li>
        <li><strong>Okresy wypowiedzenia:</strong> <strong>2 tygodnie</strong> (staż &lt; 6 mies.), <strong>1 miesiąc</strong> (staż min. 6 mies.), <strong>3 miesiące</strong> (staż min. 3 lata). Zwolnienie dyscyplinarne (<strong>art. 52 KP</strong>) wymaga ciężkiego naruszenia podstawowych obowiązków.</li>
      </ul>
      <h2>2. Czas pracy, nadgodziny i urlopy</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Obszar</th><th>Kluczowe zasady Kodeksu pracy</th></tr></thead>
          <tbody>
            <tr><td><strong>Normy czasu pracy</strong></td><td>Podstawowo <strong>8 h/dobę</strong> i przeciętnie <strong>40 h/tydzień</strong>. Odpoczynek: min. <strong>11 h</strong> dobowy i <strong>35 h</strong> tygodniowy.</td></tr>
            <tr><td><strong>Nadgodziny</strong></td><td>Dodatek <strong>50%</strong> (zwykłe dni) lub <strong>100%</strong> (noc, niedziele, święta) albo czas wolny.</td></tr>
            <tr><td><strong>Urlop wypoczynkowy</strong></td><td><strong>20 dni</strong> (staż &lt; 10 lat) lub <strong>26 dni</strong> (staż ≥ 10 lat; studia wliczają się jako 8 lat). W tym maks. <strong>4 dni urlopu na żądanie</strong>.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>3. Odpowiedzialność porządkowa i materialna</h2>
      <ul class="clean">
        <li><strong>Kary porządkowe:</strong> upomnienie, nagana, a za naruszenie BHP/PPOŻ, nieusprawiedliwioną nieobecność lub nietrzeźwość — także <strong>kara pieniężna</strong>.</li>
        <li><strong>Odpowiedzialność materialna:</strong> za szkodę nieumyślną do <strong>3-miesięcznego wynagrodzenia</strong>; za szkodę <strong>umyślną</strong> lub w mieniu powierzonym — w <strong>pełnej wysokości</strong>.</li>
      </ul>
    `
  },
  ext_2: {
    navLabel: "3.2 Praca zdalna i hybrydowa",
    eyebrow: "Moduł Rozszerzony • 3.2",
    title: "Praca zdalna i hybrydowa",
    nextView: "ext_3",
    nextLabel: "Dalej: 3.3 Ergonomia i higiena pracy →",
    html: `
      <ul class="clean">
        <li><strong>Tryby:</strong> całkowita praca zdalna, model <strong>hybrydowy</strong> oraz <strong>praca zdalna okazjonalna</strong> (na wniosek pracownika do <strong>24 dni w roku</strong> — bez ekwiwalentu/ryczałtu).</li>
        <li><strong>Stanowisko i BHP:</strong> pracodawca sporządza uniwersalną ocenę ryzyka zawodowego (ORZ), a pracownik składa oświadczenie o posiadaniu bezpiecznych warunków lokalowych i technicznych.</li>
        <li><strong>Koszty (ekwiwalent / ryczałt):</strong> pracodawca pokrywa koszty prądu, internetu oraz sprzętu — świadczenie jest zwolnione z PIT i ZUS.</li>
        <li><strong>Kontrola pracy, BHP i trzeźwości:</strong> odbywa się w porozumieniu z pracownikiem w godzinach pracy, z poszanowaniem prywatności domowników.</li>
        <li><strong>Bezpieczeństwo informacji poza biurem:</strong> szyfrowanie dysku, <strong>VPN</strong>, zakaz otwartego Wi-Fi bez zabezpieczeń, blokada ekranu i ochrona przed podglądaniem.</li>
      </ul>
    `
  },
  ext_3: {
    navLabel: "3.3 Ergonomia i higiena pracy",
    eyebrow: "Moduł Rozszerzony • 3.3",
    title: "Ergonomia i higiena pracy (biuro i produkcja)",
    nextView: "ext_4",
    nextLabel: "Dalej: 3.4 Chemia (CLP/SDS) i LOTO →",
    html: `
      <div class="grid-2">
        <div class="info-box"><strong>Biomechanika i układ ruchu (MSD)</strong><p class="muted">Praca statyczna obciąża kręgosłup i nadgarstki (np. zespół cieśni nadgarstka). Pomagają: zmiana pozycji, podparcie lędźwiowe, mikropauzy oraz podnoszenie z ugiętych kolan blisko ciała.</p></div>
        <div class="info-box teal"><strong>Mikroklimat, hałas i światło</strong><p class="muted">Biuro: min. <strong>18°C</strong> i <strong>500 lx</strong>; hala produkcyjna: min. <strong>14°C</strong>. Napoje profilaktyczne: powyżej <strong>28°C</strong> (biuro) lub <strong>25°C</strong> (teren). Hałas: próg NDN <strong>85 dB</strong>.</p></div>
      </div>
      <h2>Profilaktyka wypalenia zawodowego</h2>
      <p>WHO (ICD-11) definiuje wypalenie jako syndrom przewlekłego stresu w pracy (wyczerpanie, cynizm, spadek efektywności). Kluczowe jest prawo do odpoczynku, jasny podział zadań, urlopy i zgłaszanie przeciążenia.</p>
    `
  },
  ext_4: {
    navLabel: "3.4 Chemia (CLP/SDS) i LOTO",
    eyebrow: "Moduł Rozszerzony • 3.4",
    title: "Czynniki niebezpieczne, chemia (CLP/SDS), UDT i LOTO",
    nextView: "ext_5",
    nextLabel: "Dalej: 3.5 Prace szczególnie niebezpieczne →",
    html: `
      <h2>1. Chemia w zakładzie: SDS i piktogramy CLP</h2>
      <ul class="clean">
        <li><strong>Karta Charakterystyki (SDS):</strong> <strong>16-sekcyjny</strong> dokument opisujący zagrożenia, skład, pierwszą pomoc, pożar, ŚOI i utylizację.</li>
        <li><strong>Piktogramy CLP:</strong> 9 czerwonych rombów na białym tle (palność, toksyczność, żrące, substancje <strong>CMR</strong> — rakotwórcze, mutagenne, reprotoksyczne wymagające rejestru).</li>
      </ul>
      <h2>2. Maszyny, UDT i system LOTO</h2>
      <ul class="clean">
        <li><strong>Maszyny:</strong> wymagają znaku <strong>CE</strong>, deklaracji zgodności, osłon i wyłącznika awaryjnego (STOP).</li>
        <li><strong>UDT:</strong> okresowe badania wózków, dźwigów i suwnic — brak decyzji = zakaz użytkowania.</li>
        <li><strong>System LOTO (Lockout / Tagout):</strong> przed serwisem: (1) wyłączenie, (2) odcięcie wszystkich źródeł energii, (3) założenie indywidualnej <strong>kłódki i etykiety</strong>, (4) sprawdzenie stanu zero-energii.</li>
      </ul>
    `
  },
  ext_5: {
    navLabel: "3.5 Prace szczególnie niebezp.",
    eyebrow: "Moduł Rozszerzony • 3.5",
    title: "Prace szczególnie niebezpieczne",
    nextView: "ext_6",
    nextLabel: "Dalej: 3.6 Ochrona sygnalistów →",
    html: `
      <ul class="clean">
        <li><strong>Prace na wysokości:</strong> na powierzchni ≥ <strong>1,0 m</strong> bez stałych ścian/balustrad (wymagane ŚOI kat. III: szelki, amortyzator, punkt kotwiczenia).</li>
        <li><strong>Przestrzenie zamknięte (zbiorniki, kanały):</strong> ryzyko braku tlenu (&lt;19,5%), gazów toksycznych i wybuchu (ATEX) — obowiązkowe pomiary detektorem i wentylacja.</li>
        <li><strong>Prace gazoniebezpieczne i wykopy:</strong> szalowanie ścian wykopu przed osunięciem i wyznaczenie strefy bezpiecznej.</li>
      </ul>
      <div class="info-box warn"><strong>4 filary organizacji:</strong> (1) pisemne pozwolenie na pracę, (2) instruktaż stanowiskowy i imienny podział, (3) asekuracja (min. 2 osoby), (4) bezpośredni nadzór.</div>
    `
  },
  ext_6: {
    navLabel: "3.6 Ochrona sygnalistów",
    eyebrow: "Moduł Rozszerzony • 3.6",
    title: "Ochrona sygnalistów (Whistleblowing)",
    nextView: "ext_7",
    nextLabel: "Dalej: 3.7 Mobbing i dyskryminacja →",
    html: `
      <ul class="clean">
        <li><strong>Kogo obowiązuje procedura wewnętrzna:</strong> podmioty zatrudniające min. <strong>50 osób</strong> (w sektorach m.in. finansowym/AML — niezależnie od wielkości).</li>
        <li><strong>3 kanały zgłoszeń:</strong> wewnętrzny (w organizacji), zewnętrzny (RPO lub organ publiczny), ujawnienie publiczne (w wyjątkowych przypadkach).</li>
        <li><strong>Terminy:</strong> potwierdzenie przyjęcia do <strong>7 dni</strong>; informacja zwrotna o działaniach następczych do <strong>3 miesięcy</strong>.</li>
        <li><strong>Zakaz odwetu i poufność:</strong> surowo zabronione jest ujawnienie tożsamości sygnalisty bez jego zgody oraz zwolnienie, degradacja czy mobbing.</li>
      </ul>
    `
  },
  ext_7: {
    navLabel: "3.7 Mobbing i dyskryminacja",
    eyebrow: "Moduł Rozszerzony • 3.7",
    title: "Przeciwdziałanie mobbingowi, dyskryminacji i molestowaniu",
    nextView: "ext_8",
    nextLabel: "Dalej: 3.8 ISO 27001 i tajemnica firmy →",
    html: `
      <div class="grid-2">
        <div class="info-box"><strong>Mobbing (art. 94³ KP)</strong><p class="muted"><strong>Uporczywe i długotrwałe</strong> nękanie lub zastraszanie wywołujące zaniżoną ocenę przydatności zawodowej, poniżenie, ośmieszenie lub izolację.</p></div>
        <div class="info-box teal"><strong>Konflikt vs Mobbing</strong><p class="muted">Jednorazowa sprzeczka czy merytoryczne rozliczanie błędów przez szefa <strong>nie są mobbingiem</strong>. Mobbing to powtarzalny, długotrwały proces.</p></div>
      </div>
      <ul class="clean">
        <li><strong>Dyskryminacja:</strong> nierówne traktowanie m.in. ze względu na płeć, wiek, niepełnosprawność, pochodzenie, poglądy czy rodzaj umowy.</li>
        <li><strong>Molestowanie:</strong> naruszenie godności i tworzenie wrogiej atmosfery — do jego stwierdzenia wystarczy nawet <strong>jedno zdarzenie</strong>.</li>
        <li><strong>Obowiązek pracodawcy:</strong> polityka antymobbingowa, szkolenia i bezstronna procedura skargowa.</li>
      </ul>
    `
  },
  ext_8: {
    navLabel: "3.8 ISO 27001 i tajemnica firmy",
    eyebrow: "Moduł Rozszerzony • 3.8",
    title: "Bezpieczeństwo informacji i tajemnica przedsiębiorstwa (ISO/IEC 27001)",
    nextView: "ext_9",
    nextLabel: "Dalej: 3.9 AI w firmie i AI Act →",
    html: `
      <p class="muted">Norma <strong>ISO/IEC 27001</strong> porządkuje System Zarządzania Bezpieczeństwem Informacji (SZBI) chroniący wszystkie aktywa: finanse, know-how, kody źródłowe i dane.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Poziom klasyfikacji</th><th>Przykłady i reguły</th></tr></thead>
          <tbody>
            <tr><td><strong>Publiczne</strong></td><td>Strona WWW, BIP, ogłoszenia — ogólnodostępne.</td></tr>
            <tr><td><strong>Wewnętrzne</strong></td><td>Procedury, grafiki — tylko dla pracowników.</td></tr>
            <tr><td><strong>Poufne</strong></td><td>Umowy, oferty, dane kadrowe — zasada <em>Need-to-Know</em> i <em>Least Privilege</em>.</td></tr>
            <tr><td><strong>Ściśle tajne</strong></td><td>Klucze kryptograficzne, strategie — szyfrowanie i ścisły rejestr dostępu.</td></tr>
          </tbody>
        </table>
      </div>
      <p>Tajemnicę przedsiębiorstwa chronią umowy <strong>NDA</strong>, polityka czystego biurka/ekranu, odbieranie dostępów przy odejściu pracownika oraz szyfrowanie plików (hasło wysyłane zawsze innym kanałem).</p>
    `
  },
  ext_9: {
    navLabel: "3.9 AI w firmie i AI Act",
    eyebrow: "Moduł Rozszerzony • 3.9",
    title: "Sztuczna inteligencja (AI) w firmie i unijny AI Act",
    nextView: "ext_10",
    nextLabel: "Dalej: 3.10 Ciągłość (BCM) i 4U →",
    html: `
      <h2>4 poziomy ryzyka w unijnym AI Act</h2>
      <ul class="clean">
        <li><strong>Niedopuszczalne (ZAKAZANE):</strong> scoring społeczny, manipulacja podprogowa, rozpoznawanie emocji w miejscu pracy/szkole (poza wąskimi wyjątkami).</li>
        <li><strong>Wysokie ryzyko:</strong> AI w rekrutacji/HR, ocenie kredytowej, infrastrukturze krytycznej — ścisły nadzór człowieka i audyty.</li>
        <li><strong>Ograniczone ryzyko:</strong> chatboty i deepfake’i — obowiązek jawnego oznaczenia, że to AI.</li>
        <li><strong>Minimalne ryzyko:</strong> np. filtry antyspamowe — bez dodatkowych obostrzeń.</li>
      </ul>
      <div class="info-box warn"><strong>Zasady bezpiecznej pracy z AI:</strong> (1) Zakaz <strong>Shadow AI</strong> (niezatwierdzonych narzędzi), (2) Nigdy nie wklejaj danych osobowych (RODO), haseł ani umów NDA do publicznych chatbotów, (3) Weryfikuj <strong>halucynacje</strong> AI, (4) Tekst w 100% od AI bez wkładu twórczego człowieka co do zasady nie podlega ochronie prawnoautorskiej.</div>
    `
  },
  ext_10: {
    navLabel: "3.10 Ciągłość (BCM) i 4U",
    eyebrow: "Moduł Rozszerzony • 3.10",
    title: "Ciągłość działania (BCM), blackout i procedura 4U",
    nextView: "ext_11",
    nextLabel: "Dalej: 3.11 Ochrona środowiska (BDO/ESG) →",
    html: `
      <ul class="clean">
        <li><strong>BCP (Business Continuity Plan):</strong> jak organizacja funkcjonuje w kryzysie (blackout, pożar, brak biura).</li>
        <li><strong>DRP (Disaster Recovery Plan):</strong> odtwarzanie IT z parametrami <strong>RTO</strong> (maks. czas przestoju) i <strong>RPO</strong> (maks. utrata danych wstecz).</li>
        <li><strong>Blackout:</strong> zasilacze UPS/agregat, papierowa lista kontaktów alarmowych, jeden rzecznik kryzysowy.</li>
      </ul>
      <h2>Zagrożenia terrorystyczne / aktywny napastnik — Procedura 4U</h2>
      <div class="grid-2">
        <div class="info-box"><strong>1. UWAŻAJ &amp; 2. UCIEKAJ</strong><p class="muted">Reaguj na podejrzane pakunki. Jeśli masz bezpieczną drogę ucieczki — uciekaj od razu, zostaw rzeczy osobiste i ostrzegaj innych.</p></div>
        <div class="info-box warn"><strong>3. UKRYJ SIĘ &amp; 4. UDAREMNIJ</strong><p class="muted">Gdy ucieczka jest niemożliwa: zamknij i zabarykaduj drzwi, wycisz telefon (bez wibracji!), zgaś światło, odsuń się od okien. Udaremnienie (walka) to absolutna ostateczność.</p></div>
      </div>
    `
  },
  ext_11: {
    navLabel: "3.11 Ochrona środowiska (BDO/ESG)",
    eyebrow: "Moduł Rozszerzony • 3.11",
    title: "Ochrona środowiska w zakładzie pracy (BDO i ESG)",
    nextView: "ext_12",
    nextLabel: "Dalej: 3.12 Transport zakładowy i ruch →",
    html: `
      <ul class="clean">
        <li><strong>Rejestr BDO:</strong> elektroniczna ewidencja odpadów innych niż komunalne (elektrośmieci, tonery, baterie, oleje) i roczna sprawozdawczość.</li>
        <li><strong>KPO (Karta Przekazania Odpadów):</strong> wystawiana w BDO przed odbiorem odpadu wyłącznie uprawnionej firmie.</li>
        <li><strong>ESG:</strong> <strong>E</strong>nvironmental (ślad węglowy, energia, recykling), <strong>S</strong>ocial (BHP, dostępność, równe traktowanie), <strong>G</strong>overnance (etyka, antykorupcja, RODO).</li>
      </ul>
    `
  },
  ext_12: {
    navLabel: "3.12 Transport zakładowy i ruch",
    eyebrow: "Moduł Rozszerzony • 3.12",
    title: "Bezpieczeństwo w transporcie zakładowym i ruchu drogowym",
    nextView: "ext_13",
    nextLabel: "Dalej: 3.13 Etyka, Compliance i AML →",
    html: `
      <ul class="clean">
        <li><strong>Transport zakładowy:</strong> separacja dróg pieszych i wózków, lustra sferyczne, kontakt wzrokowy z operatorem.</li>
        <li><strong>Wózki jezdniowe:</strong> wymagają ważnych uprawnień <strong>UDT</strong> i badań lekarskich; zakaz przebywania pod uniesionymi widłami.</li>
        <li><strong>Załadunek/rozładunek:</strong> hamulec postojowy + <strong>kliny pod koła</strong>, prawidłowe mocowanie ładunku.</li>
        <li><strong>Samochód służbowy i tachograf:</strong> badania wg skierowania, pasy, brak telefonu w ręku; kierowcy zawodowi: maks. 4,5 h jazdy → 45 min przerwy.</li>
      </ul>
    `
  },
  ext_13: {
    navLabel: "3.13 Etyka, Compliance i AML",
    eyebrow: "Moduł Rozszerzony • 3.13",
    title: "Etyka biznesu, Compliance i przeciwdziałanie korupcji (AML)",
    nextView: "ext_14",
    nextLabel: "Dalej: 3.14 Audyty, kontrole i CAPA →",
    html: `
      <ul class="clean">
        <li><strong>Konflikt interesów:</strong> gdy interes prywatny może wpłynąć na bezstronność służbową — obowiązek natychmiastowego ujawnienia i wyłączenia się z decyzji.</li>
        <li><strong>Polityka prezentowa:</strong> dopuszczalne tylko symboliczne gadżety z logo poza przetargami; całkowity zakaz gotówki, bonów i drogich prezentów.</li>
        <li><strong>AML (Anti-Money Laundering):</strong> procedura <strong>KYC</strong>, weryfikacja beneficjenta rzeczywistego (CRBR), list sankcyjnych i zgłaszanie podejrzanych transakcji do GIIF.</li>
      </ul>
    `
  },
  ext_14: {
    navLabel: "3.14 Audyty, kontrole i CAPA",
    eyebrow: "Moduł Rozszerzony • 3.14",
    title: "Audyty wewnętrzne, kontrole zewnętrzne i działania CAPA",
    nextView: "ext_15",
    nextLabel: "Dalej: 3.15 Stres, Wellbeing i agresja →",
    html: `
      <ul class="clean">
        <li><strong>Kontrole zewnętrzne (PIP, Sanepid, PSP, UDT, UODO):</strong> sprawdzenie legitymacji i upoważnienia, wyznaczenie koordynatora, okazanie kompletnej dokumentacji (ORZ, szkolenia, badania, RCP, przeglądy), uważne przeczytanie protokołu (prawo do zastrzeżeń).</li>
        <li><strong>Cykl CAPA:</strong> (1) korekcja doraźna, (2) analiza przyczyny źródłowej (np. <strong>5 × Dlaczego</strong>), (3) <strong>działanie korygujące</strong> (usunięcie przyczyny), (4) <strong>działanie zapobiegawcze</strong> i weryfikacja skuteczności.</li>
      </ul>
    `
  },
  ext_15: {
    navLabel: "3.15 Stres, Wellbeing i agresja",
    eyebrow: "Moduł Rozszerzony • 3.15",
    title: "Zarządzanie stresem, Wellbeing i radzenie sobie z agresją",
    nextView: "glossary",
    nextLabel: "Dalej: Encyklopedia Pojęć →",
    html: `
      <h2>1. Czynniki psychospołeczne i pierwsza pomoc psychologiczna</h2>
      <p>Przeciążenie, niejasny zakres zadań i konflikty uwzględnia się w ORZ. Pierwsza pomoc psychologiczna po trudnym zdarzeniu to spokojna obecność bez oceniania („nie przesadzaj” szkodzi!) oraz wskazanie wsparcia specjalisty.</p>
      <h2>2. Deeskalacja agresji klienta / petenta</h2>
      <ol class="clean">
        <li><strong>Bezpieczeństwo własne:</strong> dystans min. 1,5–2 m, wolna droga wyjścia.</li>
        <li><strong>Spokojny głos i postawa:</strong> nie krzycz, nie przerywaj, nie eskaluj emocji.</li>
        <li><strong>Jasna granica:</strong> <em>„Chcę pomóc, ale możemy rozmawiać wyłącznie spokojnie i bez wyzwisk.”</em></li>
        <li><strong>Eskalacja wsparcia:</strong> przy groźbach przerwij rozmowę, wezwij przełożonego/ochronę/Policję (112) i sporządź notatkę.</li>
      </ol>
    `
  }
};

// Rejestracja Testu Rozszerzonego (15 pytań)
window.SAFEHUB_DATA.quizzes.push({
  key: "ext",
  navLabel: "🛡️ Test Rozszerzony (15)",
  title: "Test Rozszerzony: Prawo, AI, Compliance i Kryzys (15 pytań)",
  isTF: false,
  questions: [
    { q: "Ile maksymalnie dni urlopu na żądanie ma pracownik w roku kalendarzowym?", opts: ["4 dni", "10 dni", "14 dni", "Nie ma limitu"], a: 0, exp: "Kodeks pracy przewiduje do 4 dni urlopu na żądanie w ramach urlopu wypoczynkowego." },
    { q: "Ile wynosi roczny limit okazjonalnej pracy zdalnej na wniosek pracownika?", opts: ["Do 24 dni w roku kalendarzowym", "Do 5 dni", "Do 60 dni", "Do 100 dni"], a: 0, exp: "Okazjonalna praca zdalna przysługuje w wymiarze do 24 dni w roku." },
    { q: "Jaka jest minimalna wymagana temperatura w pomieszczeniach biurowych?", opts: ["18°C", "12°C", "24°C", "10°C"], a: 0, exp: "W biurze min. 18°C (w halach produkcyjnych min. 14°C)." },
    { q: "Na czym polega procedura LOTO (Lockout/Tagout) podczas serwisu maszyny?", opts: ["Fizycznym zablokowaniu źródeł energii kłódką i oznaczeniu etykietą przed pracą", "Wywieszeniu kartki na drzwiach hali", "Zwiększeniu prędkości maszyny", "Wysłaniu maila do dostawcy"], a: 0, exp: "LOTO zapobiega przypadkowemu uruchomieniu maszyny lub uwolnieniu energii." },
    { q: "Od jakiej wysokości praca bez stałych osłon jest pracą na wysokości?", opts: ["Co najmniej 1,0 m", "Co najmniej 3,5 m", "Co najmniej 5,0 m", "Od 0,2 m"], a: 0, exp: "Prace na wysokości zaczynają się od 1,0 m nad poziomem podłogi lub ziemi." },
    { q: "W jakim terminie należy potwierdzić sygnaliście przyjęcie zgłoszenia wewnętrznego?", opts: ["W ciągu 7 dni", "W ciągu 60 dni", "W ciągu 6 miesięcy", "Nie trzeba potwierdzać"], a: 0, exp: "Potwierdzenie przyjęcia: 7 dni; informacja zwrotna: maks. 3 miesiące." },
    { q: "Która cecha jest niezbędna, aby uznać zachowanie za mobbing (art. 94³ KP)?", opts: ["Uporczywość i długotrwałość nękania lub zastraszania", "Jednorazowa merytoryczna uwaga", "Krótka wymiana zdań", "Zlecenie zadania z umowy"], a: 0, exp: "Mobbing wymaga uporczywości i długotrwałości." },
    { q: "Czego dotyczy norma ISO/IEC 27001?", opts: ["Systemu Zarządzania Bezpieczeństwem Informacji (SZBI)", "Przepisów drogowych", "Norm żywieniowych", "Budowy dróg"], a: 0, exp: "ISO/IEC 27001 wyznacza wymagania bezpieczeństwa informacji w organizacji." },
    { q: "Co oznacza pojęcie 'Shadow AI'?", opts: ["Używanie przez pracowników niezatwierdzonych narzędzi AI poza kontrolą IT", "Tryb ciemny w przeglądarce", "Szyfrowanie dysku", "Szkolenie z AI Act"], a: 0, exp: "Shadow AI grozi wyciekiem tajemnic firmy i danych osobowych." },
    { q: "Co oznaczają 4 kroki procedury 4U przy aktywnym napastniku?", opts: ["Uważaj – Uciekaj – Ukryj się – Udaremnij", "Uruchom – Uporządkuj – Usuń – Utrwal", "Usiądź – Uspokój – Uciekaj – Uważaj", "Ubezpiecz – Ujawnij – Ukarz – Uzupełnij"], a: 0, exp: "Procedura 4U to polski odpowiednik schematu Run-Hide-Fight." },
    { q: "Do czego służy rejestr BDO?", opts: ["Do ewidencji produktów, opakowań i gospodarki odpadami (m.in. karty KPO)", "Do ewidencji urlopów", "Do haseł Wi-Fi", "Do obsługi fotoradarów"], a: 0, exp: "BDO służy m.in. do elektronicznego przekazywania odpadów (KPO)." },
    { q: "Co jest kluczowe w transporcie wewnątrzzakładowym?", opts: ["Separacja dróg pieszych i wózków oraz uprawnienia UDT operatorów", "Piesi chodzą po środku trasy wózków", "Brak ograniczeń prędkości", "Każdy może prowadzić wózek bez uprawnień"], a: 0, exp: "Separacja ruchu i kwalifikacje UDT minimalizują ryzyko potrąceń." },
    { q: "Co oznacza skrót AML w obszarze Compliance?", opts: ["Przeciwdziałanie praniu pieniędzy (Anti-Money Laundering)", "Automatyczne monitorowanie logów", "Audyt maszyn lekkich", "Akademia Młodych Liderów"], a: 0, exp: "AML obejmuje KYC, weryfikację beneficjentów rzeczywistych i zgłaszanie podejrzanych transakcji." },
    { q: "Co oznacza skrót CAPA w audytach i zarządzaniu?", opts: ["Działania korygujące i zapobiegawcze (Corrective and Preventive Actions)", "Centralne Archiwum Pism", "Certyfikat Aplikacji", "Czas Awarii Prądu"], a: 0, exp: "CAPA usuwa przyczyny źródłowe wykrytych niezgodności i zapobiega ich powrotowi." },
    { q: "Jaka jest najskuteczniejsza pierwsza reakcja na krzyczącego, agresywnego petenta?", opts: ["Spokojny głos, bezpieczny dystans, brak eskalacji i jasne granice", "Krzyczenie głośniej od niego", "Wyśmiewanie jego argumentów", "Zamykanie się z nim na klucz"], a: 0, exp: "Deeskalacja obniża napięcie i chroni pracownika." }
  ]
});
