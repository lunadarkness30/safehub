// =========================================================================
// SafeHub — Moduły Cyberbezpieczeństwa (4.1–4.4) + Test Cyber (10 pytań)
// + 8 haseł do Encyklopedii Pojęć
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.extra = window.SAFEHUB_DATA.extra || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];
window.SAFEHUB_DATA.encyklopedia = window.SAFEHUB_DATA.encyklopedia || [];

Object.assign(window.SAFEHUB_DATA.extra, {
  cyber_1: {
    navLabel: "4.1 Cyber: Phishing, smishing, vishing",
    eyebrow: "Część 4 • Moduł 4.1 (Cyberbezpieczeństwo)",
    title: "Socjotechnika i najczęstsze ataki: phishing, smishing, vishing, quishing",
    nextView: "cyber_2",
    nextLabel: "Dalej: 4.2 Hasła, MFA i higiena cyfrowa →",
    html: `
      <p class="muted">Ponad 80% incydentów cyberbezpieczeństwa zaczyna się od błędu człowieka i manipulacji emocjami (presja czasu, strach, autorytet, pilna dopłata).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rodzaj ataku</th><th>Kanał</th><th>Typowe oznaki ostrzegawcze</th></tr></thead>
          <tbody>
            <tr><td><strong>Phishing</strong></td><td>E-mail</td><td>Fałszywa domena nadawcy (literówki), presja „24h”, podejrzane linki i załączniki (np. <code>.pdf.exe</code>, <code>.zip</code>).</td></tr>
            <tr><td><strong>Smishing</strong></td><td>SMS</td><td>Dopłata 1,50 zł do paczki, rzekome wyłączenie prądu lub mandat z krótkim linkiem.</td></tr>
            <tr><td><strong>Vishing</strong></td><td>Telefon</td><td>Podszywanie się pod bank, IT lub przełożonego (tzw. spoofing numeru) i prośba o kody BLIK/hasła.</td></tr>
            <tr><td><strong>Quishing</strong></td><td>Kod QR</td><td>Doklejona naklejka na parkomacie lub w mailu prowadząca do fałszywej strony logowania.</td></tr>
            <tr><td><strong>BEC (CEO Fraud)</strong></td><td>E-mail</td><td>Fałszywe polecenie pilnego przelewu lub wysłania listy płac od „prezesa/komendanta” z zakazem konsultacji.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box warn"><strong>Złota zasada weryfikacji:</strong> Zawsze weryfikuj pilne prośby finansowe lub o dane <strong>innym kanałem</strong> (np. oddzwoń na znany, oficjalny numer — nigdy nie na numer podany w podejrzanej wiadomości).</div>
    `
  },
  cyber_2: {
    navLabel: "4.2 Cyber: Hasła, MFA i higiena",
    eyebrow: "Część 4 • Moduł 4.2 (Cyberbezpieczeństwo)",
    title: "Silne hasła, MFA/2FA i codzienna higiena cyfrowa",
    nextView: "cyber_3",
    nextLabel: "Dalej: 4.3 Ransomware, backup 3-2-1 i NIS2 →",
    html: `
      <ul class="clean">
        <li><strong>Frazy hasłowe (passphrases):</strong> zamiast krótkich haseł typu <code>Firma2026!</code> używaj długich, unikalnych ciągów (min. <strong>12–16 znaków</strong>) — jedno hasło = jeden serwis.</li>
        <li><strong>Menedżer haseł:</strong> zatwierdzone narzędzie pozwala przechowywać silne, losowe hasła bez zapisywania ich na karteczkach pod klawiaturą.</li>
        <li><strong>MFA / 2FA (uwierzytelnianie wieloskładnikowe):</strong> coś, co wiesz (hasło) + coś, co masz (aplikacja Authenticator, klucz sprzętowy FIDO2/U2F). Chroni konto nawet po wycieku hasła!</li>
        <li><strong>Aktualizacje (patching):</strong> regularne aktualizacje systemu operacyjnego, przeglądarki i oprogramowania zamykają znane luki bezpieczeństwa.</li>
        <li><strong>Zasada najmniejszych uprawnień (Least Privilege):</strong> każdy pracownik ma dostęp wyłącznie do tych folderów i systemów, które są niezbędne do jego pracy.</li>
      </ul>
    `
  },
  cyber_3: {
    navLabel: "4.3 Cyber: Ransomware, backup i NIS2",
    eyebrow: "Część 4 • Moduł 4.3 (Cyberbezpieczeństwo)",
    title: "Ransomware, zasada kopii zapasowych 3-2-1 i dyrektywa NIS2",
    nextView: "cyber_4",
    nextLabel: "Dalej: 4.4 Praca w sieci, USB i incydenty →",
    html: `
      <h2>1. Atak ransomware i zasada backupu 3-2-1</h2>
      <p><strong>Ransomware</strong> szyfruje dane firmy i żąda okupu za klucz deszyfrujący. Najskuteczniejszą obroną (oprócz czujności i aktualizacji) jest sprawdzona kopia zapasowa w modelu <strong>3-2-1</strong>:</p>
      <div class="grid-2">
        <div class="info-box"><strong>3 kopie danych</strong><p class="muted">1 kopia produkcyjna (oryginał) + 2 niezależne kopie zapasowe.</p></div>
        <div class="info-box teal"><strong>2 różne nośniki &amp; 1 poza lokalizacją</strong><p class="muted">Dwa typy nośników (np. serwer lokalny + chmura/taśma), w tym min. 1 kopia <strong>offsite / offline</strong> (odłączona od sieci, by ransomware jej nie zaszyfrowało).</p></div>
      </div>
      <h2>2. Dyrektywa NIS2 i CERT Polska</h2>
      <p>Dyrektywa <strong>NIS2</strong> wzmacnia cyberbezpieczeństwo podmiotów kluczowych i ważnych (w tym administracji publicznej, energii, zdrowia, transportu). Incydenty cyberbezpieczeństwa zgłasza się również do krajowych zespołów reagowania, takich jak <strong>CERT Polska</strong> (<code>incydent.cert.pl</code>).</p>
    `
  },
  cyber_4: {
    navLabel: "4.4 Cyber: Wi-Fi, USB i reagowanie",
    eyebrow: "Część 4 • Moduł 4.4 (Cyberbezpieczeństwo)",
    title: "Bezpieczne sieci (Wi-Fi/VPN), nośniki USB i pierwsza reakcja na incydent",
    nextView: "quiz_cyber",
    nextLabel: "Dalej: Test Cyberbezpieczeństwa (10) →",
    html: `
      <ul class="clean">
        <li><strong>Publiczne Wi-Fi i VPN:</strong> podczas pracy zdalnej unikaj otwartych sieci w kawiarniach i na dworcach — zawsze korzystaj z firmowego tunelu <strong>VPN</strong> lub prywatnego hotspotu LTE/5G.</li>
        <li><strong>Nieznane nośniki (USB Drop):</strong> znalezionego pendrive’a <strong>nigdy nie podłączaj</strong> do służbowego komputera (ryzyko ataku badUSB/malware).</li>
        <li><strong>Szyfrowanie załączników:</strong> wysyłając poufne pliki (np. listy z PESEL), spakuj je zaszyfrowanym archiwum (np. AES-256), a <strong>hasło prześlij innym kanałem</strong> (np. SMS).</li>
      </ul>
      <div class="info-box warn"><strong>Pierwsza reakcja na podejrzenie infekcji / włamania:</strong> (1) Odłącz komputer od sieci (kabel LAN / wyłącz Wi-Fi), ale <strong>nie wyłączaj zasilania</strong> bez polecenia IT (zabezpieczenie śladów w pamięci), (2) Natychmiast zadzwoń do działu IT / IOD, (3) Nie próbuj usuwać plików ani płacić okupu na własną rękę.</div>
    `
  }
});

// Rejestracja Testu Cyberbezpieczeństwa (10 pytań)
window.SAFEHUB_DATA.quizzes.push({
  key: "cyber",
  navLabel: "💻 Test Cyberbezpieczeństwa (10)",
  title: "Test Cyberbezpieczeństwa (10 pytań)",
  isTF: false,
  questions: [
    { q: "Czym jest 'quishing'?", opts: ["Phishingiem wykorzystującym fałszywe kody QR (np. na parkomacie lub w mailu)", "Szyfrowaniem dysku", "Aktualizacją przeglądarki", "Rodzajem kopii zapasowej"], a: 0, exp: "Quishing to atak socjotechniczny, w którym ofiara skanuje podmieniony kod QR prowadzący do fałszywej strony." },
    { q: "Co oznacza skrót BEC (Business Email Compromise / CEO Fraud)?", opts: ["Podszywanie się pod przełożonego w mailu w celu wyłudzenia przelewu lub danych", "Bezpieczną chmurę firmową", "Certyfikat SSL", "Tryb awaryjny systemu"], a: 0, exp: "Atak BEC bazuje na autorytecie przełożonego i presji czasu." },
    { q: "Który element najmocniej chroni konto, nawet jeśli przestępca pozna Twoje hasło?", opts: ["Uwierzytelnianie wieloskładnikowe (MFA/2FA)", "Wyłączenie monitora", "Krótsze hasło", "Zapisanie hasła w pliku .txt"], a: 0, exp: "MFA/2FA wymaga drugiego składnika (np. aplikacji lub klucza sprzętowego)." },
    { q: "Na czym polega zasada kopii zapasowych 3-2-1?", opts: ["3 kopie danych, na 2 różnych nośnikach, z czego min. 1 kopia poza lokalizacją (offsite/offline)", "3 hasła, 2 maile, 1 pendrive", "3 dni na backup, 2 serwery, 1 administrator", "Backup tylko raz w roku"], a: 0, exp: "Model 3-2-1 chroni przed ransomware, awarią sprzętu i pożarem serwerowni." },
    { q: "Co powinieneś zrobić z pendrive’em znalezionym na parkingu przed biurem?", opts: ["Nie podłączać do komputera służbowego i zgłosić zgodnie z procedurą IT/rzeczy znalezionych", "Podłączyć na sekundę, by sprawdzić nazwę pliku", "Podłączyć do komputera kolegi", "Zformatować go od razu w pracy"], a: 0, exp: "Nieznany nośnik może zawierać złośliwe oprogramowanie (atak USB drop / badUSB)." },
    { q: "Jak bezpiecznie przesłać hasło do zaszyfrowanego załącznika z danymi osobowymi?", opts: ["Innym kanałem komunikacji (np. SMS lub telefon)", "W treści tego samego maila", "W tytule maila", "W stopce wiadomości"], a: 0, exp: "Przesłanie hasła tym samym mailem całkowicie niweczy sens szyfrowania pliku." },
    { q: "Co zrobić jako pierwszą rzecz, gdy podejrzewasz infekcję ransomware na swoim komputerze?", opts: ["Odłączyć komputer od sieci (Wi-Fi/LAN) i natychmiast powiadomić dział IT/IOD", "Zapłacić okup z własnej karty", "Nic nie mówić i zrestartować komputer 5 razy", "Wysłać zainfekowany plik koledze do sprawdzenia"], a: 0, exp: "Odłączenie od sieci hamuje rozprzestrzenianie się szyfrowania po zasobach firmowych." },
    { q: "Czym jest 'vishing'?", opts: ["Atakiem socjotechnicznym realizowanym przez telefon (głos)", "Wiadomością SMS o paczce", "Złośliwym makrem w Wordzie", "Kradzieżą monitora"], a: 0, exp: "Vishing (voice phishing) to wyłudzanie danych i kodów przez połączenie telefoniczne." },
    { q: "Które zabezpieczenie jest kluczowe podczas pracy na publicznym Wi-Fi?", opts: ["Tunel VPN", "Wyłączenie blokady ekranu", "Używanie tego samego hasła wszędzie", "Zwiększenie jasności ekranu"], a: 0, exp: "VPN szyfruje cały ruch sieciowy między Twoim urządzeniem a siecią firmową." },
    { q: "Gdzie w Polsce można zgłosić incydent cyberbezpieczeństwa (np. stronę phishingową)?", opts: ["Do zespołu CERT Polska (incydent.cert.pl)", "Do Urzędu Pracy", "Do biblioteki gminnej", "Do GUS"], a: 0, exp: "CERT Polska przyjmuje zgłoszenia incydentów i dodaje fałszywe domeny do listy ostrzeżeń." }
  ]
});

// Dopisanie 8 haseł do Encyklopedii Pojęć
window.SAFEHUB_DATA.encyklopedia.push(
  { t: "Phishing / Smishing / Vishing", c: "CYBER", d: "Ataki socjotechniczne wyłudzające dane lub pieniądze przez e-mail (phishing), SMS (smishing) albo rozmowę telefoniczną (vishing)." },
  { t: "Quishing", c: "CYBER", d: "Odmiana phishingu wykorzystująca fałszywe kody QR (np. naklejone na parkomacie lub wklejone do wiadomości)." },
  { t: "BEC (CEO Fraud)", c: "CYBER", d: "Business Email Compromise — podszywanie się pod przełożonego w celu wymuszenia pilnego przelewu lub wycieku danych." },
  { t: "MFA / 2FA", c: "CYBER", d: "Uwierzytelnianie wieloskładnikowe łączące hasło z dodatkowym potwierdzeniem (aplikacja, klucz sprzętowy FIDO2)." },
  { t: "Ransomware", c: "CYBER", d: "Złośliwe oprogramowanie szyfrujące dane organizacji i wymuszające okup (naruszenie dostępności danych)." },
  { t: "Backup 3-2-1", c: "CYBER", d: "Standard kopii zapasowych: 3 kopie danych, na 2 różnych nośnikach, w tym minimum 1 kopia poza lokalizacją (offsite/offline)." },
  { t: "VPN (Virtual Private Network)", c: "CYBER", d: "Szyfrowany tunel sieciowy chroniący transmisję danych podczas pracy zdalnej i korzystania z sieci publicznych." },
  { t: "CERT Polska", c: "CYBER", d: "Krajowy zespół reagowania na incydenty komputerowe przyjmujący zgłoszenia m.in. przez incydent.cert.pl." }
);
