// =========================================================================
// SafeHub — Moduły BHP (1.1–1.8) + Test BHP Zaawansowany (25 pytań)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];

window.SAFEHUB_DATA.bhp = {
  bhp_1: {
    navLabel: "1.1 BHP: Prawo i obowiązki",
    eyebrow: "Część 1 • Moduł 1.1 (BHP)",
    title: "Fundamenty prawne BHP, obowiązki pracodawcy i pracownika",
    nextView: "bhp_2",
    nextLabel: "Dalej: 1.2 Służba BHP, SIP i Komisja →",
    html: `
      <p class="muted"><strong>Bezpieczeństwo i higiena pracy (BHP)</strong> to ogół norm prawnych oraz środków badawczych, organizacyjnych i technicznych, mających na celu stworzenie pracownikowi takich warunków pracy, aby mógł ją wykonywać produktywnie, bez narażenia na wypadki, choroby zawodowe oraz nadmierne obciążenie fizyczne i psychiczne.</p>
      <div class="info-box"><strong>Podstawa prawna w Polsce:</strong> Dział X Kodeksu pracy (art. 207–237¹⁵ KP) oraz Rozporządzenie w sprawie ogólnych przepisów BHP. Zasady te obowiązują w każdej firmie, urzędzie i jednostce publicznej.</div>
      <h2>1. Bezwarunkowa odpowiedzialność pracodawcy (art. 207 KP)</h2>
      <p>Pracodawca ponosi <strong>pełną i bezwarunkową odpowiedzialność</strong> za stan BHP w zakładzie pracy. Na zakres tej odpowiedzialności <strong>nie wpływają</strong> ani obowiązki pracowników, ani powierzenie zadań służby BHP zewnętrznym specjalistom.</p>
      <div class="grid-2">
        <div class="info-box">
          <strong>Kluczowe obowiązki pracodawcy</strong>
          <ul class="clean" style="margin-top:8px;">
            <li>Organizowanie pracy w sposób zapewniający bezpieczne i higieniczne warunki.</li>
            <li>Przeprowadzanie i aktualizowanie <strong>Oceny Ryzyka Zawodowego (ORZ)</strong>.</li>
            <li>Kierowanie na profilaktyczne badania lekarskie i szkolenia BHP (na koszt pracodawcy, w czasie pracy).</li>
            <li>Zapewnienie nieodpłatnych ŚOI, odzieży roboczej, apteczek i procedur PPOŻ.</li>
          </ul>
        </div>
        <div class="info-box teal">
          <strong>Kluczowe obowiązki i prawa pracownika (art. 210–211 KP)</strong>
          <ul class="clean" style="margin-top:8px;">
            <li>Znajomość i przestrzeganie przepisów, instrukcji stanowiskowych i zaleceń lekarskich.</li>
            <li>Stosowanie przydzielonych ŚOI oraz niezwłoczne zgłaszanie usterek i wypadków.</li>
            <li><strong>Prawo do powstrzymania się od pracy (art. 210 KP):</strong> gdy warunki pracy stwarzają bezpośrednie zagrożenie dla życia lub zdrowia — pracownik ma prawo (z zachowaniem wynagrodzenia) przerwać pracę i niezwłocznie zawiadomić przełożonego.</li>
          </ul>
        </div>
      </div>
    `
  },
  bhp_2: {
    navLabel: "1.2 BHP: Służba BHP, SIP, Komisja",
    eyebrow: "Część 1 • Moduł 1.2 (BHP)",
    title: "Podmioty systemu BHP: Służba BHP, SIP i Komisja BHP",
    nextView: "bhp_3",
    nextLabel: "Dalej: 1.3 Organy nadzoru (PIP/UDT) →",
    html: `
      <p class="muted">Kodeks pracy precyzyjnie określa, kto wewnątrz organizacji doradza pracodawcy, kontroluje warunki pracy i reprezentuje głos załogi.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Podmiot</th><th>Próg zatrudnienia</th><th>Zadania i zasady działania</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Służba BHP</strong></td>
              <td>Powyżej <strong>100 pracowników</strong></td>
              <td>Wyodrębniona komórka doradczo-kontrolna. Poniżej 100 osób zadania można powierzyć pracownikowi zatrudnionemu przy innej pracy lub specjaliście spoza zakładu. Pracodawca może pełnić tę funkcję sam, jeśli zatrudnia do <strong>10 pracowników</strong> (lub do <strong>50</strong> przy niskiej kategorii ryzyka i ukończonym szkoleniu).</td>
            </tr>
            <tr>
              <td><strong>Komisja BHP</strong></td>
              <td>Powyżej <strong>250 pracowników</strong></td>
              <td>Organ doradczy i opiniodawczy. W skład wchodzą w równej liczbie przedstawiciele pracodawcy (m.in. służba BHP i lekarz medycyny pracy) oraz przedstawiciele pracowników (w tym SIP). Posiedzenia odbywają się <strong>nie rzadziej niż raz na kwartał</strong>.</td>
            </tr>
            <tr>
              <td><strong>Społeczny Inspektor Pracy (SIP)</strong></td>
              <td>W zakładach ze związkami zawodowymi</td>
              <td>Służba społeczna wybierana przez załogę na <strong>4-letnią kadencję</strong>. Kontroluje przestrzeganie prawa pracy i BHP, uczestniczy w zespole powypadkowym i przeglądach stanowisk.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  bhp_3: {
    navLabel: "1.3 BHP: Organy nadzoru (PIP/UDT)",
    eyebrow: "Część 1 • Moduł 1.3 (BHP)",
    title: "Instytucje nadzoru nad warunkami pracy (PIP, Sanepid, UDT, CIOP)",
    nextView: "bhp_4",
    nextLabel: "Dalej: 1.4 Zagrożenia, ORZ i NDS/NDN →",
    html: `
      <p class="muted">Zewnętrzny nadzór nad przestrzeganiem przepisów BHP, higieny pracy oraz bezpieczeństwa technicznego sprawują wyspecjalizowane organy państwowe.</p>
      <div class="grid-2">
        <div class="info-box"><strong>PIP (Państwowa Inspekcja Pracy)</strong><p class="muted">Kontroluje prawo pracy, czas pracy i BHP. Ma prawo wstępu bez uprzedzenia, wydawania nakazów usunięcia uchybień, wstrzymania niebezpiecznych prac, nakładania mandatów i badania wypadków ciężkich, śmiertelnych oraz zbiorowych.</p></div>
        <div class="info-box teal"><strong>PIS (Sanepid)</strong><p class="muted">Nadzoruje higienę pracy, warunki sanitarne, czynniki szkodliwe (chemiczne, biologiczne, hałas) oraz wydaje decyzje administracyjne o stwierdzeniu choroby zawodowej.</p></div>
        <div class="info-box"><strong>UDT (Urząd Dozoru Technicznego)</strong><p class="muted">Wydaje decyzje dopuszczające do eksploatacji urządzenia techniczne (wózki widłowe, dźwigi/windy, suwnice, platformy dla niepełnosprawnych, kotły) oraz egzaminuje operatorów.</p></div>
        <div class="info-box teal"><strong>CIOP-PIB</strong><p class="muted">Centralny Instytut Ochrony Pracy – główna polska instytucja naukowo-badawcza opracowująca normy, wytyczne ergonomiczne, badania ŚOI i materiały edukacyjne.</p></div>
      </div>
    `
  },
  bhp_4: {
    navLabel: "1.4 BHP: Zagrożenia, ORZ, NDS/NDN",
    eyebrow: "Część 1 • Moduł 1.4 (BHP)",
    title: "Zagrożenia, Ocena Ryzyka (ORZ), czynniki i normy NDS/NDSP/NDN",
    nextView: "bhp_5",
    nextLabel: "Dalej: 1.5 Wypadki i choroby zawodowe →",
    html: `
      <h2>1. Ocena Ryzyka Zawodowego (ORZ) — 5 kroków</h2>
      <p><strong>Zagrożenie</strong> to stan mogący spowodować wypadek lub chorobę, a <strong>ryzyko zawodowe</strong> to kombinacja prawdopodobieństwa zdarzenia i ciężkości jego skutków. Każdy pracodawca dokumentuje ORZ w 5 krokach:</p>
      <ol class="clean">
        <li><strong>Zebranie informacji</strong> o stanowisku, maszynach, narzędziach i substancjach.</li>
        <li><strong>Identyfikacja zagrożeń</strong> fizycznych, chemicznych, biologicznych i psychospołecznych.</li>
        <li><strong>Oszacowanie ryzyka</strong> (prawdopodobieństwo × ciężkość następstw).</li>
        <li><strong>Wyznaczenie dopuszczalności ryzyka</strong> (np. małe, średnie, duże).</li>
        <li><strong>Zaplanowanie działań korygujących i zapobiegawczych</strong> oraz poinformowanie pracowników.</li>
      </ol>
      <h2>2. Klasyfikacja czynników środowiska pracy</h2>
      <ul class="clean">
        <li><strong>Niebezpieczne (urazowe):</strong> wywołują nagły uraz (prąd elektryczny, elementy ruchome i ostre, upadek z wysokości lub na tym samym poziomie, poparzenia).</li>
        <li><strong>Szkodliwe (chorobotwórcze):</strong> <em>fizyczne</em> (hałas, wibracje, mikroklimat, promieniowanie, pyły), <em>chemiczne</em> (toksyczne, żrące, uczulające, rakotwórcze) oraz <em>biologiczne</em> (wirusy, bakterie, grzyby, kleszcze).</li>
        <li><strong>Uciążliwe:</strong> obniżają sprawność i męczą (obciążenie statyczne/dynamiczne, monotonia, stres, praca zmianowa, brak światła dziennego).</li>
      </ul>
      <h2>3. Normatywy higieniczne</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Skrót</th><th>Znaczenie i progi</th></tr></thead>
          <tbody>
            <tr><td><strong>NDS</strong></td><td>Najwyższe Dopuszczalne Stężenie — średnia ważona dla <strong>8-godzinnego</strong> dnia pracy.</td></tr>
            <tr><td><strong>NDSCh</strong></td><td>Stężenie Chwilowe — bezpieczne przy ekspozycji maks. <strong>15 minut</strong>, nie częściej niż 2 razy na zmianę (odstęp min. 1 h).</td></tr>
            <tr><td><strong>NDSP</strong></td><td>Stężenie Pułapowe — <strong>nie może być przekroczone w żadnym momencie</strong>.</td></tr>
            <tr><td><strong>NDN</strong></td><td>Najwyższe Dopuszczalne Natężenie czynników fizycznych — np. hałas <strong>85 dB</strong> dla 8 h (dla kobiet w ciąży: <strong>65 dB</strong>).</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  bhp_5: {
    navLabel: "1.5 BHP: Wypadki i choroby zawod.",
    eyebrow: "Część 1 • Moduł 1.5 (BHP)",
    title: "Wypadki przy pracy, procedura powypadkowa, near miss i choroby zawodowe",
    nextView: "bhp_6",
    nextLabel: "Dalej: 1.6 ŚOI, ŚOZ i normy dźwigania →",
    html: `
      <h2>1. Definicja i rodzaje wypadków</h2>
      <p><strong>Wypadek przy pracy</strong> wymaga łącznie 4 cech: <strong>nagłość</strong>, <strong>przyczyna zewnętrzna</strong>, <strong>uraz lub śmierć</strong> oraz <strong>związek z pracą</strong> (także podczas podróży służbowej — wypadek traktowany na równi).</p>
      <ul class="clean">
        <li><strong>Lekki:</strong> czasowa niezdolność do pracy bez trwałego ciężkiego uszczerbku.</li>
        <li><strong>Ciężki:</strong> ciężkie uszkodzenie ciała (utrata wzroku, słuchu, mowy, choroba nieuleczalna lub trwałe zeszpecenie).</li>
        <li><strong>Śmiertelny:</strong> śmierć na miejscu lub w ciągu <strong>6 miesięcy</strong> od dnia wypadku.</li>
        <li><strong>Zbiorowy:</strong> poszkodowane co najmniej <strong>2 osoby</strong> w tym samym zdarzeniu.</li>
        <li><strong>W drodze do/z pracy:</strong> najkrótsza i nieprzerwana trasa między domem a pracą.</li>
        <li><strong>Near miss (zdarzenie potencjalnie wypadkowe):</strong> groźna sytuacja bez urazu (np. spadający przedmiot obok pracownika) — zgłaszamy w celach prewencyjnych.</li>
      </ul>
      <h2>2. Procedura powypadkowa (8 kroków)</h2>
      <ol class="clean">
        <li>Udzielenie pierwszej pomocy i zabezpieczenie miejsca wypadku (bez zmieniania położenia maszyn).</li>
        <li>Niezwłoczne zawiadomienie pracodawcy (przy wypadku <strong>śmiertelnym, ciężkim lub zbiorowym</strong> — natychmiastowe zgłoszenie do <strong>PIP i Prokuratora</strong>).</li>
        <li>Powołanie zespołu powypadkowego (zwykle pracownik służby BHP + SIP).</li>
        <li>Ustalenie okoliczności i przyczyn (oględziny, wysłuchanie poszkodowanego i świadków, opinia lekarska).</li>
        <li>Sporządzenie <strong>Protokołu powypadkowego</strong> w terminie maks. <strong>14 dni</strong> od zawiadomienia.</li>
        <li>Zapoznanie poszkodowanego z protokołem (prawo do uwag i zastrzeżeń).</li>
        <li>Zatwierdzenie protokołu przez pracodawcę w ciągu <strong>5 dni</strong> i doręczenie poszkodowanemu.</li>
        <li>Wpis do Rejestru wypadków oraz sporządzenie karty statystycznej Z-KW (GUS).</li>
      </ol>
      <h2>3. Choroba zawodowa</h2>
      <p>Choroba z oficjalnego wykazu spowodowana czynnikami szkodliwymi w pracy. Podejrzenie zgłasza się do <strong>Sanepidu</strong> i PIP; decyzję o stwierdzeniu wydaje Sanepid na podstawie orzeczenia jednostki orzeczniczej (np. Instytutu Medycyny Pracy).</p>
    `
  },
  bhp_6: {
    navLabel: "1.6 BHP: ŚOI, ŚOZ i normy dźwigania",
    eyebrow: "Część 1 • Moduł 1.6 (BHP)",
    title: "Środki ochrony (ŚOZ vs ŚOI), odzież robocza i normy dźwigania",
    nextView: "bhp_7",
    nextLabel: "Dalej: 1.7 Szkolenia i badania lekarskie →",
    html: `
      <h2>1. Hierarchia ochrony: ŚOZ przed ŚOI</h2>
      <ul class="clean">
        <li><strong>Środki ochrony zbiorowej (ŚOZ)</strong> mają bezwzględne pierwszeństwo — chronią grupę osób naraz (balustrady min. <strong>1,1 m</strong> z krawężnikiem <strong>0,15 m</strong>, osłony maszyn, wentylacja mechaniczna, ekrany akustyczne).</li>
        <li><strong>Środki ochrony indywidualnej (ŚOI)</strong> (wymagają znaku <strong>CE</strong>) dzielą się na 3 kategorie: <strong>Kat. I</strong> (minimalne ryzyko, np. rękawice ogrodowe), <strong>Kat. II</strong> (średnie: kaski, gogle, buty ochronne), <strong>Kat. III</strong> (zagrożenie życia/kalectwa: szelki na wysokość, aparaty oddechowe, ochronniki słuchu).</li>
        <li><strong>Odzież i obuwie robocze:</strong> chroni własną odzież przed zabrudzeniem/zniszczeniem lub wynika z higieny. Za zgodą pracownika można stosować własną za <strong>ekwiwalent pieniężny</strong> (zakaz przy bezpośredniej obsłudze maszyn lub skażeniach).</li>
      </ul>
      <h2>2. Normy ręcznego dźwigania ciężarów</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Grupa pracowników</th><th>Praca stała</th><th>Praca dorywcza (do 4×/h, łącznie do 4h)</th></tr></thead>
          <tbody>
            <tr><td><strong>Mężczyźni</strong></td><td>30 kg</td><td>50 kg</td></tr>
            <tr><td><strong>Kobiety</strong></td><td>12 kg</td><td>20 kg</td></tr>
            <tr><td><strong>Kobiety karmiące piersią</strong></td><td>6 kg</td><td>10 kg</td></tr>
            <tr><td><strong>Kobiety w ciąży</strong></td><td><strong>3 kg</strong></td><td><strong>3 kg</strong> (całkowity zakaz powyżej 3 kg!)</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  bhp_7: {
    navLabel: "1.7 BHP: Szkolenia i badania lek.",
    eyebrow: "Część 1 • Moduł 1.7 (BHP)",
    title: "Profilaktyczne badania lekarskie i szkolenia BHP",
    nextView: "bhp_8",
    nextLabel: "Dalej: 1.8 Ergonomia, PPOŻ i pierwsza pomoc →",
    html: `
      <h2>1. Profilaktyczne badania lekarskie (na koszt pracodawcy)</h2>
      <ul class="clean">
        <li><strong>Wstępne:</strong> przed dopuszczeniem do pracy. Wyjątek: zwolnienie przy ponownym zatrudnieniu w ciągu <strong>30 dni</strong> na porównywalnych warunkach z aktualnym orzeczeniem (nie dotyczy prac szczególnie niebezpiecznych).</li>
        <li><strong>Okresowe:</strong> powtarzane zgodnie z terminem wyznaczonym przez lekarza medycyny pracy (zwykle co 1–5 lat).</li>
        <li><strong>Kontrolne:</strong> obowiązkowe przed powrotem do pracy po zwolnieniu chorobowym trwającym <strong>dłużej niż 30 dni</strong>.</li>
      </ul>
      <h2>2. System szkoleń BHP (w czasie pracy i na koszt pracodawcy)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rodzaj szkolenia</th><th>Wymiar / Częstotliwość</th><th>Kogo dotyczy</th></tr></thead>
          <tbody>
            <tr><td><strong>Instruktaż ogólny (wstępne)</strong></td><td>Min. <strong>3 godz. lekcyjne</strong> (po 45 min)</td><td>Wszyscy nowo zatrudnieni, praktykanci i studenci przed startem pracy.</td></tr>
            <tr><td><strong>Instruktaż stanowiskowy</strong></td><td>Min. <strong>8 godz.</strong> (robotnicze) / <strong>2 godz.</strong> (biurowe)</td><td>Konkretne zagrożenia i instrukcje na danym stanowisku.</td></tr>
            <tr><td><strong>Okresowe (pierwsze)</strong></td><td>Do <strong>6 mies.</strong> (kierownicy) / do <strong>12 mies.</strong> (reszta)</td><td>Utrwalenie i aktualizacja wiedzy BHP.</td></tr>
            <tr><td><strong>Okresowe (kolejne)</strong></td><td>Co <strong>1 rok</strong> (szczególnie niebezp.), <strong>3 lata</strong> (robotnicze), <strong>5 lat</strong> (kierownicy/inż./BHP), <strong>6 lat</strong> (biurowe*)</td><td>*Firmy z niską kategorią ryzyka (≤3) mogą być zwolnione z okresowych dla biura.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  bhp_8: {
    navLabel: "1.8 BHP: Ergonomia, PPOŻ, ratown.",
    eyebrow: "Część 1 • Moduł 1.8 (BHP)",
    title: "Ergonomia, dostępność, PPOŻ i pierwsza pomoc",
    nextView: "rodo_1",
    nextLabel: "Dalej: 2.1 RODO — Definicje, liczby i kary →",
    html: `
      <h2>1. Ergonomia stanowiska komputerowego i dostępność (min. 4 h przy ekranie)</h2>
      <ul class="clean">
        <li><strong>Parametry ekranu i światła:</strong> odległość oczu <strong>400–750 mm</strong>, kąt obserwacji <strong>20°–50° w dół</strong> (górna krawędź na linii wzroku), oświetlenie min. <strong>500 lx</strong>, bez odblasków od okien.</li>
        <li><strong>Przerwy i wzrok:</strong> min. <strong>5 minut przerwy</strong> wliczanej do czasu pracy po każdej godzinie pracy przy ekranie oraz dofinansowanie okularów/soczewek wg zalecenia lekarza.</li>
        <li><strong>Dostępność (wózek):</strong> odpowiednia szerokość i wolna przestrzeń pod blatem bez kabli i pudeł, łatwy dostęp do gniazdek i drukarki oraz jasno określona, dostępna procedura ewakuacji (zakaz windy!).</li>
      </ul>
      <h2>2. Ochrona przeciwpożarowa (PPOŻ)</h2>
      <p><strong>Trójkąt spalania:</strong> materiał palny + tlen + źródło zapłonu. <strong>Klasa REI</strong> określa nośność (R), szczelność (E) i izolacyjność (I) ogniową (np. REI 60 = 60 min). <strong>IBP</strong> (Instrukcja Bezpieczeństwa Pożarowego) wymagana jest m.in. przy kubaturze &gt;<strong>1000 m³</strong> (inwentarskie 1500 m³) lub strefie wybuchu i aktualizowana co min. <strong>2 lata</strong>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Grupa</th><th>Co się pali</th><th>Właściwy środek gaśniczy</th></tr></thead>
          <tbody>
            <tr><td><strong>A</strong></td><td>Ciała stałe (drewno, papier, tkaniny)</td><td>Woda, piana, proszek ABC</td></tr>
            <tr><td><strong>B</strong></td><td>Ciecze palne i tworzywa topiące się</td><td>Piana, proszek ABC/BC, śniegowa (CO₂)</td></tr>
            <tr><td><strong>C</strong></td><td>Gazy palne (metan, propan-butan)</td><td>Proszek ABC/BC, CO₂ (priorytet: odciąć zawór!)</td></tr>
            <tr><td><strong>D</strong></td><td>Metale lekkie (magnez, sód, lit)</td><td>Specjalne proszki do metali (NIGDY wodą!)</td></tr>
            <tr><td><strong>F</strong></td><td>Tłuszcze i oleje kuchenne</td><td>Gaśnice typu ABF / koc gaśniczy (NIGDY wodą!)</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Obsługa gaśnicy (W-W-S-G):</strong> <strong>W</strong>yciągnij zawleczkę → <strong>W</strong>yceluj w podstawę ognia → <strong>Ś</strong>ciśnij dźwignię → <strong>G</strong>aś ruchem zamiatającym (urządzenia pod napięciem: tylko CO₂ lub proszkowa z dystansu min. 1 m; człowieka w ogniu gasimy kocem/turlaniem, nie gaśnicą!). <strong>Kolory znaków (PN-EN ISO 7010):</strong> czerwony okrąg (zakaz), czerwony kwadrat (PPOŻ), żółty trójkąt (ostrzeżenie), niebieskie koło (nakaz), zielony kwadrat (ewakuacja i pierwsza pomoc).</p>
      <h2>3. Pierwsza pomoc w zakładzie pracy (DIN 13157 i RKO)</h2>
      <ul class="clean">
        <li><strong>Apteczka i art. 162 KK:</strong> pracodawca wyznacza imiennie osoby do pierwszej pomocy. W apteczce zakładowej (standard <strong>DIN 13157</strong>) <strong>NIE wolno trzymać leków doustnych</strong> (ryzyko alergii/wstrząsu). Każdy ma prawny obowiązek udzielenia pomocy, jeśli nie naraża własnego życia (112 / 999).</li>
        <li><strong>Schemat RKO (ERC):</strong> bezpieczeństwo własne → przytomność → wołanie o pomoc → udrożnienie dróg oddechowych → ocena oddechu (10 s: min. 2 prawidłowe oddechy → pozycja boczna; brak oddechu → <strong>30 uciśnięć</strong> na głębokość 5–6 cm w tempie 100–120/min + <strong>2 oddechy</strong> i użycie <strong>AED</strong>).</li>
        <li><strong>Stany nagłe:</strong> <em>oparzenia termiczne</em> — chłodzenie wodą 15–20 min (zasada <strong>15/15/15</strong>, bez tłuszczu i zrywania odzieży); <em>zadławienie (kaszel nieefektywny)</em> — 5 uderzeń między łopatki + 5 uciśnięć nadbrzusza (Heimlich); <em>padaczka</em> — zabezpieczyć głowę, nic nie wkładać do ust; <em>amputacja</em> — część w gazę → worek → drugi worek z wodą i lodem (bez bezpośredniego kontaktu z lodem).</li>
        <li><strong>Folia NRC (koc ratunkowy):</strong> <strong>srebrną</strong> stroną do ciała chroni przed wychłodzeniem; <strong>złotą</strong> stroną do ciała chroni przed przegrzaniem.</li>
      </ul>
    `
  }
};

// Rejestracja Testu BHP Zaawansowanego (25 pytań)
window.SAFEHUB_DATA.quizzes.push({
  key: "bhp",
  navLabel: "🦺 Test BHP Zaawansowany (25)",
  title: "Test BHP Zaawansowany (25 pytań)",
  isTF: false,
  questions: [
    { q: "Który dział Kodeksu pracy reguluje podstawowe zasady BHP w Polsce?", opts: ["Dział X", "Dział I", "Dział V", "Dział XV"], a: 0, exp: "Dział X Kodeksu pracy (art. 207–237¹⁵) poświęcony jest Bezpieczeństwu i higienie pracy." },
    { q: "Powyżej ilu pracowników pracodawca ma obowiązek powołać Komisję BHP?", opts: ["Powyżej 250 pracowników", "Powyżej 20 pracowników", "Powyżej 50 pracowników", "Powyżej 1000 pracowników"], a: 0, exp: "Komisja BHP jest obowiązkowa przy zatrudnianiu ponad 250 pracowników i spotyka się min. raz na kwartał." },
    { q: "Na jak długą kadencję wybierany jest Społeczny Inspektor Pracy (SIP)?", opts: ["4 lata", "1 rok", "2 lata", "10 lat"], a: 0, exp: "Załoga wybiera SIP na 4-letnią kadencję." },
    { q: "Który organ kontroluje bezpieczeństwo wózków widłowych, wind i suwnic?", opts: ["UDT (Urząd Dozoru Technicznego)", "PUODO", "GUS", "ZUS"], a: 0, exp: "Urząd Dozoru Technicznego (UDT) nadzoruje urządzenia techniczne i egzaminuje operatorów." },
    { q: "Który organ wydaje decyzję o stwierdzeniu choroby zawodowej?", opts: ["Państwowa Inspekcja Sanitarna (Sanepid)", "Urząd Dozoru Technicznego", "Państwowa Straż Pożarna", "Urząd Skarbowy"], a: 0, exp: "Decyzję wydaje właściwy Inspektor Sanitarny na podstawie orzeczenia jednostki orzeczniczej." },
    { q: "Co oznacza skrót NDSP w normatywach higienicznych?", opts: ["Najwyższe Dopuszczalne Stężenie Pułapowe (nie może być przekroczone w żadnym momencie)", "Najniższe Dopuszczalne Stężenie Pyłów", "Norma Dźwigania Stałego Pracowników", "Nadzór Dozoru Sanitarnego Pracy"], a: 0, exp: "NDSP to wartość absolutna, której nie wolno przekroczyć nawet przez sekundę." },
    { q: "Jaki jest podstawowy próg NDN dla hałasu podczas 8-godzinnego dnia pracy (i dla kobiet w ciąży)?", opts: ["85 dB (kobiety w ciąży: 65 dB)", "120 dB (kobiety w ciąży: 100 dB)", "40 dB (kobiety w ciąży: 20 dB)", "95 dB (kobiety w ciąży: 90 dB)"], a: 0, exp: "Próg NDN hałasu to 85 dB dla 8h, a dla kobiet w ciąży obniżony jest do 65 dB." },
    { q: "Ile maksymalnie dni ma zespół powypadkowy na sporządzenie Protokołu powypadkowego?", opts: ["14 dni od zawiadomienia o wypadku", "3 dni", "60 dni", "90 dni"], a: 0, exp: "Protokół sporządza się w maks. 14 dni, a pracodawca zatwierdza go w ciągu 5 dni." },
    { q: "Kiedy wypadek przy pracy kwalifikuje się jako śmiertelny?", opts: ["Gdy śmierć nastąpiła na miejscu lub w ciągu 6 miesięcy od dnia wypadku", "Tylko gdy śmierć nastąpiła w ciągu 24 godzin", "Wyłącznie na miejscu zdarzenia", "W ciągu 5 lat od zdarzenia"], a: 0, exp: "Ustawa określa okres nieprzekraczający 6 miesięcy od dnia wypadku." },
    { q: "Kogo pracodawca musi natychmiast zawiadomić o wypadku śmiertelnym, ciężkim lub zbiorowym?", opts: ["Właściwego okręgowego inspektora pracy (PIP) i Prokuratora", "Wyłącznie dział księgowości", "Tylko UDT", "Tylko PUODO"], a: 0, exp: "Obowiązek natychmiastowego powiadomienia PIP i Prokuratora wynika z art. 234 KP." },
    { q: "Co to jest zdarzenie potencjalnie wypadkowe (near miss)?", opts: ["Niebezpieczne zdarzenie bez urazu, które mogło zakończyć się wypadkiem", "Wypadek ciężki z pobytem w szpitalu", "Choroba zawodowa", "Wypadek w drodze z urlopu"], a: 0, exp: "Rejestracja near miss pozwala usuwać zagrożenia, zanim dojdzie do urazu." },
    { q: "Która kategoria ŚOI chroni przed zagrożeniami mogącymi spowodować śmierć lub trwałe kalectwo (np. szelki)?", opts: ["Kategoria III", "Kategoria I", "Kategoria 0", "Odzież robocza"], a: 0, exp: "Kat. I — minimalne, Kat. II — średnie, Kat. III — zagrożenie życia lub nieodwracalnego uszczerbku." },
    { q: "Ile wynosi maksymalna norma ręcznego dźwigania dla kobiet w ciąży?", opts: ["3 kg (zarówno praca stała, jak i dorywcza)", "12 kg", "6 kg", "10 kg"], a: 0, exp: "Kobiety w ciąży mają bezwzględny zakaz ręcznego podnoszenia ciężarów powyżej 3 kg." },
    { q: "Ile wynosi norma ręcznego dźwigania dla mężczyzn przy pracy stałej i dorywczej?", opts: ["30 kg (stała) / 50 kg (dorywcza)", "15 kg / 25 kg", "40 kg / 70 kg", "20 kg / 30 kg"], a: 0, exp: "Mężczyźni: 30 kg praca stała, 50 kg praca dorywcza (do 4 razy/h, maks. 4h)." },
    { q: "Ile minimalnie trwa instruktaż ogólny w ramach szkolenia wstępnego BHP?", opts: ["3 godziny lekcyjne (po 45 min)", "15 minut", "1 godzina", "16 godzin"], a: 0, exp: "Instruktaż ogólny to min. 3 godz. lekcyjne; stanowiskowy: min. 2 godz. (biuro) lub 8 godz. (robotnicze)." },
    { q: "Co ile lat powtarza się szkolenie okresowe BHP dla prac szczególnie niebezpiecznych?", opts: ["Co 1 rok", "Co 3 lata", "Co 5 lat", "Co 6 lat"], a: 0, exp: "Prace szczególnie niebezpieczne — co 1 rok; robotnicze — co 3; kierownicy/BHP — co 5; biurowe — co 6." },
    { q: "Jakie jest minimalne natężenie oświetlenia na stanowisku biurowym przy komputerze?", opts: ["500 luksów (lx)", "50 luksów", "150 luksów", "2000 luksów"], a: 0, exp: "Norma oświetlenia dla typowej pracy biurowej przy komputerze wynosi min. 500 lx." },
    { q: "Jaka powinna być prawidłowa odległość oczu od monitora komputerowego?", opts: ["400–750 mm", "100–200 mm", "1200–1500 mm", "Dowolna"], a: 0, exp: "Odległość 400–750 mm i kąt patrzenia 20°–50° w dół chronią wzrok i odcinek szyjny." },
    { q: "Co ile lat należy aktualizować Instrukcję Bezpieczeństwa Pożarowego (IBP)?", opts: ["Co najmniej raz na 2 lata (oraz po zmianach w obiekcie)", "Raz na 10 lat", "Co miesiąc", "Tylko raz przy budowie"], a: 0, exp: "IBP podlega okresowej aktualizacji co najmniej raz na 2 lata." },
    { q: "Co oznacza klasa odporności ogniowej REI 60?", opts: ["60 minut nośności (R), szczelności (E) i izolacyjności (I) ogniowej", "60 litrów środka gaśniczego", "60 osób w strefie pożarowej", "60 metrów drogi ewakuacyjnej"], a: 0, exp: "R — nośność, E — szczelność, I — izolacyjność ogniowa wyrażona w minutach." },
    { q: "Do której grupy pożarów należą płonące gazy (metan, propan-butan)?", opts: ["Grupa C", "Grupa A", "Grupa D", "Grupa F"], a: 0, exp: "A: ciała stałe, B: ciecze, C: gazy, D: metale lekkie, F: tłuszcze kuchenne." },
    { q: "Co oznaczają zielone kwadratowe/prostokątne znaki bezpieczeństwa (PN-EN ISO 7010)?", opts: ["Ewakuację i pierwszą pomoc", "Zakaz", "Sprzęt gaśniczy PPOŻ", "Ostrzeżenie przed prądem"], a: 0, exp: "Zielony to ewakuacja/pomoc, czerwony kwadrat to PPOŻ, żółty trójkąt to ostrzeżenie, niebieskie koło to nakaz." },
    { q: "Jaki jest prawidłowy stosunek uciśnięć klatki piersiowej do oddechów ratowniczych w RKO dorosłego?", opts: ["30 uciśnięć : 2 oddechy (tempo 100–120/min)", "10 uciśnięć : 5 oddechów", "5 uciśnięć : 1 oddech", "100 uciśnięć : 10 oddechów"], a: 0, exp: "Wytyczne ERC: 30 uciśnięć na głębokość 5–6 cm i 2 oddechy ratownicze." },
    { q: "Jak prawidłowo zabezpieczyć amputowany palec do transportu?", opts: ["Zawinąć w jałową gazę, włożyć do szczelnego worka, a ten worek do drugiego worka z zimną wodą i lodem", "Wrzucić bezpośrednio do kostek lodu", "Zanurzyć w spirytusie", "Owijać wyłącznie suchą chusteczką bez chłodzenia"], a: 0, exp: "Bezpośredni kontakt z lodem powoduje odmrożenie tkanek i uniemożliwia replantację." },
    { q: "Na czym polega zasada 15/15/15 przy oparzeniach termicznych?", opts: ["Chłodzenie wodą ok. 15°C, z odległości ok. 15 cm, przez ok. 15 minut", "15 sekund pod lodowatą wodą", "15 warstw bandaża", "Odczekanie 15 minut przed polaniem wodą"], a: 0, exp: "Szybkie, łagodne chłodzenie chłodną bieżącą wodą ogranicza głębokość oparzenia." }
  ]
});
