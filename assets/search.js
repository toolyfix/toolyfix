/* Toolyfix Suche: unscharfe Suche mit Tippfehler-Toleranz (z. B. "calclatr" findet Rechner). */
(function () {
  var DATA = [{"u":"/tools/wortzaehler","n":"Wörter zählen","d":"Wörter, Zeichen, Sätze und Lesezeit live zählen.","i":"📝","c":"Text & Schreiben","k":"wörter zählen wortanzahl word counter wortzahl hausarbeit text länge lesezeit","p":15},{"u":"/tools/zeichenzaehler","n":"Zeichenzähler","d":"Zeichen zählen und Limits für X, SMS & Google prüfen.","i":"🔢","c":"Text & Schreiben","k":"zeichen zählen buchstaben zählen character counter letters limit sms twitter instagram meta description","p":10},{"u":"/tools/fallkonverter","n":"Groß- und Kleinschreibung","d":"Text in klein, GROSS oder Satzschreibung umwandeln.","i":"Aa","c":"Text & Schreiben","k":"groß kleinschreibung großbuchstaben kleinbuchstaben case converter uppercase lowercase caps lock"},{"u":"/tools/fetter-text-generator","n":"Fetter Text Generator","d":"8 Unicode-Textstile für Instagram, WhatsApp & Co.","i":"<strong>B</strong>","c":"Text & Schreiben","k":"fett schreiben fette schrift bold text instagram whatsapp schriftart fonts kursiv"},{"u":"/tools/alphabetisch-sortieren","n":"Alphabetisch Sortieren","d":"Listen sortieren, mit deutschen Sortierregeln.","i":"🔠","c":"Text & Schreiben","k":"abc sortieren alphabet a bis z liste sort list duplikate entfernen"},{"u":"/tools/blindtext-generator","n":"Blindtext Generator","d":"Lorem Ipsum und deutscher Platzhaltertext erzeugen.","i":"📝","c":"Text & Schreiben","k":"lorem ipsum fülltext dummy text platzhalter"},{"u":"/tools/deutsches-woerterbuch","n":"Deutsches Wörterbuch","d":"Bedeutung, Wortart & Beispiele nachschlagen.","i":"📖","c":"Text & Schreiben","k":"wörterbuch bedeutung dictionary definition wort duden synonym"},{"u":"/tools/unregelmaessige-verben","n":"Unregelmäßige Verben","d":"Deutsch & Englisch: Liste, Suche und Trainer.","i":"📚","c":"Text & Schreiben","k":"verben irregular verbs englisch grammatik präteritum partizip"},{"u":"/tools/zahlen-schreiben","n":"Zahlen schreiben","d":"Zahl in Worte, Euro, Ordnungszahlen, Römische Zahlen.","i":"🔢","c":"Text & Schreiben","k":"zahl in worten number to words scheck betrag römische zahlen"},{"u":"/tools/anagramm-finder","n":"Anagramm Finder","d":"Echte deutsche Wörter aus denselben Buchstaben finden.","i":"🔤","c":"Text & Schreiben","k":"anagramm buchstaben wörter finden scrabble rätsel anagram"},{"u":"/tools/abkuerzungen-generator","n":"Abkürzungen Generator","d":"Akronyme erstellen oder Backronym-Ideen finden.","i":"AG","c":"Text & Schreiben","k":"abkürzung akronym acronym kürzel backronym"},{"u":"/tools/buchstabiertafel","n":"Buchstabiertafel","d":"DIN 5009 (Städte & Vornamen) und NATO-Alphabet.","i":"🔤","c":"Text & Schreiben","k":"buchstabieren nato alphabet din 5009 spelling telefon"},{"u":"/tools/morsecode-uebersetzer","n":"Morsecode Übersetzer","d":"Text in Morsecode, mit Ton, Licht und Tabelle.","i":"📡","c":"Text & Schreiben","k":"morse morsecode morsealphabet translator"},{"u":"/tools/binaer-uebersetzer","n":"Binär Übersetzer","d":"Text und Zahlen in Binärcode umwandeln.","i":"01","c":"Text & Schreiben","k":"binär binärcode binary translator nullen einsen dezimal umrechnen"},{"u":"/tools/ascii-art-generator","n":"ASCII Art Generator","d":"Text oder Foto in ASCII-Kunst umwandeln.","i":"▓▒░","c":"Text & Schreiben","k":"ascii art text banner bild zu text ascii code tabelle"},{"u":"/tools/kommaliste-umwandeln","n":"Spalte in Kommaliste","d":"Excel-Spalte als Kommaliste, SQL-IN oder JSON.","i":"📋","c":"Text & Schreiben","k":"komma liste excel spalte csv sql comma separated"},{"u":"/tools/slug-generator","n":"Slug Generator","d":"Titel in saubere URL-Slugs umwandeln.","i":"/#","c":"Text & Schreiben","k":"slug url permalink seo wordpress"},{"u":"/tools/prozentrechner","n":"Prozentrechner","d":"Prozent, Rabatt, Mehrwertsteuer und Veränderung.","i":"％","c":"Rechner für Alltag, Schule & Job","k":"prozent rechner percent percentage calculator rabatt mwst mehrwertsteuer brutto netto","p":20},{"u":"/tools/dreisatz-rechner","n":"Dreisatz Rechner","d":"Proportional, umgekehrt und Mehrsatz mit Rechenweg.","i":"🧮","c":"Rechner für Alltag, Schule & Job","k":"dreisatz rechner rule of three verhältnis proportional calculator","p":8},{"u":"/tools/durchschnitt-rechner","n":"Durchschnitt Rechner","d":"Mittelwert, Median, Modus & gewichteter Durchschnitt.","i":"➗","c":"Rechner für Alltag, Schule & Job","k":"durchschnitt mittelwert notendurchschnitt average mean median calculator noten","p":8},{"u":"/tools/gleichungen-loesen","n":"Gleichungen Lösen","d":"Lineare und quadratische Gleichungen lösen.","i":"√x","c":"Rechner für Alltag, Schule & Job","k":"gleichung lösen rechner equation solver mathe mitternachtsformel pq formel quadratisch calculator"},{"u":"/tools/flaechenrechner","n":"Flächenrechner","d":"Fläche & Umfang für 8 Formen, mit Einheitenwahl.","i":"📐","c":"Rechner für Alltag, Schule & Job","k":"fläche quadratmeter qm m2 area calculator rechner kreis rechteck"},{"u":"/tools/altersrechner","n":"Altersrechner","d":"Exaktes Alter, nächster Geburtstag, Sternzeichen.","i":"🎂","c":"Rechner für Alltag, Schule & Job","k":"alter rechner wie alt bin ich age calculator geburtstag geburtsdatum","p":10},{"u":"/tools/pace-rechner","n":"Pace Rechner","d":"Laufpace, Zielzeit, Distanz und Splits berechnen.","i":"🏃","c":"Rechner für Alltag, Schule & Job","k":"pace laufen running tempo marathon calculator rechner km"},{"u":"/tools/kuechen-umrechner","n":"Küchen-Umrechner","d":"Tassen, ml, Gramm, Backofen und Backform umrechnen.","i":"🍳","c":"Rechner für Alltag, Schule & Job","k":"küche cups gramm umrechnen kochen backen tassen löffel unit converter calculator rechner"},{"u":"/tools/beton-kies-rechner","n":"Beton-, Kies- & Schüttgut-Rechner","d":"Menge in m³, Tonnen und Säcken, Zement für Beton.","i":"🏗️","c":"Rechner für Alltag, Schule & Job","k":"beton kies sand fundament concrete calculator rechner m3"},{"u":"/tools/dateigroesse-rechner","n":"Dateigröße- & Datenrate-Rechner","d":"MB in GB, Downloadzeit, Bitrate, Speicherbedarf.","i":"💾","c":"Rechner für Alltag, Schule & Job","k":"dateigröße mb gb kb umrechnen download file size calculator rechner"},{"u":"/tools/seitenverhaeltnis-rechner","n":"Seitenverhältnis Rechner","d":"Aspect Ratio berechnen, mit Presets & Vorschau.","i":"⬜","c":"Rechner für Alltag, Schule & Job","k":"seitenverhältnis aspect ratio 16:9 pixel auflösung calculator rechner"},{"u":"/tools/digitaluhr","n":"Digitaluhr","d":"Weltzeit, 12/24h-Format und Vollbildmodus.","i":"🕐","c":"Zeit & Datum","k":"uhrzeit uhr clock digital time weltzeit"},{"u":"/tools/wecker-online","n":"Wecker Online","d":"Mehrere Alarme, Wiederholung, Schlummerfunktion.","i":"⏰","c":"Zeit & Datum","k":"wecker alarm alarm clock wecken"},{"u":"/tools/timer-stoppuhr","n":"Stoppuhr & Timer","d":"Stoppuhr mit Runden, Timer mit Alarm, Vollbild.","i":"⏱️","c":"Zeit & Datum","k":"stoppuhr timer stopwatch countdown zeit messen küchentimer","p":15},{"u":"/tools/countdown-timer","n":"Countdown Timer","d":"Tage bis Weihnachten, Urlaub oder Hochzeit live zählen.","i":"⏳","c":"Zeit & Datum","k":"countdown tage bis weihnachten silvester urlaub days until"},{"u":"/tools/geburtstags-countdown","n":"Geburtstags Countdown","d":"Live-Countdown bis zum nächsten Geburtstag, teilbar.","i":"🎈","c":"Zeit & Datum","k":"geburtstag countdown birthday tage bis"},{"u":"/tools/datumsrechner","n":"Datumsrechner","d":"Tage addieren, Tage zwischen Daten, Werktage.","i":"🗓️","c":"Zeit & Datum","k":"datum rechner tage zwischen zwei daten date calculator werktage fristen days between","p":12},{"u":"/tools/kalender-generator","n":"Kalender Generator","d":"Monats- und Jahreskalender mit Feiertagen je Bundesland.","i":"📅","c":"Zeit & Datum","k":"kalender calendar drucken feiertage 2026 2027 kalenderwochen"},{"u":"/tools/zeitstempel-umrechner","n":"Zeitstempel & Datumsformate","d":"Unix-Zeit in Datum, Zeitzonen, ISO 8601, Excel.","i":"🕐","c":"Zeit & Datum","k":"timestamp unix zeitstempel epoch datum umrechnen"},{"u":"/tools/bild-komprimieren","n":"Bild verkleinern (KB)","d":"Bilder auf Zielgröße in KB komprimieren, ohne Upload.","i":"🖼️","c":"Bilder, Audio & Dateien","k":"bild verkleinern komprimieren image compress resize foto kb jpg png reduce","p":15},{"u":"/tools/bild-konvertieren","n":"Bild konvertieren","d":"JPG, PNG, WebP, AVIF, BMP, TIFF und SVG umwandeln.","i":"🖼️","c":"Bilder, Audio & Dateien","k":"bild konvertieren umwandeln jpg png webp image converter format"},{"u":"/tools/hintergrund-entfernen","n":"Hintergrund Entfernen","d":"Bildhintergrund per KI entfernen, ohne Upload.","i":"✂️","c":"Bilder, Audio & Dateien","k":"hintergrund entfernen freistellen background remover remove bg transparent"},{"u":"/tools/papierformate-din-a","n":"Papierformate DIN A","d":"A0 bis A10, B- und C-Reihe in mm, Zoll und Pixel.","i":"📄","c":"Bilder, Audio & Dateien","k":"din a4 a3 a5 papierformat paper size größe cm"},{"u":"/tools/dateien-umbenennen","n":"Dateien Umbenennen","d":"Mehrere Dateien umbenennen, Download als ZIP.","i":"📁","c":"Bilder, Audio & Dateien","k":"dateien umbenennen rename files batch mehrere"},{"u":"/tools/audio-schneiden","n":"Audio Schneiden","d":"Audio zuschneiden mit Wellenform, per Drag & Drop.","i":"🎵","c":"Bilder, Audio & Dateien","k":"audio mp3 schneiden kürzen cutter trim klingelton"},{"u":"/tools/pdf-zu-url","n":"PDF zu URL","d":"PDF in Vorschau-Link, Data-URI und Embed-Code wandeln.","i":"🔗","c":"Bilder, Audio & Dateien","k":"pdf link url teilen einbetten embed"},{"u":"/tools/balkendiagramm-erstellen","n":"Balkendiagramm Erstellen","d":"Eigene Daten als Diagramm, Export als PNG/SVG.","i":"📊","c":"Bilder, Audio & Dateien","k":"diagramm balkendiagramm chart bar chart graph grafik"},{"u":"/tools/eigene-handschrift","n":"Eigene Handschrift Erstellen","d":"Buchstaben zeichnen, Text in deiner Schrift erstellen.","i":"✍️","c":"Bilder, Audio & Dateien","k":"handschrift schrift font handwriting"},{"u":"/tools/alter-schaetzen-kamera","n":"Alter Schätzen per Kamera","d":"KI schätzt dein Alter per Webcam oder Foto.","i":"📷","c":"Bilder, Audio & Dateien","k":"alter schätzen kamera ki age guess face wie alt sehe ich aus"},{"u":"/tools/lebenslauf-generator","n":"Lebenslauf Generator","d":"Tabellarischen Lebenslauf erstellen, als PDF speichern.","i":"📄","c":"Dokumente & Business","k":"lebenslauf cv resume bewerbung vorlage","p":10},{"u":"/tools/email-signatur-generator","n":"E-Mail Signatur Generator","d":"Professionelle Signatur erstellen, HTML kopieren.","i":"✉️","c":"Dokumente & Business","k":"email signatur signature outlook gmail"},{"u":"/tools/abwesenheitsnotiz-generator","n":"Abwesenheitsnotiz Generator","d":"Out-of-Office-Text für Outlook & Gmail erstellen.","i":"📧","c":"Dokumente & Business","k":"abwesenheitsnotiz out of office urlaub automatische antwort"},{"u":"/tools/urkunden-generator","n":"Urkunden Generator","d":"Urkunden gestalten, drucken oder als PDF speichern.","i":"🏅","c":"Dokumente & Business","k":"urkunde zertifikat certificate vorlage drucken"},{"u":"/tools/firmennamen-generator","n":"Firmennamen Generator","d":"Namensideen mit direktem Domain-Check-Link.","i":"🏢","c":"Dokumente & Business","k":"firmenname name generator business name gründen startup"},{"u":"/tools/passwort-generator","n":"Passwort-Generator","d":"Sichere, zufällige Passwörter direkt erstellen.","i":"🔑","c":"Dokumente & Business","k":"passwort password generator sicher kennwort","p":10},{"u":"/tools/json-formatter","n":"JSON-Formatter","d":"JSON validieren und übersichtlich formatieren.","i":"{ }","c":"Code, Web & SEO","k":"json formatter validator beautify prettify"},{"u":"/tools/csv-zu-json","n":"CSV in JSON","d":"CSV und JSON umwandeln, mit deutschem Zahlenformat.","i":"🔄","c":"Code, Web & SEO","k":"csv json converter umwandeln excel"},{"u":"/tools/base64-kodieren-dekodieren","n":"Base64 Kodieren & Dekodieren","d":"Text oder Dateien in Base64 umwandeln.","i":"B64","c":"Code, Web & SEO","k":"base64 encode decode kodieren dekodieren"},{"u":"/tools/cron-generator","n":"Cron Generator","d":"Cron-Ausdrücke erstellen und auf Deutsch erklären.","i":"⚙️","c":"Code, Web & SEO","k":"cron cronjob crontab expression"},{"u":"/tools/robots-txt-generator","n":"robots.txt Generator & Tester","d":"robots.txt erstellen und URLs prüfen.","i":"🤖","c":"Code, Web & SEO","k":"robots txt crawler seo"},{"u":"/tools/open-graph-checker","n":"Open Graph Checker","d":"OG-Tags prüfen und Social-Media-Vorschau ansehen.","i":"🔍","c":"Code, Web & SEO","k":"open graph og tags vorschau social preview"},{"u":"/tools/link-generator","n":"Link Generator","d":"Mailto, WhatsApp, Maps, Teilen-Links und iFrame.","i":"🔗","c":"Code, Web & SEO","k":"link whatsapp link mailto maps generator"},{"u":"/tools/css-farbverlauf-generator","n":"CSS Farbverlauf Generator","d":"Linear, radial und conic Gradients mit Code & PNG.","i":"🌈","c":"Code, Web & SEO","k":"css farbverlauf gradient"},{"u":"/tools/farbwaehler","n":"Farbwähler","d":"HEX, RGB, HSL & Kontrast-Check auf einen Blick.","i":"🎨","c":"Code, Web & SEO","k":"farbe farbwähler color picker hex rgb farbcode"},{"u":"/tools/farbpalette-generator","n":"Farbpalette Generator","d":"Farbschemata aus einer Basisfarbe erstellen.","i":"🟦","c":"Code, Web & SEO","k":"farbpalette color palette farbschema farben"},{"u":"/tools/barcode-generator","n":"Barcode Generator","d":"Code128, EAN-13, UPC & mehr erstellen.","i":"▮▯","c":"Code, Web & SEO","k":"barcode ean code128 erstellen generator"},{"u":"/tools/barcode-scanner","n":"Barcode Scanner","d":"Barcode oder QR-Code per Kamera oder Foto scannen.","i":"📷","c":"Code, Web & SEO","k":"barcode scanner qr code scannen lesen"},{"u":"/tools/wuerfel-online","n":"Würfel Online","d":"W4 bis W100, mehrere Würfel, mit Verlauf.","i":"🎲","c":"Spiele & Zufall","k":"würfel dice würfeln w6 w20 roll kniffel würfel halten pasch statistik"},{"u":"/tools/muenzwurf","n":"Münzwurf","d":"Kopf oder Zahl mit Animation, Best-of und Statistik.","i":"🪙","c":"Spiele & Zufall","k":"münze kopf oder zahl coin flip toss"},{"u":"/tools/entscheidungsrad","n":"Entscheidungsrad","d":"Glücksrad für Entscheidungen, mit Gewichtung.","i":"🎡","c":"Spiele & Zufall","k":"glücksrad entscheidungsrad wheel spin zufall namen auslosen"},{"u":"/tools/bingo-karten-generator","n":"Bingo Karten Generator","d":"Zahlen- oder Wörter-Bingo, mehrere Karten, druckfertig.","i":"🎟️","c":"Spiele & Zufall","k":"bingo karten cards drucken"},{"u":"/tools/cps-test","n":"CPS Test","d":"Klicks pro Sekunde messen, mit Rang und Bestwerten.","i":"🖱️","c":"Spiele & Zufall","k":"cps klicks pro sekunde click test speed"},{"u": "/blog/wie-viele-cps-sind-gut", "n": "Ratgeber: Wie viele CPS sind gut?", "d": "Artikel im Toolyfix Blog", "i": "📖", "c": "Blog", "k": "cps test wie viele cps sind gut klicks pro sekunde durchschnitt cps weltrekord jitter click butterfly click drag click cps erhöhen minecraft pvp klicktest maus", "b": 1}, {"u": "/blog/binaercode-binaersystem", "n": "Ratgeber: Binärcode und Binärsystem", "d": "Artikel im Toolyfix Blog", "i": "📖", "c": "Blog", "k": "binärcode binaercode binärsystem dualsystem binärzahlen dezimal in binär umrechnen binär in dezimal bit byte ascii alphabet hexadezimal ich liebe dich binär", "b": 1}, {"u": "/blog/morsealphabet", "n": "Ratgeber: Morsealphabet", "d": "Artikel im Toolyfix Blog", "i": "📖", "c": "Blog", "k": "morsealphabet morsecode morsezeichen tabelle a bis z sos morsen lernen morse zahlen umlaute punkt strich ich liebe dich morsecode taschenlampe", "b": 1}, {"u":"/blog/wuerfel-wahrscheinlichkeit","n":"Ratgeber: Würfel Wahrscheinlichkeit","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"wuerfel wahrscheinlichkeit 6 wuerfeln mindestens eine 6 pasch augensumme 2 wuerfel 3 wuerfel kniffel wahrscheinlichkeit mensch aergere dich nicht online wuerfel fair stochastik","b":1},{"u":"/blog/wecker-klingelt-nicht","n":"Ratgeber: Wecker klingelt nicht","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"wecker klingelt nicht iphone android handy wecker leise verschlafen wecker online browser schlummertaste schlafzyklus","b":1},{"u":"/blog/whatsapp-fett-schreiben","n":"Ratgeber: WhatsApp fett schreiben","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"whatsapp fett schreiben kursiv durchgestrichen instagram linkedin fett schreiben bio formatierung unicode","b":1},{"u":"/blog/pq-formel","n":"Ratgeber: pq-Formel und Mitternachtsformel","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"pq formel mitternachtsformel abc formel quadratische gleichungen loesen diskriminante mathe hausaufgaben fehler probe vieta","b":1},{"u":"/blog/pace-tabelle","n":"Ratgeber: Pace Tabelle","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"pace tabelle pace berechnen laufen kmh min km laufband zielzeit 5 km 10 km halbmarathon marathon sub 2 sub 4","b":1},{"u":"/blog/buchstabiertafel-din-5009","n":"Ratgeber: Buchstabiertafel DIN 5009","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"buchstabiertafel din 5009 staedte aachen anton nato alphabet buchstabieren telefon email umlaute passwort","b":1},{"u":"/blog/gluecksrad-online-drehen","n":"Ratgeber: Glücksrad online drehen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"gluecksrad online drehen entscheidungsrad zufallsrad namen auslosen gewinnspiel instagram gewinner ziehen schule schueler zufaellig fair","b":1},{"u":"/blog/unregelmaessige-verben-englisch","n":"Ratgeber: Unregelmäßige Verben Englisch","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"unregelmaessige verben englisch irregular verbs liste tabelle simple past past participle 3 formen get got gotten lernen ueben vokabeltest","b":1},{"u":"/blog/timer-online-stellen","n":"Ratgeber: Timer online stellen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"timer online stellen countdown alarm pomodoro 25 minuten eier kochen kuechentimer intervall tabata stoppuhr alexa google","b":1},{"u":"/blog/zahlen-in-worten-schreiben","n":"Ratgeber: Zahlen in Worten schreiben","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"zahlen in worten ausschreiben schreiben eins ein eine hundert einhundert million betrag in worten scheck vertrag ordnungszahlen jahreszahl","b":1},{"u":"/blog/beton-berechnen","n":"Ratgeber: Beton berechnen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"beton berechnen kubikmeter m3 saecke fertigbeton fundament zaunpfosten gartenhaus punktfundament mischen zement kies frost winter","b":1},{"u":"/blog/quadratmeter-berechnen","n":"Ratgeber: Quadratmeter berechnen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"quadratmeter qm m2 flaeche berechnen raum wohnflaeche dachschraege woflv wandflaeche farbe laminat verschnitt l form","b":1},{"u":"/blog/din-a4-groesse-papierformate","n":"Ratgeber: DIN A4 Größe und Papierformate","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"din a4 groesse masse cm mm pixel zoll a3 a5 a6 papierformat letter umschlag c4 c5 din lang falten standardbrief gewicht kopierer prozent","b":1},{"u":"/blog/hintergrund-entfernen-bild-freistellen","n":"Ratgeber: Hintergrund entfernen und Bild freistellen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"hintergrund entfernen freistellen transparent png webp weiss amazon passfoto bewerbungsfoto iphone paint photoshop haare","b":1},{"u":"/blog/cups-in-gramm-umrechnen","n":"Ratgeber: Cups in Gramm umrechnen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"cups gramm cup tasse amerikanische rezepte backen fahrenheit celsius natron backpulver mehl","b":1},{"u":"/blog/sicheres-passwort-erstellen","n":"Ratgeber: Sicheres Passwort erstellen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"passwort sicher passphrase passkey 2fa passwort manager gehackt","b":1},{"u":"/blog/prozentrechnung-dreisatz-durchschnitt","n":"Ratgeber: Prozentrechnung, Dreisatz & Durchschnitt","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"prozent dreisatz durchschnitt mathe","b":1},{"u":"/blog/datum-berechnen-tage-alter-werktage","n":"Ratgeber: Datum berechnen, Tage & Werktage","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"datum tage werktage alter fristen","b":1},{"u":"/blog/excel-daten-umwandeln","n":"Ratgeber: Excel Daten umwandeln","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"excel csv json kommaliste","b":1},{"u":"/blog/zeichen-zaehlen-woerter-zaehlen","n":"Ratgeber: Zeichen & Wörter zählen","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"zeichen wörter zählen limits","b":1},{"u":"/blog/bilder-fuer-webseite-optimieren","n":"Ratgeber: Bilder für Webseite optimieren","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"bilder optimieren webseite webp ladezeit","b":1},{"u":"/blog/lebenslauf-erstellen-signatur-abwesenheitsnotiz","n":"Ratgeber: Lebenslauf, Signatur & Abwesenheitsnotiz","d":"Artikel im Toolyfix Blog","i":"📖","c":"Blog","k":"lebenslauf signatur abwesenheitsnotiz bewerbung","b":1}];

  // Englische und umgangssprachliche Begriffe auf deutsche Suchwörter abbilden
  var SYN = { calculator: 'rechner', calc: 'rechner', rechnen: 'rechner', converter: 'umwandeln', convert: 'umwandeln',
    image: 'bild', images: 'bild', picture: 'bild', photo: 'bild', foto: 'bild', fotos: 'bild', bilder: 'bild',
    word: 'wörter', words: 'wörter', wort: 'wörter', text: 'text', count: 'zählen', counter: 'zählen',
    time: 'zeit', clock: 'uhr', date: 'datum', color: 'farbe', colour: 'farbe', farben: 'farbe',
    password: 'passwort', resume: 'lebenslauf', cv: 'lebenslauf', percent: 'prozent', percentage: 'prozent',
    compress: 'komprimieren', resize: 'verkleinern', dice: 'würfel', coin: 'münze', timer: 'timer' };
  var STOP = { online: 1, kostenlos: 1, gratis: 1, free: 1, tool: 1, tools: 1, der: 1, die: 1, das: 1, und: 1, mit: 1,
    für: 1, fur: 1, ein: 1, eine: 1, zu: 1, in: 1, von: 1, the: 1, a: 1, an: 1, of: 1, to: 1, for: 1, toolyfix: 1, generator: 1 };

  function norm(s) {
    return String(s).toLowerCase()
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function toks(s) { var n = norm(s); return n ? n.split(' ') : []; }

  // Damerau-Levenshtein (mit Vertauschungen), bricht früh ab
  function dist(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    var p2 = [], p = [], c = [], i, j;
    for (j = 0; j <= lb; j++) p[j] = j;
    for (i = 1; i <= la; i++) {
      c = [i]; var lo = i;
      for (j = 1; j <= lb; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c[j] = v; if (v < lo) lo = v;
      }
      if (lo > max) return max + 1;
      p2 = p; p = c;
    }
    return p[lb];
  }
  function allowed(len) { return len <= 3 ? 0 : len <= 5 ? 1 : len <= 8 ? 2 : 3; }

  // Punkte für 1 Suchwort gegen 1 Index-Wort
  function scoreTok(q, t) {
    if (q === t) return 100;
    if (t.indexOf(q) === 0) return q.length >= 2 ? 85 : 30;
    if (q.length >= 5 && t.length > q.length && t.slice(-q.length) === q) return 90; // Wortende: prozent|rechner
    if (q.length >= 3 && t.indexOf(q) > 0) return 65;
    var max = allowed(q.length);
    if (!max) return 0;
    var d = dist(q, t, max);
    if (d <= max) return 60 - d * 10;
    if (t.length > q.length) {            // Tippfehler beim Wortanfang: "rechnr" in "rechnerei"
      d = dist(q, t.slice(0, q.length), max);
      if (d <= max) return 50 - d * 10;
    }
    // Teilwort in zusammengesetzten Wörtern: "rechner" in "prozentrechner", "calc" ohne Vokale usw.
    if (q.length >= 5) {
      for (var k = 1; k + q.length - 1 <= t.length; k++) {
        d = dist(q, t.substr(k, q.length), Math.max(1, max - 1));
        if (d <= Math.max(1, max - 1)) return 40 - d * 8;
      }
    }
    return 0;
  }

  // Index vorbereiten
  DATA.forEach(function (it, i) {
    it.nt = toks(it.n); it.kt = toks(it.k + ' ' + it.c + ' ' + it.d); it.o = i;
  });

  function search(q) {
    var qt = toks(q).filter(function (t) { return !STOP[t]; });
    if (!qt.length) return [];
    var qs = qt.map(function (t) {
      var alts = [t];
      for (var s in SYN) { if (s === t || (t.length >= 4 && dist(t, s, allowed(t.length)) <= allowed(t.length))) alts.push(norm(SYN[s])); }
      return alts;
    });
    var res = [];
    DATA.forEach(function (it) {
      var total = 0, ok = 0;
      qs.forEach(function (alts) {
        var best = 0;
        alts.forEach(function (a, ai) {
          var pen = ai ? 0.85 : 1;
          it.nt.forEach(function (t) { best = Math.max(best, scoreTok(a, t) * 1.3 * pen); });
          it.kt.forEach(function (t) { best = Math.max(best, scoreTok(a, t) * pen); });
        });
        if (best > 0) ok++;
        total += best;
      });
      if (ok === qs.length || (qs.length > 2 && ok >= qs.length - 1)) {
        res.push({ it: it, s: total + (it.p || 0) - (it.b ? 25 : 0) - it.o * 0.01 });
      }
    });
    res.sort(function (a, b) { return b.s - a.s; });
    // schwache Zufallstreffer ausblenden
    if (res.length) { var top = res[0].s; res = res.filter(function (r) { return r.s >= top * 0.6; }); }
    return res.slice(0, 8).map(function (r) { return r.it; });
  }
  window.tfSearch = search;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CSS = '.tf-search{position:relative;flex:1;max-width:380px;margin-left:20px}' +
    '.tf-search input{width:100%;font:inherit;font-size:.95rem;padding:10px 14px 10px 38px;border:1px solid var(--border,#E4E2DB);border-radius:999px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%236B6B6B%27 stroke-width=%272%27%3E%3Ccircle cx=%277%27 cy=%277%27 r=%275.5%27/%3E%3Cpath d=%27m11 11 4 4%27/%3E%3C/svg%3E") no-repeat 14px 50%;color:var(--ink,#1A1A1A);-webkit-appearance:none;appearance:none}' +
    '.tf-search input:focus{outline:none;border-color:var(--primary,#1D3557);box-shadow:0 0 0 3px rgba(29,53,87,.15)}' +
    '.tf-search input::-webkit-search-cancel-button{cursor:pointer}' +
    '.tf-sr{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--border,#E4E2DB);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.14);z-index:9000;padding:6px;max-height:70vh;overflow:auto;text-align:left}' +
    '.tf-sr a{display:flex;gap:10px;align-items:center;padding:9px 10px;border-radius:8px;color:var(--ink,#1A1A1A);text-decoration:none}' +
    '.tf-sr a.on,.tf-sr a:hover{background:#eef1f6}' +
    '.tf-sr .ic{flex:none;width:32px;height:32px;border-radius:8px;background:#FBF1DD;display:flex;align-items:center;justify-content:center;font-size:1rem}' +
    '.tf-sr b{display:block;font-size:.95rem;font-weight:600}.tf-sr small{display:block;color:var(--ink-soft,#6B6B6B);font-size:.8rem;line-height:1.35}' +
    '.tf-sr .nh{padding:12px 10px;color:var(--ink-soft,#6B6B6B);font-size:.9rem}.tf-sr .nh a{display:inline;padding:0;color:var(--primary,#1D3557);text-decoration:underline}' +
    '.tf-sr .hint{padding:6px 10px 4px;font-size:.75rem;color:var(--ink-soft,#6B6B6B)}' +
    '.tf-search.big{max-width:640px;margin:26px 0 0}.tf-search.big input{font-size:1.08rem;padding:15px 18px 15px 44px;background-position:17px 50%;box-shadow:0 2px 10px rgba(0,0,0,.05)}' +
    '@media(max-width:639px){.site-header .container{flex-wrap:wrap;gap:12px}.site-header .tf-search{order:3;flex-basis:100%;max-width:none;margin-left:0}}';

  function attach(box) {
    var input = box.querySelector('input'), list = document.createElement('div'), cur = -1, items = [];
    list.className = 'tf-sr'; list.hidden = true; list.id = 'tfsr' + Math.random().toString(36).slice(2, 7);
    list.setAttribute('role', 'listbox');
    input.setAttribute('aria-controls', list.id); input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    box.appendChild(list);
    function close() { list.hidden = true; cur = -1; input.setAttribute('aria-expanded', 'false'); }
    function mark() {
      var a = list.querySelectorAll('a[data-r]');
      for (var i = 0; i < a.length; i++) a[i].classList.toggle('on', i === cur);
      if (a[cur]) a[cur].scrollIntoView({ block: 'nearest' });
    }
    function render() {
      var q = input.value.trim();
      if (!q) { close(); return; }
      items = search(q); cur = items.length ? 0 : -1;
      if (!items.length) {
        list.innerHTML = '<div class="nh">Kein Tool zu „' + esc(q) + '“ gefunden. <a href="/#text">Alle Tools ansehen</a></div>';
      } else {
        list.innerHTML = items.map(function (it, i) {
          return '<a data-r href="' + it.u + '" role="option"><span class="ic">' + esc(it.i) + '</span><span><b>' + esc(it.n) + '</b><small>' + esc(it.d) + '</small></span></a>';
        }).join('') + '<div class="hint">↑ ↓ zum Wählen, Enter zum Öffnen</div>';
      }
      list.hidden = false; input.setAttribute('aria-expanded', 'true'); mark();
    }
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (input.value.trim()) render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); cur = (cur + 1) % items.length; mark(); }
      else if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); cur = (cur - 1 + items.length) % items.length; mark(); }
      else if (e.key === 'Escape') { close(); input.blur(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (!input.value.trim()) return;
        if (list.hidden) render();
        if (items[cur]) location.href = items[cur].u;
      }
    });
    box.addEventListener('submit', function (e) { e.preventDefault(); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
    return input;
  }

  function init() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var boxes = document.querySelectorAll('form.tf-search'), first = null;
    for (var i = 0; i < boxes.length; i++) { var inp = attach(boxes[i]); if (!first || boxes[i].classList.contains('big')) first = inp; }
    // Suche aus der Adresse übernehmen (?q=…)
    var m = location.search.match(/[?&]q=([^&]+)/);
    if (m && first) { first.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); first.focus(); first.dispatchEvent(new Event('input')); }
    // "/" fokussiert die Suche
    document.addEventListener('keydown', function (e) {
      var t = e.target.tagName;
      if (e.key === '/' && t !== 'INPUT' && t !== 'TEXTAREA' && t !== 'SELECT' && !e.target.isContentEditable && first) { e.preventDefault(); first.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
