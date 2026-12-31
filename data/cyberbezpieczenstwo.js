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
    nextView: "cyber_6",
    nextLabel: "Dalej: 4.6 Sieci oczami atakującego (OSI, DNS, BGP) →",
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
  },
  cyber_6: {
    navLabel: "4.6 Sieci, ARP, DNS i BGP",
    eyebrow: "Część 4 • Blok B • Moduł 4.6",
    title: "Model OSI / TCP-IP oczami atakującego: ARP, VLAN, DNS i BGP",
    nextView: "cyber_7",
    nextLabel: "Dalej: 4.7 Firewalle, WAF, IDS/IPS i Honeypoty →",
    html: `
      <p class="muted">Znajomość protokołów sieciowych na poziomie pakietów (L2–L7) to podstawa zarówno dla pentestera, jak i analityka SOC. Większość klasycznych protokołów projektowano bez uwierzytelniania.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Warstwa</th><th>Atak</th><th>Mechanizm działania i obrona</th></tr></thead>
          <tbody>
            <tr><td><strong>L2 (Data Link)</strong></td><td><strong>ARP Spoofing / Poisoning</strong></td><td>Atakujący rozsyła fałszywe odpowiedzi ARP, wiążąc swoje MAC z IP bramy (<em>Man-in-the-Middle</em>). Obrona: <strong>DAI (Dynamic ARP Inspection)</strong> oraz statyczne wpisy ARP.</td></tr>
            <tr><td><strong>L2 (Switch)</strong></td><td><strong>VLAN Hopping</strong></td><td>Przeskakiwanie między izolowanymi sieciami VLAN (<em>Switch Spoofing</em> lub <em>Double Tagging</em> 802.1Q). Obrona: wyłączenie DTP, nieużywane porty w osobnym VLAN, zmiana natywnego VLAN.</td></tr>
            <tr><td><strong>L3/L4 (IP/TCP)</strong></td><td><strong>IP Spoofing &amp; SYN Flood</strong></td><td>Podszywanie źródłowego IP lub zalewanie serwera pakietami SYN bez domykania 3-way handshake. Obrona: filtrowanie <em>BCP 38 / uRPF</em>, <strong>SYN Cookies</strong>.</td></tr>
            <tr><td><strong>L7 (DNS)</strong></td><td><strong>DNS Cache Poisoning</strong></td><td>Zatrucie pamięci podręcznej resolvera fałszywym rekordem A/AAAA. Obrona: <strong>DNSSEC</strong> (podpisy kryptograficzne), losowy port źródłowy i <strong>DoH / DoT</strong> (szyfrowany DNS).</td></tr>
            <tr><td><strong>Internet (Routing)</strong></td><td><strong>BGP Hijacking</strong></td><td>Ogłoszenie nieuprawnionego prefiksu IP do globalnej tablicy routingu (wyciek lub przekierowanie ruchu całych państw/operatorów). Obrona: <strong>RPKI (ROA)</strong> i filtrowanie prefiksów.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box warn"><strong>Ciekawostka (YouTube &amp; Pakistan 2008):</strong> W 2008 roku pakistański operator telekomunikacyjny próbował zablokować YouTube wewnątrz kraju za pomocą fałszywej trasy BGP. Przez błąd ogłosił ją jednak globalnie — na ponad 2 godziny <strong>cały światowy ruch do YouTube</strong> trafiał do Pakistanu!</div>
      <h2>Rozszerzenie L2–L7: Detale protokołów, narzedzia i mitigacje</h2>
      <ul class="clean">
        <li><strong>IPv6 Neighbor Discovery (NDP) &amp; SLAAC:</strong> odpowiednik ARP w IPv6 — podatny na <em>Router Advertisement (RA) Flood / Spoofing</em> (MITM na poziomie bramy). Obrona: <strong>RA Guard</strong> i <strong>DHCPv6 Guard</strong> na switchach.</li>
        <li><strong>LLDP / CDP &amp; STP:</strong> protokoły odkrywania sąsiadów (ujawniają topologię i wersje IOS/firmware) oraz Spanning Tree (atak <em>TC Flood / Root Bridge takeover</em>). Obrona: <strong>BPDU Guard</strong> i <strong>Root Guard</strong>.</li>
        <li><strong>DNS Tunneling &amp; NXDOMAIN Flood:</strong> eksfiltracja danych przez zapytania TXT/NULL do kontrolowanej domeny (np. <code>dnscat2</code>, <code>iodine</code>). Wykrywanie: wysoka entropia subdomen, nietypowa długość zapytań, analiza w SIEM/Zeek.</li>
        <li><strong>DoH / DoT vs widoczność SOC:</strong> szyfrowany DNS utrudnia pasywne filtrowanie na firewallu, dlatego w sieciach korporacyjnych stosuje się <strong>DNS Canary Domains</strong> i blokadę nieautoryzowanych resolverów.</li>
        <li><strong>RPKI (Resource Public Key Infrastructure):</strong> kryptograficzne wiązanie prefiksu IP i ASN (obiekty <strong>ROA</strong>). Chroni przed częścią przypadków BGP hijacking, ale nie zastępuje w pełni <em>Route Leaks</em> i filtrowania IRR.</li>
      </ul>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Artefakt / Narzędzie</th><th>Rola w analizie sieci</th><th>Na co patrzy analityk</th></tr></thead>
          <tbody>
            <tr><td><code>tcpdump</code> / <code>Wireshark</code></td><td>Przechwyt i dekodowanie ramek/pakietów</td><td>Retransmisje TCP, resetowanie sesji, niestandardowe porty, nagłówki TLS</td></tr>
            <tr><td><code>Zeek</code></td><td>Logi przepływów i protokołów (<code>conn.log</code>, <code>dns.log</code>)</td><td>Beaconing C2 (regularne interwały), nietypowe User-Agent, transfery dużych plików</td></tr>
            <tr><td><code>arp -a</code> / <code>ip neigh</code></td><td>Podgląd tablicy sąsiedztwa L2/L3</td><td>Duplikaty MAC dla IP bramy, przejścia stanu <code>REACHABLE</code> → <code>STALE</code></td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  cyber_7: {
    navLabel: "4.7 Firewalle, WAF, IDS/IPS",
    eyebrow: "Część 4 • Blok B • Moduł 4.7",
    title: "Firewalle, WAF, IDS/IPS, DMZ, mikrosegmentacja i Honeypoty",
    nextView: "cyber_8",
    nextLabel: "Dalej: 4.8 Bezpieczeństwo poczty (SPF/DKIM/DMARC) →",
    html: `
      <h2>1. Rodzaje zapór sieciowych i systemów wykrywania</h2>
      <ul class="clean">
        <li><strong>Stateful Firewall vs NGFW:</strong> klasyczny firewall śledzi stan połączeń (L3/L4: IP, port, TCP state). <strong>NGFW (Next-Gen Firewall)</strong> dodatkowo rozpoznaje aplikacje (L7), integruje IPS i inspekcję SSL/TLS.</li>
        <li><strong>WAF (Web Application Firewall):</strong> chroni aplikacje HTTP/HTTPS przed atakami z <em>OWASP Top 10</em> (SQLi, XSS, SSRF, boty). Pamiętaj: WAF to <strong>ochrona kompensacyjna</strong>, a nie zamiennik bezpiecznego kodu!</li>
        <li><strong>IDS vs IPS:</strong> <em>IDS</em> (Intrusion Detection System, np. Snort, Suricata, Zeek) działa pasywnie (tylko wykrywa i alarmuje). <em>IPS</em> działa <em>inline</em> i automatycznie blokuje złośliwy ruch — ale błędna reguła (<em>False Positive</em>) może zablokować legalnych użytkowników.</li>
      </ul>
      <h2>2. Segmentacja sieci: DMZ, Mikrosegmentacja &amp; Honeypoty</h2>
      <div class="grid-2">
        <div class="info-box">
          <strong>DMZ (Strefa zdemilitaryzowana)</strong>
          <p class="muted">Izolowany segment sieci między Internetem a wewnętrznym LAN-em. Umieszcza się tam usługi publiczne (WWW, DNS, proxy, brama poczty), aby przejęcie serwera WWW nie dawało prostego dostępu do bazy firmowej.</p>
        </div>
        <div class="info-box teal">
          <strong>Honeypoty i Canary Tokens</strong>
          <p class="muted">Celowo wystawione pułapki (<em>low-interaction</em> emulują porty, np. Cowrie; <em>high-interaction</em> to prawdziwy system). Ponieważ żaden legalny użytkownik nie powinien ich dotykać, <strong>każde połączenie to niemal 100% pewne wykrycie intruza</strong>.</p>
        </div>
      </div>
      <h2>3. Techniki omijania zapór i zasady projektowania reguł</h2>
      <ul class="clean">
        <li><strong>Evasion na poziomie WAF/IDS:</strong> podwójne kodowanie URL, mieszanie wielkości liter, komentarze SQL (<code>/*!50000UNION*/</code>), <em>HTTP Parameter Pollution</em> oraz <em>Request Smuggling</em> (rozjazd <code>Content-Length</code> vs <code>Transfer-Encoding</code>).</li>
        <li><strong>Mikrosegmentacja i East-West traffic:</strong> w architekturze Zero Trust kluczowy jest ruch wewnątrz serwerowni (host-to-host firewall, eBPF/Cilium, mTLS), bo klasyczny firewall brzegowy nie widzi ruchu lateralnego.</li>
        <li><strong>Zasady higieny reguł:</strong> domyślny <code>DROP/DENY</code> na końcu, unikanie reguł <code>ANY/ANY</code>, jawne komentarze z numerem zgłoszenia/właścicielem, regularny przegląd <em>shadowed/unused rules</em>.</li>
      </ul>
    `
  },
  cyber_8: {
    navLabel: "4.8 Poczta: SPF, DKIM, DMARC",
    eyebrow: "Część 4 • Blok B • Moduł 4.8",
    title: "Bezpieczeństwo poczty: SPF, DKIM, DMARC, MTA-STS i analiza nagłówków",
    nextView: "cyber_9",
    nextLabel: "Dalej: 4.9 VPN i bezpieczeństwo Wi-Fi (WPA3) →",
    html: `
      <p class="muted">Protokół <strong>SMTP</strong> sam z siebie nie weryfikuje nadawcy (każdy może wpisać dowolny adres <code>From:</code>). Dlatego stosuje się trójcę zabezpieczeń opartych na rekordach <strong>DNS TXT</strong>:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Mechanizm</th><th>Jak działa</th><th>Przykład wpisu / polityki</th></tr></thead>
          <tbody>
            <tr><td><strong>SPF</strong></td><td>Lista adresów IP/serwerów uprawnionych do wysyłania poczty w imieniu domeny.</td><td><code>v=spf1 include:_spf.google.com -all</code> (<code>-all</code> to twarde odrzucenie, <code>~all</code> to softfail).</td></tr>
            <tr><td><strong>DKIM</strong></td><td>Kryptograficzny podpis (RSA/Ed25519) w nagłówku wiadomości, weryfikowany kluczem publicznym z DNS — gwarantuje <strong>integralność</strong> i autentyczność.</td><td><code>selector._domainkey.domena.pl</code></td></tr>
            <tr><td><strong>DMARC</strong></td><td>Łączy SPF + DKIM z zasadą <strong>Alignment</strong> (zgodność domeny w <code>From:</code>) i mówi odbiorcy, co zrobić z fałszywką + gdzie słać raporty.</td><td><code>p=none</code> (tylko monitoring), <code>p=quarantine</code> (spam), <code>p=reject</code> (całkowite odrzucenie).</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Dodatki i ręczna analiza nagłówków e-mail</h2>
      <ul class="clean">
        <li><strong>MTA-STS &amp; DANE:</strong> wymuszają szyfrowanie TLS między serwerami pocztowymi (ochrona przed downgrade/podsłuchem).</li>
        <li><strong>BIMI:</strong> wyświetla zweryfikowane logo firmy przy mailu (wymaga wdrożonego <code>DMARC p=reject</code>).</li>
        <li><strong>Jak czytać nagłówki (Headers)?</strong> Czytaj linie <code>Received:</code> <strong>od dołu do góry</strong> — dolny wpis to pierwszy serwer (często prawdziwe źródło). Sprawdź też <code>Return-Path:</code>, <code>Reply-To:</code> (czy różni się od <code>From:</code>?) oraz <code>Authentication-Results:</code>.</li>
        <li><strong>ARC (Authenticated Receivedleigh / Receiving Chain):</strong> zachowuje wyniki uwierzytelniania przy przekazywaniu maila przez listy dyskusyjne lub forwardery, gdzie SPF potrafi się złamać.</li>
        <li><strong>BEC vs Spoofing:</strong> w atakach <em>Lookalike / Cousin Domain</em> (np. <code>firma-support.com</code>) SPF, DKIM i DMARC mogą przejść poprawnie — dlatego kluczowe są filtry behawioralne, MFA odporne na phishing i procedury potwierdzania przelewów poza mailem.</li>
      </ul>
    `
  },
  cyber_9: {
    navLabel: "4.9 VPN i bezpieczeństwo Wi-Fi",
    eyebrow: "Część 4 • Blok B • Moduł 4.9",
    title: "VPN (WireGuard, IPsec, OpenVPN) i bezpieczeństwo Wi-Fi (WPA3, Evil Twin)",
    nextView: "cyber_10",
    nextLabel: "Dalej: 4.10 Active Directory i Kerberoasting →",
    html: `
      <h2>1. Protokoły VPN — porównanie</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Protokół</th><th>Kryptografia / Transport</th><th>Zastosowanie i cechy</th></tr></thead>
          <tbody>
            <tr><td><strong>WireGuard</strong></td><td>UDP, ChaCha20-Poly1305, Curve25519</td><td>Nowoczesny, ultraszybki, ok. 4 000 linii kodu (łatwy do audytu). Domyślny wybór w nowoczesnych sieciach.</td></tr>
            <tr><td><strong>IPsec (IKEv2)</strong></td><td>ESP/AH, AES-GCM</td><td>Standard korporacyjny do połączeń <em>site-to-site</em> oraz stabilny na telefonach (MOBIKE przy zmianie Wi-Fi/LTE).</td></tr>
            <tr><td><strong>OpenVPN</strong></td><td>UDP lub TCP/443 (TLS)</td><td>Bardzo elastyczny (łatwo omija restrykcyjne firewalle przez TCP 443), ale cięższy i wolniejszy od WireGuard.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. Bezpieczeństwo sieci bezprzewodowych (Wi-Fi)</h2>
      <ul class="clean">
        <li><strong>WEP → WPA → WPA2 → WPA3:</strong> WEP łamie się w sekundy. WPA2-PSK jest podatny na łamanie 4-way handshake offline oraz atak <strong>KRACK</strong> (ponowna instalacja klucza). <strong>WPA3</strong> wprowadza <strong>SAE (Dragonfly)</strong>, zapewniając odporność na słownikowe ataki offline i PFS.</li>
        <li><strong>WPA2/3-Enterprise (802.1X):</strong> każdy użytkownik ma własne poświadczenia lub certyfikat (serwer RADIUS) — standard w firmach i uczelniach (np. <em>eduroam</em>).</li>
        <li><strong>Evil Twin (Zły bliźniak) &amp; Deauth Attack:</strong> atakujący rozłącza klienta pakietami <em>deauthentication</em> (niezaszyfrowane bez PMF/802.11w!) i wystawia fałszywy punkt dostępowy o identycznej nazwie (SSID), aby przejąć ruch lub wyłudzić hasło przez <em>Captive Portal</em>.</li>
        <li><strong>Split Tunneling vs Full Tunnel VPN:</strong> <em>split tunneling</em> kieruje do VPN tylko ruch firmowy, co poprawia wydajność, ale zwiększa ryzyko <em>pivoting</em> (atak na host w sieci domowej/IoT → tunel → LAN).</li>
        <li><strong>NAC (Network Access Control):</strong> weryfikuje stan urządzenia (<em>posture</em>: szyfrowanie dysku, EDR, łaty) przed wpuszczeniem do VLAN-u.</li>
      </ul>
    `
  },
  cyber_10: {
    navLabel: "4.10 Active Directory & Kerberoasting",
    eyebrow: "Część 4 • Blok B • Moduł 4.10",
    title: "Active Directory: BloodHound, Kerberoasting, AS-REP Roasting, Pass-the-Hash i Golden Ticket",
    nextView: "quiz_cyber",
    nextLabel: "Dalej: Test Cyberbezpieczeństwa (10) →",
    html: `
      <p class="muted"><strong>Active Directory (AD)</strong> zarządza tożsamościami i komputerami w większości średnich i dużych firm. Atakujący niemal zawsze dążą do przejęcia konta <strong>Domain Admin (DA)</strong>.</p>
      <ul class="clean">
        <li><strong>BloodHound:</strong> narzędzie grafowe mapujące ścieżki eskalacji uprawnień w AD (np. kto należy do której grupy, gdzie ma sesję administrator, jakie ma prawa ACL/GenericAll).</li>
        <li><strong>Kerberoasting:</strong> każdy uwierzytelniony użytkownik domeny może poprosić KDC o bilet usługi (TGS) dla konta z ustawionym <strong>SPN</strong>. Bilet jest zaszyfrowany hashem hasła tego konta — atakujący zrzuca go i łamie <strong>offline</strong> (Hashcat). Obrona: długie losowe hasła lub <strong>gMSA</strong>.</li>
        <li><strong>AS-REP Roasting:</strong> jeśli konto ma wyłączoną pre-autentykację Kerberos (<code>DONT_REQ_PREAUTH</code>), atakujący może pobrać zaszyfrowaną odpowiedź bez znajomości hasła i łamać ją offline.</li>
        <li><strong>Pass-the-Hash (PtH):</strong> w NTLM wystarczy znać <strong>hash NT</strong> hasła (bez jego łamania!), aby uwierzytelnić się jako dana osoba w sieci LAN.</li>
        <li><strong>Golden Ticket vs Silver Ticket:</strong> <em>Golden Ticket</em> to sfałszowany bilet <strong>TGT</strong> podpisany wykradzionym hashem konta <code>krbtgt</code> (daje pełny dostęp do całej domeny na lata!). <em>Silver Ticket</em> to sfałszowany bilet <strong>TGS</strong> dla pojedynczej usługi (np. CIFS/HTTP).</li>
      </ul>
      <h2>Dodatkowe wektory AD, telemetria SOC i hardening</h2>
      <ul class="clean">
        <li><strong>AD CS (Certificate Services — ESC1–ESC8):</strong> błędne szablony certyfikatów pozwalają uzyskać certyfikat kliencki na konto Domain Admina i zalogować się przez PKINIT (często trudniejsze do wykrycia niż klasyczne hasła).</li>
        <li><strong>Delegacje (Unconstrained / Constrained / RBCD):</strong> nieograniczona delegacja na serwerze pozwala przechwycić i użyć TGT admina łączącego się z tym hostem.</li>
        <li><strong>Kluczowe Event ID dla Blue Teamu:</strong> <code>4624</code> (logowanie, zwracaj uwagę na Logon Type 3/9/10), <code>4662</code> (zmiany ACL/uprawnień w AD), <code>4769</code> (żądanie TGS — wskaźnik Kerberoasting z RC4), <code>4776</code> (NTLM).</li>
        <li><strong>LDAP Signing &amp; EPA:</strong> wymuszenie podpisywania LDAP i Extended Protection for Authentication ogranicza ataki relay (np. NTLM Coercion typu <em>PetitPotam / PrinterBug</em>).</li>
      </ul>
      <div class="info-box warn"><strong>Jak bronić AD?</strong> Wdrożenie modelu <strong>Tiering</strong> (Tier 0 = Kontrolery Domeny, Tier 1 = Serwery, Tier 2 = Stacje robocze), zakaz logowania Domain Admina na zwykłe stacje, <strong>Protected Users</strong>, gMSA, oraz podwójna rotacja hasła <code>krbtgt</code> po incydencie.</div>
    `
  },
  cyber_11: {
    navLabel: "4.11 OWASP Top 10 i logika biznesowa",
    eyebrow: "Część 4 • Blok C • Moduł 4.11",
    title: "OWASP Top 10: SQLi, XSS, CSRF, SSRF, IDOR/BOLA, XXE i błędy logiki",
    nextView: "cyber_12",
    nextLabel: "Dalej: 4.12 Bezpieczeństwo API, JWT i OAuth →",
    html: `
      <p class="muted">Bezpieczeństwo aplikacji webowych to jeden z najczęstszych wektorów wejścia w realnych włamaniach. W praktyce pentesterów luki z <strong>OWASP Top 10</strong> często łączą się w łańcuchy (<em>exploit chains</em>).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Podatność</th><th>Mechanizm ataku</th><th>Obrona i weryfikacja</th></tr></thead>
          <tbody>
            <tr><td><strong>SQL Injection (SQLi)</strong></td><td>Wstrzyknięcie zapytań SQL przez niezwalidowane dane (także <em>Blind/Time-based</em> i <em>Second-order SQLi</em>).</td><td>Zapytania parametryzowane (<em>Prepared Statements</em>), ORM bez surowej konkatenacji, zasada najmniejszych przywilejów konta DB.</td></tr>
            <tr><td><strong>XSS (Stored / Reflected / DOM)</strong></td><td>Wstrzyknięcie JavaScriptu wykonywanego w kontekście ofiary (kradzież tokenów, akcje na koncie).</td><td>Kontekstowe kodowanie wyjścia, <code>HttpOnly</code> na cookies, rygorystyczne <strong>CSP (Content-Security-Policy)</strong>.</td></tr>
            <tr><td><strong>CSRF</strong></td><td>Wymuszenie na przeglądarce ofiary wykonania żądania (np. przelewu) na innym serwisie.</td><td>Tokeny anty-CSRF (<em>Synchronizer Token</em>), <code>SameSite=Lax/Strict</code>, potwierdzenia dla operacji krytycznych.</td></tr>
            <tr><td><strong>SSRF</strong></td><td>Zmuszenie serwera do wykonania żądania HTTP/gRPC/file do zasobów wewnętrznych (np. metadata chmury <code>169.254.169.254</code>).</td><td>Allowlista domen/IP, blokada zakresów RFC1918/link-local, wyłączenie przekierowań lub ponowna walidacja po DNS (<em>DNS rebinding</em>).</td></tr>
            <tr><td><strong>IDOR / BOLA</strong></td><td>Podmiana identyfikatora zasobu (np. <code>/api/invoices/104</code> → <code>105</code>) bez weryfikacji własności.</td><td>Egzekwowanie autoryzacji po stronie serwera dla każdego zapytania (<em>object-level authorization</em>), UUID nie zastępuje ACL.</td></tr>
            <tr><td><strong>XXE</strong></td><td>Nadużycie zewnętrznych encji XML (<code>&lt;!ENTITY&gt;</code>) do odczytu plików lokalnych lub SSRF.</td><td>Wyłączenie DTD i zewnętrznych encji w parserze XML; preferowanie JSON.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Błędy logiki biznesowej &amp; ciekawostki</h2>
      <ul class="clean">
        <li><strong>Race Condition (TOCTOU):</strong> <em>Time-of-Check to Time-of-Use</em> — wysłanie kilkudziesięciu równoległych żądań (np. użycie kodu rabatowego lub wypłata środków) zanim baza zaktualizuje saldo. Obrona: blokady pesymistyczne/optymistyczne, klucze idempotencji.</li>
        <li><strong>HTTP Request Smuggling (CL.TE / TE.CL):</strong> rozjazd interpretacji długości ciała żądania między front-endem (CDN/reverse proxy) a back-endem — pozwala truć pamięć podręczną (<em>Web Cache Poisoning</em>) lub przemycać żądania innych użytkowników.</li>
        <li><strong>Ciekawostka:</strong> podatności logiczne rzadko wykrywa skaner DAST, bo wymagają zrozumienia kontekstu biznesowego (np. ujemna ilość w koszyku obniżająca sumę zamówienia).</li>
      </ul>
    `
  },
  cyber_12: {
    navLabel: "4.12 API, JWT, OAuth i Rate Limiting",
    eyebrow: "Część 4 • Blok C • Moduł 4.12",
    title: "Bezpieczeństwo API (REST, GraphQL), JWT, OAuth misconfig i Rate Limiting",
    nextView: "cyber_13",
    nextLabel: "Dalej: 4.13 Bezpieczeństwo chmury (IAM/IMDS) →",
    html: `
      <h2>1. Pułapki JWT (JSON Web Token)</h2>
      <ul class="clean">
        <li><strong><code>alg: none</code>:</strong> akceptowanie niepodpisanych tokenów przez bibliotekę — natychmiastowe podrobienie dowolnego <code>sub</code>/<code>role</code>.</li>
        <li><strong>Key Confusion (RS256 → HS256):</strong> atakujący podpisuje token kluczem publicznym RSA jako sekretem HMAC, jeśli serwer nie wymusza jawnie algorytmu.</li>
        <li><strong>Słabe sekrety i brak walidacji <code>iss</code>/<code>aud</code>/<code>exp</code>:</strong> tokeny powinny być krótkotrwałe, a wrażliwe sesje lepiej trzymać w serwerowym stanie lub rotowanych <em>Refresh Tokenach</em> z detekcją ponownego użycia (<em>reuse detection</em>).</li>
      </ul>
      <h2>2. REST, GraphQL i OAuth 2.0 misconfigurations</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Wektor</th><th>Na czym polega</th><th>Mitigacja</th></tr></thead>
          <tbody>
            <tr><td><strong>BFLA / Mass Assignment</strong></td><td>Wysłanie dodatkowego pola (np. <code>"isAdmin": true</code>) nadpisującego atrybuty obiektu.</td><td>Jawna allowlista pól DTO, schematy walidacji (Zod/Pydantic), rozdzielenie ról.</td></tr>
            <tr><td><strong>GraphQL Abuse</strong></td><td>Głębokie zagnieżdżenia (DoS), brak limitów zapytań, otwarta <em>introspection</em> na produkcji.</td><td><em>Query depth/cost limiting</em>, <em>persisted queries</em>, wyłączenie introspekcji w prod.</td></tr>
            <tr><td><strong>OAuth Redirect / State</strong></td><td>Otwarty <code>redirect_uri</code> lub brak parametru <code>state</code> (CSRF na logowaniu) / brak <strong>PKCE</strong>.</td><td>Ścisłe dopasowanie URI (bez wildcardów), <code>state</code>, obowiązkowe PKCE dla klientów publicznych.</td></tr>
            <tr><td><strong>Brak Rate Limitingu</strong></td><td>Brute-force, credential stuffing, enumeracja zasobów.</td><td>Limity per IP + per konto/token, <em>leaky/token bucket</em>, <em>backoff</em>, WAF/CAPTCHA na wrażliwych endpointach.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  cyber_13: {
    navLabel: "4.13 Chmura: IAM, S3 i IMDSv2",
    eyebrow: "Część 4 • Blok C • Moduł 4.13",
    title: "Bezpieczeństwo chmury (AWS/Azure/GCP): Shared Responsibility, IAM i IMDSv2",
    nextView: "cyber_14",
    nextLabel: "Dalej: 4.14 Kontenery, Kubernetes i DevSecOps →",
    html: `
      <p class="muted">W chmurze model <strong>Shared Responsibility</strong> dzieli odpowiedzialność: dostawca odpowiada za bezpieczeństwo <em>of the cloud</em> (fizyka, hiperwizor, sieć bazowa), a klient za <em>in the cloud</em> (IAM, konfigurację, dane, tożsamości).</p>
      <h2>1. Najczęstsze błędy w IAM i zasobach</h2>
      <ul class="clean">
        <li><strong>Nadmierne uprawnienia i „privilege escalation paths”:</strong> polityki z <code>*</code>, nieużywane klucze dostępu (<em>long-lived access keys</em>), brak MFA dla kont uprzywilejowanych. W chmurze rola z prawem do tworzenia funkcji Lambda lub modyfikacji <em>AssumeRolePolicy</em> często daje pełne przejęcie konta.</li>
        <li><strong>Publiczne zasoby (S3 / Blob / GCS):</strong> brak blokady publicznego dostępu, brak szyfrowania KMS z rotacją i brak logowania dostępu (<em>CloudTrail / Audit Logs</em>).</li>
        <li><strong>Cross-account &amp; federated trust:</strong> błędne warunki <code>ExternalId</code> przy zaufaniu do ról zewnętrznych (podatność na <em>Confused Deputy</em>).</li>
      </ul>
      <h2>2. Metadata Service: IMDSv1 vs IMDSv2</h2>
      <div class="grid-2">
        <div class="info-box warn">
          <strong>IMDSv1 (podatne na SSRF)</strong>
          <p class="muted">Wystarczy pojedyncze żądanie <code>GET http://169.254.169.254/latest/meta-data/iam/security-credentials/</code>, aby wyciągnąć tymczasowe klucze roli z podatnego proxy lub aplikacji.</p>
        </div>
        <div class="info-box teal">
          <strong>IMDSv2 (session-oriented)</strong>
          <p class="muted">Wymaga najpierw pobrania tokenu przez <code>PUT</code> z nagłówkiem TTL oraz użycia go w kolejnym żądaniu — utrudnia prostą eksploatację przez klasyczne SSRF/CSRF. Dodatkowo warto ograniczyć <code>hop limit</code>.</p>
        </div>
      </div>
    `
  },
  cyber_14: {
    navLabel: "4.14 Kontenery, K8s i DevSecOps",
    eyebrow: "Część 4 • Blok C • Moduł 4.14",
    title: "Kontenery i DevSecOps: ucieczki z kontenerów, Kubernetes, SAST/DAST/SCA i SBOM",
    nextView: "cyber_15",
    nextLabel: "Dalej: 4.15 Supply Chain Attacks (npm/PyPI) →",
    html: `
      <h2>1. Kontenery nie są maszynami wirtualnymi</h2>
      <p class="muted">Kontenery dzielą <strong>jedno jądro systemu operacyjnego hosta</strong>. Błąd w jądrze lub niebezpieczna konfiguracja uruchamiania łatwo prowadzi do <em>container escape</em>.</p>
      <ul class="clean">
        <li><strong>Wektory ucieczki:</strong> flaga <code>--privileged</code>, montowanie <code>/var/run/docker.sock</code> wewnątrz kontenera, nadmiarowe <em>capabilities</em> (np. <code>CAP_SYS_ADMIN</code>, <code>CAP_DAC_READ_SEARCH</code>), podatności jądra (np. <em>Dirty Pipe / runc</em>).</li>
        <li><strong>Hardening obrazu:</strong> <em>non-root user</em>, <code>readOnlyRootFilesystem: true</code>, minimalne obrazy (<em>distroless / scratch</em>), <code>seccomp</code> i <code>AppArmor/SELinux</code>.</li>
      </ul>
      <h2>2. Kubernetes i potok DevSecOps</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Element</th><th>Zakres</th><th>Dobra praktyka</th></tr></thead>
          <tbody>
            <tr><td><strong>SAST / DAST / SCA</strong></td><td>Analiza kodu (statyczna), aplikacji (dynamiczna), zależności (CVE).</td><td>Bramki w CI/CD dla krytycznych CVE, triage <em>false positives</em>, automatyczne PR-y z łatkami.</td></tr>
            <tr><td><strong>SBOM &amp; Signing</strong></td><td>Spis komponentów (CycloneDX / SPDX) i podpisywanie artefaktów (Cosign).</td><td>Weryfikacja podpisów w <em>Admission Controller</em> (Kyverno / OPA Gatekeeper) przed wdrożeniem.</td></tr>
            <tr><td><strong>Sekrety w Git</strong></td><td>Wycieki kluczy API w commitach i historii.</td><td>Pre-commit/CI skanowanie (Gitleaks/TruffleHog), rotacja sekretów, <em>OIDC workload identity</em> zamiast statycznych kluczy.</td></tr>
            <tr><td><strong>Kubernetes RBAC &amp; NetworkPolicy</strong></td><td>Izolacja podów i uprawnień API.</td><td>Domyślny <em>deny-all</em> dla ruchu podów, brak <code>cluster-admin</code> dla serwisów, szyfrowanie <em>Secrets at rest</em>.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  cyber_15: {
    navLabel: "4.15 Supply Chain Attacks",
    eyebrow: "Część 4 • Blok C • Moduł 4.15",
    title: "Ataki na łańcuch dostaw: Dependency Confusion, Typosquatting i zatruwanie paczek",
    nextView: "cyber_16",
    nextLabel: "Dalej: 4.16 Socjotechnika zaawansowana i AI deepfake →",
    html: `
      <p class="muted">Współczesne oprogramowanie w 80–90% składa się z bibliotek zewnętrznych i narzędzi CI/CD. Kompromitacja jednego pakietu lub buildera pozwala atakującemu wejść do setek organizacji naraz.</p>
      <ul class="clean">
        <li><strong>Typosquatting &amp; Combosquatting:</strong> publikacja złośliwych paczek o nazwach zbliżonych do popularnych (np. literówki w npm/PyPI) z ukrytym kodem w skryptach instalacyjnych (<code>postinstall</code> / <code>setup.py</code>).</li>
        <li><strong>Dependency Confusion:</strong> gdy menedżer pakietów najpierw odpytuje publiczny rejestr o nazwę używaną wewnątrz firmy (np. prywatny pakiet bez rezerwacji w npm), atakujący może opublikować wyższą wersję publicznie i przejąć budowanie.</li>
        <li><strong>Account Takeover maintainerów:</strong> przejęcie konta autora lub tokenu publikacji (obrona: <strong>FIDO2/2FA</strong>, <em>Trusted Publishing / OIDC</em>).</li>
        <li><strong>Kompromitacja CI/CD &amp; artefaktów:</strong> zatrucie runnerów, podmiana binariów (historyczny przykład <strong>SolarWinds Orion / SUNBURST</strong>), ataki na aktualizacje OS/oprogramowania.</li>
      </ul>
      <div class="info-box teal"><strong>Obrona łańcucha dostaw:</strong> prywatne registry z <em>scoped packages</em> i blokadą namespace’ów, <em>lockfiles</em> z weryfikacją skrótów, izolowane/efemeryczne runnery CI, <strong>SLSA</strong> (poziomy integralności budowania) oraz <strong>SBOM</strong>.</div>
    `
  },
  cyber_16: {
    navLabel: "4.16 Socjotechnika i AI deepfake",
    eyebrow: "Część 4 • Blok D • Moduł 4.16",
    title: "Socjotechnika zaawansowana: BEC, quishing, vishing, AI deepfake i pretexting",
    nextView: "cyber_17",
    nextLabel: "Dalej: 4.17 Malware od środka i fileless →",
    html: `
      <p class="muted">Współczesna socjotechnika łączy psychologię (autorytet, pilność, strach, wzajemność) z automatyzacją i generatywnym AI. Tradycyjne „błędy ortograficzne w mailu” przestały być wiarygodnym wskaźnikiem.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Wektor</th><th>Mechanizm działania</th><th>Obrona organizacyjna</th></tr></thead>
          <tbody>
            <tr><td><strong>BEC / CEO Fraud</strong></td><td>Podszywanie się pod zarząd/księgowość lub przejęcie skrzynki dostawcy w celu podmiany IBAN.</td><td>Out-of-band verification (telefon na znany numer), <em>dual approval</em> przy zmianie konta.</td></tr>
            <tr><td><strong>Quishing</strong></td><td>Podmiana kodów QR (na parkomatach, fakturach, w mailach) kierująca do AiTM proxy.</td><td>FIDO2/Passkeys (odporne na proxy), bezpieczne podglądy URL, edukacja.</td></tr>
            <tr><td><strong>Vishing &amp; Voice Cloning</strong></td><td>Klonowanie głosu prezesa/członka rodziny z krótkiej próbki audio + rozmowa na żywo.</td><td>Hasła/słowa kodowe w rodzinie i firmie, weryfikacja w innym kanale.</td></tr>
            <tr><td><strong>AI Deepfake (Wideokonferencje)</strong></td><td>Fałszywy CFO lub rekruter podczas spotkania online (np. kradzież dostępu/przelewy).</td><td>Wyzwania w czasie rzeczywistym, weryfikacja tożsamości poza spotkaniem.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Pretexting i Ad-hoc AiTM (Adversary-in-the-Middle)</h2>
      <ul class="clean">
        <li><strong>Pretexting:</strong> budowanie rozbudowanej legendy (np. audytor, serwisant, rekruter) i stopniowe zbieranie detali w kilku kontaktach (<em>spear-phishing</em>).</li>
        <li><strong>AiTM (np. Evilginx):</strong> reverse proxy pośredniczące między ofiarą a prawdziwym IdP — przechwytuje nie tylko hasło, ale też <strong>session cookie / MFA token</strong>. Dlatego SMS i zwykłe kody TOTP są znacznie słabsze niż <strong>WebAuthn/FIDO2</strong>.</li>
      </ul>
    `
  },
  cyber_17: {
    navLabel: "4.17 Malware i fileless",
    eyebrow: "Część 4 • Blok D • Moduł 4.17",
    title: "Malware od środka: droppery, RAT, rootkity, bootkity, ransomware i fileless",
    nextView: "cyber_18",
    nextLabel: "Dalej: 4.18 LOLBins (Living off the Land) →",
    html: `
      <h2>1. Anatomia i klasyfikacja złośliwego oprogramowania</h2>
      <ul class="clean">
        <li><strong>Loader / Dropper:</strong> minimalny binarek lub skrypt omijający detekcję, którego celem jest pobranie, rozpakowanie i wstrzyknięcie właściwego ładunku do pamięci.</li>
        <li><strong>RAT (Remote Access Trojan):</strong> zdalny dostęp, keylogging, zrzuty ekranu, proxying ruchu sieciowego.</li>
        <li><strong>Infostealer:</strong> kradzież tokenów sesji z przeglądarek, haseł DPAPI, portfeli kryptowalut i plików konfiguracyjnych (częsty punkt wyjścia do <em>Access Brokerów</em>).</li>
        <li><strong>Rootkity i Bootkity:</strong> ukrywanie obecności w jądrze OS (DKOM, hooking) lub jeszcze przed startem systemu (EFI/MBR — stąd znaczenie <strong>Secure Boot</strong> i TPM).</li>
        <li><strong>Ransomware (Double/Triple Extortion):</strong> szyfrowanie + eksfiltracja danych + presja na klientów/partnerów. Kluczowa faza to <em>Volume Shadow Copy</em> deletion i lateral movement.</li>
      </ul>
      <h2>2. Techniki Fileless i In-Memory Execution</h2>
      <p>Zamiast zapisywać plik <code>.exe</code> na dysku, ładunek bywa trzymany w rejestrze, WMI, ADS (<em>Alternate Data Streams</em>) lub wykonywany bezpośrednio w pamięci przez <em>Process Hollowing</em>, <em>Reflective DLL Injection</em> czy <em>APC Injection</em>. Obrona: <strong>AMSI</strong>, <strong>ETW</strong>, EDR z behawioralnym blokowaniem wstrzyknięć i kontrola aplikacji (WDAC / AppLocker).</p>
    `
  },
  cyber_18: {
    navLabel: "4.18 LOLBins (Living off the Land)",
    eyebrow: "Część 4 • Blok D • Moduł 4.18",
    title: "LOLBins (Living off the Land): legalne narzędzia w rękach atakującego",
    nextView: "cyber_19",
    nextLabel: "Dalej: 4.19 Ataki sprzętowe i side-channel →",
    html: `
      <p class="muted"><strong>Living off the Land (LotL)</strong> polega na używaniu podpisanych, legalnych narzędzi wbudowanych w system operacyjny (Windows: <em>LOLBins/GTFOBins</em> w Linuxie), aby ominąć tradycyjne antywirusy oparte na sygnaturach plików.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Binarny / Narzędzie</th><th>Legalne zastosowanie</th><th>Nadużycie w atakach</th></tr></thead>
          <tbody>
            <tr><td><code>PowerShell</code> / <code>mshta.exe</code></td><td>Administracja, automatyzacja, HTA</td><td>Pobieranie i uruchamianie skryptów w pamięci (<em>EncodedCommand</em>, AMSI bypass).</td></tr>
            <tr><td><code>certutil.exe</code></td><td>Zarządzanie certyfikatami</td><td>Historycznie pobieranie plików (<code>-urlcache -split -f</code>) lub dekodowanie Base64.</td></tr>
            <tr><td><code>rundll32.exe</code> / <code>regsvr32.exe</code></td><td>Uruchamianie DLL / COM</td><td>Proxy execution złośliwych bibliotek lub skryptów SCT (<em>Squiblydoo</em>).</td></tr>
            <tr><td><code>wmic.exe</code> / <code>msbuild.exe</code></td><td>Zarządzanie WMI / kompilacja</td><td>Zdalne wykonywanie poleceń, trwałość (event subscriptions), wykonanie kodu z XML.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box teal"><strong>Obrona przed LotL:</strong> nie wystarczy „zablokować PowerShella” (zawsze zostaje alternatywa). Kluczowe są: <strong>Script Block Logging (Event ID 4104)</strong>, <strong>ASR rules</strong> (<em>Attack Surface Reduction</em>), WDAC/AppLocker oraz korelacja rodzic–dziecko (np. <code>WINWORD.EXE</code> → <code>powershell.exe</code>).</div>
    `
  },
  cyber_19: {
    navLabel: "4.19 Ataki sprzętowe i side-channel",
    eyebrow: "Część 4 • Blok D • Moduł 4.19",
    title: "Mało znane ataki sprzętowe: Side-Channel, Rowhammer, Spectre, BadUSB i akustyka",
    nextView: "cyber_20",
    nextLabel: "Dalej: 4.20 Pentesting: metodologia i eskalacja →",
    html: `
      <p class="muted">Nawet idealnie napisany kod może wyciec sekrety przez fizyczne skutki uboczne działania krzemu, pamięci lub peryferiów.</p>
      <ul class="clean">
        <li><strong>Spectre &amp; Meltdown:</strong> wykorzystanie spekulacyjnego wykonywania instrukcji i pamięci podręcznej CPU do odczytu pamięci z innych kontekstów/procesów.</li>
        <li><strong>Rowhammer:</strong> wielokrotne, szybkie odświeżanie sąsiednich wierszy DRAM powodujące odwracanie bitów (<em>bit flips</em>) w przyległych komórkach — potencjalna eskalacja uprawnień lub przełamanie izolacji wirtualizacji.</li>
        <li><strong>BadUSB / USB Rubber Ducky:</strong> kontroler USB udaje klawiaturę (HID) i wstrzykuje sekwencje klawiszy szybciej niż człowiek, omijając proste skanery plików na pamięci flash.</li>
        <li><strong>Emisja EM &amp; ataki akustyczne:</strong> analiza promieniowania elektromagnetycznego (TEMPEST), poboru mocy (<em>DPA</em>) lub dźwięku klawiszy (<em>acoustic side-channel</em>) do odtworzenia fragmentów wpisywanych haseł.</li>
      </ul>
      <div class="info-box warn"><strong>Ciekawostka:</strong> w atakach <em>Rowhammer</em> obroną są m.in. <strong>ECC memory</strong> (z odpowiednimi mechanizmami TRR), aktualizacje mikrokodu CPU oraz izolacja fizyczna/sprzętowa w środowiskach o najwyższym ryzyku.</div>
    `
  },
  cyber_20: {
    navLabel: "4.20 Pentesting: metodologia i eskalacja",
    eyebrow: "Część 4 • Blok D • Moduł 4.20",
    title: "Testy penetracyjne: PTES/OSSTMM, rekonesans, Nmap, eksploatacja i eskalacja",
    nextView: "cyber_21",
    nextLabel: "Dalej: 4.21 Legendarne ataki i ciekawostki →",
    html: `
      <h2>1. Fazy testu penetracyjnego (z zachowaniem RoE)</h2>
      <ol class="clean">
        <li><strong>Scope &amp; Rules of Engagement (RoE):</strong> zakres IP/domen, okna czasowe, zakazane testy (np. DoS na produkcji), kontakty awaryjne.</li>
        <li><strong>Rekonesans (pasywny i aktywny):</strong> OSINT, DNS, subdomeny, technologie, certyfikaty CT.</li>
        <li><strong>Skanowanie i enumeracja:</strong> porty, wersje usług, konfiguracje SMB/LDAP/HTTP (np. <code>nmap -sV -sC</code>).</li>
        <li><strong>Weryfikacja podatności i eksploatacja:</strong> potwierdzenie realnego wpływu (bez zbędnego ryzyka), unikanie destrukcyjnych ładunków.</li>
        <li><strong>Post-exploitation &amp; raportowanie:</strong> ścieżki ruchu bocznego, eskalacja uprawnień, odtwarzalne PoC, ocena ryzyka i konkretne rekomendacje naprawcze.</li>
      </ol>
      <h2>2. Eskalacja uprawnień (Privesc)</h2>
      <p>Na Linuxie analizuje się m.in. SUID/SGID (<em>GTFOBins</em>), <code>sudo -l</code>, zadania cron, podatne usługi i kernel; na Windowsie — usługi z <em>unquoted service path</em> lub słabymi ACL, tokeny (<em>SeImpersonate</em>), harmonogramy i błędne GPO. W środowiskach produkcyjnych kluczowe jest rozdzielenie kont uprzywilejowanych (<strong>PAW</strong> — <em>Privileged Access Workstations</em>).</p>
    `
  },
  cyber_21: {
    navLabel: "4.21 Legendarne ataki i ciekawostki",
    eyebrow: "Część 4 • Blok D • Moduł 4.21",
    title: "Ciekawostki i legendarne ataki: Stuxnet, NotPetya, Morris Worm i Operation Aurora",
    nextView: "cyber_22",
    nextLabel: "Dalej: 4.22 SOC, SIEM, Sysmon i korelacja →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Incydent / Rok</th><th>Kluczowy mechanizm</th><th>Główna lekcja dla inżyniera</th></tr></thead>
          <tbody>
            <tr><td><strong>Morris Worm (1988)</strong></td><td>Pierwszy szeroko rozpowszechniony robak internetowy (m.in. <code>fingerd</code>, <code>sendmail</code>, słabe hasła) — unieruchomił ok. 10% sieci.</td><td>Nawet „eksperyment” bez kill-switcha i kontroli propagacji wywołuje globalny kryzys; powstał CERT/CC.</td></tr>
            <tr><td><strong>Operation Aurora (2009/2010)</strong></td><td>Zaawansowany APT wykorzystujący m.in. zero-day w IE do kradzieży własności intelektualnej.</td><td>Ochrona repozytoriów kodu, zarządzania tożsamością i segmentacji sieci jest krytyczna.</td></tr>
            <tr><td><strong>Stuxnet (2010)</strong></td><td>Robak celujący w sterowniki PLC Siemens (ICS/SCADA), łączący 4 zero-daye Windows i kradzione certyfikaty.</td><td><em>Air-gap</em> nie jest absolutny (nośniki USB, stacje inżynierskie); OT wymaga monitoringu behawioralnego.</td></tr>
            <tr><td><strong>WannaCry / NotPetya (2017)</strong></td><td>Wykorzystanie EternalBlue (SMBv1); NotPetya użył mechanizmów wipera maskowanego jako ransomware.</td><td>Zarządzanie podatnościami (patching), wyłączanie przestarzałych protokołów i testy odtwarzania backupów.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  cyber_22: {
    navLabel: "4.22 SOC, SIEM, Sysmon i korelacja",
    eyebrow: "Część 4 • Blok E • Moduł 4.22",
    title: "Praca w SOC: logi systemowe, Sysmon, auditd, SIEM i SOAR",
    nextView: "cyber_23",
    nextLabel: "Dalej: 4.23 Threat Intelligence i YARA/Sigma →",
    html: `
      <p class="muted"><strong>Security Operations Center (SOC)</strong> łączy ludzi, procesy i technologię do ciągłego wykrywania, analizy i reagowania na zagrożenia.</p>
      <h2>1. Telemetria, która ma znaczenie</h2>
      <ul class="clean">
        <li><strong>Windows:</strong> podstawowe Event Logi + <strong>Sysmon</strong> (np. Event ID <code>1</code> tworzenie procesów, <code>3</code> połączenia sieciowe, <code>7</code> ładowanie modułów, <code>10</code> dostęp do procesów np. LSASS, <code>22</code> zapytania DNS).</li>
        <li><strong>Linux:</strong> <code>auditd</code> (syscalle, zmiany plików), <code>journald</code>, logi SSH/sudo oraz telemetria eBPF.</li>
        <li><strong>Sieć i chmura:</strong> NetFlow/IPFIX, DNS logs, proxy/TLS metadata, CloudTrail / Activity Logs.</li>
      </ul>
      <h2>2. SIEM, SOAR i jakość alertów</h2>
      <p><strong>SIEM</strong> agreguje, normalizuje i koreluje zdarzenia w czasie rzeczywistym; <strong>SOAR</strong> automatyzuje powtarzalne kroki (np. wzbogacanie IoC, izolacja hosta, otwarcie ticketu). Największym wrogiem SOC jest <em>alert fatigue</em> — dlatego liczy się strojenie reguł, kontekst aktywów (<em>CMDB/asset criticality</em>) i jasne <em>playbooki</em>.</p>
    `
  },
  cyber_23: {
    navLabel: "4.23 Threat Intelligence i YARA/Sigma",
    eyebrow: "Część 4 • Blok E • Moduł 4.23",
    title: "Threat Intelligence & Hunting: MITRE ATT&CK, IoC/IoA, Pyramid of Pain, YARA i Sigma",
    nextView: "cyber_24",
    nextLabel: "Dalej: 4.24 DFIR: RAM, dyski i artefakty →",
    html: `
      <h2>1. Piramida bólu (Pyramid of Pain) i MITRE ATT&CK</h2>
      <ul class="clean">
        <li><strong>IoC vs IoA:</strong> <em>Indicator of Compromise</em> (hashe, IP, domeny — łatwo rotowane) vs <em>Indicator of Attack</em> (intencja i zachowanie, np. łańcuch procesów).</li>
        <li><strong>Piramida bólu:</strong> od najłatwiejszych do zmiany przez atakującego (<em>hash values</em>) po najtrudniejsze (<strong>TTPs</strong> — <em>Tactics, Techniques, and Procedures</em>).</li>
        <li><strong>MITRE ATT&amp;CK:</strong> wspólny język mapowania zachowań (np. <em>Initial Access → Execution → Persistence → Lateral Movement</em>) oraz pokrycia detekcji (<em>ATT&amp;CK Navigator</em>).</li>
      </ul>
      <h2>2. Reguły detekcji i Threat Hunting</h2>
      <p><strong>YARA</strong> służy do identyfikacji wzorców w plikach/pamięci (malware, webshelle), a <strong>Sigma</strong> to generyczny format reguł dla logów SIEM/EDR, tłumaczony na konkretne zapytania. <em>Threat hunting</em> to hipotezowe poszukiwanie zagrożeń, które nie wywołały jeszcze alertu (np. nietypowe harmonogramy zadań, rzadkie binaria z katalogów tymczasowych).</p>
    `
  },
  cyber_24: {
    navLabel: "4.24 DFIR: RAM, dyski i artefakty",
    eyebrow: "Część 4 • Blok E • Moduł 4.24",
    title: "Informatyka śledcza (DFIR): kolejność ulotności, RAM, obrazy dysków i artefakty",
    nextView: "cyber_25",
    nextLabel: "Dalej: 4.25 Reverse Engineering i sandboxy →",
    html: `
      <h2>1. Kolejność ulotności (Order of Volatility — RFC 3227)</h2>
      <p class="muted">Najpierw zabezpieczamy dane, które znikają najszybciej: rejestry CPU/cache → pamięć RAM → tablice połączeń/procesów → tymczasowe systemy plików → dyski i nośniki → logi zdalne/archiwum. Zachowaj <strong>Chain of Custody</strong> oraz hashe (SHA-256) obrazów dowodowych.</p>
      <h2>2. Kluczowe artefakty śledcze</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Obszar</th><th>Artefakt / Narzędzie</th><th>Co ujawnia</th></tr></thead>
          <tbody>
            <tr><td><strong>Pamięć RAM</strong></td><td>Dump pamięci + <strong>Volatility</strong></td><td>Ukryte procesy, połączenia sieciowe, wstrzyknięty kod, klucze/sekrety.</td></tr>
            <tr><td><strong>Wykonanie (Windows)</strong></td><td><code>Prefetch</code>, <code>Amcache</code>, <code>Shimcache</code></td><td>Ślady uruchamiania programów (nawet po usunięciu pliku z dysku).</td></tr>
            <tr><td><strong>Trwałość i UI</strong></td><td>Rejestr (<code>Run</code>/<code>Services</code>), <code>BAM/DAM</code>, <code>Jump Lists</code></td><td>Autostart, usługi, ostatnio otwierane dokumenty i udziały sieciowe.</td></tr>
            <tr><td><strong>System plików</strong></td><td><code>$MFT</code>, <code>$UsnJrnl</code>, timeline (<code>Plaso/Timesketch</code>)</td><td>Tworzenie/zmiany plików, strumienie ADS, korelacja zdarzeń w czasie.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  cyber_25: {
    navLabel: "4.25 Reverse Engineering i sandboxy",
    eyebrow: "Część 4 • Blok E • Moduł 4.25",
    title: "Podstawy inżynierii wstecznej: analiza statyczna, dynamiczna, Ghidra i sandboxy",
    nextView: "cyber_26",
    nextLabel: "Dalej: 4.26 Incident Response (PICERL) →",
    html: `
      <h2>1. Analiza statyczna vs dynamiczna</h2>
      <ul class="clean">
        <li><strong>Statyczna (bez uruchamiania):</strong> hashe, nagłówki PE/ELF, sekcje, entropia (pakery/UPX), ciągi znaków (<em>strings</em>), importy API (np. <code>VirtualAllocEx</code>, <code>WriteProcessMemory</code>), dekompilacja w <strong>Ghidra</strong> lub IDA.</li>
        <li><strong>Dynamiczna (w izolacji):</strong> obserwacja zachowania w sandboxie (API calls, DNS, rejestr, pliki), debugowanie (<strong>x64dbg</strong>, GDB) z użyciem breakpointów i patchowaniem skoków warunkowych.</li>
      </ul>
      <h2>2. Anti-Analysis i bezpieczne laboratorium</h2>
      <p>Próbki często sprawdzają artefakty VM/debuggera (<em>CPUID</em>, <code>IsDebuggerPresent</code>, opóźnienia czasowe). Analizę prowadzi się na odizolowanych maszynach (brak dostępu do sieci produkcyjnej, snapshoty, kontrolowany <em>sinkhole</em> DNS) z pełną świadomością prawną i etyczną.</p>
    `
  },
cyber_26: {
    navLabel: "4.26 Incident Response (PICERL)",
    eyebrow: "Część 4 • Blok E • Moduł 4.26",
    title: "Reagowanie na incydenty (PICERL): triaż, izolacja, eradykacja i lessons learned",
    nextView: "cyber_27",
    nextLabel: "Dalej: 4.27 Bezpieczeństwo AI/LLM →",
    html: `
      <ol class="clean">
        <li><strong>Preparation:</strong> playbooki, kontakty (CSIRT/IOD/prawnicy), obrazy referencyjne, kopie offline.</li>
        <li><strong>Identification (Triaż):</strong> potwierdzenie incydentu, określenie zakresu i klasyfikacja (np. TLP).</li>
        <li><strong>Containment (Izolacja):</strong> krótkoterminowa (odcięcie VLAN/hosta, blokada tokenów/sesji) i długoterminowa — z zachowaniem dowodów (często lepiej <em>network quarantine</em> niż natychmiastowy reboot).</li>
        <li><strong>Eradication:</strong> usunięcie złośliwych artefaktów, zamknięcie wektora wejścia, rotacja poświadczeń i kluczy (w tym <code>krbtgt</code> przy kompromitacji AD).</li>
        <li><strong>Recovery:</strong> kontrolowane przywracanie usług, wzmożony monitoring i testy integralności.</li>
        <li><strong>Lessons Learned:</strong> post-mortem bez szukania kozła ofiarnego, aktualizacja reguł detekcji i zadań CAPA.</li>
      </ol>
      <div class="info-box warn"><strong>Współpraca z RODO (art. 33–34):</strong> równolegle do działań technicznych zespół IR musi przekazać IOD fakty potrzebne do oceny ryzyka i ewentualnego zgłoszenia naruszenia w ciągu <strong>72 godzin</strong>.</div>
    `
  },
   cyber_27: {
    navLabel: "4.27 Bezpieczeństwo AI/LLM",
    eyebrow: "Część 4 • Blok F • Moduł 4.27",
    title: "Bezpieczeństwo AI/LLM: Prompt Injection, Data Poisoning, RAG i agenty",
    nextView: "cyber_28",
    nextLabel: "Dalej: 4.28 Kryptografia postkwantowa (PQC) →",
    html: `
      <p class="muted">W przeciwieństwie do klasycznego kodu, modele LLM mieszają instrukcje systemowe z danymi wejściowymi w jednym oknie kontekstowym. Powoduje to, że podatności w AI przypominają raczej błędy zaufania (jak XSS/CSRF) niż klasyczne przepełnienia bufora.</p>
      <h2>1. Główne klasy zagrożeń (OWASP Top 10 for LLM)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Zagrożenie</th><th>Mechanizm działania</th><th>Kontrola / Mitigacja</th></tr></thead>
          <tbody>
            <tr><td><strong>Direct Prompt Injection</strong></td><td>Użytkownik wprost nakazuje modelowi zignorowanie reguł systemowych lub ujawnienie promptu.</td><td>Hardening promptów (nie jest barierą absolutną), separacja ról, filtry wejścia/wyjścia.</td></tr>
            <tr><td><strong>Indirect Prompt Injection</strong></td><td>Złośliwe instrukcje ukryte w treści zewnętrznej (e-mail, PDF, strona WWW, komentarz w RAG).</td><td>Oznaczanie treści niezaufanych, brak automatycznego wykonywania komend z dokumentów.</td></tr>
            <tr><td><strong>Data Poisoning</strong></td><td>Zatrucie zbiorów treningowych lub bazy wektorowej (backdoory, błędne fakty, stronniczość).</td><td>Weryfikacja źródeł, haszowanie/podpisywanie datasetów, izolacja indeksów RAG.</td></tr>
            <tr><td><strong>Excessive Agency</strong></td><td>Agent AI ma zbyt szerokie narzędzia (np. wysyłka maili, SQL write, API płatności) bez potwierdzeń.</td><td>Least Privilege dla narzędzi, <em>Human-in-the-Loop</em> dla akcji destrukcyjnych/zewnętrznych.</td></tr>
            <tr><td><strong>Sensitive Information Disclosure</strong></td><td>Wyciek PII, kluczy API lub danych z innych tenantów przez pamięć/kontekst modelu.</td><td>Redakcja/maskowanie przed promptem, separacja uprawnień w RAG (ACL-aware retrieval).</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. Architektura RAG i bezpieczeństwo wdrożeń</h2>
      <ul class="clean">
        <li><strong>Kontrola dostępu w RAG:</strong> filtrowanie dokumentów po uprawnieniach użytkownika <em>przed</em> wysłaniem kontekstu do LLM — inaczej asystent może streszczać pliki, do których użytkownik nie ma dostępu.</li>
        <li><strong>Egzekwowanie na zewnątrz:</strong> polityki bezpieczeństwa (rate limit, allowlist domen, walidacja schematu JSON) muszą działać w warstwie aplikacji/gatewaya, a nie tylko „w słowach” promptu systemowego.</li>
      </ul>
      <div class="info-box warn"><strong>Pułapka audytowa:</strong> Ukrycie klucza API lub reguł RODO w <code>system prompt</code> nie stanowi szyfrowania ani kontroli dostępu — przy odpowiednim ataku model może je streścić lub przeliterować.</div>
    `
  },
 cyber_28: {
    navLabel: "4.28 Kryptografia postkwantowa (PQC)",
    eyebrow: "Część 4 • Blok F • Moduł 4.28",
    title: "Kryptografia postkwantowa (PQC), algorytmy kwantowe i crypto-agility",
    nextView: "cyber_29",
    nextLabel: "Dalej: 4.29 Bezpieczeństwo OT/ICS i IoT →",
    html: `
      <p class="muted">Kryptograficznie istotne komputery kwantowe (CRQC) zagrażają przede wszystkim algorytmom klucza publicznego opartym na faktoryzacji i logarytmie dyskretnym, podczas gdy kryptografia symetryczna i hasze wymagają głównie zwiększenia długości kluczy.</p>
      <h2>1. Wpływ algorytmów kwantowych na dzisiejszą kryptografię</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rodzina algorytmów</th><th>Algorytm kwantowy</th><th>Skutek praktyczny</th></tr></thead>
          <tbody>
            <tr><td><strong>RSA, DH, ECDH, ECDSA</strong></td><td>Algorytm Shora</td><td>Teoretycznie efektywne łamanie — wymaga pełnej migracji do PQC.</td></tr>
            <tr><td><strong>AES / symetryczne</strong></td><td>Algorytm Grovera</td><td>Kwadratowe przyspieszenie — <code>AES-256</code> pozostaje bezpieczny (efektywnie ~128 bitów).</td></tr>
            <tr><td><strong>Funkcje skrótu</strong></td><td>Grover / kolizje</td><td>Zalecane <code>SHA-256</code> / <code>SHA-3</code>; wycofywanie słabych skrótów.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. HNDL, rodziny PQC i plan migracji</h2>
      <ul class="clean">
        <li><strong>Harvest Now, Decrypt Later (HNDL):</strong> przechwytywanie dziś zaszyfrowanego ruchu (np. archiwa rządowe, medyczne, IP) z myślą o przyszłym odszyfrowaniu — dlatego migracja dotyczy już teraz warstwy uzgadniania kluczy.</li>
        <li><strong>Główne rodziny PQC:</strong> <em>lattice-based</em> (kryptografia kratowa — enkapsulacja kluczy KEM i podpisy), <em>hash-based</em> (podpisy stanowe/bezstanowe, np. do firmware’u), <em>code-based</em>.</li>
        <li><strong>Crypto-agility:</strong> inwentaryzacja certyfikatów, bibliotek i HSM, obsługa trybów hybrydowych (klasyczny + PQC) oraz uwzględnienie większych rozmiarów kluczy/podpisów w MTU, buforach TLS i tokenach.</li>
      </ul>
    `
  },
  cyber_29: {
    navLabel: "4.29 OT/ICS, SCADA i IoT",
    eyebrow: "Część 4 • Blok F • Moduł 4.29",
    title: "Bezpieczeństwo OT/ICS, SCADA i IoT: model Purdue, safety i segmentacja",
    nextView: "cyber_30",
    nextLabel: "Dalej: 4.30 Bug Bounty i disclosure →",
    html: `
      <p class="muted">W środowiskach przemysłowych (energetyka, wodociągi, produkcja) nadrzędnym celem jest <strong>safety</strong> (bezpieczeństwo ludzi i środowiska) oraz ciągłość procesu, a nie natychmiastowy restart sterownika.</p>
      <h2>1. Różnice IT vs OT</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Cecha</th><th>Środowisko IT</th><th>Środowisko OT / ICS</th></tr></thead>
          <tbody>
            <tr><td><strong>Priorytet</strong></td><td>Poufność → Integralność → Dostępność</td><td>Safety / Dostępność → Integralność → Poufność</td></tr>
            <tr><td><strong>Cykl życia sprzętu</strong></td><td>3–5 lat</td><td>10–25+ lat (często legacy protokoły bez auth)</td></tr>
            <tr><td><strong>Łatanie</strong></td><td>Częste, automatyczne okna serwisowe</td><td>Okna co kwartał/rok, testy na bliźniaku/LAB, kompensacje</td></tr>
            <tr><td><strong>Opóźnienia</strong></td><td>Akceptowalne rzędu ms/s</td><td>Krytyczne pętle sterowania (czas rzeczywisty)</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. Model Purdue i praktyczne zabezpieczenia</h2>
      <ul class="clean">
        <li><strong>Segmentacja (Purdue Model):</strong> poziomy 0–2 (proces, PLC/RTU, HMI) odseparowane od poziomu 3 (MES/historian) i strefy DMZ (poziom 3.5) prowadzącej do sieci korporacyjnej (poziomy 4–5).</li>
        <li><strong>Kontrola dostępu i monitoring:</strong> zakaz bezpośredniego RDP/VPN do sieci sterowania, jump hosty z PAM/MFA, diody danych (<em>data diodes</em>) przy eksporcie telemetrii oraz pasywny IDS/NDR rozumiejący protokoły przemysłowe.</li>
        <li><strong>IoT:</strong> bezpieczny boot, unikalne poświadczenia, separacja w VLAN-ach i blokada ruchu wychodzącego do nieznanych celów.</li>
      </ul>
    `
  },
  cyber_30: {
    navLabel: "4.30 Bug Bounty i disclosure",
    eyebrow: "Część 4 • Blok F • Moduł 4.30",
    title: "Bug Bounty, Coordinated Vulnerability Disclosure (CVD) i security.txt",
    nextView: "cyber_31",
    nextLabel: "Dalej: 4.31 Prawo i ramy: NIS2, KSC, ISO →",
    html: `
      <p class="muted">Odpowiedzialne zgłaszanie podatności łączy bezpieczeństwo techniczne z jasnymi regułami prawnymi (<em>safe harbor</em>) oraz przejrzystą komunikacją z dostawcą.</p>
      <h2>1. Zasady pracy w programach i testach</h2>
      <ul class="clean">
        <li><strong>Scope i Rules of Engagement:</strong> testuj wyłącznie wskazane domeny, ASN lub aplikacje; unikaj skanów powodujących DoS oraz testów socjotechnicznych na osobach trzecich bez zgody.</li>
        <li><strong>Minimalizacja danych:</strong> przy dowodzie podatności (PoC) zatrzymuj się na poziomie wykazującym wpływ (np. konto testowe, nagłówek), bez pobierania baz produkcyjnych.</li>
        <li><strong>Embargo i publikacja:</strong> standardowe okna ujawniania (często 90 dni) pozwalają załatać błąd i przygotować doradztwo przed upublicznieniem szczegółów.</li>
      </ul>
      <h2>2. Standard <code>/.well-known/security.txt</code> (RFC 9116)</h2>
      <pre><code>Contact: mailto:security@example.org
Expires: 2027-12-31T23:59:59Z
Preferred-Languages: pl, en
Policy: https://example.org/security-policy</code></pre>
      <p class="muted">Ważna data <code>Expires</code> oraz weryfikowalny kanał kontaktu ułatwiają badaczom i CSIRT szybkie zgłoszenie incydentu lub podatności.</p>
    `
  },
  cyber_31: {
    navLabel: "4.31 Prawo i ramy: NIS2, KSC, ISO",
    eyebrow: "Część 4 • Blok F • Moduł 4.31",
    title: "Zarządzanie zgodnością: NIS2, KSC, DORA, ISO/IEC 27001 i CIS Controls",
    nextView: "cyber_32",
    nextLabel: "Dalej: 4.32 Ścieżki kariery i laboratoria →",
    html: `
      <p class="muted">Regulacje i ramy zarządzania bezpieczeństwem przekładają wymagania techniczne na odpowiedzialność zarządczą, ciągłość działania i nadzór nad dostawcami.</p>
      <h2>1. Przegląd kluczowych aktów i standardów</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rama / Akt</th><th>Zakres</th><th>Kluczowe wymagania praktyczne</th></tr></thead>
          <tbody>
            <tr><td><strong>NIS2 / KSC</strong></td><td>Podmioty kluczowe i ważne (m.in. energetyka, zdrowie, cyfra, administracja)</td><td>Zarządzanie ryzykiem, obsługa incydentów i wieloetapowe raportowanie do CSIRT, bezpieczeństwo łańcucha dostaw, szkolenia i nadzór kierownictwa.</td></tr>
            <tr><td><strong>DORA</strong></td><td>Sektor finansowy (UE)</td><td>Zarządzanie ryzykiem ICT, testowanie odporności operacyjnej (TLPT), raportowanie incydentów, kontrola krytycznych dostawców ICT.</td></tr>
            <tr><td><strong>ISO/IEC 27001</strong></td><td>SZBI (dowolna organizacja)</td><td>Podejście oparte na ryzyku, polityki, Statement of Applicability, audyty wewnętrzne i ciągłe doskonalenie.</td></tr>
            <tr><td><strong>CIS Controls</strong></td><td>Priorytetyzacja techniczna</td><td>Inwentaryzacja aktywów/oprogramowania, bezpieczna konfiguracja, MFA, zarządzanie podatnościami, kopie zapasowe.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. Spójność z RODO i odpowiedzialność zarządcza</h2>
      <ul class="clean">
        <li><strong>Ład i kultura:</strong> kierownictwo zatwierdza polityki ryzyka, zapewnia zasoby i ponosi odpowiedzialność za brak podstawowych kontroli.</li>
        <li><strong>Wspólny mianownik z RODO:</strong> rejestr aktywów, kontrola dostępu, szyfrowanie i procedury incydentowe służą jednocześnie ciągłości działania (NIS2/DORA) oraz ochronie danych osobowych.</li>
      </ul>
    `
  },
  cyber_32: {
    navLabel: "4.32 Kariera i laboratoria",
    eyebrow: "Część 4 • Blok F • Moduł 4.32",
    title: "Ścieżki kariery w cyberbezpieczeństwie, laboratoria i dokumentacja",
    nextView: "quiz_cyber",
    nextLabel: "Dalej: Test Cyberbezpieczeństwa (10) →",
    html: `
      <p class="muted">Cyberbezpieczeństwo jest dziedziną interdyscyplinarną — najsilniejsi specjaliści łączą fundamenty systemów i sieci z umiejętnością czytelnego opisu ryzyka dla biznesu.</p>
      <h2>1. Główne ścieżki ról</h2>
      <div class="grid-2">
        <div class="info-box">
          <strong>Obrona i analiza</strong>
          <ul class="clean" style="margin-top:8px;">
            <li><strong>SOC / Blue Team:</strong> detekcja, triaż, strojenie reguł SIEM/EDR, threat hunting.</li>
            <li><strong>DFIR:</strong> analiza pamięci, dysków, osi czasu i odtwarzanie przebiegu włamania.</li>
          </ul>
        </div>
        <div class="info-box teal">
          <strong>Inżynieria, ofensywa i ład</strong>
          <ul class="clean" style="margin-top:8px;">
            <li><strong>AppSec / Cloud / DevSecOps:</strong> bezpieczne SDLC, IAM, kontenery, IaC.</li>
            <li><strong>Red Team / Pentesting &amp; GRC:</strong> symulacje przeciwnika, audyty, NIS2/ISO/RODO.</li>
          </ul>
        </div>
      </div>
      <h2>2. Laboratoria i nawyki, które budują portfolio</h2>
      <ul class="clean">
        <li><strong>Laboratoria:</strong> własne maszyny wirtualne (AD lab, ELK/Wazuh, Sysmon), platformy treningowe (TryHackMe, HackTheBox, LetsDefend) oraz zadania CTF.</li>
        <li><strong>Dokumentacja:</strong> pisz zwięzłe <em>write-upy</em> i raporty z podziałem na: wpływ, odtworzenie (PoC), artefakty/IoC oraz konkretne mitigacje (wraz z priorytetem).</li>
        <li><strong>Certyfikacje jako uzupełnienie:</strong> traktuj je jako walidację praktyki (np. fundamenty sieciowe/systemowe, analiza incydentów, chmura, zarządzanie), a nie zamiennik realnych projektów.</li>
      </ul>
    `
  }
});
// ... existing code ...
window.SAFEHUB_DATA.encyklopedia.push(
  // ... existing code ...
  // Blok F (4.27–4.32)
  { t: "Prompt Injection", c: "CYBER", d: "Próba nadpisania instrukcji modelu AI przez złośliwe dane wejściowe (bezpośrednie lub ukryte w treści zewnętrznej)." },
  { t: "HNDL", c: "CYBER", d: "Harvest Now, Decrypt Later — gromadzenie zaszyfrowanych danych z myślą o ich przyszłym odszyfrowaniu." },
  { t: "Purdue Model", c: "CYBER", d: "Hierarchiczny model segmentacji sieci przemysłowych (OT) i korporacyjnych (IT) ułatwiający izolację stref." },
  { t: "CVD", c: "CYBER", d: "Coordinated Vulnerability Disclosure — proces bezpiecznego zgłaszania, weryfikacji i usuwania podatności." }
);

// Dopisanie nowych haseł z Bloków D i E (4.16–4.26) do Encyklopedii Pojęć
window.SAFEHUB_DATA.encyklopedia.push(
  // Socjotechnika i malware (4.16–4.19)
  { t: "AiTM (Adversary-in-the-Middle)", c: "CYBER", d: "Atak phishingowy z użyciem reverse proxy pośredniczącego w logowaniu — przechwytuje nie tylko hasło, ale też token/cookie sesji." },
  { t: "Fileless Malware", c: "CYBER", d: "Złośliwe oprogramowanie działające głównie w pamięci (np. przez PowerShell, WMI, wstrzyknięcia procesów), minimalizujące ślady na dysku." },
  { t: "LOLBins / GTFOBins", c: "CYBER", d: "Legalne narzędzia i binaria wbudowane w system (Windows / Linux), wykorzystywane przez atakujących do pobierania plików, proxy execution lub eskalacji." },
  { t: "Rowhammer", c: "CYBER", d: "Sprzętowy atak na pamięć DRAM wykorzystujący powtarzany dostęp do wierszy do wywołania bit-flipów w sąsiednich komórkach." },
  { t: "Spectre / Meltdown", c: "CYBER", d: "Klasa podatności mikroarchitekturalnych CPU (m.in. spekulacyjne wykonanie i cache), pozwalająca na wyciek danych z innych kontekstów pamięci." },
  { t: "BadUSB", c: "CYBER", d: "Atak wykorzystujący przeprogramowany kontroler USB udający urządzenie HID (np. klawiaturę) do wstrzykiwania poleceń." },

  // Pentesting i historia (4.20–4.21)
  { t: "PTES", c: "CYBER", d: "Penetration Testing Execution Standard — metodyka testów penetracyjnych obejmująca m.in. zakres (RoE), rekonesans, eksploatację i raportowanie." },
  { t: "Stuxnet", c: "CYBER", d: "Zaawansowany robak (2010) celujący w sterowniki PLC/SCADA w infrastrukturze przemysłowej, wykorzystujący m.in. luki zero-day i kradzione certyfikaty." },

  // SOC, DFIR, RE i IR (4.22–4.26)
  { t: "Sysmon", c: "CYBER", d: "Rozszerzone logowanie zdarzeń dla Windows dostarczające szczegółowej telemetrii (procesy, połączenia sieciowe, ładowanie DLL, dostęp do pamięci)." },
  { t: "SOAR", c: "CYBER", d: "Security Orchestration, Automation and Response — automatyzacja playbooków, wzbogacania IoC i działań reagowania w SOC." },
  { t: "Pyramid of Pain", c: "CYBER", d: "Model obrazujący koszt zmiany wskaźników dla atakującego — od hashy (najłatwiejsze) po TTP (najtrudniejsze do porzucenia)." },
  { t: "YARA / Sigma", c: "CYBER", d: "Formaty reguł detekcji: YARA służy do skanowania plików/pamięci pod kątem wzorców, a Sigma opisuje reguły wykrywania dla logów SIEM/EDR." },
  { t: "Order of Volatility", c: "CYBER", d: "Zasada informatyki śledczej (RFC 3227) nakazująca zabezpieczać dowody w kolejności od najbardziej ulotnych (RAM, sesje) po trwałe (dyski, archiwa)." },
  { t: "Ghidra", c: "CYBER", d: "Open-source’owe środowisko do inżynierii wstecznej (disassembler i dekompilator) wykorzystywane w analizie statycznej binariów." },
  { t: "PICERL", c: "CYBER", d: "Cykl reagowania na incydenty: Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned." }
);

// Dopisanie nowych haseł z Bloku B (4.6–4.10) do Encyklopedii Pojęć
window.SAFEHUB_DATA.encyklopedia.push(
  // Sieci (4.6 – 4.7)
  { t: "ARP Spoofing", c: "CYBER", d: "Atak w warstwie L2 polegający na rozsyłaniu fałszywych odpowiedzi ARP w celu przechwycenia ruchu (MITM). Obrona: Dynamic ARP Inspection (DAI)." },
  { t: "VLAN Hopping", c: "CYBER", d: "Atak umożliwiający przeskok między izolowanymi sieciami VLAN (Switch Spoofing / Double Tagging)." },
  { t: "DNSSEC", c: "CYBER", d: "Rozszerzenie DNS dodające podpisy kryptograficzne do rekordów — chroni przed zatruciem pamięci podręcznej (DNS Cache Poisoning)." },
  { t: "BGP Hijacking", c: "CYBER", d: "Przejęcie lub przekierowanie globalnego ruchu internetowego przez ogłoszenie fałszywego prefiksu IP. Obrona: RPKI." },
  { t: "WAF (Web Application Firewall)", c: "CYBER", d: "Zapora działająca w warstwie aplikacji (L7 HTTP/HTTPS), filtrująca ataki z OWASP Top 10 (SQLi, XSS, SSRF)." },
  { t: "IDS / IPS", c: "CYBER", d: "Systemy wykrywania (IDS — pasywne alarmowanie) i zapobiegania (IPS — aktywne blokowanie) włamaniom w sieci." },
  { t: "DMZ (Strefa zdemilitaryzowana)", c: "CYBER", d: "Odizolowany segment sieci dla usług dostępnych z Internetu (WWW, proxy, poczta), chroniący wewnętrzny LAN." },
  { t: "Honeypot", c: "CYBER", d: "Celowo wystawiona pułapka symulująca podatną usługę lub serwer — wykrywa intruzów niemal bez fałszywych alarmów." },
  { t: "RPKI (ROA)", c: "CYBER", d: "Kryptograficzna infrastruktura wiążąca prefiksy IP z numerami AS (ASN), pomagająca wykrywać i odrzucać fałszywe ogłoszenia BGP." },
  { t: "DNS Tunneling", c: "CYBER", d: "Ukrywanie komunikacji C2 lub eksfiltracji danych w zapytaniach i odpowiedziach DNS (np. rekordy TXT), często wykrywane przez analizę entropii i Zeek." },

  // Poczta, VPN, Wi-Fi (4.8 – 4.9)
  { t: "SPF / DKIM / DMARC", c: "CYBER", d: "Trzy standardy DNS chroniące pocztę przed spoofingiem: SPF (lista uprawnionych IP), DKIM (podpis kryptograficzny), DMARC (polityka odrzucania i raporty)." },
  { t: "WireGuard", c: "CYBER", d: "Nowoczesny, szybki i lekki protokół VPN oparty na UDP, ChaCha20-Poly1305 i Curve25519." },
  { t: "WPA3 / SAE", c: "CYBER", d: "Najnowszy standard bezpieczeństwa Wi-Fi zastępujący podatny WPA2-PSK; odporny na słownikowe ataki offline." },
  { t: "Evil Twin (Wi-Fi)", c: "CYBER", d: "Fałszywy punkt dostępowy podszywający się pod legalną sieć Wi-Fi w celu przechwycenia ruchu lub wyłudzenia haseł." },
  { t: "802.1X / NAC", c: "CYBER", d: "Kontrola dostępu do sieci (portowej/Wi-Fi) oparta na tożsamości (RADIUS) oraz ocenie stanu urządzenia (posture) przed nadaniem dostępu." },

  // Active Directory (4.10)
  { t: "BloodHound", c: "CYBER", d: "Narzędzie grafowe do analizy relacji i ścieżek eskalacji uprawnień w środowisku Active Directory." },
  { t: "Kerberoasting", c: "CYBER", d: "Atak na Active Directory polegający na pobraniu biletu TGS dla konta usługowego (SPN) i łamaniu hasha hasła offline." },
  { t: "AS-REP Roasting", c: "CYBER", d: "Atak na konta AD z wyłączoną pre-autentykacją Kerberos (DONT_REQ_PREAUTH), pozwalający łamać hashe offline." },
  { t: "Pass-the-Hash (PtH)", c: "CYBER", d: "Technika uwierzytelniania w NTLM przy użyciu samego hasha NT hasła, bez potrzeby jego łamania." },
  { t: "Golden Ticket", c: "CYBER", d: "Sfałszowany bilet Kerberos TGT podpisany wykradzionym hashem konta krbtgt — daje pełną kontrolę nad całą domeną AD." },
  { t: "AD CS (ESC1–ESC8)", c: "CYBER", d: "Klasa podatności w usługach certyfikatów Active Directory, gdzie błędne szablony lub konfiguracje pozwalają na eskalację uprawnień do domeny." },

window.SAFEHUB_DATA.encyklopedia.push(
  { t: "Indirect Prompt Injection", c: "CYBER", d: "Wstrzyknięcie złośliwych instrukcji do kontekstu LLM poprzez zewnętrzne dane (np. e-mail, załącznik, strona WWW lub dokument RAG)." },
  { t: "Excessive Agency", c: "CYBER", d: "Klasa ryzyk agentów AI wynikająca z nadania zbyt szerokich uprawnień lub narzędzi bez odpowiednich ograniczeń i zatwierdzeń." },
  { t: "Crypto-Agility", c: "CYBER", d: "Zdolność systemu do szybkiej wymiany algorytmów, kluczy i protokołów kryptograficznych (np. przy migracji do PQC)." },
  { t: "Security.txt (RFC 9116)", c: "CYBER", d: "Standardowy plik kontaktowy dla badaczy bezpieczeństwa opisujący kanały zgłoszeń, politykę CVD i datę ważności." },
  { t: "DORA", c: "CYBER", d: "Unijne rozporządzenie o operacyjnej odporności cyfrowej sektora finansowego (zarządzanie ryzykiem ICT, testy, incydenty, dostawcy)." },
  { t: "CIS Controls", c: "CYBER", d: "Priorytetyzowany katalog praktycznych kontroli technicznych i organizacyjnych wspierający higienę cyberbezpieczeństwa." }
);
  
  // AppSec, API, Chmura, Kontenery i Supply Chain (4.11–4.15)
  { t: "SSRF (Server-Side Request Forgery)", c: "CYBER", d: "Podatność pozwalająca zmusić serwer do wysłania żądania do zasobów wewnętrznych lub usług metadanych (np. 169.254.169.254)." },
  { t: "IDOR / BOLA", c: "CYBER", d: "Brak autoryzacji na poziomie obiektu (Broken Object Level Authorization) — dostęp do cudzych zasobów po zmianie identyfikatora." },
  { t: "CSP (Content-Security-Policy)", c: "CYBER", d: "Nagłówek HTTP ograniczający źródła skryptów, stylów i zasobów w przeglądarce — istotna warstwa obrony przed XSS." },
  { t: "JWT (JSON Web Token)", c: "CYBER", d: "Kompaktowy format tokenów (często w OIDC/API); podatny na błędy algorytmu (alg: none, key confusion) i brak walidacji claimów." },
  { t: "IMDSv2", c: "CYBER", d: "Bezpieczniejsza wersja usługi metadanych instancji w chmurze oparta na sesji i tokenie TTL, utrudniająca prostą eksploatację SSRF." },
  { t: "Container Escape", c: "CYBER", d: "Wyjście kodu z izolacji kontenera na system hosta (np. przez nadmiarowe uprawnienia, zamontowany docker.sock lub lukę jądra)." },
  { t: "SBOM", c: "CYBER", d: "Software Bill of Materials — wykaz komponentów i zależności oprogramowania (np. CycloneDX, SPDX) używany w zarządzaniu podatnościami." },
  { t: "Dependency Confusion", c: "CYBER", d: "Atak na łańcuch dostaw polegający na opublikowaniu złośliwej paczki o nazwie wewnętrznej biblioteki w publicznym repozytorium." },
  { t: "Typosquatting", c: "CYBER", d: "Rejestracja domen lub paczek o nazwach zbliżonych do popularnych (literówki), aby przechwycić ruch lub wstrzyknąć złośliwy kod." }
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
      <div class="table-wrap">
        <table>
          <thead><tr><th>Poziom ufności</th><th>Kryterium weryfikacji</th><th>Przykład użycia w raporcie</th></tr></thead>
          <tbody>
            <tr><td><strong>Wysoki</strong></td><td>Min. 2–3 niezależne źródła pierwotne + spójne metadane/hasze</td><td>Potwierdzona własność domeny w RDAP i logach CT.</td></tr>
            <tr><td><strong>Średni</strong></td><td>Źródło pośrednie + częściowa korelacja w archiwach</td><td>Historyczna zmiana regulaminu w <code>web.archive.org</code>.</td></tr>
            <tr><td><strong>Niski</strong></td><td>Pojedynczy wpis, brak daty/kontekstu lub ryzyko AI/manipulacji</td><td>Hipoteza wymagająca dalszego potwierdzenia.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="info-box warn"><strong>Zasada SafeHub:</strong> W dochodzeniach wewnętrznych i audytach zawsze dokumentuj datę UTC pobrania, URL oraz sumę kontrolną pliku — bez tego materiał traci wartość dowodową.</div>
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
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kierunek</th><th>Przykładowe zasoby / narzędzia</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><strong>Środowiska</strong></td><td>Maszyny wirtualne, kontenery, profile izolowane</td><td>Oddzielenie artefaktów i historii przeglądania.</td></tr>
            <tr><td><strong>Bezpieczeństwo linków</strong></td><td>Sandboxy URL, podgląd nagłówków HTTP</td><td>Wstępna ocena ryzyka przed interakcją.</td></tr>
            <tr><td><strong>DNS i telemetria</strong></td><td>Szyfrowany DNS (DoH/DoT), blokada WebRTC</td><td>Ograniczenie wycieków zapytań w sieciach lokalnych.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Checklista OPSEC przed rozpoczęciem śledztwa</h2>
      <ol class="clean">
        <li>Sprawdź, czy w przeglądarce nie jesteś zalogowany na prywatne konto Google/Apple/GitHub.</li>
        <li>Upewnij się, że pliki robocze mają nazwy bez identyfikatorów autora i są trzymane w zaszyfrowanym katalogu.</li>
        <li>Nie wrzucaj poufnych zrzutów ekranu ani logów do publicznych skanerów lub translatorów.</li>
      </ol>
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
          <thead><tr><th>Operator / Zasób</th><th>Przykładowe zapytanie</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><code>site:</code></td><td><code>site:gov.pl "security.txt"</code></td><td>Wyszukiwanie dokumentów i polityk w domenie.</td></tr>
            <tr><td><code>filetype:</code></td><td><code>filetype:pdf "raport"</code></td><td>Analiza publicznych publikacji i specyfikacji.</td></tr>
            <tr><td><code>intitle:</code> / <code>inurl:</code></td><td><code>inurl:bip "zamówienia"</code></td><td>Zawężanie wyników do struktur informacyjnych.</td></tr>
            <tr><td>Wykluczenia <code>-</code> i cudzysłów</td><td><code>"polityka prywatności" -szablon</code></td><td>Eliminacja szumu i wzorców generycznych.</td></tr>
          </tbody>
        </table>
      </div>
      <ul class="clean">
        <li><strong>Różnice indeksów:</strong> różne wyszukiwarki inaczej traktują języki, lokalizacje, świeżość i wyłączenia.</li>
        <li><strong>Audyt własnej domeny:</strong> dorking pomaga wykryć przypadkowo zaindeksowane katalogi, kopie zapasowe lub stare dokumenty z danymi kontaktowymi.</li>
      </ul>
      <pre><code>site:example.org (filetype:pdf OR filetype:xlsx) -inurl:archive
"example.org" (inurl:admin OR inurl:login OR intitle:"index of")</code></pre>
    `
  },
  osint_4: {
    navLabel: "5.4 SOCMINT i archiwa",
    eyebrow: "Część 5 • OSINT • Moduł 5.4",
    title: "SOCMINT: analiza sieci powiązań, harmonogramów i archiwów WWW",
    nextView: "osint_5",
    nextLabel: "Dalej: 5.5 IMINT i GEOINT →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Obszar</th><th>Przykładowe strony / serwisy</th><th>Weryfikacja</th></tr></thead>
          <tbody>
            <tr><td><strong>Archiwa WWW</strong></td><td><code>web.archive.org</code>, <code>archive.today</code></td><td>Historia zmian regulaminów, struktur i komunikatów.</td></tr>
            <tr><td><strong>Weryfikacja kont</strong></td><td>Oficjalne kanały organizacji, BIP</td><td>Potwierdzanie autentyczności profili i ogłoszeń.</td></tr>
            <tr><td><strong>Kody i repozytoria</strong></td><td>Publiczne dokumentacje, release notes</td><td>Wykrywanie ujawnionych nazw usług lub błędów.</td></tr>
          </tbody>
        </table>
      </div>
      <ul class="clean">
        <li><strong>Analiza sygnałów:</strong> niespójności czasowych, botów, skoordynowanych kampanii oraz manipulacji kontekstem.</li>
        <li><strong>Strefy czasowe:</strong> porównuj znaczniki UTC z lokalnymi harmonogramami pracy i publikacji.</li>
      </ul>
      <div class="info-box teal"><strong>Pułapka archiwów:</strong> Brak wpisu w archiwum nie oznacza, że strona nie istniała — mogła być blokowana przez <code>robots.txt</code>, nagłówki <code>noindex</code> lub autoryzację.</div>
    `
  },
  osint_5: {
    navLabel: "5.5 IMINT i GEOINT",
    eyebrow: "Część 5 • OSINT • Moduł 5.5",
    title: "Analiza zdjęć i wideo (IMINT / GEOINT): geolokalizacja i chronolokalizacja",
    nextView: "osint_6",
    nextLabel: "Dalej: 5.6 Metadane i analiza plików →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kategoria</th><th>Przykładowe serwisy / narzędzia</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><strong>Wyszukiwanie wsteczne</strong></td><td>Google Lens, TinEye, Yandex Images</td><td>Szukanie wcześniejszych publikacji i kadrowań.</td></tr>
            <tr><td><strong>Słońce i cienie</strong></td><td><code>suncalc.org</code>, <code>peakfinder.org</code></td><td>Szacowanie pory dnia, azymutu i ukształtowania terenu.</td></tr>
            <tr><td><strong>Mapy i ortofoto</strong></td><td>OpenStreetMap, Google Earth, <code>geoportal.gov.pl</code></td><td>Weryfikacja układu dróg, zabudowy i infrastruktury.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Procedura weryfikacji klatki wideo</h2>
      <ol class="clean">
        <li>Wyodrębnij niekompresowane klatki (np. z kluczowych momentów) i zapisz ich hasze SHA-256.</li>
        <li>Zidentyfikuj 3–4 niezależne punkty orientacyjne (linie dachów, słupy, znaki, topografia).</li>
        <li>Sprawdź spójność odbić, cieni i warunków pogodowych z archiwalnymi stacjami meteo.</li>
      </ol>
    `
  },
  osint_6: {
    navLabel: "5.6 Metadane i analiza plików",
    eyebrow: "Część 5 • OSINT • Moduł 5.6",
    title: "Metadane (EXIF/XMP/OOXML), hasze i higieniczne udostępnianie",
    nextView: "osint_7",
    nextLabel: "Dalej: 5.7 Infrastruktura, DNS i CT →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Narzędzie / Format</th><th>Zakres</th><th>Uwaga praktyczna</th></tr></thead>
          <tbody>
            <tr><td><code>exiftool</code></td><td>JPG, TIFF, PDF, DOCX, MP4</td><td>Odczyt i usuwanie tagów przed publikacją.</td></tr>
            <tr><td>Hasze (SHA-256)</td><td>Weryfikacja integralności plików</td><td>Łączenie artefaktów w raportach bez kopiowania treści.</td></tr>
            <tr><td>OOXML / PDF</td><td>Autorzy, komentarze, ścieżki</td><td>Ryzyko wycieku struktury dysków i nazw kont.</td></tr>
          </tbody>
        </table>
      </div>
      <pre><code>exiftool -a -G1 -s dokument.pdf
sha256sum dokument.pdf &gt; dowody.sha256
exiftool -all= -o czysty_dokument.pdf dokument.pdf</code></pre>
    `
  },
  osint_7: {
    navLabel: "5.7 Infrastruktura, DNS i CT",
    eyebrow: "Część 5 • OSINT • Moduł 5.7",
    title: "OSINT domen, IP i infrastruktury: WHOIS, DNS, CT i pasywny rekonesans",
    nextView: "osint_8",
    nextLabel: "Dalej: 5.8 Tożsamości i wycieki →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Źródło / Narzędzie</th><th>Rodzaj danych</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><code>crt.sh</code></td><td>Logi Certificate Transparency</td><td>Wykrywanie subdomen i historii certyfikatów TLS.</td></tr>
            <tr><td><code>bgp.he.net</code> / RDAP</td><td>ASN, prefiksy, rejestracje</td><td>Mapowanie własności sieci i dostawców.</td></tr>
            <tr><td><code>shodan.io</code> / <code>censys.io</code></td><td>Banery, porty, certyfikaty</td><td>Inwentaryzacja ekspozycji zewnętrznej (ASM).</td></tr>
            <tr><td><code>securitytrails.com</code> / DNS</td><td>Rekordy A, AAAA, MX, TXT, NS</td><td>Analiza zmian infrastruktury i poczty.</td></tr>
          </tbody>
        </table>
      </div>
      <pre><code>dig +noall +answer example.org ANY
dig +short TXT _dmarc.example.org
curl -s "https://crt.sh/?q=%25.example.org&amp;output=json" | head -c 400</code></pre>
    `
  },
  osint_8: {
    navLabel: "5.8 Tożsamości i wycieki",
    eyebrow: "Część 5 • OSINT • Moduł 5.8",
    title: "Korelacja identyfikatorów, powiadomienia o incydentach i higiena kont",
    nextView: "osint_9",
    nextLabel: "Dalej: 5.9 FININT i rejestry publiczne →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Źródło / Technika</th><th>Zastosowanie</th><th>Ryzyko / Ograniczenie</th></tr></thead>
          <tbody>
            <tr><td><code>haveibeenpwned.com</code></td><td>Sprawdzanie ekspozycji adresów w incydentach</td><td>Wymaga weryfikacji kontekstu i rotacji poświadczeń.</td></tr>
            <tr><td>Korelacja aliasów</td><td>Ocena ryzyka credential stuffing / phishingu</td><td>Fałszywe dopasowania przy popularnych nazwach.</td></tr>
            <tr><td>Monitoring domen</td><td>Wykrywanie typosquattingu i lookalike</td><td>Konieczność odróżnienia kampanii od testów.</td></tr>
          </tbody>
        </table>
      </div>
      <ul class="clean">
        <li><strong>Działania defensywne:</strong> wymuszenie MFA, unieważnienie aktywnych sesji, reset sekretów API oraz powiadomienie użytkowników zgodnie z polityką bezpieczeństwa.</li>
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
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rejestr / Serwis</th><th>Zakres</th><th>Zastosowanie</th></tr></thead>
          <tbody>
            <tr><td><code>ekrs.ms.gov.pl</code></td><td>Krajowy Rejestr Sądowy</td><td>Organy spółek, kapitał, sprawozdania.</td></tr>
            <tr><td><code>ceidg.gov.pl</code></td><td>Jednoosobowe działalności</td><td>Weryfikacja statusu i PKD.</td></tr>
            <tr><td><code>crbr.mf.gov.pl</code></td><td>Beneficjenci rzeczywiści</td><td>Analiza struktur własnościowych (AML/KYC).</td></tr>
            <tr><td><code>ezamowienia.gov.pl</code> / TED</td><td>Przetargi publiczne</td><td>Ocena ryzyk dostawców i powiązań.</td></tr>
          </tbody>
        </table>
      </div>
      <ul class="clean">
        <li><strong>Due diligence dostawców:</strong> weryfikacja ciągłości zmian w zarządzie, powiązań adresowych i ewentualnych sankcji przed podpisaniem umowy powierzenia (RODO art. 28).</li>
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
      <div class="table-wrap">
        <table>
          <thead><tr><th>Warstwa</th><th>Przykładowe źródła</th><th>Ograniczenia</th></tr></thead>
          <tbody>
            <tr><td><strong>Lotnictwo (ADS-B)</strong></td><td><code>globe.adsbexchange.com</code>, Flightradar24</td><td>Brak transpondera lub opóźnienia w strefach.</td></tr>
            <tr><td><strong>Żegluga (AIS)</strong></td><td>MarineTraffic, VesselFinder</td><td>Wyłączanie nadajników, spoofing pozycji.</td></tr>
            <tr><td><strong>Satelity / EO</strong></td><td>Copernicus Browser, NASA Worldview</td><td>Zachmurzenie, rozdzielczość czasowa.</td></tr>
          </tbody>
        </table>
      </div>
      <ul class="clean">
        <li><strong>Korelacja sygnałów:</strong> pozycję jednostki warto zestawiać z danymi portowymi, pogodą oraz zdjęciami SAR/optycznymi.</li>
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
        <li><strong>Weryfikacja i ryzyka:</strong> fałszywe lustra, dezinformacja, operacje służb oraz zakazy prawne związane z nielegalnymi materiałami.</li>
        <li><strong>Mandat i eskalacja:</strong> sprawy z zakresu wycieków lub wymuszeń należy przekazywać do CSIRT / organów ścigania.</li>
      </ul>
      <div class="info-box danger"><strong>Zakaz pobierania i redystrybucji:</strong> W badaniach threat intelligence nie należy pobierać ani przechowywać nielegalnych zbiorów danych — należy ograniczyć się do autoryzowanych źródeł i raportowania incydentu.</div>
    `
  },
  osint_12: {
    navLabel: "5.12 Raportowanie i wizualizacja",
    eyebrow: "Część 5 • OSINT • Moduł 5.12",
    title: "Warsztat analityka: grafy powiązań, macierze dowodowe i raportowanie",
    nextView: "quiz_osint",
    nextLabel: "Dalej: Test OSINT (8) →",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Element raportu</th><th>Cel</th><th>Narzędzia / Formaty</th></tr></thead>
          <tbody>
            <tr><td><strong>Graf powiązań</strong></td><td>Wizualizacja relacji domen, osób i podmiotów</td><td>Maltego, Obsidian, draw.io</td></tr>
            <tr><td><strong>Macierz dowodowa</strong></td><td>Śledczy ślad źródła, daty i poziomu ufności</td><td>Markdown, CSV, JSON</td></tr>
            <tr><td><strong>Oś czasu (UTC)</strong></td><td>Uporządkowanie zdarzeń i korelacja incydentu</td><td>Timeline CSV, SIEM / DFIR</td></tr>
          </tbody>
        </table>
      </div>
      <pre><code>id,data_utc,zrodlo,artefakt,pewnosc,uwagi
OS-01,2026-12-31T00:15:00Z,crt.sh,*.example.org,wysoka,potwierdzony wpis CT</code></pre>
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

// Zadania praktyczne OSINT (weryfikacja, dobór źródeł, OPSEC, raportowanie)
window.SAFEHUB_DATA.osintLabs = [
  {
    id: "lab_1",
    title: "Zadanie 1: Dobór źródła do mapowania subdomen",
    domain: "Infrastruktura / CT",
    briefing: "Audytujesz zewnętrzną powierzchnię ataku domeny przed wdrożeniem nowego certyfikatu TLS bez wysyłania aktywnego skanu portów.",
    options: [
      { t: "Przegląd logów Certificate Transparency i rekordów DNS/DMARC", ok: true, fb: "Właściwy kierunek: pasywna weryfikacja logów CT i wpisów DNS." },
      { t: "Aktywne skanowanie wszystkich portów i exploitacja usług", ok: false, fb: "Poza zakresem OSINT i bez autoryzacji narusza zasady bezpieczeństwa." },
      { t: "Odczyt prywatnej strefy z panelu rejestratora bez uprawnień", ok: false, fb: "Niedozwolony dostęp do zasobów chronionych." }
    ]
  },
  {
    id: "lab_2",
    title: "Zadanie 2: Weryfikacja klatki z incydentu",
    domain: "IMINT / GEOINT",
    briefing: "W raporcie pojawia się zdjęcie zdarzenia bez metadanych EXIF. Jak oceniasz wiarygodność miejsca i czasu?",
    options: [
      { t: "Korelacja architektury, znaków, cieni i archiwalnych map przed publikacją wniosku", ok: true, fb: "Weryfikacja krzyżowa ogranicza ryzyko błędu i manipulacji." },
      { t: "Przyjęcie opisu z posta jako faktu o wysokiej pewności", ok: false, fb: "Pojedynczy wpis bez korelacji ma niską wartość dowodową." },
      { t: "Kadrowanie i publikacja bez wskazania ograniczeń", ok: false, fb: "Brak kontekstu i zastrzeżeń zaniża rzetelność analizy." }
    ]
  },
  {
    id: "lab_3",
    title: "Zadanie 3: Due diligence dostawcy",
    domain: "FININT",
    briefing: "Organizacja planuje powierzyć przetwarzanie danych zewnętrznemu podmiotowi. Jakie kroki jawne wykonujesz?",
    options: [
      { t: "Sprawdzenie rejestrów gospodarczych, beneficjentów, zamówień i spójności danych", ok: true, fb: "Jawne rejestry wspierają ocenę ryzyka i zgodności." },
      { t: "Publikacja danych osobowych członków zarządu w notatce zewnętrznej", ok: false, fb: "Naruszenie zasad minimalizacji i prywatności." },
      { t: "Pominięcie weryfikacji zmian właścicielskich", ok: false, fb: "Pominięcie historii rejestrowej ukrywa ryzyka powiązań." }
    ]
  },
  {
    id: "lab_4",
    title: "Zadanie 4: Higiena publikacji dokumentu",
    domain: "Metadane / OPSEC",
    briefing: "Przygotowujesz publiczny załącznik PDF po analizie wewnętrznej.",
    options: [
      { t: "Usunięcie metadanych, komentarzy i weryfikacja hasza pliku końcowego", ok: true, fb: "Sanityzacja chroni przed wyciekiem ścieżek, autorów i narzędzi." },
      { t: "Pozostawienie pełnej historii edycji i komentarzy roboczych", ok: false, fb: "Zwiększa ryzyko ujawnienia informacji wrażliwych." },
      { t: "Zmiana nazwy pliku bez czyszczenia tagów", ok: false, fb: "Zmiana nazwy nie usuwa metadanych z wnętrza pliku." }
    ]
  },
  {
    id: "lab_5",
    title: "Zadanie 5: Eskalacja znaleziska z sieci Tor",
    domain: "Dark Web / Ryzyko",
    briefing: "Podczas monitoringu zagrożeń pojawia się wzmianka o rzekomym wycieku danych.",
    options: [
      { t: "Dokumentacja wskaźników, ocena ryzyka i przekazanie do CSIRT/IOD bez pobierania nielegalnych paczek", ok: true, fb: "Bezpieczna obsługa incydentu z zachowaniem granic prawnych." },
      { t: "Pobranie i redystrybucja archiwum w celu 'sprawdzenia zawartości'", ok: false, fb: "Naraża na złośliwy kod oraz naruszenia prawne." },
      { t: "Ignorowanie sygnału bez wpisu do rejestru", ok: false, fb: "Brak triażu opóźnia reakcję obronną." }
    ]
  }
];
