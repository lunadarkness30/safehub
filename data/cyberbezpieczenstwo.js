// =========================================================================
// SafeHub — Cyberbezpieczeństwo (Poziom Akademicki / Praktyczny)
// Blok A: Fundamenty, Architektura i Kryptografia (4.1 – 4.5)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.extra = window.SAFEHUB_DATA.extra || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];
window.SAFEHUB_DATA.encyklopedia = window.SAFEHUB_DATA.encyklopedia || [];

Object.assign(window.SAFEHUB_DATA.extra, {
  cyber_1: {
    navLabel: "4.1 CIA, Zero Trust i STRIDE",
    eyebrow: "Część 4 • Blok A • Moduł 4.1",
    title: "Triada CIA, AAA, Zero Trust Architecture, Defense in Depth i STRIDE/DREAD",
    nextView: "cyber_2",
    nextLabel: "Dalej: 4.2 Kryptografia w praktyce →",
    html: `
      <p class="muted">Nowoczesne cyberbezpieczeństwo nie polega na budowaniu jednego „grubego muru” (<em>perimeter security</em>), lecz na wielowarstwowej architekturze zakładającej, że naruszenie może nastąpić z zewnątrz <strong>i z wewnątrz sieci</strong> (zasada <em>Assume Breach</em>).</p>
      <h2>1. Triada CIA + rozszerzenia (Parkerians Hexad &amp; AAA)</h2>
      <ul class="clean">
        <li><strong>Confidentiality (Poufność):</strong> dostęp do danych wyłącznie dla uprawnionych (szyfrowanie w spoczynku <em>at rest</em>, w tranzycie <em>in transit</em> i w użyciu <em>in use</em> — np. Confidential Computing / SGX).</li>
        <li><strong>Integrity (Integralność):</strong> gwarancja niezmienności danych i kodu (funkcje skrótu SHA-256/SHA-3, kody HMAC, podpisy cyfrowe, WORM).</li>
        <li><strong>Availability (Dostępność):</strong> ciągłość działania systemów (redundancja, load balancing, DDoS protection, backup <strong>3-2-1-1-0</strong> — w tym 1 kopia <em>immutable/air-gapped</em> i 0 błędów przy testowym odtwarzaniu).</li>
        <li><strong>AAA:</strong> <em>Authentication</em> (uwierzytelnianie — kim jesteś?), <em>Authorization</em> (autoryzacja — co wolno Ci robić?), <em>Accounting</em> (rozliczalność / audit log — co, kiedy, skąd i z jakim skutkiem zrobiłeś?).</li>
        <li><strong>Model Parkera (Hexad):</strong> rozszerza CIA o <em>Possession/Control</em> (utrata nośnika nawet zaszyfrowanego), <em>Authenticity</em> (autentyczność źródła) i <em>Utility</em> (użyteczność — np. utracony klucz do własnej zaszyfrowanej bazy!).</li>
      </ul>
      <h2>2. Zero Trust Architecture (NIST SP 800-207) &amp; Defense in Depth</h2>
      <div class="grid-2">
        <div class="info-box">
          <strong>Zero Trust (ZTA)</strong>
          <p class="muted">Zasada <em>„Never trust, always verify”</em>. Brak domyślnego zaufania wynikającego z lokalizacji w sieci LAN/VPN. Architektura dzieli się na <strong>Policy Engine (PE)</strong>, <strong>Policy Administrator (PA)</strong> i <strong>Policy Enforcement Point (PEP)</strong>. Każde żądanie jest oceniane kontekstowo (tożsamość, stan urządzenia/posture, lokalizacja, ryzyko sesji).</p>
        </div>
        <div class="info-box teal">
          <strong>Defense in Depth (Obrona w głąb)</strong>
          <p class="muted">Niezależne warstwy ochrony — jeśli jedna zawiedzie, kolejna zatrzymuje atak: fizyczna (kontrola dostępu) → sieciowa (Firewall/IDS/mikrosegmentacja) → host (EDR/hardening) → aplikacja (WAF/walidacja) → dane (szyfrowanie/DLP) → człowiek (szkolenia/OPSEC).</p>
        </div>
      </div>
      <h2>3. Modelowanie zagrożeń: STRIDE &amp; DREAD</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Litera</th><th>Zagrożenie (STRIDE)</th><th>Narusza właściwość</th><th>Przykład ataku i zabezpieczenia</th></tr></thead>
          <tbody>
            <tr><td><strong>S</strong></td><td>Spoofing (podszywanie)</td><td>Authentication</td><td>Fałszywy serwer / phishing → MFA (FIDO2), certyfikaty mTLS</td></tr>
            <tr><td><strong>T</strong></td><td>Tampering (modyfikacja)</td><td>Integrity</td><td>Podmiana parametrów HTTP/bazy → HMAC, podpisy cyfrowe, walidacja</td></tr>
            <tr><td><strong>R</strong></td><td>Repudiation (wyparcie)</td><td>Non-repudiation</td><td>„To nie ja usunąłem tabelę!” → niemodyfikowalne logi audytowe (WORM/SIEM)</td></tr>
            <tr><td><strong>I</strong></td><td>Information Disclosure</td><td>Confidentiality</td><td>Wyciek pliku / stack trace → szyfrowanie, maskowanie błędów</td></tr>
            <tr><td><strong>D</strong></td><td>Denial of Service</td><td>Availability</td><td>Flood SYN / wyczerpanie API → rate limiting, CDN, Anycast</td></tr>
            <tr><td><strong>E</strong></td><td>Elevation of Privilege</td><td>Authorization</td><td>Użytkownik staje się rootem/adminem → RBAC/ABAC, Least Privilege</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box warn"><strong>Ciekawostka (DREAD &amp; PASTA):</strong> Model <strong>DREAD</strong> (<em>Damage, Reproducibility, Exploitability, Affected users, Discoverability</em>) pozwala oceniać ryzyko w skali 1–10, ale w dużych organizacjach często zastępuje się go przez <strong>CVSS</strong> lub <strong>PASTA</strong> (<em>Process for Attack Simulation and Threat Analysis</em>), bo subiektywne oceny punktowe bywały zawyżane lub zaniżane.</div>
    `
  },
  cyber_2: {
    navLabel: "4.2 Kryptografia w praktyce",
    eyebrow: "Część 4 • Blok A • Moduł 4.2",
    title: "Kryptografia: AES-GCM, ChaCha20, RSA/ECC, Argon2id i klasyczne błędy",
    nextView: "cyber_3",
    nextLabel: "Dalej: 4.3 PKI, TLS i Certificate Transparency →",
    html: `
      <p class="muted">Złota zasada inżynierii kryptograficznej: <strong>„Don’t roll your own crypto”</strong> — nigdy nie pisz własnych algorytmów szyfrowania. Używaj sprawdzonych bibliotek i trybów uwierzytelnianych (<strong>AEAD</strong> — zapewniają jednocześnie poufność i integralność szyfrogramu).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kategoria</th><th>Zalecane standardy</th><th>Przestarzałe / Unikać</th></tr></thead>
          <tbody>
            <tr><td><strong>Symetryczne (AEAD)</strong></td><td><code>AES-256-GCM</code>, <code>ChaCha20-Poly1305</code> (szybszy bez akceleracji AES-NI, np. na telefonach)</td><td>DES, 3DES, RC4, <strong>AES-ECB</strong> (wycieka wzorzec danych!), AES-CBC bez HMAC</td></tr>
            <tr><td><strong>Asymetryczne</strong></td><td><code>ECC (Ed25519 / X25519)</code>, <code>RSA-3072/4096</code></td><td>RSA-1024, DSA, SHA-1 w podpisach</td></tr>
            <tr><td><strong>Funkcje skrótu (Hash)</strong></td><td><code>SHA-256</code>, <code>SHA-3</code>, <code>BLAKE3</code></td><td>MD5, SHA-1 (podatne na kolizje — np. atak <em>SHAttered</em>)</td></tr>
            <tr><td><strong>Hashowanie haseł (KDF)</strong></td><td><code>Argon2id</code> (zwycięzca PHC, <em>memory-hard</em>), <code>scrypt</code>, <code>bcrypt</code></td><td>Zwykły SHA-256/SHA-512 bez spowalniania (GPU łamią miliardy/s!)</td></tr>
          </tbody>
        </table>
      </div>
      <h2>1. Salt vs Pepper &amp; KDF (Memory-Hard)</h2>
      <ul class="clean">
        <li><strong>Salt (sól):</strong> unikalny, losowy ciąg bajtów generowany dla każdego użytkownika i zapisywany jawnie obok hasha — unieszkodliwia tablice tęczowe (<em>rainbow tables</em>) oraz uniemożliwia wykrycie identycznych haseł w bazie.</li>
        <li><strong>Pepper (pieprz):</strong> dodatkowy globalny sekret przechowywany <strong>poza bazą danych</strong> (np. w HSM/KMS) — chroni hashe nawet po wycieku całej tabeli SQL.</li>
        <li><strong>Dlaczego Argon2id wygrywa z bcrypt?</strong> Jest <em>memory-hard</em> — wymaga dużej ilości pamięci RAM przy każdym zgadywaniu, co drastycznie spowalnia ataki na kartach graficznych (GPU) i układach ASIC.</li>
      </ul>
      <h2>2. Klasyczne błędy implementacji &amp; ciekawostki</h2>
      <ul class="clean">
        <li><strong>Nonce/IV reuse w AES-GCM:</strong> katastrofalny błąd — pozwala atakującemu odzyskać tekst jawny operacją XOR oraz podrobić tag uwierzytelniania (GHASH key recovery).</li>
        <li><strong>Słynna ciekawostka (ECB Penguin):</strong> obrazek pingwina Linuksa zaszyfrowany w trybie <code>AES-ECB</code> nadal wyraźnie pokazuje kształt pingwina, ponieważ identyczne bloki 16-bajtowe dają identyczny szyfrogram!</li>
        <li><strong>Padding Oracle Attack (AES-CBC):</strong> gdy serwer zdradza różnym komunikatem błędu, czy dopełnienie (<em>padding</em>) było poprawne, atakujący może odszyfrować wiadomość bajt po bajcie bez znajomości klucza.</li>
        <li><strong>Timing Attacks:</strong> porównywanie hashy/tokenów zwykłym <code>==</code> przerywa się przy pierwszym różnym znaku. Należy zawsze używać funkcji <em>constant-time</em> (np. <code>hmac.compare_digest()</code>).</li>
      </ul>
    `
  },
  cyber_3: {
    navLabel: "4.3 PKI, X.509 i ataki na TLS",
    eyebrow: "Część 4 • Blok A • Moduł 4.3",
    title: "PKI, certyfikaty X.509, OCSP Stapling, CT i ataki na TLS",
    nextView: "cyber_4",
    nextLabel: "Dalej: 4.4 Kerberos, OAuth 2.0, OIDC i Passkeys →",
    html: `
      <h2>1. Infrastruktura klucza publicznego (PKI) i certyfikaty X.509</h2>
      <ul class="clean">
        <li><strong>Łańcuch zaufania X.509:</strong> <em>Root CA</em> (przechowywany w magazynie systemu/przeglądarki, zwykle offline) → <em>Intermediate CA</em> (podpisuje certyfikaty końcowe) → <em>End-Entity / Leaf Certificate</em> (dla domeny).</li>
        <li><strong>SAN (Subject Alternative Name):</strong> dziś przeglądarki sprawdzają wyłącznie pole <code>SAN</code>, a nie przestarzałe <code>CN</code> (Common Name).</li>
        <li><strong>CRL vs OCSP vs OCSP Stapling:</strong> CRL to długa lista unieważnionych certyfikatów. OCSP odpytuje CA w czasie rzeczywistym (wolne i zdradza CA, jakie strony odwiedzasz!). <strong>OCSP Stapling</strong> rozwiązuje oba problemy — sam serwer dołącza podpisany dowód ważności certyfikatu.</li>
        <li><strong>Certificate Transparency (CT):</strong> publiczne, kryptograficznie weryfikowalne logi wszystkich wystawionych certyfikatów (RFC 6962). Pozwala wykryć fałszywe certyfikaty i jest kopalnią wiedzy w <strong>OSINT-cie</strong> (np. <code>crt.sh</code>).</li>
      </ul>
      <h2>2. TLS 1.3 vs starsze wersje &amp; historyczne ataki</h2>
      <ul class="clean">
        <li><strong>TLS 1.3 (RFC 8446):</strong> szybszy handshake (<strong>1-RTT</strong> zamiast 2-RTT), usunięto przestarzałe szyfry (RC4, SHA-1, statyczne RSA) i wymuszono <strong>PFS (Perfect Forward Secrecy)</strong> przez ECDHE — wyciek klucza prywatnego serwera w przyszłości <strong>nie pozwala odszyfrować</strong> historycznie przechwyconego ruchu.</li>
        <li><strong>Downgrade attack &amp; HSTS:</strong> wymuszenie starszego TLS/HTTP — obrona: nagłówek <code>Strict-Transport-Security: max-age=31536000; includeSubDomains; preload</code>.</li>
        <li><strong>Słynne luki:</strong> <em>POODLE</em> (SSLv3), <em>BEAST</em> (TLS 1.0 CBC), <em>Heartbleed</em> (błąd w OpenSSL z 2014 r. pozwalający czytać losowe 64 KB pamięci RAM serwera — w tym klucze prywatne i hasła użytkowników!).</li>
        <li><strong>Ciekawostka (CAA record):</strong> wpis DNS <code>CAA</code> pozwala właścicielowi domeny wskazać, które CA (np. tylko Let’s Encrypt) mają prawo wystawiać dla niej certyfikaty.</li>
      </ul>
    `
  },
  cyber_4: {
    navLabel: "4.4 Kerberos, OAuth, OIDC, Passkeys",
    eyebrow: "Część 4 • Blok A • Moduł 4.4",
    title: "Uwierzytelnianie i autoryzacja: Kerberos, OAuth 2.0, OIDC, SAML i Passkeys",
    nextView: "cyber_5",
    nextLabel: "Dalej: 4.5 Linux Hardening i Windows Internals →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Protokół</th><th>Przeznaczenie</th><th>Mechanizm działania i pułapki</th></tr></thead>
          <tbody>
            <tr><td><strong>Kerberos</strong></td><td>Active Directory (LAN)</td><td>Oparty na biletach (<em>AS-REQ → TGT</em> → <em>TGS-REQ → ST</em>) i centrum <em>KDC</em>. Wymaga synchronizacji czasu (max <strong>5 min</strong> — ochrona przed replay). Nigdy nie wysyła hasła po sieci.</td></tr>
            <tr><td><strong>OAuth 2.0</strong></td><td><strong>Autoryzacja</strong> (API)</td><td>Delegowanie dostępu bez oddawania hasła (<em>Access Token</em> + <em>Refresh Token</em>). Dla aplikacji mobilnych i SPA obowiązkowy jest flow <strong>Authorization Code + PKCE</strong> (zastępuje niebezpieczny Implicit Flow).</td></tr>
            <tr><td><strong>OIDC (OpenID Connect)</strong></td><td><strong>Uwierzytelnianie</strong> (SSO)</td><td>Warstwa tożsamości na bazie OAuth 2.0 — wydaje podpisany <code>ID Token (JWT)</code> z danymi użytkownika.</td></tr>
            <tr><td><strong>SAML 2.0</strong></td><td>Korporacyjne SSO</td><td>Standard oparty na XML (<em>Assertion</em>) — powszechny w bankach/korporacjach. Podatny na <em>XML Signature Wrapping</em> przy błędnej walidacji.</td></tr>
            <tr><td><strong>Passkeys (FIDO2 / WebAuthn)</strong></td><td>Logowanie bezhasłowe</td><td>Kryptografia asymetryczna (klucz prywatny w TPM/Secure Enclave). <strong>Odporne na phishing</strong>, bo przeglądarka kryptograficznie wiąże klucz z dokładną domeną (<em>origin</em>).</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Bezpieczeństwo sesji i tokenów (praktyka)</h2>
      <ul class="clean">
        <li><strong>Flagi ciasteczek sesyjnych:</strong> <code>HttpOnly</code> (blokada odczytu przez JS/XSS), <code>Secure</code> (tylko HTTPS), <code>SameSite=Lax</code> lub <code>Strict</code> (ochrona przed CSRF).</li>
        <li><strong>MFA Fatigue (Push Bombing):</strong> atak, w którym atakujący spamuje powiadomieniami push 2FA, licząc, że zmęczony użytkownik kliknie „Zatwierdź”. Obrona: <strong>Number Matching</strong> (wpisanie liczby z ekranu logowania).</li>
        <li><strong>Session Fixation:</strong> po udanym zalogowaniu aplikacja musi zawsze wygenerować <strong>nowy identyfikator sesji</strong>!</li>
      </ul>
    `
  },
  cyber_5: {
    navLabel: "4.5 Linux Hardening & Windows Internals",
    eyebrow: "Część 4 • Blok A • Moduł 4.5",
    title: "Bezpieczeństwo systemów operacyjnych: Linux Hardening i Windows Internals",
    nextView: "quiz_cyber",
    nextLabel: "Dalej: Test Cyberbezpieczeństwa (10) →",
    html: `
      <h2>1. Linux Hardening i mechanizmy jądra</h2>
      <ul class="clean">
        <li><strong>SUID / SGID:</strong> bit uprawnień (<code>4755</code>) pozwalający uruchomić plik z uprawnieniami właściciela (np. <code>/usr/bin/passwd</code>). Błędnie ustawiony SUID na <code>find</code>, <code>vim</code>, <code>awk</code> lub <code>python3</code> daje natychmiastowy <strong>root</strong> (szukanie: <code>find / -perm -4000 2&gt;/dev/null</code>, baza: <em>GTFOBins</em>).</li>
        <li><strong>Linux Capabilities:</strong> dzielą wszechmocne uprawnienia roota na małe części (np. <code>CAP_NET_BIND_SERVICE</code> dla portów &lt;1024, niebezpieczny <code>CAP_SETUID</code> pozwala przejąć roota z poziomu skryptu).</li>
        <li><strong>MAC (Mandatory Access Control):</strong> <strong>SELinux</strong> (RHEL/Fedora) oraz <strong>AppArmor</strong> (Ubuntu/Debian) — ograniczają nawet skompromitowanego roota do ścisłego profilu procesu.</li>
        <li><strong>Izolacja procesów:</strong> <code>namespaces</code> (widoczność PID/sieci/FS) i <code>cgroups</code> (limity zasobów) — fundament działania kontenerów Docker.</li>
        <li><strong>Hardening SSH:</strong> <code>PermitRootLogin no</code>, <code>PasswordAuthentication no</code> (tylko klucze <strong>Ed25519</strong>), <code>fail2ban</code>, logowanie audytowe <code>auditd</code> oraz regularne <code>unattended-upgrades</code>.</li>
      </ul>
      <h2>2. Windows Security Internals</h2>
      <ul class="clean">
        <li><strong>SID &amp; Access Token:</strong> każdy użytkownik ma unikalny identyfikator <em>SID</em> (np. <code>-500</code> = wbudowany Administrator). Po zalogowaniu otrzymuje token z listą grup i przywilejów (np. <code>SeImpersonatePrivilege</code> lub <code>SeDebugPrivilege</code> — cel eskalacji uprawnień typu <em>PrintSpoofer / GodPotato</em>!).</li>
        <li><strong>LSASS, SAM &amp; DPAPI:</strong> proces <code>lsass.exe</code> przechowuje w pamięci poświadczenia (hashe NTLM / bilety Kerberos) — dlatego jest głównym celem Mimikatz (obrona: <strong>Credential Guard / VBS</strong> oraz <code>RunAsPPL</code>). <strong>DPAPI</strong> chroni sekrety użytkownika (m.in. hasła z przeglądarek!).</li>
        <li><strong>UAC (User Account Control) i Integrity Levels:</strong> procesy działają na poziomach <em>Low, Medium, High, System</em>. Pamiętaj: Microsoft oficjalnie uznaje, że <strong>UAC nie jest granicą bezpieczeństwa</strong> (<em>security boundary</em>) — istnieje wiele znanych technik <em>UAC Bypass</em> (np. <code>fodhelper.exe</code>).</li>
      </ul>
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

// Dopisanie wszystkich 42 haseł do Encyklopedii Pojęć (jednym poprawnym push)
window.SAFEHUB_DATA.encyklopedia.push(
  // Ogólne
  { t: "Phishing / Smishing / Vishing", c: "CYBER", d: "Ataki socjotechniczne wyłudzające dane lub pieniądze przez e-mail (phishing), SMS (smishing) albo rozmowę telefoniczną (vishing)." },
  { t: "Quishing", c: "CYBER", d: "Odmiana phishingu wykorzystująca fałszywe kody QR (np. naklejone na parkomacie lub wklejone do wiadomości)." },
  { t: "BEC (CEO Fraud)", c: "CYBER", d: "Business Email Compromise — podszywanie się pod przełożonego w celu wymuszenia pilnego przelewu lub wycieku danych." },
  { t: "MFA / 2FA", c: "CYBER", d: "Uwierzytelnianie wieloskładnikowe łączące hasło z dodatkowym potwierdzeniem (aplikacja, klucz sprzętowy FIDO2)." },
  { t: "Ransomware", c: "CYBER", d: "Złośliwe oprogramowanie szyfrujące dane organizacji i wymuszające okup (naruszenie dostępności danych)." },
  { t: "Backup 3-2-1", c: "CYBER", d: "Standard kopii zapasowych: 3 kopie danych, na 2 różnych nośnikach, w tym minimum 1 kopia poza lokalizacją (offsite/offline)." },
  { t: "VPN (Virtual Private Network)", c: "CYBER", d: "Szyfrowany tunel sieciowy chroniący transmisję danych podczas pracy zdalnej i korzystania z sieci publicznych." },
  { t: "CERT Polska", c: "CYBER", d: "Krajowy zespół reagowania na incydenty komputerowe przyjmujący zgłoszenia m.in. przez incydent.cert.pl." },

  // Podstawy i architektura (4.1)
  { t: "Zero Trust (ZTA)", c: "CYBER", d: "Model bezpieczeństwa 'Never trust, always verify' (NIST SP 800-207). Brak domyślnego zaufania wynikającego z sieci LAN/VPN; każde żądanie weryfikuje Policy Engine, PA i PEP." },
  { t: "Defense in Depth", c: "CYBER", d: "Obrona w głąb — wiele niezależnych warstw zabezpieczeń (fizyczna, sieciowa, host, aplikacja, dane, człowiek), tak aby awaria jednej nie dała pełnego dostępu." },
  { t: "Assume Breach", c: "CYBER", d: "Założenie projektowe, że atakujący już jest lub wkrótce będzie wewnątrz sieci — wymusza mikrosegmentację, monitoring i szybkie wykrywanie." },
  { t: "STRIDE", c: "CYBER", d: "Metodyka modelowania zagrożeń Microsoftu: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege." },
  { t: "DREAD", c: "CYBER", d: "Starszy model oceny ryzyka (Damage, Reproducibility, Exploitability, Affected users, Discoverability) w skali 1–10; dziś często zastępowany przez CVSS." },
  { t: "AAA", c: "CYBER", d: "Trzy filary kontroli dostępu: Authentication (uwierzytelnianie), Authorization (autoryzacja) i Accounting (rozliczalność / logi audytowe)." },
  { t: "Backup 3-2-1-1-0", c: "CYBER", d: "Rozszerzony standard kopii zapasowych: 3 kopie, 2 nośniki, 1 offsite, 1 kopia niezmienna/offline (immutable/air-gapped) i 0 błędów przy testach odtwarzania." },
  { t: "Parkerian Hexad", c: "CYBER", d: "Rozszerzenie triady CIA o 3 cechy: Possession/Control (utrata nośnika), Authenticity (autentyczność źródła) i Utility (użyteczność danych)." },

  // Kryptografia (4.2)
  { t: "AEAD", c: "CYBER", d: "Authenticated Encryption with Associated Data (np. AES-256-GCM, ChaCha20-Poly1305) — szyfrowanie gwarantujące jednocześnie poufność i integralność." },
  { t: "Argon2id", c: "CYBER", d: "Zalecany algorytm hashowania haseł (memory-hard, zwycięzca PHC). Wymaga dużej ilości RAM, co utrudnia łamanie haseł na GPU i ASIC." },
  { t: "Salt i Pepper", c: "CYBER", d: "Salt (sól) to unikalny losowy ciąg przy każdym hashu w bazie (blokuje rainbow tables). Pepper (pieprz) to globalny sekret trzymany poza bazą (np. w HSM/KMS)." },
  { t: "ECB Penguin", c: "CYBER", d: "Klasyczny przykład błędu kryptograficznego: tryb AES-ECB szyfruje identyczne bloki tak samo, przez co na zaszyfrowanym obrazie wciąż widać kontury." },
  { t: "Padding Oracle Attack", c: "CYBER", d: "Atak na AES-CBC wykorzystujący różnice w komunikatach błędów dopełnienia (paddingu), pozwalający odszyfrować dane bajt po bajcie bez klucza." },
  { t: "Timing Attack", c: "CYBER", d: "Atak kanałem bocznym mierzący czas porównywania sekretów (np. zwykłe '=='). Obrona: porównywanie w stałym czasie (constant-time)." },
  { t: "Nonce / IV Reuse", c: "CYBER", d: "Ponowne użycie tego samego wektora inicjującego (nonce) w AES-GCM lub ChaCha20 — pozwala odzyskać tekst jawny operacją XOR i podrobić tag." },

  // PKI i TLS (4.3)
  { t: "PKI (Public Key Infrastructure)", c: "CYBER", d: "Infrastruktura klucza publicznego obejmująca urzędy certyfikacji (CA), certyfikaty X.509 i mechanizmy ich unieważniania." },
  { t: "SAN (Subject Alternative Name)", c: "CYBER", d: "Pole w certyfikacie X.509 wskazujące dopuszczalne domeny i adresy IP — dziś przeglądarki sprawdzają SAN zamiast przestarzałego CN." },
  { t: "OCSP Stapling", c: "CYBER", d: "Mechanizm, w którym serwer sam dołącza podpisany przez CA dowód ważności swojego certyfikatu — przyspiesza TLS i chroni prywatność użytkownika." },
  { t: "Certificate Transparency (CT)", c: "CYBER", d: "Publiczne logi wszystkich wystawionych certyfikatów SSL/TLS (RFC 6962). Pozwalają wykryć fałszywe certyfikaty i są cennym źródłem OSINT (np. crt.sh)." },
  { t: "PFS (Perfect Forward Secrecy)", c: "CYBER", d: "Właściwość TLS (np. ECDHE w TLS 1.3) gwarantująca, że wyciek klucza prywatnego serwera w przyszłości nie pozwoli odszyfrować historycznego ruchu." },
  { t: "HSTS", c: "CYBER", d: "Nagłówek HTTP (Strict-Transport-Security) wymuszający na przeglądarce łączenie się wyłącznie przez HTTPS i blokujący ataki downgrade." },
  { t: "CAA (DNS Record)", c: "CYBER", d: "Wpis DNS pozwalający właścicielowi domeny określić, które urzędy certyfikacji (CA) mają prawo wystawiać dla niej certyfikaty SSL/TLS." },
  { t: "Heartbleed", c: "CYBER", d: "Krytyczna luka w OpenSSL (2014) pozwalająca odczytywać losowe 64 KB pamięci RAM serwera, w tym klucze prywatne i hasła użytkowników." },

  // Uwierzytelnianie i autoryzacja (4.4)
  { t: "Kerberos", c: "CYBER", d: "Protokół uwierzytelniania w Active Directory oparty na biletach (TGT, ST) i centrum KDC. Wymaga synchronizacji czasu (max 5 min)." },
  { t: "OAuth 2.0 i PKCE", c: "CYBER", d: "Protokół autoryzacji (delegowania dostępu do API). Dla aplikacji mobilnych i SPA obowiązkowy jest flow Authorization Code + PKCE." },
  { t: "OIDC (OpenID Connect)", c: "CYBER", d: "Warstwa uwierzytelniania (SSO) zbudowana na OAuth 2.0, wydająca podpisany ID Token w formacie JWT." },
  { t: "SAML 2.0", c: "CYBER", d: "Korporacyjny standard SSO oparty na komunikatach XML (Assertion), podatny na XML Signature Wrapping przy błędnej walidacji." },
  { t: "Passkeys (FIDO2 / WebAuthn)", c: "CYBER", d: "Logowanie bezhasłowe oparte na kryptografii asymetrycznej — odporne na phishing dzięki związaniu klucza z dokładną domeną (origin)." },
  { t: "MFA Fatigue (Push Bombing)", c: "CYBER", d: "Atak polegający na zasypywaniu ofiary powiadomieniami push 2FA. Obrona: Number Matching (wpisanie liczby z ekranu logowania)." },
  { t: "Session Fixation", c: "CYBER", d: "Błąd bezpieczeństwa polegający na niezmienianiu identyfikatora sesji po zalogowaniu — pozwala przejąć sesję ofiary." },

  // Systemy operacyjne (4.5)
  { t: "SUID / SGID", c: "CYBER", d: "Bity uprawnień w Linuxie pozwalające uruchomić plik z uprawnieniami właściciela (np. roota). Błędnie ustawiony SUID prowadzi do eskalacji uprawnień (GTFOBins)." },
  { t: "Linux Capabilities", c: "CYBER", d: "Mechanizm jądra Linuxa dzielący uprawnienia roota na mniejsze części (np. CAP_NET_BIND_SERVICE, niebezpieczny CAP_SETUID)." },
  { t: "SELinux / AppArmor", c: "CYBER", d: "Systemy obowiązkowej kontroli dostępu (MAC) w Linuxie, które ograniczają nawet skompromitowany proces roota do ścisłego profilu." },
  { t: "LSASS i DPAPI", c: "CYBER", d: "Kluczowe mechanizmy Windows: lsass.exe przechowuje poświadczenia w pamięci (cel Mimikatz; obrona: Credential Guard), a DPAPI chroni sekrety użytkownika." }
);
