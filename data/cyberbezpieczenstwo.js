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
      <p class="muted">Nowoczesne cyberbezpieczeństwo nie polega na budowaniu jednego „grubego muru” (perimeter security), lecz na wielowarstwowej architekturze zakładającej, że naruszenie może nastąpić z zewnątrz <strong>i z wewnątrz sieci</strong>.</p>
      <h2>1. Triada CIA + rozszerzenie AAA</h2>
      <ul class="clean">
        <li><strong>Confidentiality (Poufność):</strong> dostęp do danych tylko dla uprawnionych (szyfrowanie, kontrola dostępu).</li>
        <li><strong>Integrity (Integralność):</strong> gwarancja niezmienności danych (hashe SHA-256/3, HMAC, podpisy cyfrowe).</li>
        <li><strong>Availability (Dostępność):</strong> ciągłość działania systemów (redundancja, DDoS protection, backup 3-2-1).</li>
        <li><strong>AAA:</strong> <em>Authentication</em> (kim jesteś?), <em>Authorization</em> (co wolno Ci robić?), <em>Accounting</em> (audit log — co, kiedy i skąd zrobiłeś?).</li>
      </ul>
      <h2>2. Zero Trust Architecture &amp; Defense in Depth</h2>
      <div class="grid-2">
        <div class="info-box">
          <strong>Zero Trust (NIST SP 800-207)</strong>
          <p class="muted">Zasada <em>„Never trust, always verify”</em>. Brak domyślnego zaufania wynikającego z lokalizacji w sieci LAN/VPN. Każde żądanie jest uwierzytelniane, autoryzowane i szyfrowane (mikrosegmentacja + least privilege).</p>
        </div>
        <div class="info-box teal">
          <strong>Defense in Depth (Obrona w głąb)</strong>
          <p class="muted">Niezależne warstwy ochrony: fizyczna → sieciowa (Firewall/IDS) → host (EDR/hardening) → aplikacja (WAF/walidacja) → dane (szyfrowanie) → człowiek (szkolenia).</p>
        </div>
      </div>
      <h2>3. Modelowanie zagrożeń: STRIDE &amp; DREAD</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Litera</th><th>Zagrożenie (STRIDE)</th><th>Narusza właściwość</th><th>Przykład zabezpieczenia</th></tr></thead>
          <tbody>
            <tr><td><strong>S</strong></td><td>Spoofing (podszywanie)</td><td>Authentication</td><td>MFA, certyfikaty mTLS</td></tr>
            <tr><td><strong>T</strong></td><td>Tampering (modyfikacja)</td><td>Integrity</td><td>HMAC, podpisy cyfrowe, walidacja</td></tr>
            <tr><td><strong>R</strong></td><td>Repudiation (wyparcie)</td><td>Non-repudiation</td><td>Niemodyfikowalne logi audytowe (WORM)</td></tr>
            <tr><td><strong>I</strong></td><td>Information Disclosure</td><td>Confidentiality</td><td>Szyfrowanie w spoczynku i w tranzycie</td></tr>
            <tr><td><strong>D</strong></td><td>Denial of Service</td><td>Availability</td><td>Rate limiting, CDN, Anycast</td></tr>
            <tr><td><strong>E</strong></td><td>Elevation of Privilege</td><td>Authorization</td><td>RBAC/ABAC, Least Privilege</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box warn"><strong>Ciekawostka (DREAD):</strong> Metoda punktowej oceny ryzyka (1–10): <em>Damage, Reproducibility, Exploitability, Affected users, Discoverability</em>. W dużych organizacjach często zastępowana przez CVSS lub macierze ryzyka z powodu subiektywności ocen.</div>
    `
  },
  cyber_2: {
    navLabel: "4.2 Kryptografia w praktyce",
    eyebrow: "Część 4 • Blok A • Moduł 4.2",
    title: "Kryptografia: AES-GCM, ChaCha20, RSA/ECC, Argon2id i klasyczne błędy",
    nextView: "cyber_3",
    nextLabel: "Dalej: 4.3 PKI, TLS i Certificate Transparency →",
    html: `
      <p class="muted">Złota zasada inżynierii kryptograficznej: <strong>„Don’t roll your own crypto”</strong> — nigdy nie pisz własnych algorytmów szyfrowania. Używaj sprawdzonych standardów i trybów uwierzytelnianych (AEAD).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kategoria</th><th>Zalecane standardy</th><th>Przestarzałe / Unikać</th></tr></thead>
          <tbody>
            <tr><td><strong>Symetryczne (AEAD)</strong></td><td><code>AES-256-GCM</code>, <code>ChaCha20-Poly1305</code></td><td>DES, 3DES, RC4, <strong>AES-ECB</strong> (wycieka wzorzec danych!)</td></tr>
            <tr><td><strong>Asymetryczne</strong></td><td><code>ECC (Ed25519 / X25519)</code>, <code>RSA-3072/4096</code></td><td>RSA-1024, DSA, SHA-1 w podpisach</td></tr>
            <tr><td><strong>Funkcje skrótu (Hash)</strong></td><td><code>SHA-256</code>, <code>SHA-3</code>, <code>BLAKE3</code></td><td>MD5, SHA-1 (podatne na kolizje!)</td></tr>
            <tr><td><strong>Hashowanie haseł (KDF)</strong></td><td><code>Argon2id</code> (zalecany), <code>scrypt</code>, <code>bcrypt</code></td><td>Zwykły SHA-256 bez spowalniania (GPU łamią miliardy/s!)</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Salt vs Pepper &amp; klasyczne błędy implementacji</h2>
      <ul class="clean">
        <li><strong>Salt (sól):</strong> unikalny, losowy ciąg dla każdego użytkownika, zapisywany jawnie obok hasha — unieszkodliwia tablice tęczowe (<em>rainbow tables</em>).</li>
        <li><strong>Pepper (pieprz):</strong> dodatkowy globalny sekret przechowywany <strong>poza bazą danych</strong> (np. w HSM/KMS/zmiennych środowiskowych) — chroni nawet po wycieku całej tabeli SQL.</li>
        <li><strong>Ponowne użycie Nonce/IV w AES-GCM:</strong> katastrofalny błąd — pozwala atakującemu odzyskać tekst jawny (XOR) i podrobić tag uwierzytelniania.</li>
        <li><strong>Słynna ciekawostka (ECB Penguin):</strong> obrazek pingwina Linuksa zaszyfrowany w trybie <code>AES-ECB</code> nadal wyraźnie pokazuje kształt pingwina, ponieważ identyczne bloki pikseli dają identyczny szyfrogram!</li>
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
      <h2>1. Infrastruktura klucza publicznego (PKI)</h2>
      <ul class="clean">
        <li><strong>Łańcuch zaufania X.509:</strong> <em>Root CA</em> (wbudowany w OS/przeglądarkę) → <em>Intermediate CA</em> → <em>End-Entity / Leaf Certificate</em> (dla domeny).</li>
        <li><strong>CRL vs OCSP Stapling:</strong> CRL to długa lista unieważnionych certyfikatów. OCSP Stapling sprawia, że sam serwer dołącza podpisany dowód ważności certyfikatu (szybciej i lepiej dla prywatności użytkownika).</li>
        <li><strong>Certificate Transparency (CT):</strong> publiczne, niezmienne logi wszystkich wystawionych certyfikatów. Świetne narzędzie także w <strong>OSINT-cie</strong> (np. <code>crt.sh</code>) do wykrywania subdomen!</li>
      </ul>
      <h2>2. Ataki na protokół TLS i zabezpieczenia</h2>
      <ul class="clean">
        <li><strong>Downgrade attack:</strong> wymuszenie starszej, słabszej wersji TLS (1.0/1.1) — obrona: <strong>TLS 1.3</strong> oraz nagłówek <strong>HSTS</strong>.</li>
        <li><strong>Historyczne ataki:</strong> <em>POODLE</em> (SSLv3), <em>BEAST</em> (TLS 1.0 CBC), <em>Heartbleed</em> (błąd odczytu pamięci w OpenSSL z 2014 r. pozwalający czytać prywatne klucze z RAM-u!).</li>
        <li><strong>PFS (Perfect Forward Secrecy):</strong> dzięki efemerycznej wymianie kluczy (ECDHE) w TLS 1.3 wyciek klucza prywatnego serwera w przyszłości <strong>nie pozwala odszyfrować</strong> wcześniej przechwyconego ruchu.</li>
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
          <thead><tr><th>Protokół</th><th>Przeznaczenie</th><th>Jak działa w skrócie</th></tr></thead>
          <tbody>
            <tr><td><strong>Kerberos</strong></td><td>Active Directory (LAN)</td><td>Oparty na biletach (<em>TGT</em> → <em>TGS</em>) i zaufanym centrum <em>KDC</em>. Wymaga synchronizacji czasu (max 5 min różnicy — ochrona przed replay).</td></tr>
            <tr><td><strong>OAuth 2.0</strong></td><td><strong>Autoryzacja</strong> (API)</td><td>Delegowanie dostępu bez oddawania hasła (np. aplikacja pobiera listę repozytoriów z GitHuba za pomocą <em>Access Token</em>). Zawsze używaj <strong>PKCE</strong>!</td></tr>
            <tr><td><strong>OIDC (OpenID Connect)</strong></td><td><strong>Uwierzytelnianie</strong> (SSO)</td><td>Warstwa tożsamości na bazie OAuth 2.0 — wydaje podpisany <code>ID Token (JWT)</code>.</td></tr>
            <tr><td><strong>SAML 2.0</strong></td><td>Korporacyjne SSO</td><td>Starszy standard oparty na XML (Assertion) — wciąż powszechny w bankach i dużych korporacjach.</td></tr>
            <tr><td><strong>Passkeys (FIDO2 / WebAuthn)</strong></td><td>Logowanie bezhasłowe</td><td>Kryptografia asymetryczna (klucz prywatny w module TPM/Secure Enclave). <strong>Odporne na phishing</strong>, bo przeglądarka wiąże klucz z dokładną domeną.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box warn"><strong>Częsty błąd sesji:</strong> Brak flag <code>HttpOnly</code> (ochrona przed kradzieżą ciasteczka przez XSS), <code>Secure</code> (tylko HTTPS) i <code>SameSite=Lax/Strict</code> (ochrona przed CSRF).</div>
    `
  },
  cyber_5: {
    navLabel: "4.5 Linux Hardening & Windows Internals",
    eyebrow: "Część 4 • Blok A • Moduł 4.5",
    title: "Bezpieczeństwo systemów operacyjnych: Linux Hardening i Windows Internals",
    nextView: "quiz_cyber",
    nextLabel: "Dalej: Test Cyberbezpieczeństwa (10) →",
    html: `
      <h2>1. Linux Hardening</h2>
      <ul class="clean">
        <li><strong>SUID / SGID:</strong> bit uprawnień pozwalający uruchomić plik z uprawnieniami właściciela (np. <code>/usr/bin/passwd</code>). Błędnie ustawiony bit SUID na <code>find</code>, <code>vim</code> czy <code>python</code> to natychmiastowa eskalacja do <strong>root</strong> (zob. <em>GTFOBins</em>).</li>
        <li><strong>Linux Capabilities:</strong> dzielą wszechmocne uprawnienia roota na małe części (np. <code>CAP_NET_BIND_SERVICE</code> pozwala bindować porty &lt;1024 bez roota).</li>
        <li><strong>MAC (Mandatory Access Control):</strong> <strong>SELinux</strong> (RHEL/Fedora) oraz <strong>AppArmor</strong> (Ubuntu/Debian) — ograniczają nawet skompromitowanego roota do zdefiniowanego profilu procesu.</li>
        <li><strong>Podstawowy hardening SSH:</strong> wyłączenie logowania root (<code>PermitRootLogin no</code>), tylko klucze Ed25519 (<code>PasswordAuthentication no</code>), narzędzia <code>fail2ban</code> i <code>auditd</code>.</li>
      </ul>
      <h2>2. Windows Security Internals</h2>
      <ul class="clean">
        <li><strong>SID &amp; Access Token:</strong> każdy użytkownik ma unikalny identyfikator <em>SID</em>; po zalogowaniu otrzymuje token z listą grup i przywilejów (np. <code>SeImpersonatePrivilege</code> — częsty cel ataków <em>Potato</em>!).</li>
        <li><strong>LSASS &amp; SAM:</strong> proces <code>lsass.exe</code> przechowuje w pamięci poświadczenia (hashe NTLM / bilety Kerberos) — dlatego jest głównym celem narzędzi typu Mimikatz (obrona: <em>Credential Guard</em> / VBS).</li>
        <li><strong>UAC (User Account Control) i Integrity Levels:</strong> procesy działają z różnym poziomem integralności (Low, Medium, High, System). Pamiętaj: UAC nie jest twardą granicą bezpieczeństwa (<em>security boundary</em>)!</li>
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
