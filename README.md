# Mini Rezäpt

E chlii, privati Rezäpt-App für iPhone und iPad. Lauft offline vom Home-Bildschirm.

## Iirichte

1. Adresse in Safari uftue, «Teilen» > «Zum Home-Bildschirm».
2. App starte, «Face ID iirichte (neue Schlüssel)».
3. Uf em iPad: «Vorhandene Schlüssel bruuche», dänn de Export vom iPhone importiere.

Voraussetzig: iOS/iPadOS 18.4 oder neuer, iCloud-Schlüsselbund iigschaltet.

## Empfang uf emne andere Grät

`empfang.html` im Browser vom Laptop ufmache: churz **ogy.de/dx1k** (lauft uf `minirezaept.github.io/rezaept/empfang.html` wiiter). Bruucht nume en aktuelle Browser und e Webcam, kei Installation. Die Siite speicheret nüt und schickt nüt is Internet.

## Neui Version

1. In `index.html`: `VERSION`, `AENDERIGE` und `.NOTES` nachfüehre; in `empfang.html` d'Version im Kommentar.
2. In `sw.js`: `VERSION` uf di gliich Versionsnummere setze.
3. Dateie ufelade. D'App meldet sich sälber mit «Neui Version … bereit» (cha bis 10 Minute gah).
4. I de App «Jetzt lade» und under «Iistellige» > «Über» d'Version kontrolliere.

## Änderige

### 0.9.4 (22.12.2026)
- Passwort-Aazeig: iibetteti, guet läsbari Schrifte (0 dureggstriche, I, l und 1 klar verschiede): Atkinson Hyperlegible Mono (Standard), Red Hat Mono, Noto Sans Mono; i de Iistellige wählbar
- Farbe nach Zeicheart und Vierergruppe, beides ii- und usschaltbar (Standard ii); gilt pro Grät
- Verfahre «Mini Rezäpt» rechnet neu mit 200'000 Durchgäng und git drum immer anderi Passwörter als LessPass
- Update: nach «Jetzt lade» chunnt «Neustart erforderlich» mit Chnopf «Neustart», nach 5 Sekunde startet d'App sälber neu
- Empfangssiite mit de gliiche Schrift, Farbe und Vierergruppe
- CSP: `font-src data:` für di iibettete Schrifte
- Schrifte under SIL Open Font License 1.1 (Atkinson Hyperlegible Mono: The Atkinson Hyperlegible Mono Project Authors; Red Hat Mono: The Red Hat Project Authors; Noto Sans Mono: The Noto Project Authors)

### 0.9.3 (22.12.2026)
- Neu pro Konto: Verfahre «LessPass» (Standard) oder «Mini Rezäpt» mit nume 16 eifache Sonderzeiche `+*%&/()=?!,.-;:_`
- «Mini Rezäpt»-Konte berechnet nume die App oder s Python-Rezäpt, nöd di offiziell LessPass-App

### 0.9.2 (18.12.2026)
- Churzi Adrässe für d'Empfangssiite: ogy.de/dx1k (`EMPFANG_KURZ` in `index.html`), langi Adrässe als Ersatz
- Content-Security-Policy als Meta-Tag in `index.html` (Abhärtig); alli Funktione prüeft

### 0.9.1 (18.12.2026)
- Sende: Adrässe vo de Empfangssiite gross aazeigt (Platz für Kurz-URL: `EMPFANG_KURZ` in `index.html`)
- QR-Code 20 s, mit «+20 s» verlängerbar bis 1 min
- Empfangssiite: Aaleitig zum Zieh mit de Muus, ehrliche Hinwiis zur Zwüscheablag, Warnig bim Schliesse

### 0.9.0 (18.12.2026)
- Neu: «sende» schickt es Passwort verschlüsslet per QR-Code a de Laptop (Siite `empfang.html`)
- Kopiere und Sende: immer nume eis Passwort, bi zwei fragt d'App weles
- Bibliotheke: jsQR 1.4.0 (Apache-2.0), qrcode-generator 1.4.4 (MIT)

### 0.8.0 (08.12.2026)
- «Master-Passwort» und «Ergänzig Master-Passwort» statt Hauptpasswort und frische Teil
- Gspeicherete Teil: Aazeig neu Aafang*...*Änd
- (i) bi jedem Fäld mit Erklärig und Biispil
- Hilf: LessPass gnauer erklärt, Link uf lesspass.com, was d'App zuesätzlich bietet

### 0.7.1 (07.12.2026)
- D'App prüeft sälber uf Updates und fröget, bevor si e neui Version ladet
- Knopf «Nach Update sueche» under Über

### 0.7.0 (07.12.2026)
- Drei Sprooche: English, Deutsch, Schwiizerdütsch
- Inne klari Begriff, d Startsiite bliibt es Rezäpt
- Suffix zuesätzlich zum Präfix
- Export-Balke gääl und rot mit Erklärig
- Hilf-Bereich
- Liste drucke

### 0.6.0 (07.12.2026)
- Prüeft d'iOS-Version (mindestens 18.4)

### 0.5.0 (07.12.2026)
- Symbol unde bündig mit em Inhalt
- Rezäpt zuemache oder sperre leert d'Zwüscheablag
- «Zuetate lösche» statt «vergässe»
- Durchgang mit − und +

### 0.4.0 (07.12.2026)
- Türe-Symbol zum Sperre
- Runds + wieder unde rächts
- X obe rächts statt Knöpf zum Schliesse
- Rezäpt: Lösche unde links, Stift unde rächts
- Bim Bearbeite fragt s X nach, wänn öppis gänderet isch

### 0.3.0 (07.12.2026)
- Rezäpt vom Tag als Startbildschirm
- Obe rächts + (Neus Rezäpt, Import) und Zahnrad; Schloss unde links
- Import: doppleti Titel chömed mit Datum dezue
- Zletscht gänderet im Rezäpt
- Iistellige vereinfacht

### 0.2.0 (07.12.2026)
- Neue Name «Mini Rezäpt», alles uf Züritüütsch
- Vorrat und frischi Zuetate
- aaluege und iipacke direkt mit Face ID, Ziit iistellbar
- Pflichtfälder Titel, Chuchi, Choch; Warnig bi Änderige
- Import obe rächts mit «ergänze» oder «alles ersetze»
- Rezäpt vom Tag, Schwingbäse als Symbol

### 0.1.0 (04.12.2026)
- Erschte Prototyp
