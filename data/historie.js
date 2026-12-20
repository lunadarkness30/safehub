// =========================================================================
// SafeHub — Historie z życia (36 scenariuszy) + Test P/F (20) + Egzamin Łączony (25)
// =========================================================================
window.SAFEHUB_DATA = window.SAFEHUB_DATA || {};
window.SAFEHUB_DATA.quizzes = window.SAFEHUB_DATA.quizzes || [];

window.SAFEHUB_DATA.historie = [
  { id: "s1", title: "1. Zablokowane wyjście ewakuacyjne w magazynku", tag: "BHP • PPOŻ", intro: "Na korytarzu przy drzwiach ewakuacyjnych ktoś ustawił trzy ciężkie palety z papierem do drukarki i zasłonił gaśnicę, tłumacząc, że „to tylko na dwa dni”.", options: [
    { t: "Zostawiam, skoro za dwa dni mają to zabrać.", ok: false, fb: "Droga ewakuacyjna i dostęp do gaśnicy (min. 1 m) muszą być wolne w każdej sekundzie." },
    { t: "Niezwłocznie zgłaszam przełożonemu i doprowadzam do natychmiastowego usunięcia przeszkód.", ok: true, fb: "Wzorowa reakcja BHP/PPOŻ — każda minuta zablokowanego wyjścia zagraża życiu." }
  ]},
  { id: "s2", title: "2. Wyciek danych w pliku Excel (2 etapy)", tag: "RODO • Incydent 72h", intro: "Pracownik przez pomyłkę wysłał załącznik z imionami, nazwiskami i numerami PESEL 50 klientów do niewłaściwej firmy zewnętrznej.", options: [
    { t: "Przemilczamy sprawę — może odbiorca nie otworzy pliku.", ok: false, fb: "Ukrycie incydentu łamie procedury i uniemożliwia realizację obowiązków z art. 33–34 RODO." },
    { t: "Natychmiast zgłaszamy incydent do IOD i przełożonego, dokumentujemy zdarzenie oraz prosimy odbiorcę o trwałe usunięcie maila z potwierdzeniem.", ok: true, fb: "Prawidłowo! Szybkie powstrzymanie i eskalacja do IOD to pierwszy krok." }
  ], step2: { q: "Etap 2: Analiza wykazała wysokie ryzyko kradzieży tożsamości (PESEL). Jakie dwa obowiązki ma Administrator?", options: [
    { t: "Zgłoszenie do PUODO w ciągu 72 godzin oraz zawiadomienie poszkodowanych osób fizycznych.", ok: true, fb: "Dokładnie tak! Art. 33 (72h do PUODO) oraz art. 34 (zawiadomienie osób przy wysokim ryzyku)." },
    { t: "Wystarczy wpis do notatnika bez powiadamiania PUODO i klientów.", ok: false, fb: "Przy wycieku PESEL-i ryzyko jest wysokie — wymagane są oba powiadomienia." }
  ]}},
  { id: "s3", title: "3. Porażony prądem kolega przy uszkodzonym przewodzie", tag: "BHP • Pierwsza pomoc", intro: "Kolega dotknął przetartego kabla od grzejnika i nie może oderwać dłoni, jest pod wpływem prądu. Co robisz w pierwszej kolejności?", options: [
    { t: "Łapię go gołymi rękami za ramię i odciągam.", ok: false, fb: "Śmiertelne ryzyko! Sam ulegniesz porażeniu prądem." },
    { t: "Najpierw odcinam zasilanie (wyłącznik główny/bezpiecznik/wtyczka) lub odciągam przewód suchym, nieprzewodzącym przedmiotem, a dopiero potem sprawdzam oddech.", ok: true, fb: "Złota zasada ratownictwa: najpierw bezpieczeństwo własne i odłączenie źródła prądu." }
  ]},
  { id: "s4", title: "4. Alarm pożarowy i ewakuacja osoby na wózku (2 etapy)", tag: "BHP • Dostępność", intro: "Rozlega się alarm pożarowy na 1. piętrze. W budynku jest winda oraz wyznaczona strefa bezpiecznego oczekiwania przy klatce schodowej.", options: [
    { t: "Wjeżdżamy windą na parter — będzie najszybciej.", ok: false, fb: "Kategoryczny zakaz używania wind podczas pożaru! Grozi odcięciem prądu i uwięzieniem w dymie." },
    { t: "Nie używamy windy; korzystamy z ustalonej procedury (trasa parterowa / strefa bezpiecznego oczekiwania) i informujemy koordynatora ewakuacji oraz straż pożarną.", ok: true, fb: "Prawidłowo! Procedura musi być przećwiczona z góry, a winda zawsze wyłączona z użycia." }
  ], step2: { q: "Etap 2: Co robisz po wyjściu na zewnątrz budynku?", options: [
    { t: "Idę od razu do domu, skoro alarm wciąż wyje.", ok: false, fb: "Błąd! Strażacy mogliby uznać, że zostałeś w środku, i narażać życie na poszukiwania." },
    { t: "Kieruję się na Punkt Zbiórki i melduję obecność osobie prowadzącej ewakuację.", ok: true, fb: "Brawo — weryfikacja listy na Punkcie Zbiórki jest kluczowa dla akcji ratowniczej." }
  ]}},
  { id: "s5", title: "5. Odchodzisz od komputera na 5 minut", tag: "RODO • Czysty ekran", intro: "Na monitorze masz otwarty rejestr kadrowy z danymi pracowników. Wychodzisz na chwilę do kuchni.", options: [
    { t: "Wyłączam sam przycisk zasilania monitora.", ok: false, fb: "Wyłączenie monitora nie blokuje systemu Windows/macOS!" },
    { t: "Blokuję ekran skrótem Win + L i zamykam papierowe dokumenty na biurku.", ok: true, fb: "Wzorowa realizacja polityki czystego ekranu i czystego biurka." }
  ]},
  { id: "s6", title: "6. Wniosek o usunięcie danych z faktury VAT", tag: "RODO • Art. 17", intro: "Klient, który 6 miesięcy temu kupił usługę na fakturę VAT, żąda natychmiastowego usunięcia swoich danych na podstawie „prawa do bycia zapomnianym”.", options: [
    { t: "Natychmiast kasuję fakturę z systemu księgowego.", ok: false, fb: "Złamanie przepisów podatkowych! Prawo do usunięcia nie działa wobec obowiązku prawnego." },
    { t: "Odmawiam usunięcia danych z dokumentacji księgowej na okres wymagany przepisami (5 lat podatkowych), informując klienta o podstawie prawnej.", ok: true, fb: "Prawidłowo! Obowiązek prawny (art. 6 ust. 1 lit. c) ogranicza art. 17 RODO." }
  ]},
  { id: "s7", title: "7. Praca bez aktualnych badań okresowych", tag: "BHP • Badania", intro: "Pracownikowi wczoraj wygasło orzeczenie lekarskie z badań okresowych, ale chce dziś „tylko dokończyć pilny projekt przy biurku”.", options: [
    { t: "Pozwalam mu pracować, a badania zrobi w przyszłym tygodniu.", ok: false, fb: "Bezwzględny zakaz dopuszczania do pracy bez aktualnego orzeczenia lekarskiego (art. 229 KP)!" },
    { t: "Nie dopuszczam do pracy i natychmiast kieruję na badania okresowe na koszt pracodawcy.", ok: true, fb: "Zgodnie z prawem — pracodawca nie może dopuścić pracownika bez ważnych badań." }
  ]},
  { id: "s8", title: "8. Ukryta kamera w pokoju pracowników", tag: "RODO • CCTV", intro: "Kierownik chce zamontować w biurze nieoznakowaną, ukrytą kamerę, „żeby sprawdzać, kto ile rozmawia przez telefon”.", options: [
    { t: "To świetny sposób na zwiększenie dyscypliny.", ok: false, fb: "Nielegalne! Monitoring musi być jawny, oznakowany, uzasadniony ustawowym celem i nie może naruszać godności." },
    { t: "Sprzeciwiam się — monitoring musi spełniać obowiązek informacyjny, mieć uzasadniony cel i nie służy do tajnego podsłuchiwania/kontroli wydajności.", ok: true, fb: "Brawo! Przejrzystość i proporcjonalność to fundament legalnego CCTV." }
  ]},
  { id: "s9", title: "9. Złamany palec w biurze — czy to wypadek przy pracy?", tag: "BHP • Wypadki", intro: "Pracownik w godzinach pracy poślizgnął się na mokrej podłodze w korytarzu, niosąc dokumenty do sekretariatu, i złamał palec.", options: [
    { t: "Tak — spełnia wszystkie 4 cechy (nagłość, przyczyna zewnętrzna, uraz, związek z pracą). Zabezpieczamy miejsce, udzielamy pomocy i uruchamiamy procedurę powypadkową.", ok: true, fb: "Dokładnie tak! Zespół powypadkowy ma 14 dni na sporządzenie protokołu." },
    { t: "Nie — wypadki przy pracy zdarzają się tylko na budowie i w fabryce.", ok: false, fb: "Błąd! Wypadek przy pracy może zdarzyć się również w biurze." }
  ]},
  { id: "s10", title: "10. Wydruk z PESEL-ami ląduje w zwykłym koszu", tag: "RODO • Niszczenie", intro: "Drukarka zacięła się na liście płac. Zgniecioną kartkę z nazwiskami i numerami kont wyrzucasz do zwykłego kosza na makulaturę?", options: [
    { t: "Tak — przecież i tak ją pogniotłem.", ok: false, fb: "Osoba sprzątająca lub postronna może odczytać dane — to klasyczny wyciek papierowy." },
    { t: "Nie — niszczę kartkę wyłącznie w niszczarce dokumentów odpowiedniej klasy.", ok: true, fb: "Prawidłowo! Dane osobowe na papierze niszczymy trwale." }
  ]},
  { id: "s11", title: "11. Brak kasku na placu — ŚOZ czy ŚOI?", tag: "BHP • Ochrona", intro: "Na terenie rozładunku istnieje ryzyko spadania drobnych przedmiotów. Co powinno być wdrożone w pierwszej kolejności?", options: [
    { t: "Najpierw Środki Ochrony Zbiorowej (wyznaczenie i wygrodzenie strefy bezpiecznej, osłony), a tam gdzie zagrożenie nadal występuje — ŚOI (kask z certyfikatem CE).", ok: true, fb: "Zgodnie z hierarchią profilaktyki ŚOZ mają zawsze pierwszeństwo przed ŚOI." },
    { t: "Wystarczy sama czapka z daszkiem.", ok: false, fb: "Czapka z daszkiem to zwykła odzież, a nie ŚOI kat. II/III chroniące głowę." }
  ]},
  { id: "s12", title: "12. Phishing z załącznikiem .pdf.exe", tag: "RODO • Cyber", intro: "Przychodzi mail „Ostateczne wezwanie do zapłaty” z załącznikiem `Faktura_2026.pdf.exe` i presją czasu „24h”.", options: [
    { t: "Otwieram szybko, żeby sprawdzić, czy firma ma dług.", ok: false, fb: "Podwójne rozszerzenie `.pdf.exe` to plik wykonywalny z malware/ransomware!" },
    { t: "Nie otwieram załącznika ani linków, zgłaszam wiadomość do działu IT/IOD.", ok: true, fb: "Świetna czujność — chronisz firmę przed infekcją i naruszeniem dostępności danych." }
  ]},
  { id: "s13", title: "13. Wózek widłowy bez aktualnego przeglądu UDT", tag: "BHP • UDT", intro: "Okazuje się, że wózek podnośnikowy w magazynie miał badanie UDT ważne do wczoraj. Trzeba rozładować jedną paletę.", options: [
    { t: "Rozładowujemy szybko jedną paletę, nic się nie stanie.", ok: false, fb: "Eksploatacja urządzenia bez ważnej decyzji UDT jest surowo zakazana i grozi ciężkim wypadkiem." },
    { t: "Wstrzymujemy używanie wózka do czasu wykonania badania i uzyskania decyzji UDT.", ok: true, fb: "Wzorowa postawa zgodna z prawem i kulturą bezpieczeństwa." }
  ]},
  { id: "s14", title: "14. Wklejenie danych klientów do darmowego chatbota AI", tag: "RODO • AI", intro: "Chcesz szybko podsumować 10 reklamacji klientów z ich nazwiskami, adresami i opisem chorób w darmowym, publicznym czacie AI.", options: [
    { t: "Wklejam całość — AI poprawi styl w 5 sekund.", ok: false, fb: "Poważne naruszenie RODO (w tym art. 9 dane o zdrowiu) i niekontrolowane udostępnienie danych!" },
    { t: "Nie wklejam żadnych danych osobowych; korzystam wyłącznie z zatwierdzonych narzędzi lub wcześniej w pełni anonimizuję tekst.", ok: true, fb: "Pełna zgodność z RODO i zasadami bezpiecznego korzystania z AI." }
  ]},
  { id: "s15", title: "15. Wniosek o dostęp do danych — ile mamy czasu?", tag: "RODO • Terminy", intro: "Były klient wysyła formalny wniosek z art. 15 RODO o kopię swoich danych. Zespół jest zajęty — kiedy najpóźniej trzeba odpowiedzieć?", options: [
    { t: "W ciągu 1 miesiąca (w uzasadnionych, złożonych przypadkach można przedłużyć o maks. 2 miesiące, ale trzeba o tym poinformować w pierwszym miesiącu).", ok: true, fb: "Precyzyjna znajomość art. 12 ust. 3 RODO!" },
    { t: "Kiedy znajdziemy wolną chwilę w ciągu roku.", ok: false, fb: "Przekroczenie ustawowego terminu grozi skargą do PUODO." }
  ]},
  { id: "s16", title: "16. Praca na drabinie na wysokości 2 metrów bez asekuracji", tag: "BHP • Wysokość", intro: "Konserwator chce sam wejść na drabinę na wysokość 2,2 m, aby wymienić oprawę oświetleniową nad schodami.", options: [
    { t: "Praca powyżej 1,0 m bez stałych osłon to praca szczególnie niebezpieczna — wymaga odpowiedniego sprzętu (np. rusztowania/podestu), asekuracji i instruktażu.", ok: true, fb: "Prawidłowo! Drabina służy głównie do wchodzenia, a nie jako niestabilne stanowisko pracy bez zabezpieczeń." },
    { t: "Niech wchodzi sam, 2 metry to jeszcze nisko.", ok: false, fb: "Praca na wysokości zaczyna się już od 1,0 m!" }
  ]},
  { id: "s17", title: "17. Kradzież zaszyfrowanego laptopa z samochodu", tag: "RODO • Szyfrowanie", intro: "Z zamkniętego bagażnika skradziono służbowy laptop z danymi klientów. Dysk był w pełni zaszyfrowany (BitLocker), silne hasło nie było zapisane przy sprzęcie, a kopia zapasowa jest w chmurze.", options: [
    { t: "Zgłaszam kradzież na Policję i do IOD (wpis do rejestru naruszeń), ale dzięki pełnemu szyfrowaniu i kopii ryzyko dla osób jest niskie/znikome (zwykle nie wymaga zawiadamiania klientów).", ok: true, fb: "Wzorowa analiza! Szyfrowanie to jeden z najlepszych środków technicznych ograniczających skutki wycieku." },
    { t: "Skoro był zaszyfrowany, nie muszę nikomu zgłaszać kradzieży sprzętu.", ok: false, fb: "Incydent zawsze zgłaszamy do IOD i odnotowujemy w rejestrze naruszeń (rozliczalność)." }
  ]},
  { id: "s18", title: "18. Mailing do 80 osób w polu DW zamiast UDW", tag: "RODO • Poufność", intro: "Wysyłasz zaproszenie na szkolenie dla osób z orzeczeniem o niepełnosprawności i wpisujesz wszystkie 80 prywatnych adresów e-mail w polu DW (Do wiadomości).", options: [
    { t: "To błąd i incydent RODO! Ujawniono adresy e-mail (a pośrednio też informację o stanie zdrowia/niepełnosprawności) wszystkim odbiorcom. Zawsze używamy UDW (BCC) lub wysyłki indywidualnej.", ok: true, fb: "Bardzo ważny przypadek z życia! Pole DW w masowej korespondencji to częsta przyczyna kar UODO." },
    { t: "Nic się nie stało — adres e-mail to nie jest dana osobowa.", ok: false, fb: "Adres e-mail (szczególnie imienny) jest daną osobową, a kontekst ujawnia dane wrażliwe!" }
  ]},
  { id: "s19", title: "19. Powrót do pracy po 45 dniach zwolnienia (L4)", tag: "BHP • Badania kontrolne", intro: "Pracownik wrócił po 45 dniach zwolnienia lekarskiego po operacji kolana i rano siada do biurka.", options: [
    { t: "Wstrzymuję dopuszczenie do pracy i kieruję go na obowiązkowe badania kontrolne do lekarza medycyny pracy (niezdolność trwała >30 dni).", ok: true, fb: "Dokładnie tak! Powyżej 30 dni choroby badania kontrolne są bezwzględnie obowiązkowe." },
    { t: "Może pracować, bo jego badania okresowe są ważne jeszcze przez 2 lata.", ok: false, fb: "Badania okresowe nie zwalniają z badań kontrolnych po >30 dniach L4." }
  ]},
  { id: "s20", title: "20. Zapalił się olej na patelni w kuchni zakładowej (grupa F)", tag: "BHP • PPOŻ", intro: "W aneksie kuchennym zapalił się rozgrzany olej na patelni. Ktoś biegnie z dzbankiem zimnej wody.", options: [
    { t: "Zatrzymuję go! Płonącego tłuszczu NIGDY nie zalewa się wodą (grozi gwałtownym wyrzutem ognia!). Odcinam źródło ciepła i nakrywam pokrywką/kocem gaśniczym lub używam gaśnicy typu ABF.", ok: true, fb: "Ratująca zdrowie reakcja! Pożary grupy F gasimy przez odcięcie tlenu lub środkiem ABF." },
    { t: "Pozwalam zalać wodą — woda zawsze gasi ogień.", ok: false, fb: "Woda pod gorącym olejem błyskawicznie paruje i powoduje eksplozję płonącego tłuszczu!" }
  ]},
  { id: "s21", title: "21. Kolega dławi się kanapką i nie może wydobyć głosu", tag: "BHP • Pierwsza pomoc", intro: "Podczas przerwy kolega łapie się za szyję, sinieje i bezgłośnie otwiera usta (kaszel nieefektywny).", options: [
    { t: "Pochylam go do przodu i wykonuję naprzemiennie 5 zdecydowanych uderzeń między łopatki oraz 5 uciśnięć nadbrzusza (chwyt Heimlicha). W razie utraty przytomności: 112 i RKO.", ok: true, fb: "Prawidłowy algorytm ERC przy ciężkim zadławieniu!" },
    { t: "Daję mu szklankę wody do popicia i każę usiąść.", ok: false, fb: "Przy niedrożności dróg oddechowych woda nie pomoże — trzeba natychmiast udrożnić drogi oddechowe." }
  ]},
  { id: "s22", title: "22. Oparzenie wrzątkiem dłoni w pokoju socjalnym", tag: "BHP • Pierwsza pomoc", intro: "Koleżanka wylała wrzątek z czajnika na dłoń. Ktoś proponuje posmarować rękę masłem i przekłuć pęcherz.", options: [
    { t: "Natychmiast chłodzę dłoń chłodną (nie lodowatą) bieżącą wodą przez 15–20 minut (zasada 15/15/15), zdejmuję pierścionki przed obrzękiem i zakładam jałowy opatrunek — bez maści i przekłuwania.", ok: true, fb: "Wzorowa pierwsza pomoc przy oparzeniach termicznych." },
    { t: "Smaruję masłem — to stary domowy sposób.", ok: false, fb: "Tłuszcz zatrzymuje ciepło w tkankach i grozi zakażeniem!" }
  ]},
  { id: "s23", title: "23. Stare CV z rekrutacji sprzed 3 lat", tag: "RODO • Retencja", intro: "W folderze na dysku leżą CV kandydatów z rekrutacji sprzed 3 lat. Nikt z nich nie wyraził zgody na przyszłe rekrutacje.", options: [
    { t: "Należy je trwale usunąć — zasada ograniczenia przechowywania (retencji) zabrania trzymania CV bez podstawy prawnej po zakończeniu rekrutacji.", ok: true, fb: "Prawidłowo! Brak zgody na przyszłe procesy oznacza obowiązek usunięcia danych." },
    { t: "Zostawiamy na wszelki wypadek — może kiedyś się przydadzą.", ok: false, fb: "Przechowywanie „na zapas” łamie art. 5 RODO." }
  ]},
  { id: "s24", title: "24. Pracownica w ciąży proszona o przeniesienie 8 kg pudła", tag: "BHP • Normy dźwigania", intro: "Magazynier prosi koleżankę w 5. miesiącu ciąży, żeby przeniosła pudło z ryzami papieru ważące ok. 8 kg.", options: [
    { t: "Reaguję — kobietom w ciąży nie wolno ręcznie podnosić ciężarów powyżej 3 kg (zarówno przy pracy stałej, jak i dorywczej!). Przenoszę pudło lub organizuję wózek/inną osobę.", ok: true, fb: "Znakomita znajomość norm dźwigania dla kobiet w ciąży (maks. 3 kg)." },
    { t: "8 kg to przecież poniżej normy 12 kg dla kobiet.", ok: false, fb: "12 kg dotyczy kobiet niebędących w ciąży! W ciąży bezwzględny limit to 3 kg." }
  ]},
  { id: "s25", title: "25. Spadający ciężki segregator tuż obok biurka (near miss)", tag: "BHP • Near Miss", intro: "Z uszkodzonej, przeładowanej półki spadł ciężki segregator centymetry od głowy pracownika. Nikomu nic się nie stało.", options: [
    { t: "To klasyczne zdarzenie potencjalnie wypadkowe (near miss) — zabezpieczamy półkę, zgłaszamy usterkę przełożonemu/BHP i usuwamy przyczynę, zanim dojdzie do wypadku.", ok: true, fb: "Świetna kultura bezpieczeństwa — reagujemy na sygnały ostrzegawcze przed urazem." },
    { t: "Skoro nikogo nie uderzył, to nie ma tematu.", ok: false, fb: "Ignorowanie near miss to najkrótsza droga do poważnego wypadku kolejnego dnia." }
  ]},
  { id: "s26", title: "26. Tabletki przeciwbólowe w apteczce zakładowej", tag: "BHP • Apteczka", intro: "Pracownika boli głowa i prosi o tabletkę z apteczki zakładowej. Chcesz dokupić paczkę leków przeciwbólowych do firmowej apteczki.", options: [
    { t: "Nie wkładamy leków doustnych do apteczki zakładowej! Pracownik nie ma uprawnień do ordynowania leków innym (ryzyko uczuleń/interakcji). Apteczka zawiera wyłącznie opatrunki i sprzęt ratunkowy (DIN 13157).", ok: true, fb: "Prawidłowo — apteczka BHP nie jest domową apteczką z tabletkami." },
    { t: "Oczywiście, kupuję leki na ból głowy i żołądek dla całej załogi.", ok: false, fb: "Podanie leku osobie uczulonej w pracy może skończyć się wstrząsem anafilaktycznym." }
  ]},
  { id: "s27", title: "27. Sprzeciw klienta wobec marketingu bezpośredniego", tag: "RODO • Art. 21", intro: "Klient pisze maila: „Wnoszę sprzeciw wobec wysyłania mi ofert marketingowych na podstawie Państwa prawnie uzasadnionego interesu”.", options: [
    { t: "Natychmiast i bezwarunkowo zaprzestajemy przetwarzania jego danych w celach marketingu bezpośredniego.", ok: true, fb: "Dokładnie tak! Art. 21 ust. 2–3 RODO nadaje sprzeciwowi marketingowemu charakter bezwzględny." },
    { t: "Wysyłamy mu jeszcze tylko ostatnią ofertę świąteczną.", ok: false, fb: "Po wniesieniu sprzeciwu nie wolno już wysłać żadnej wiadomości marketingowej." }
  ]},
  { id: "s28", title: "28. Zewnętrzna firma IT bez umowy powierzenia", tag: "RODO • Art. 28", intro: "Zatrudniacie zewnętrznego informatyka do zdalnego serwisowania serwera z bazą kadrową. Szef mówi: „Umowę RODO podpiszemy w przyszłym miesiącu, teraz niech już działa”.", options: [
    { t: "Przed przyznaniem dostępu do danych osobowych procesorowi należy zawrzeć umowę powierzenia przetwarzania danych (art. 28 RODO).", ok: true, fb: "Brak umowy powierzenia to częste i surowo karane naruszenie RODO." },
    { t: "Dla informatyków RODO nie obowiązuje, bo oni tylko naprawiają sprzęt.", ok: false, fb: "Nawet potencjalny wgląd w bazę danych podczas serwisu stanowi przetwarzanie danych!" }
  ]},
  { id: "s29", title: "29. Napad padaczkowy w biurze", tag: "BHP • Pierwsza pomoc", intro: "Osoba w poczekalni nagle upada i dostaje silnych drgawek. Ktoś próbuje włożyć jej ołówek między zęby, „żeby nie połknęła języka”.", options: [
    { t: "Powstrzymuję tę osobę! Niczego nie wkładamy do ust i nie krępujemy ruchów. Zabezpieczamy głowę przed urazami, odsuwamy twarde przedmioty, a po ustaniu drgawek układamy w pozycji bocznej bezpiecznej.", ok: true, fb: "Wzorowa wiedza z pierwszej pomocy — człowieka nie da się 'połknąć' własnym językiem, a przedmiot w ustach łamie zęby i grozi zadławieniem." },
    { t: "Pomagam włożyć przedmiot między zęby i przytrzymuję ręce z całej siły.", ok: false, fb: "Bardzo groźny mit! Prowadzi do urazów szczęki, zębów i kończyn." }
  ]},
  { id: "s30", title: "30. Gaszenie pożaru w zarodku i koc ratunkowy (2 etapy)", tag: "BHP • PPOŻ / NRC", intro: "W biurze zapalił się kosz na śmieci z papierem. Pożar jest mały (w zarodku), a za plecami masz wolne drzwi wyjściowe. Jak używasz gaśnicy?", options: [
    { t: "Zasada W-W-S-G: wyciągam zawleczkę, celuję w podstawę ognia (nie w czubki płomieni), ściskam dźwignię i gaszę ruchem zamiatającym.", ok: true, fb: "Perfekcyjna znajomość obsługi gaśnicy!" },
    { t: "Celuję jak najwyżej w dym i płomienie nad koszem.", ok: false, fb: "Strumień gaśniczy musi trafiać w źródło/podstawę ognia." }
  ], step2: { q: "Etap 2: Po ewakuacji na zewnątrz jest zimno, a jeden z poszkodowanych ma dreszcze. Którą stroną okrywasz go kocem ratunkowym (folią NRC)?", options: [
    { t: "Srebrną stroną do ciała (złotą na zewnątrz), aby zatrzymać ciepło organizmu.", ok: true, fb: "Tak! Srebrna strona do ciała chroni przed wychłodzeniem, a złota do ciała — przed przegrzaniem." },
    { t: "Złotą stroną do ciała, bo lepiej odbija ciepło do środka.", ok: false, fb: "Odwrotnie — złota strona do ciała służy do ochrony przed przegrzaniem." }
  ]}},
  { id: "s31", title: "31. Zgłoszenie sygnalisty o nieprawidłowościach", tag: "Sygnaliści • Compliance", intro: "Pracownik zgłasza wewnętrznym kanałem podejrzenie ustawiania przetargów. Kierownik żąda ujawnienia nazwiska zgłaszającego, „żeby go przenieść”.", options: [
    { t: "Podaję nazwisko kierownikowi — w końcu jest przełożonym.", ok: false, fb: "Naruszenie ustawy o ochronie sygnalistów! Ujawnienie tożsamości i działania odwetowe są zakazane." },
    { t: "Odmawiam ujawnienia tożsamości sygnalisty i przekazuję sprawę wyłącznie osobom upoważnionym do postępowania wyjaśniającego.", ok: true, fb: "Prawidłowo! Poufność i ochrona przed odwetem to fundament prawa o sygnalistach." }
  ]},
  { id: "s32", title: "32. Shadow AI — analiza umów w darmowym czacie", tag: "AI Act • ISO 27001", intro: "Kolega chce wkleić poufną umowę objętą NDA oraz cennik firmy do darmowego, publicznego modelu AI.", options: [
    { t: "Pozwalam — to oszczędzi pół godziny pracy.", ok: false, fb: "Ryzyko wycieku tajemnicy przedsiębiorstwa i naruszenia NDA (incydent Shadow AI)." },
    { t: "Blokuję wklejenie poufnych danych; dopuszczam wyłącznie zatwierdzone narzędzie firmowe lub pełną anonimizację bez tajemnic biznesowych.", ok: true, fb: "Wzorowa higiena bezpieczeństwa informacji i zgodność z polityką AI." }
  ]},
  { id: "s33", title: "33. Serwis maszyny bez blokady LOTO", tag: "BHP • LOTO", intro: "W warsztacie zacięła się maszyna. Technik mówi: „Wyłączyłem przyciskiem na panelu, szybko wsadzę rękę, nie ma sensu zakładać kłódki na rozłącznik”.", options: [
    { t: "Zgadzam się — skoro panel jest wyłączony, nic się nie stanie.", ok: false, fb: "Śmiertelne ryzyko przypadkowego uruchomienia lub uwolnienia energii zmagazynowanej!" },
    { t: "Zatrzymuję pracę i wymagam pełnej procedury LOTO: odcięcia zasilania, założenia indywidualnej kłódki i etykiety oraz sprawdzenia braku energii.", ok: true, fb: "Prawidłowo! Procedura Lockout/Tagout ratuje życie przy serwisie urządzeń." }
  ]},
  { id: "s34", title: "34. Kosztowny prezent od dostawcy przed przetargiem", tag: "Compliance • Etyka", intro: "Przedstawiciel firmy startującej w zapytaniu ofertowym przynosi Ci zegarek wartości 1500 zł.", options: [
    { t: "Przyjmuję prezent — to miły gest świąteczny.", ok: false, fb: "Klasyczny konflikt interesów i ryzyko korupcyjne!" },
    { t: "Uprzejmie odmawiam przyjęcia prezentu (zgodnie z polityką prezentową) i odnotowuję zdarzenie u przełożonego / w rejestrze Compliance.", ok: true, fb: "Profesjonalne zachowanie chroniące Ciebie i organizację." }
  ]},
  { id: "s35", title: "35. Agresywny i krzyczący petent przy okienku", tag: "Wellbeing • Deeskalacja", intro: "Do biura wchodzi wzburzony klient, podnosi głos, uderza ręką w ladę i żąda załatwienia sprawy poza kolejnością.", options: [
    { t: "Zaczynam krzyczeć jeszcze głośniej, żeby pokazać, kto tu rządzi.", ok: false, fb: "Eskalacja krzyku zwiększa agresję i ryzyko ataku fizycznego." },
    { t: "Zachowuję spokojny, niski ton głosu i bezpieczny dystans, wyznaczam jasną granicę („chcę pomóc, gdy będziemy rozmawiać spokojnie”) i w razie eskalacji wzywam wsparcie.", ok: true, fb: "Skuteczna technika deeskalacji chroniąca bezpieczeństwo pracownika." }
  ]},
  { id: "s36", title: "36. Jednorazowa krytyka a mobbing", tag: "Prawo pracy • Mobbing", intro: "Przełożony kulturalnie zwrócił pracownikowi uwagę na dwa błędy w raporcie i poprosił o poprawę. Pracownik pyta, czy to już mobbing.", options: [
    { t: "Tak — każda krytyka ze strony szefa to mobbing.", ok: false, fb: "Nie! Rzeczowe egzekwowanie obowiązków służbowych nie jest mobbingiem." },
    { t: "Wyjaśniam, że mobbing wymaga uporczywego i długotrwałego nękania/poniżania (art. 94³ KP); pojedyncza, merytoryczna uwaga jest prawem przełożonego.", ok: true, fb: "Precyzyjne rozróżnienie między mobbingiem a normalnym zarządzaniem." }
  ]}
];

// Rejestracja Testu Prawda / Fałsz (20 pytań)
window.SAFEHUB_DATA.quizzes.push({
  key: "tf",
  navLabel: "⚡ Prawda / Fałsz (20)",
  title: "Prawda / Fałsz — Rozgrzewka (20 pytań)",
  isTF: true,
  questions: [
    { q: "Pracodawca może całkowicie przenieść swoją odpowiedzialność za stan BHP na zewnętrzną firmę BHP.", a: false, exp: "Fałsz! Odpowiedzialność pracodawcy z art. 207 KP jest bezwarunkowa." },
    { q: "Po każdej godzinie pracy przy monitorze ekranowym przysługuje co najmniej 5 minut przerwy wliczanej do czasu pracy.", a: true, exp: "Prawda — dotyczy osób pracujących przy monitorze min. połowę dobowego wymiaru czasu pracy." },
    { q: "Podczas pożaru można szybko zjechać windą, jeśli w budynku jest jeszcze prąd.", a: false, exp: "Fałsz! Podczas alarmu pożarowego obowiązuje bezwzględny zakaz korzystania z wind." },
    { q: "Środki ochrony zbiorowej (ŚOZ) mają pierwszeństwo przed środkami ochrony indywidualnej (ŚOI).", a: true, exp: "Prawda — zawsze najpierw chronimy grupę (osłony, balustrady, wentylacja), a dopiero potem indywidualnie." },
    { q: "Zwykła odzież robocza (np. fartuch chroniący przed kurzem) to to samo co Środek Ochrony Indywidualnej (ŚOI).", a: false, exp: "Fałsz! Odzież robocza nie chroni przed zagrożeniami życia i zdrowia tak jak ŚOI ze znakiem CE." },
    { q: "Badania kontrolne lekarskie są obowiązkowe po zwolnieniu chorobowym trwającym dłużej niż 30 dni.", a: true, exp: "Prawda — wynikają wprost z art. 229 Kodeksu pracy." },
    { q: "W apteczce zakładowej (DIN 13157) należy trzymać zapas tabletek przeciwbólowych dla pracowników.", a: false, exp: "Fałsz! W apteczce zakładowej nie wolno przechowywać leków doustnych." },
    { q: "Płonący olej na patelni (pożar grupy F) najlepiej szybko zalać zimną wodą.", a: false, exp: "Fałsz! Zalanie płonącego tłuszczu wodą powoduje gwałtowny wyrzut płomieni." },
    { q: "Srebrna strona folii NRC (koca ratunkowego) skierowana do ciała chroni poszkodowanego przed wychłodzeniem.", a: true, exp: "Prawda — srebrna do ciała grzeje, złota do ciała chroni przed przegrzaniem." },
    { q: "Wypadek zbiorowy to taki, w którym poszkodowane zostały co najmniej dwie osoby w tym samym zdarzeniu.", a: true, exp: "Prawda — definicja ustawowa wypadku zbiorowego." },
    { q: "RODO chroni również dane osobowe właścicieli jednoosobowych działalności gospodarczych (JDG).", a: true, exp: "Prawda — JDG to osoba fizyczna, w przeciwieństwie do spółki z o.o. czy S.A." },
    { q: "Dane spseudonimizowane (z oddzielnym kluczem) przestają być danymi osobowymi i nie podlegają RODO.", a: false, exp: "Fałsz! Tylko nieodwracalna anonimizacja wyłącza dane spod RODO." },
    { q: "Zgoda jest jedyną legalną podstawą przetwarzania danych osobowych w RODO.", a: false, exp: "Fałsz! Art. 6 RODO wymienia 6 równorzędnych podstaw (m.in. umowa, obowiązek prawny, interes publiczny)." },
    { q: "Naruszenie ochrony danych powodujące ryzyko dla praw osób zgłasza się do Prezesa UODO maksymalnie w ciągu 72 godzin.", a: true, exp: "Prawda — art. 33 RODO." },
    { q: "Samo przechowywanie pliku z danymi na dysku (bez jego otwierania) jest już przetwarzaniem danych w rozumieniu RODO.", a: true, exp: "Prawda — definicja przetwarzania obejmuje również przechowywanie i usuwanie." },
    { q: "Informacja o stanie zdrowia lub niepełnosprawności to dana szczególnej kategorii (art. 9 RODO).", a: true, exp: "Prawda — podlega zaostrzonej ochronie." },
    { q: "W Polsce dziecko może samodzielnie wyrazić zgodę na przetwarzanie danych w mediach społecznościowych od 16. roku życia.", a: true, exp: "Prawda — poniżej 16 lat zgodę wyraża rodzic lub opiekun prawny." },
    { q: "Prawo do bycia zapomnianym (art. 17) zmusza firmę do natychmiastowego skasowania faktury VAT na żądanie klienta.", a: false, exp: "Fałsz! Obowiązek prawny przechowywania dokumentacji podatkowej wyłącza prawo do usunięcia." },
    { q: "Służba BHP jest obowiązkowa u pracodawcy zatrudniającego powyżej 100 pracowników.", a: true, exp: "Prawda — a Komisja BHP powyżej 250 pracowników." },
    { q: "Podczas napadu padaczkowego należy włożyć poszkodowanemu twardy przedmiot między zęby.", a: false, exp: "Fałsz! To szkodliwy mit — niczego nie wkładamy do ust poszkodowanego." }
  ]
});

// Rejestracja Egzaminu Łączonego (25 pytań ze wszystkich modułów)
(function registerMixedExam() {
  const byKey = key => (window.SAFEHUB_DATA.quizzes.find(q => q.key === key) || { questions: [] }).questions;
  const bhp = byKey("bhp");
  const rodo = byKey("rodo");
  const ext = byKey("ext");
  const mixQuestions = [
    bhp[0], rodo[2], bhp[5], rodo[5], bhp[7],
    rodo[8], bhp[11], rodo[10], bhp[12], rodo[14],
    bhp[16], rodo[16], bhp[18], rodo[18], bhp[20],
    rodo[19], bhp[22], rodo[21], bhp[23], rodo[23],
    ext[3], ext[5], ext[8], ext[9], ext[13]
  ].filter(Boolean);

  if (mixQuestions.length) {
    window.SAFEHUB_DATA.quizzes.push({
      key: "mix",
      navLabel: "🏆 Egzamin Łączony (25)",
      title: "Egzamin Łączony: BHP + RODO + Compliance (25 pytań)",
      isTF: false,
      questions: mixQuestions
    });
  }
})();
