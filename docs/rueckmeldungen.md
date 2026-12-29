# Mattenzeit: Rückmeldungen zum Prototyp

Gesammelte Rückmeldungen aus den Tests. App: https://fgrab.github.io/mattenzeit/

---

## Übersicht

Aufwand: **S** = klein, **M** = mittel, **L** = groß. Die Nummern in Klammern verweisen auf die Abschnitte unten.

### Version 4.0 ✅ umgesetzt
Entwürfe: https://claude.ai/artifact/EhWjh17b6A27FTXxoYEz2n
- **Startbildschirm nach Variante A** („Training zuerst“): blaue Trainingskarte mit Übungen, Dauer und Tagesform direkt darin, großer Start-Knopf
- **Wochenring aus Variante B** statt der Tageskreise: „2 von 3 Trainings“, Minuten diese Woche, Wochen in Folge mit erreichtem Ziel
- **„Dein Fortschritt“ darunter:** Übung mit dem größten Fortschritt seit dem Einstufungstest (mit Kurve), Bauchumfang mit Gewicht nur als Trend, „Erreicht“-Kachel (Aufstiege, neue Haltezeiten, Bestwerte), Hinweis auf den nächsten Test
- **Einstellungen hinter dem Zahnrad** (17): Profil & Ziele direkt bearbeiten (16), Training (Tempo, Leise, Tempo vorgeben), Ansagen (Sprache, Restzeit, Kopfhörer-Taste), Startbildschirm (Körperwerte anzeigen), Daten
- **Erinnerung an die Sicherung** wöchentlich / alle 2 Wochen / aus, „Jetzt sichern?“ nach dem Feedback, wenn fällig (15)
- **App-Symbol Variante 2** (Kniebeuge auf Kobaltblau) für alle Größen (12)
- **Datenlücken schließen** für saubere Kurven: tatsächlich gemachte Wiederholungen (vom Tempo-Coach gezählt), Lernsatz-Markierung und Tempo-Stufe pro Training speichern

### Version 4.2 ✅ umgesetzt
- ✅ **Obergrenzen im Einstufungstest (20):** Glute Bridge 30, Unterarmstütz 2 Min., Einbeinstand 60 s, Liegestütze 50; „Maximum erreicht“, Ergebnis als „30+“
- ✅ **Schwerere Testvarianten für Sportliche (20):** einbeinige Glute Bridge (neue Übung, auch als Trainingsstufe), Seitstütz statt Unterarmstütz; wird angeboten, wenn die Obergrenze erreicht wurde
- ✅ **Englisch als zweite Sprache (19):** Texte in eine Übersetzungstabelle, Sprache automatisch nach Handy-Einstellung plus Umschalter, Sprachausgabe und Zahlwörter je Sprache, alle 20 Übungen inkl. Körper-Checkliste übersetzen

### Version 4.3 ✅ umgesetzt
- ✅ **Mess-Rhythmus mit Morgen-Erinnerung (22):** Gewicht wöchentlich, Bauchumfang alle 2 Wochen; Karte „Heute früh messen?“ nur morgens; nach geschafftem Wochenziel Hinweis auf Messung am nächsten Morgen; einstellbar
- ✅ **Bestwerte im Alltag (13):** letzter Satz als Bestwert-Versuch im Takt, alle 2–3 Wochen pro sicherer Übung, überspringbar, hebt die Trainingsmenge bei Bedarf an
- ✅ **Fitness-Einordnung der Testergebnisse (11):** vier Stufen pro Test, Stärke/ausbaufähig, freiwillige Angabe zum Geschlecht, Takt-Tests grob eingeordnet
- ✅ **Updates beim Öffnen automatisch einspielen (21):** bereitliegende neue Version direkt beim Start laden; nur während Training oder Test weiterhin der Hinweis „Neu laden“

### Version 4.4 ✅ umgesetzt
- ✅ **Ansagen ohne Taktbruch (23):** Bewegungswort zuerst, Ansage direkt dahinter ohne Extra-Pause („Runter, Halbzeit“, „Runter, die letzte“); bei „Zügig“ verkürzt
- ✅ **Verlauf mit Erfolgen (24):** nach Entwurf A („Erfolge oben“), Zeitleiste „Meilensteine“ aus Entwurf B unter „Mehr“; alle Kacheln (Verlauf und Startbildschirm) öffnen eine Detailansicht mit Verlauf
- ✅ **Kalorien grob schätzen (25):** Intensitätsfaktor (aus Gesamt-Anstrengung) × Gewicht × Dauer, „ca. … kcal“ in der Zusammenfassung und als Wochensumme, als Schätzung gekennzeichnet

### Version 4.5 ✅ umgesetzt
- ✅ **Absteigende Sätze je nach Rundenzahl (26):** z. B. 20 – 18 bei 2 Runden, 20 – 17 – 15 bei 3 Runden; Ansage „Runde 3, etwas weniger“; Feedback bezieht sich auf die erste Runde
- ✅ **Bestwert-Versuch immer in Runde 2 (27):** vergleichbare Bedingungen; bei 3 Runden danach für diese Übung leichte Runde 3 (ca. halbe Menge); bei nur 1 Runde kein Versuch

### Version 4.6 ✅ umgesetzt
- ✅ **Bestwert-Versuch und Test ohne längere Pausen (28):** Zahl ersetzt das „Hoch“ („Runter … Drei … Runter … Vier“), gleicher Takt wie im Training
- ✅ **Seitenwechsel pro Übung (29):** eigene Ansage und Wechselzeit (Weltbeste Dehnung: anderes Bein nach vorn; Bulgarische Kniebeuge: anderer Fuß auf den Stuhl; Ausfallschritt: kurz „Andere Seite“ …)
- ✅ **Letzte Trainings ansehen (30):** jeder Satz in Reihenfolge gespeichert; im Verlauf unter „Mehr“ Liste mit Details
- ✅ **Wochenziel anteilig (31):** nicht geschaffte Wochen anteilig gefüllt, z. B. „2/3“
- ✅ **Übungen für die Klimmzugstange (32):** Hängen, Negativer Klimmzug, Klimmzug als Fortsetzung der Zieh-Kette; Stufenlogik springt über nicht verfügbare Geräte
- ✅ **Hinweise auf eine iOS-Version aus der App entfernen (33):** bleiben nur hier in der Dokumentation

### Version 4.7 ✅ umgesetzt
Entwürfe Körperkarte: dritte Reihe auf https://claude.ai/artifact/EhWjh17b6A27FTXxoYEz2n
- ✅ **Ankündigung beim Zählen (34):** vor Bestwert-Versuch und Takt-Test: „Statt ‚Hoch‘ sage ich die Zahl: Runter, eins. Runter, zwei.“ (mit Haltezeit: „Hoch, Halten, eins“)
- ✅ **Seitenwechsel Weltbeste Dehnung länger (35):** 6 s, Ansage „zurück in den Stand, dann das andere Bein nach vorn, Hände innen neben den Fuß“
- ✅ **Muskeln sichtbar machen (36):** Muskel-Schilder pro Übung (kräftig = Hauptarbeit, hell = arbeitet mit) in Übungsdetail und Einweisung; Körperkarte vorn/hinten im Übungsdetail; „Muskeln diese Woche“ im Verlauf unter „Mehr“ mit eingefärbter Karte, Hinweis auf kaum trainierte Bereiche und Sätzen je Bereich
- ✅ **Lücken in der Muskelabdeckung geschlossen (37):** neue Übungen Pike-Liegestütz, Wadenheben, seitliches Beinheben, Bird Dog; neue Bewegungsmuster „Schultern“ (Pike-Liegestütz) und „Waden & Hüfte“ (Wadenheben und seitliches Beinheben im Wechsel); Bird Dog als Stufe 2 der Rumpf-Kette

### Version 4.8 ✅ umgesetzt
- ✅ **Fehler: Kettlebell überspringt Hüftbeuge-Stufe (38):** Der Knopf „Ich habe eine Kettlebell“ ändert die Hüftbeuge nicht mehr; übersprungene Stufe wird einmalig repariert (zurück auf Good Morning, wenn die noch nicht ausgereizt war)
- ✅ **Tisch-Rudern als Zieh-Einstieg (39):** Mit Band startet die Zieh-Kette bei Band-Rudern, mit Tisch bei Tisch-Rudern; Superman nur noch ohne beides oder bei Schulterbeschwerden (unterer Rücken ist über Good Morning und Bird Dog abgedeckt)
- ✅ **Sanfte Steigerung bei Dauer-„fordernd“ (40):** nach 6-mal „fordernd“ in Folge (sauber, ohne Schmerz) fragt das Feedback „Nächstes Mal eine mehr versuchen?“ bzw. „5 Sekunden länger?“; Antwort sperrt die Frage für 2 Wochen
- ✅ **Finisher wächst mit (41):** Bergsteiger/Hampelmann nutzen die gelernte Dauer; einmalig begrenzt auf zuletzt gemacht + 5 s
- ✅ **Mess-Erinnerung auch abends (42):** nach einem Training ab mittags Hinweis „Morgen früh messen?“, wenn Gewicht oder Bauchumfang fällig sind
- ✅ **Training an Apple Health senden (43):** Einstellungen → Apple Health mit Anleitung für den Kurzbefehl; Knopf „An Apple Health senden“ in der Zusammenfassung und in jedem Trainingsdetail, übergibt Startzeit, Minuten und kcal als drei Zeilen (4.8.1: Zeilen statt Semikolon, weil sich „;“ in Kurzbefehle nicht eintragen ließ). Gewicht und Bauchumfang noch nicht

### Version 4.9 ✅ umgesetzt
- ✅ **Liegestütze im Vergleich (44):** Rückgang gegenüber einem Test ohne Takt wird neutral gezeigt, mit Hinweis „andere Messart, neue Ausgangsbasis“ (ebenso Glute Bridge)
- ✅ **Kniebeugen-Test ohne Trainings-Takt (45):** Text und Ansage „eigenes Tempo, so zügig du sauber kannst“, vor dem Start „Diesmal ohne Takt“, bei 30 und 10 Sekunden „Tempo halten“; Ergebnis bekommt eine Markierung, damit der Vergleich mit älteren Tests einen Hinweis zeigt
- ✅ **Schwerere Variante gleich im Test (46):** bei erreichtem Maximum (Glute Bridge, Stütz) bietet die App direkt die schwerere Variante an; deren Ergebnis zählt

### Version 5.0 ✅ umgesetzt
- ✅ **Superman getrennt von der Hüftbeuge (47):** Superman wechselt sich mit Good Morning bzw. Kreuzheben ab, nie beide im selben Training; das Muster heißt jetzt „Rücken & Po“
- ✅ **Bestwert-Versuch ohne zu frühen Deckel (48):** Grenze beim Dreifachen der Vorgabe, mindestens beim Doppelten des Übungsmaximums; alte Werte am Deckel zeigen „+“
- ✅ **Leichteres Training nach zweimal 9–10 (49):** 80 % der Menge, kein Bestwert-Versuch, Hinweis auf „Heute“; „Passt“ und „Zu leicht“ erhöhen danach nicht
- ✅ **Echtes Ziehen (50):** einarmiges Kettlebell-Rudern in der Zieh-Kette; Superman zählt nicht mehr als Ziehen, dadurch erscheint die Band-Empfehlung
- ✅ **Seitlicher Rumpf früher (51):** Seitstütz ab 15 Sekunden im Wechsel mit dem Unterarmstütz (Pallof-Press noch nicht)
- ✅ **Mehr Auswahl (52):** Kettlebell-Kreuzheben vor der einbeinigen Glute Bridge, Liegestütz mit erhöhten Füßen, Band-Schulterdrücken im Wechsel mit Pike-Liegestütz
- ✅ **Aussprache englischer Übungsnamen (53):** die deutsche Stimme bekommt eine Lautschrift, der Bildschirm bleibt gleich; „Namen anhören“ in den Einstellungen
- ✅ **Nebenbei behoben:** Nach dem ersten Einstufungstest rutschte die Rumpf-Stufe beim nächsten Start um eins nach oben

### Offen, aufsteigend nach Aufwand
| # | Punkt | Aufwand | Nutzen | Bemerkung |
|---|---|---|---|---|
| 1 | Kopfhörer-Taste als „Geschafft“ (5) | M | hoch | Als Versuch in 3b eingebaut (Schalter auf „Heute“); Rückmeldung vom iPhone ausstehend |
| 2 | „So nicht“-Figur in der Seitenansicht (2) | M | mittel | Eine Fehler-Pose pro Übung |
| 3 | Sync mit eigenem Server auf dem NAS (7) | M–L | hoch | Braucht Docker, HTTPS und Zugriff von unterwegs |
| 4 | Figuren in 3D mit Front- und Schrägansicht (2) | L | hoch | Erst mit 4–5 Übungen ausprobieren |
| 5 | Hinweise mit passender Ansicht verknüpfen (2) | L | hoch | Setzt 3D voraus |
| 6 | Sprachbefehle, Apple Health, Apple Watch, iCloud-Sync (5, 7) | L | hoch | Nur mit nativer iOS-App sinnvoll |

### Erledigt
- **Version 5.0:** Rücken und Ziehen neu geordnet (47, 50); Bestwert-Grenze (48); leichteres Training nach zweimal 9–10 (49); Seitstütz im Wechsel (51); vier neue Übungen (50, 52)
- **Version 4.9:** Testvergleich bei anderer Messart neutral (44); Kniebeugen-Test mit „eigenes Tempo“ (45); schwerere Variante gleich im Test (46)
- **Version 4.8:** Kettlebell-Stufenfehler behoben (38); Zieh-Kette startet beim verfügbaren Rudern (39); Rückfrage „eine mehr?“ nach längerem „fordernd“ (40); Finisher wachsen mit (41); Mess-Hinweis nach dem Training (42); Trainings über Kurzbefehl an Apple Health (43)
- **Version 4.7.1:** Übungsansicht aus dem Verlauf ließ sich auf dem iPhone nicht mehr schließen (Blatt sprang nach unten, Schließen nicht erreichbar). Jetzt bleiben Titel, Schließen und Figur oben stehen, das Blatt startet immer oben, die Seite dahinter scrollt nicht mehr mit
- **Version 4.7:** Zählmodus wird vorher angekündigt (34); längerer Seitenwechsel bei der Weltbesten Dehnung (35); Muskel-Schilder, Körperkarte und Wochenübersicht der Muskeln (36); Pike-Liegestütz, Wadenheben, seitliches Beinheben, Bird Dog und die Muster „Schultern“ und „Waden & Hüfte“ (37)
- **Version 4.6:** Zählmodus ohne längere Pausen (28); Seitenwechsel mit eigener Ansage und Dauer pro Übung (29); „Letzte Trainings“ mit allen Sätzen in Reihenfolge (30); Wochenziel anteilig gefüllt (31); Hängen, Negativer Klimmzug, Klimmzug für die Klimmzugstange, Stufenlogik überspringt fehlende Geräte (32); iOS-Hinweise aus der App entfernt (33)
- **Version 4.5:** absteigende Sätze (100 / 88 / 75 %) mit Ansage „Runde 3, etwas weniger“, Planübersicht zeigt die Menge pro Runde (26); Bestwert-Versuch immer in Runde 2, bei 3 Runden danach halbe Menge zum Ausklingen, bei 1 Runde kein Versuch (27)
- **Version 4.4:** „Halbzeit“/„die letzte“ direkt an das Bewegungswort gehängt, keine längere Pause mehr (23); neuer Verlauf mit „Deine Erfolge“, Übungen mit Kurve, „Mehr“ inkl. Meilensteinen, Detailansichten mit Diagrammen für Körperwerte (Gewicht als Trendlinie plus Einzelwerte), Wochen/Kalorien, Tests, Stufen und jede Übung, auch vom Startbildschirm aus (24); Kalorien grob geschätzt in Zusammenfassung und Verlauf (25)
- **Version 4.3:** Updates werden beim Öffnen automatisch eingespielt (21); Mess-Rhythmus mit Morgen-Karte, Hinweis nach geschafftem Wochenziel, keine vorausgefüllten Messfelder mehr, Messungen am selben Tag werden zusammengeführt (22); Bestwerte im Alltag (13); Fitness-Einordnung der Testergebnisse mit freiwilliger Angabe zum Geschlecht (11)
- **Version 4.2:** Englisch als zweite Sprache (automatisch nach Handy-Sprache, Umschalter in den Einstellungen; Oberfläche, Ansagen, alle Übungen inkl. Körper-Checkliste und Tests) (19); Test-Obergrenzen und schwerere Varianten, neue Übung einbeinige Glute Bridge (20)
- **Version 4.1:** Ton beim Start freigegeben, Wiedergabe-Modus gegen den Stummschalter, „Ton testen“ in den Einstellungen (18.1); Pause-Knopf in jeder Phase, automatische Pause beim Verlassen der App (18.2); Halten bis 3 s ohne Zählen (18.3); „Halbzeit“ und „Noch eine“ zwischen den Wiederholungen statt vor dem „Runter“ (18.4); Ausfallschritt mit eigenem Takt für den Schritt (18.5)
- **Version 4.0:** neuer Startbildschirm (Training zuerst, Wochenring, Fortschritt seit dem Einstufungstest, Körperwerte mit Gewicht nur als Trend, „Erreicht“), Einstellungen hinter dem Zahnrad inkl. Profil & Ziele (16, 17), Sicherungs-Erinnerung wöchentlich/2 Wochen/aus mit „Jetzt sichern?“ nach dem Training (15), App-Symbol Kniebeuge (12), Protokoll der tatsächlich gemachten Wiederholungen, Lernsätze und Tempo pro Training
- **Prototyp 3d:** Körper-Checkliste „Genau erklärt“ für alle 20 Übungen (Kopf bis Fuß inkl. Atmung), Antippen hebt die Stelle an der Figur hervor, „Woran du merkst, dass es richtig ist“ und leichtere Varianten (14c)
- **Prototyp 3c:** Fünf Rückmelde-Stufen mit „Fordernd“ (bleibt gleich) und sofortiger Vorschau der Wirkung (14a), Tempo-Stufen ruhig/normal/zügig, „normal“ zügiger als vorher (14b), Weltbeste Dehnung genauer beschrieben inkl. leichterer Variante (14c), Haltezeit wird hochgezählt: „Halten, zwei, drei, und runter“ (14d)
- **Prototyp 2:** Sprachansagen mit Fortschritt, Restzeit und Ausgangsposition (3, 6), Halte-Rhythmus (4), ganzer Bildschirm als „Geschafft“ (5), Profil und Einstufungstest (1)
- **Prototyp 3b:** Tempo-Coach für alle Wiederholungsübungen mit automatischem Weiter und Seitenwechsel (4, 5), Liegestütze und Glute Bridge im Test im Takt mit automatischem Zählen (10), Vorher-Nachher beim Wiederholungstest inkl. Körperwerte; erreichte Trainingsstände sinken durch den Test nicht (1), Datenmodell sync-fähig: IDs, Zeitstempel, Änderungszeitpunkte pro Bereich, Geräte-ID (7), Kopfhörer-Taste als Versuch (5)
- **Prototyp 3a „Echt testbar“:** installierbare Web-App mit Offline-Betrieb und App-Symbol (12), Bildschirm bleibt an (9), Sicherung/Wiederherstellung und Kopieren/Einfügen (7), mehrere Ziele (8), Haltezeit im Bridge-Test (10), BMI und Taille-zu-Größe (11), Hinweis bei neuer Version

---

## 1. Einstieg: Profil und Einstufungstest
**Status:** umgesetzt (Profil und Einstufungstest in Prototyp 2, Vorher-Nachher beim Wiederholungstest in 3b)

**Profil (alles überspringbar, später nachtragbar)**
- Vorname (Ansprache, auch in der Sprachansage)
- Größe, Gewicht, optional Alter
- Bauchumfang, mit kurzer Anleitung: morgens, nüchtern, auf Höhe des Bauchnabels, entspannt ausatmen
- Ziel: allgemein fitter / Kraft / Beweglichkeit / Rücken / abnehmen
- Einschränkungen: Knie, Rücken, Schulter → Übungen ausschließen oder ersetzen
- Realistische Trainings pro Woche: 2 / 3 / 4

**Einstufungstest (zählt als erstes Training, ca. 10 Min.)**
- Max. Liegestütze (oder Knie-Liegestütze) → Drücken
- Max. Kniebeugen in 60 s → Kniebeuge
- Unterarmstütz halten → Rumpf
- Glute Bridge max. Wiederholungen → Hüftbeuge
- Einbeinstand mit geschlossenen Augen → Einbeinig
- Vorbeuge im Stand → Mobilität

Daraus: Startstufe und Startdosis pro Bewegungsmuster.

**Wiederholung alle 4–6 Wochen**
- Fester „Testtag“, ein paar Tage vorher angekündigt
- Vorher-Nachher-Ansicht (z. B. „Liegestütze 12 → 18, Bauchumfang 94 → 91 cm“)
- Testergebnisse korrigieren den Plan, falls das Feedback zu vorsichtig war

Ziel: Einstieg max. 2 Min. Fragen + ca. 10 Min. Test.

---

## 2. Strichmännchen aus mehreren Perspektiven
**Status:** offen

- Figuren grundsätzlich beibehalten (kommen gut an)
- Zusätzlich zur Seitenansicht eine **Frontansicht** und eine **Schrägansicht** (ca. 45°)
- Technisch: Gelenkpositionen in 3D statt 2D speichern, dann lassen sich beliebige Blickwinkel daraus berechnen
- Bedienung: 2–3 feste Ansichten zum Antippen, optional frei drehen per Wischen
- **Jeder Technikhinweis bekommt seine passende Ansicht.** Tippt man auf „Knie zeigen in Richtung Zehen“, springt die Figur in die Frontansicht und die Knie werden farbig hervorgehoben
- Standardansicht pro Übung = die Ansicht, in der der wichtigste Hinweis am besten zu sehen ist
- Frontansicht besonders wichtig für: Kniebeuge, Goblet Squat, Ausfallschritt, Bulgarische Kniebeuge, Kettlebell-Swing, Glute Bridge
- Ansicht von oben nur, wo sie wirklich hilft (z. B. Fußstellung)
- Typische Fehler als **zweite, rot markierte Figur** zeigen („so nicht“)

---

## 3. Fortschritt per Sprachansage
**Status:** in Prototyp 2 umgesetzt

- Bei jedem Wechsel ansagen: „Übung 8 von 9“
- Besondere Ansagen: „Halbzeit“, „Letzte Runde“, „Letzte Übung“
- Ansage in der Pause, zusammen mit „Als Nächstes: …“

---

## 4. Halten und Tempo per Stimme anleiten
**Status:** umgesetzt (Halte-Rhythmus in Prototyp 2, Tempo-Coach für alle Wiederholungsübungen in 3b; Swing bewusst ohne Takt)

- Übungen bekommen eine **Haltezeit** an der entscheidenden Stelle, z. B. Glute Bridge oben, Superman oben, Kniebeuge unten (pausiert)
- Stimme zählt mit: „Halten … 3, 2, 1 … und runter“
- Haltezeit passt sich an: Anfang 2 s, steigt mit dem Feedback auf 3, 4, 5 s. Neben Wiederholungen und Gewicht ist das ein zusätzlicher Weg zur Steigerung
- Ausbaustufe **Tempo-Coach**: Die Stimme gibt jede Wiederholung vor („runter … halten … hoch … 1“, „… 2“). Dann weiß die App, wann der Satz fertig ist, und geht **automatisch** weiter, ganz ohne Tippen
- Abschaltbar für alle, die ihr eigenes Tempo wollen

---

## 5. Freihändige Bedienung
**Status:** großer Tippbereich (2) und automatisches Weiter (3b) umgesetzt; Kopfhörer-Taste als Versuch in 3b; Sprachbefehle offen (native App)

Ziel: nicht aus der Übung heraus zum Handy auf dem Boden gehen müssen.

- **Sprachbefehle:** „Geschafft“, „Weiter“, „Pause“, „Nochmal“, „Überspringen“
  - In der nativen iOS-App gut machbar: Spracherkennung direkt auf dem Gerät, hört nur auf wenige Befehlswörter
  - Als Web-App auf dem iPhone nur eingeschränkt: Mikrofon muss erlaubt sein, Erkennung bricht ab, Atemgeräusche stören
- **Kopfhörer-Taste** (AirPods antippen, Kabel-Fernbedienung) = „Geschafft/Weiter“. Funktioniert auch in einer Web-App, sehr zuverlässig
- **Automatisch weiter** durch den Tempo-Coach (siehe Punkt 4) und bei Zeitübungen ohnehin
- **Großer Tippbereich:** ganzer Bildschirm als „Geschafft“-Taste, kein kleiner Knopf
- **Apple Watch:** Tippen am Handgelenk (spätere iOS-Version)

---

## 6. Sprachansagen neu aufbauen
**Status:** in Prototyp 2 umgesetzt

**Was der Prototyp heute sagt**
- Pausenbeginn: „Pause. Als Nächstes: [Übung]. [erster Technikhinweis].“
- Übungsstart: „[Übung]. [12] Wiederholungen.“ bzw. „[30] Sekunden. Los.“
- Letzte 3 Sekunden: nur Pieptöne
- Seitstütz: „Seite wechseln“

**Probleme**
- Die Menge (Wiederholungen/Sekunden) kommt erst beim Start, nicht in der Pause
- Keine eigene Ansage zur Ausgangsposition. Vorgelesen wird nur der erste Technikhinweis, der oft schon die Bewegung beschreibt (z. B. Swing)
- Alles wird am Pausenanfang gesagt, danach Stille. Kein „Geh in Position“
- Bildschirm und Stimme zeigen/sagen während der Übung unterschiedliche Hinweise

**Neuer Ablauf einer Pause (Beispiel 20 s)**
1. Sofort: „Gut. 20 Sekunden Pause. Das war Übung 4 von 9.“
2. Danach: „Als Nächstes: Glute Bridge, 12 Wiederholungen, oben 2 Sekunden halten.“
3. Bei 10 s: Ausgangsposition, z. B. „Leg dich auf den Rücken, Füße hüftbreit nah am Po.“
4. Bei Ortswechsel/Gerät: „Runter auf die Matte“, „Kettlebell bereitstellen“
5. Zum Schluss: 3, 2, 1 als Pieptöne (wie bisher), danach gesprochen „Los“
6. In der ersten Wiederholung: der wichtigste Technikhinweis

**Restzeit in längeren Pausen**
- Alle 10 Sekunden: „Noch 30 Sekunden“, „Noch 20“, „Noch 10“, dann „Noch 5“
- Bei 3, 2, 1 die bestehenden Pieptöne
- Gleiches Muster auch bei längeren Zeitübungen (z. B. Unterarmstütz 60 s)
- Inhaltliche Ansagen haben Vorrang: Fällt eine Restzeit-Ansage in eine laufende Ansage, wird sie übersprungen statt dazwischenzureden
- Bei kurzen Pausen (≤ 20 s) nur „Noch 10“ und „Noch 5“, damit es nicht zu voll wird
- Einstellbar: Restzeit-Ansagen an/aus

**Dafür nötig**
- Jede Übung bekommt ein eigenes Feld **Ausgangsposition** (getrennt von den Technikhinweisen)
- Jede Übung bekommt eine **Lage**: stehend / Boden / Bauchlage / Rückenlage / Vierfüßler, damit die App Ortswechsel erkennt
- Ausführlichkeit nach Status: neue Übungen ausführlich, sichere Übungen kurz
- Bildschirm zeigt immer denselben Hinweis, der gerade gesprochen wurde

---

## 7. Datenablage und Sync zwischen Geräten
**Status:** Export/Import (3a) und sync-fähiges Datenmodell (3b) umgesetzt; NAS-Sync offen

**Problem heute:** Daten liegen nur im Browser des jeweiligen Geräts. Kein Abgleich zwischen iPhone und iPad. Beim Löschen der Website-Daten, Gerätewechsel oder wenn iOS den Speicher aufräumt, sind sie weg.

**Grundsatz:** Das Gerät bleibt die Hauptablage („offline zuerst“). Training funktioniert immer, auch ohne Netz. Sync passiert im Hintergrund, sobald der Server erreichbar ist.

**Stufen**
1. **Export/Import** als Datei (JSON). Sichern in iCloud Drive/Dateien-App, auf dem anderen Gerät importieren. Einfach, sofort machbar
2. **Datenmodell sync-fähig:** jede Übung/jedes Training mit eindeutiger ID und Zeitstempel, Trainings werden nur angehängt. Dann lassen sich Daten von zwei Geräten später ohne Konflikte zusammenführen
3. **Eigener Server auf dem NAS (Docker)**
   - Kandidaten: CouchDB (mit PouchDB im Browser, bewährt für Offline-Sync) oder PocketBase (ein einzelner Container, einfache Oberfläche)
   - Voraussetzungen: HTTPS (eine Web-App über HTTPS darf keinen unverschlüsselten Server ansprechen), Login, Backup des NAS
   - Zugriff von unterwegs: Tailscale/VPN statt Port im Router öffnen
   - In der App: Server-Adresse und Zugangsdaten eintragen, Status „Zuletzt synchronisiert: vor 2 Min.“
4. **iCloud-Sync** in der späteren iOS-App: für die meisten Nutzer die bequemste Lösung, kein Server nötig. NAS-Sync als Option für alle, die ihre Daten selbst halten wollen

**Konflikte:** Trainings kollidieren praktisch nie (jedes ist ein eigener Eintrag). Bei Profil und Übungsständen gewinnt die neueste Änderung; Übungsstände lassen sich notfalls aus dem Trainingsverlauf neu berechnen

---

## 8. Mehrere Ziele gleichzeitig
**Status:** in Prototyp 3a umgesetzt

- Heute nur ein Ziel wählbar. Das war eine Vereinfachung im Prototyp, keine bewusste Entscheidung
- Neu: bis zu 2–3 Ziele wählbar, z. B. „Mehr Kraft“ + „Abnehmen“ (passt gut zusammen)
- Das zuerst gewählte Ziel ist der Schwerpunkt, die anderen wirken schwächer auf den Plan
- Wirkung kombinieren: Kraft → mehr Sätze in den Hauptmustern; Abnehmen → Finisher auch bei 15 Min., kürzere Pausen; Rücken → mehr Ziehen, Hüftbeuge, Rumpf; Beweglich → Abschluss-Dehnung

---

## 9. Bildschirm geht während des Tests aus (Fehler)
**Status:** in Prototyp 3a umgesetzt (Wake Lock + NoSleep-Fallback + Hinweis)

- Ursache: Die App hält den Bildschirm nur im Training wach, im Einstufungstest wurde das vergessen
- Folge: Sprachansagen verstummen, Tippen zum Stoppen geht nicht
- Fix: Bildschirm auch im Test (und in der Einweisung) wach halten
- Fallback, falls iOS das verweigert (z. B. innerhalb des Artifact-Rahmens): stummes Video im Hintergrund abspielen, das bewährte Mittel gegen die Sperre in Safari
- Wenn beides nicht greift: beim Start einen Hinweis zeigen („Automatische Sperre kurz auf ‚Nie‘ stellen: Einstellungen → Anzeige & Helligkeit → Automatische Sperre“)
- Grundsätzlich: Ansagen bei gesperrtem Bildschirm gehen erst mit der nativen iOS-App zuverlässig

---

## 10. Tempo und Haltezeit im Einstufungstest
**Status:** umgesetzt in 3b (Liegestütze und Glute Bridge im Takt, App zählt mit; Kniebeugen bleiben ein 60-Sekunden-Test)

- Glute Bridge im Test: Haltezeit angeben, z. B. „oben 1 Sekunde halten“
- Besser noch: Die Stimme gibt im Test den Takt vor (wie im Halte-Rhythmus) und zählt die Wiederholungen selbst. Man tippt nur, wenn es nicht mehr geht, und muss danach keine Zahl eintragen
- Vorteil: Tests werden vergleichbar. Beim Wiederholungstest in 6 Wochen gilt dasselbe Tempo, sonst misst man auch, ob man diesmal schneller oder langsamer war
- Gleiches Prinzip für Liegestütze (z. B. 2 s runter, 1 s hoch)

---

## 11. Einschätzung von Körperwerten und Fitness
**Status:** umgesetzt (BMI und Taille-zu-Größe in 3a, Fitness-Einordnung in 4.3)

**Körperwerte (in Profil und Verlauf)**
- BMI aus Größe und Gewicht, mit Einordnung (Untergewicht / Normal / Übergewicht / Adipositas) und dem Hinweis, dass der BMI Muskeln nicht von Fett unterscheidet
- Wichtiger: **Taille-zu-Größe-Verhältnis** (Bauchumfang ÷ Größe). Unter 0,5 gilt als günstig, aussagekräftiger als der BMI
- Verlauf über die Messungen

**Fitness (bei den Testergebnissen)**
- Pro Test eine grobe Einordnung: ausbaufähig / durchschnittlich / gut / sehr gut
- Grundlage: veröffentlichte Normwerte (z. B. für Liegestütze nach Alter und Geschlecht). Dafür bräuchte das Profil eine freiwillige Angabe zum Geschlecht, sonst nur grobe Einordnung ohne Geschlecht
- Für Unterarmstütz, Einbeinstand und Vorbeuge gibt es nur grobe Richtwerte, entsprechend vorsichtig formulieren
- Statt einer Gesamtnote: Profil pro Bewegungsmuster (Balken), daraus „Deine Stärke: Beine“, „Ausbaufähig: Rumpf“
- Beim Wiederholungstest: Vorher-Nachher pro Test
- Klarer Hinweis: grobe Orientierung, keine medizinische Bewertung


**Festgelegt (29.11.)**
- Pro Test eine von vier Stufen: ausbaufähig / durchschnittlich / gut / sehr gut; keine Gesamtnote
- Zusammenfassung „Deine Stärke: …, ausbaufähig: …“
- **Freiwillige Angabe zum Geschlecht** im Profil („Für die Einordnung: Frau / Mann / keine Angabe“); ohne Angabe gröbere, vorsichtigere Einordnung; Alter wird genutzt, wenn angegeben
- **Tests im Takt** (Liegestütze, Glute Bridge) werden **grob** eingeordnet und als „grob“ gekennzeichnet, eine Stufe großzügiger, weil Normwerte aus Tests ohne Takt stammen
- Werte an der Obergrenze („30+“) gelten immer als „sehr gut“
- Normwerte recherchieren, Quellen in der App kurz nennen; Hinweis „grobe Orientierung, keine medizinische Bewertung“
- Beim Wiederholungstest: Stufen im Vorher-Nachher sichtbar

---

## 12. App-Symbol für die Web-App (PWA)
**Status:** umgesetzt in 4.0 (Variante 2: Kniebeuge)

**Gestaltung**
- Passend zur App: Strichfigur auf der Matte (z. B. Glute Bridge oder Kniebeuge als klare Silhouette), Kobaltblau als Grundfarbe
- Muss auch winzig erkennbar sein: wenige, dicke Formen, kein Text, keine feinen Linien
- 2–3 Entwürfe zur Auswahl, im Hell- und Dunkelmodus des Homescreens prüfen

**Technisch nötig**
- iOS: `apple-touch-icon` 180 × 180 px PNG, ohne Transparenz (iOS füllt sonst schwarz auf), ohne eigene abgerundete Ecken (iOS rundet selbst ab)
- Manifest: Icons in 192 × 192 und 512 × 512 px, zusätzlich eine „maskable“-Variante mit Sicherheitsrand (Motiv in den inneren 80 %), damit Android das Symbol beliebig zuschneiden kann
- Favicon für den Browser-Tab
- Name unter dem Symbol: „Mattenzeit“ passt (kurz genug, wird nicht abgeschnitten)
- Optional: Startbildschirm beim Öffnen (iOS-Splashscreen) in App-Farben

**Einordnung:** gehört zur installierbaren Web-App (Prototyp 3), Aufwand klein bis mittel

---

## 13. Bestwerte im Alltag
**Status:** umgesetzt in 4.3

Idee aus dem Vergleich mit Freeletics. Dort gibt es feste Workouts als Bestwert-Tests („Beat your PB“). Nutzer kritisieren aber, dass der Druck zu hoch ist und die Vorschläge zu schwer sind. Bei uns soll es kleiner und freiwilliger sein.

- Gelegentlich (z. B. alle 2–3 Wochen pro Übung) wird der letzte Satz einer sicheren Übung zum Bestwert-Satz: „so viele saubere Wiederholungen wie möglich“, im gewohnten Takt, die App zählt mit
- Nur bei Übungen mit Status „sicher“, nie bei Schmerz-Meldung, nie bei Tagesform „müde“
- Vorher ankündigen und überspringbar: „Letzter Satz als Bestwert-Versuch? Du kannst auch normal trainieren.“
- Ergebnis: neuer Bestwert wird gefeiert („Neuer Bestwert: 19 Kniebeugen, vorher 16“) und im Verlauf pro Übung gezeigt
- Bestwerte fließen vorsichtig in die Steigerung ein (Trainingsmenge ca. 60–70 % des Bestwerts), ähnlich wie beim Einstufungstest
- Ergänzt die großen Tests alle 4–6 Wochen, ersetzt sie nicht


**Festgelegt (29.11.)**
- Bestwert-Versuch ist der **letzte Satz der Übung in der letzten Runde** (aufgewärmt, der Rest des Trainings leidet nicht)
- Ankündigung in der Pause davor: „Letzter Satz als Bestwert-Versuch“; Knopf „Normal trainieren“ zum Überspringen, ohne Tippen wird der Versuch gemacht
- Im gewohnten Takt, die App zählt mit, Tippen beendet; Obergrenze: doppelte normale Satzmenge
- Liegt die Trainingsmenge unter ca. 65 % des Bestwerts, wird sie angehoben; gesenkt wird nie
- Bestwert pro Übung im Verlauf, neuer Bestwert als „Erreicht“-Kachel auf dem Startbildschirm

---

## 14. Rückmeldungen aus dem Training am 25.11.
**Status:** umgesetzt (a, b, d und Beschreibung Weltbeste Dehnung in 3c, Körper-Checkliste in 3d)

**Positiv:** Während des ganzen Trainings musste nichts angetippt werden, das Handy konnte zur Seite gelegt werden. Tempo-Coach und automatisches Weiter funktionieren wie gedacht.

**a) Rückmelde-Stufen nach dem Training**
- Gewünscht: eine Stufe zwischen „Passt“ und „Zu schwer“ für „war hart, aber nicht reduzieren“
- Stand heute: „Zu schwer“ reduziert gar nicht, es bleibt gleich. Erst „Nicht geschafft“ reduziert. Das ist aber nicht erkennbar, die Beschriftung führt in die Irre
- Vorschlag: Stufen „Zu leicht“ (deutlich mehr), „Passt“ (etwas mehr), „Fordernd“ (bleibt gleich), „Zu schwer“ (etwas weniger), „Nicht geschafft“ (weniger, ggf. leichtere Variante)
- Unter der Auswahl sofort die Wirkung anzeigen: „Nächstes Mal: 13 Wiederholungen“

**b) Tempo bei Liegestützen**
- Vorgabe 2 s runter / 1 s hoch fühlte sich deutlich langsamer an als das eigene Tempo und machte die Liegestütze spürbar härter als im (damals noch freien) Einstufungstest
- Absicht dahinter: langsameres Absenken = mehr Kontrolle und mehr Wirkung pro Wiederholung. Nicht gedacht, um herunterzuregeln. Die Startmenge stammt aber aus dem freien Test und passt deshalb nicht ganz zum langsameren Takt
- Vorschlag: Tempo-Stufen „ruhig / normal / zügig“ als Einstellung (Standard „normal“), Liegestütze und Kniebeugen in „normal“ auf ca. 1,5 s runter / 1 s hoch
- Beim ersten Training im Takt die Menge einmalig etwas absenken oder nach dem Training gezielt fragen „Passte das Tempo?“
- Ab dem nächsten Einstufungstest (jetzt auch im Takt) passen Test und Training zusammen

**c) Weltbeste Dehnung unklar**
- Unklar: wie gestreckt das hintere Bein ist, wie der hintere Fuß aufliegt, wie die Hände aufliegen
- Sofort: Beschreibung präzisieren (hinteres Bein lang, Knie vom Boden oder als leichtere Variante abgelegt, Fußballen aufgestellt; beide Hände flach innen neben dem vorderen Fuß; dann der Arm auf der Seite des vorderen Beins zur Decke)
- Grundsätzlich: pro Übung eine **Körper-Checkliste** (Füße, Beine, Hüfte, Rücken, Arme/Hände, Kopf/Blick), in der Einweisung aufklappbar. Ergänzt später die Perspektiven aus Punkt 2

**d) Halte-Ansage beim Superman**
- „Hoch, Halten, 1, Runter“ wirkt unintuitiv, weil rückwärts gezählt wird und die Zahl kleiner ist als die Haltezeit
- Vorschlag: hochzählen, „Hoch … halten, zwei … und runter“ (bei 2 s), „Hoch … halten, zwei, drei … und runter“ (bei 3 s). „Halten“ zählt als erste Sekunde

---

## 15. Regelmäßige Erinnerung an die Sicherung
**Status:** umgesetzt in 4.0

Ersatz für den NAS-Sync, solange hauptsächlich ein Gerät genutzt wird.
- Heute: Hinweis auf „Heute“, wenn die letzte Sicherung älter als 14 Tage ist (ab 3 Trainings)
- Neu: Erinnerung einstellbar (wöchentlich / alle 2 Wochen / aus), Standard wöchentlich
- Direkt nach dem Speichern des Trainings-Feedbacks: „Jetzt sichern?“ mit einem Tipp, wenn die Erinnerung fällig ist
- Nach dem Sichern: kurze Bestätigung mit Datum; im Verlauf „Letzte Sicherung“ sichtbar (gibt es schon)

---

## 16. Profil und Ziele direkt bearbeiten
**Status:** umgesetzt in 4.0

- Heute nur über Verlauf → Profil → „Profil bearbeiten“, das den ganzen Einstieg (4 Schritte) erneut durchläuft
- Neu: eigener Bereich „Profil & Ziele“ zum direkten Ändern von Name, Zielen, Häufigkeit, Größe, Alter, Beschwerden
- Änderungen wirken sofort auf den nächsten Trainingsvorschlag

---

## 17. Design-Überarbeitung
**Status:** umgesetzt in 4.0 (Variante A mit Wochenring aus B, Icon Variante 2)

- „Heute“ ist inzwischen lang: Zeit, Tagesform und fünf Schalter (Leise, Sprachansage, Restzeit, Tempo, Kopfhörer) stehen vor dem eigentlichen Training
- Idee: Training nach oben, Einstellungen in einen eigenen Bereich (z. B. Zahnrad oben rechts), auf „Heute“ nur Zeit und Tagesform
- Wochenfortschritt sichtbarer und motivierender (z. B. Ring „2 von 3 Trainings diese Woche“)
- Icon: 2–3 Varianten zum Vergleichen (siehe 12), auch auf dunklem Homescreen prüfen
- Vorgehen: erst Entwürfe als Vorschau zum Vergleichen, dann umsetzen

---

## 18. Rückmeldungen aus dem Training am 26.11.
**Status:** umgesetzt in 4.1

1. **Anfangs kein Ton** (Stummschalter war an): Töne wurden erst beim ersten Piepen statt beim Antippen freigegeben, und der Stummschalter galt auch für die App. Jetzt: Freigabe beim Start, Wiedergabe-Modus (Safari ab 16.4), „Ton testen“ in den Einstellungen
2. **Pause unklar, Türklingel:** Pause gab es nur bei Zeitübungen. Jetzt: Pause-Knopf oben in jeder Phase, hält Zeit, Takt und Ansagen an; beim Fortsetzen beginnt die angefangene Wiederholung neu; automatische Pause, wenn die App verlassen wird
3. **Haltezeiten bis 3 s:** nur noch „Halten“, Hochzählen erst ab 4 s
4. **„Halbzeit“/„Letzte“ verschoben den Takt:** Die Ansage kam vor dem „Runter“ und verzögerte es. Jetzt: „Hoch … Halbzeit … Runter“ bzw. „Hoch … Noch eine … Runter“ mit etwas längerer Pause davor
5. **Ausfallschritt rückwärts:** Der Takt war wie bei einer Kniebeuge gebaut, der Schritt nach hinten fehlte. Jetzt: „Schritt zurück und runter … Und hoch“ mit längerem Hinweg

---

## 19. Mehrsprachigkeit (Englisch)
**Status:** umgesetzt in 4.2

**Stand heute:** nur Deutsch, fest eingebaut. Auch auf einem englisch eingestellten iPhone ist alles deutsch; die Sprachausgabe nutzt eine deutsche Stimme (fehlt sie, liest ggf. eine englische Stimme den deutschen Text).

**Umsetzung**
- Alle Texte aus dem Code in eine Übersetzungstabelle (eine Spalte pro Sprache), damit später weitere Sprachen leicht dazukommen
- Sprache automatisch nach Handy-Einstellung, Umschalter in den Einstellungen
- Sprachausgabe je Sprache: Stimme, Zahlwörter („two, three“), Satzbau der Ansagen („20 seconds left“), Datumsformat
- Inhalt übersetzen: Oberfläche, 20 Übungen mit Ausgangsposition, Hinweisen, Fehlern, Körper-Checkliste, „Woran du merkst …“, leichtere Varianten; Testbeschreibungen; Empfehlungstexte
- Aufwand: mittel, größter Teil ist sorgfältige Übersetzung der Trainingssprache

---

## 20. Einstufungstest für Sportliche
**Status:** umgesetzt in 4.2a

Rückmeldung eines sportlichen Testers: Bei der Glute Bridge gibt es keine Obergrenze, das wurde langweilig. Gleiches gilt für Unterarmstütz und Einbeinstand.

**a) Obergrenzen**
| Test | Obergrenze |
|---|---|
| Glute Bridge | 30 Wiederholungen |
| Unterarmstütz | 2 Minuten |
| Einbeinstand, Augen zu | 60 Sekunden |
| Liegestütze | 50 |

- Bei Erreichen: Ansage „Stark, Maximum erreicht“, Test endet automatisch, Ergebnis wird als „30+“ gespeichert und so im Vergleich angezeigt
- Kniebeugen bleiben bei 60 Sekunden (zeitlich begrenzt)

**b) Schwerere Varianten**
- Wer eine Obergrenze erreicht hat, bekommt beim nächsten Test die schwerere Variante angeboten (wie heute Knie-/normale Liegestütze)
- Glute Bridge → **einbeinige Glute Bridge**: neue Übung mit Figur, Takt, Körper-Checkliste; im Training als nächste Stufe nach der normalen Bridge
- Unterarmstütz → **Seitstütz** (gibt es schon)
- Im Vergleich: Wechsel der Variante als „Aufstieg“ kennzeichnen, nicht als Rückschritt

---

## 21. Updates kommen nicht sofort an
**Status:** umgesetzt in 4.3

**Beobachtung:** Beim Bruder (englisches iPhone) war nach dem Update noch alles deutsch, angezeigt wurde Version 4.2a.

**Ursachen**
1. Die Veröffentlichung von 4.2 auf GitHub Pages ist am 29.11. mit „Connect Timeout“ fehlgeschlagen (Störung bei GitHub), die Wiederholung hing in der Warteschlange. Normal dauert eine Veröffentlichung unter einer Minute.
2. Grundsätzlich: Die App speichert sich für den Offline-Betrieb selbst. Nach einem Update startet beim ersten Öffnen noch die alte Version, die neue erst nach „Neu laden“.

**Maßnahmen**
- Nach jedem Push prüfen, ob die Pages-Veröffentlichung erfolgreich war (nicht nur das Hochladen ins Repository)
- 4.3: Bereitliegendes Update beim Start der App automatisch einspielen (kurzer Neuladevorgang direkt beim Öffnen); nur wenn ein Training oder Test läuft, weiterhin der Hinweis zum späteren Neuladen

---

## 22. Mess-Rhythmus für Körperwerte
**Status:** umgesetzt in 4.3

**Stand heute:** Kein Rhythmus. Gefragt wird nur nach dem Einstufungstest (wenn die letzte Messung älter als 3 Wochen ist), sonst „Neu messen“ im Verlauf.

**Idee:** Nach geschafftem Wochenziel am nächsten Morgen messen, wenn man auf Fortschritt hofft. Ergänzt um einen festen Rhythmus, damit die Daten nicht verzerrt sind (nur gute Wochen gemessen) und Gewichtsschwankungen von Tag zu Tag ausgeglichen werden.

**Umsetzung**
- Fester Rhythmus: **Gewicht wöchentlich** (daraus der Trend), **Bauchumfang alle 2 Wochen**
- Erinnerung als Karte „Heute früh messen?“ auf dem Startbildschirm, **nur morgens (ca. 5–11 Uhr)**, Eingabefelder direkt in der Karte; verschwindet danach wieder
- Bonus: Nach geschafftem Wochenziel in der Zusammenfassung „Wochenziel geschafft! Morgen früh wäre ein guter Moment zum Messen.“ Am nächsten Morgen erscheint die Karte, auch wenn der Rhythmus noch nicht ganz fällig ist
- Einstellung „Erinnerung ans Messen“: wöchentlich / alle 2 Wochen / aus
- Grenze: Als Web-App keine Mitteilung von sich aus; die Karte erscheint nur, wenn die App morgens geöffnet wird
- Fehler beheben: Beim „Neu messen“ sind die Felder mit den letzten Werten vorausgefüllt. Wer nur ein Feld ändert, speichert den alten Wert des anderen als heutige Messung mit. Künftig leere Felder, letzter Wert nur als grauer Platzhalter

---

## 23. Halbzeit-Ansage bringt den Takt durcheinander
**Status:** umgesetzt in 4.4

- Seit 4.1 kommt „Halbzeit“ / „Noch eine“ in einer verlängerten Pause (1,4 s statt 0,4 s) zwischen zwei Wiederholungen; das „Runter“ ist pünktlich, aber die Pause davor länger, man kommt aus dem Takt
- Neu: Pause bleibt normal, das Bewegungswort kommt pünktlich zuerst, die Ansage hängt sich direkt an: „Runter, Halbzeit“, „Runter, die letzte“
- Bei Tempo „Zügig“ (kurze Abwärtsphase) verkürzt: „Runter, halb“, „Runter, letzte“

---

## 24. Verlauf mit Highlight-Gefühl
**Status:** umgesetzt in 4.4

- Beobachtung: Startbildschirm-Kacheln motivieren, der Verlauf wirkt eher wie eine Datensammlung
- Idee: oben „Deine Erfolge“ (Bestwerte, Aufstiege, Wochen in Folge, Bauchumfang seit Start, Testvergleich), darunter Übungen mit Verlaufskurve und Bestwert, unten Sachliches (Minuten pro Woche, Balance, Profil, Daten)
- Vorgehen: Entwürfe zum Vergleichen, dann umsetzen


**Entschieden (30.11.)**
- Verlauf nach Entwurf A: große Kachel für das jüngste Highlight, vier kleine Kacheln (Wochen in Folge, Bauchumfang, Aufstieg, Kalorien), Einordnung als Schilder, Übungen mit Kurve und Bestwert, Sachliches unter „Mehr“
- Unter „Mehr“ zusätzlich die Zeitleiste „Meilensteine“ aus Entwurf B
- **Detailansichten:** Jede Kachel (Verlauf und Startbildschirm) ist antippbar:
  - Bauchumfang: Linie über alle Messungen, Differenz, Taille-zu-Größe
  - Gewicht: geglättete Trendlinie; ob Einzelwerte blass dazukommen, noch offen
  - Kalorien: Wochenbalken der letzten 8 Wochen, als Schätzung markiert
  - Übung/Bestwert: Trainingsmenge über die Zeit, Bestwerte als Sternchen, Testergebnisse als Punkte
  - Wochen in Folge: Wochenübersicht, welche Wochen das Ziel erreicht haben
  - Aufstieg: Stufen der Übungskette mit Datum

---

## 25. Kalorien grob schätzen
**Status:** umgesetzt in 4.4

- Formel: Kalorien = Intensitätsfaktor (MET) × Körpergewicht (kg) × Dauer (h); Faktoren nach dem „Compendium of Physical Activities“
- Intensität aus der Gesamt-Anstrengung im Feedback: locker ca. 3,5 … am Limit ca. 8
- Gewicht aus der letzten Messung; ohne Messung ein Standardwert, dann deutlich als grob gekennzeichnet
- Anzeige: „ca. 100 kcal“ in der Zusammenfassung, Wochensumme im Verlauf; Hinweis „Schätzung, kann 30–50 % abweichen“
- Später genauer mit Apple Watch (native App)

---

## 26. Gleiche Satzmenge in jeder Runde
**Status:** umgesetzt in 4.5

**Beobachtung:** Beim langen Training (25 Min., 3 Runden) wird die dritte Runde sehr hart. Die Satzmenge wird über das Feedback auf mittlere Trainings (2 Runden) eingestellt, die Trainingslänge ändert nur die Rundenzahl, nicht die Menge pro Satz. Nebeneffekt: „Zu schwer“ nach einem langen Training senkt die Menge auch für mittlere Trainings.

**Übliche Konzepte:** mehr Sätze mit weniger pro Satz; absteigende Sätze; Wiederholungen in Reserve; zeitbasierte Intervalle.

**Umsetzung: absteigende Sätze**
- Gelernte Satzmenge = Runde 1; spätere Runden abgestuft, Startwerte ca. 100 / 88 / 75 %
- Beispiel bei 20: 1 Runde 20; 2 Runden 20 – 18; 3 Runden 20 – 17 – 15
- Zeitübungen genauso (z. B. 45 – 40 – 35 s)
- Ansage in der Pause: „Runde 3, etwas weniger: 15 Wiederholungen“
- Feedback und Steigerung beziehen sich auf die Menge der ersten Runde, damit lange Trainings die mittleren nicht ungewollt beeinflussen
- Prozente nach Erfahrung nachjustieren

---

## 27. Position des Bestwert-Versuchs
**Status:** umgesetzt in 4.5

- Heute: immer im letzten Satz, beim 25-Minuten-Training also in Runde 3, wenn man am erschöpftesten ist; Bestwerte aus 15- und 25-Minuten-Trainings sind dadurch nicht vergleichbar
- Neu: **immer in Runde 2** (eine Runde aufgewärmt, noch nicht ausgelaugt)
- Bei 3 Runden: Runde 3 für diese Übung danach leicht (ca. halbe Menge) als Ausklingen
- Bei nur 1 Runde (7 Min. oder Tagesform „müde“): kein Bestwert-Versuch

---

## 28. Bestwert-Versuch fühlt sich schwerer an
**Status:** umgesetzt in 4.6

- Ursache: Im Zählmodus (Bestwert-Versuch und Einstufungstest) ist die Pause zwischen zwei Wiederholungen 0,75 s statt 0,4 s, damit die Zahl angesagt werden kann; man hängt länger oben im Stütz
- Lösung: gleiche Pause wie im Training, die Zahl ersetzt das Rückwort: „Runter … Drei … Runter … Vier“
- Gilt auch für den Einstufungstest (bisher nur wenige Tests im Takt, Vergleichbarkeit kaum betroffen)

---

## 29. Seitenwechsel
**Status:** umgesetzt in 4.6

- Heute: bei allen Übungen „Seite wechseln“, 4 s, „Und los“
- Weltbeste Dehnung: Anweisung zum neuen Ausfallschritt fehlte
- Ausfallschritt rückwärts: Pause zu lang, man steht schon richtig
- Neu pro Übung: Weltbeste Dehnung „anderes Bein nach vorn, Hände innen neben den Fuß“ (5 s); Bulgarische Kniebeuge „anderer Fuß auf den Stuhl“ (6 s); Ausfallschritt „Andere Seite“ (1,5 s); einbeinige Glute Bridge „Bein wechseln“ (2,5 s); Seitstütz „auf die andere Seite legen“ (5 s)

---

## 30. Letzte Trainings ansehen
**Status:** umgesetzt in 4.6

- Heute nicht möglich, die Reihenfolge der Sätze wird nicht gespeichert
- Neu: jedes Training speichert alle Sätze in Reihenfolge (Runde, Übung, geplant, gemacht, Bestwert-Versuch)
- Verlauf → Mehr → „Letzte Trainings“: Liste mit Datum, Dauer, Kalorien; Detail mit allen Sätzen und Bewertungen
- Ältere Trainings: nur Übungen mit Mengen, ohne Reihenfolge

---

## 31. Wochenziel-Übersicht anteilig
**Status:** umgesetzt in 4.6

- Nicht geschaffte Wochen anteilig gefüllt (z. B. 2 von 3 → zwei Drittel blau, Text „2/3“); geschaffte Wochen voll mit Haken

---

## 32. Übungen für die Klimmzugstange
**Status:** umgesetzt in 4.6

- Bisher steht bei der Klimmzugstange „Übungen folgen in einer späteren Version“
- Neu: **Hängen** (Zeit), **Negativer Klimmzug** (hochspringen oder per Stuhl, 3–5 s langsam ablassen), **Klimmzug**; Zieh-Kette: Superman → Band-Rudern → Tisch-Rudern → Hängen → Negativer Klimmzug → Klimmzug
- Mit Figuren, Takt, Körper-Checkliste, Englisch, Sicherheitshinweis zur Türrahmenstange
- Stufenlogik verbessern: beim Aufstieg die nächste **verfügbare** Stufe freischalten, statt an einer Stufe mit fehlendem Gerät hängen zu bleiben

---

## 33. Hinweise auf eine spätere iOS-Version
**Status:** umgesetzt in 4.6

- Ohne feste Planung einer iOS-App die Hinweise in der App entfernen: Satz zu Apple Health bei der Tagesform, Karte „In Apple Health“ nach dem Training, Apple-Health-Karte unter „Profil und Daten“
- Die Ideen bleiben in dieser Liste (Punkt 12 in „Offen“: Sprachbefehle, Apple Health, Apple Watch, iCloud-Sync)

---

## 34. Ankündigung vor dem Zählen
**Status:** ✅ umgesetzt in 4.7

- Beim Bestwert-Versuch ersetzt seit 4.6 die Zahl das „Hoch“; beim ersten Mal wartet man auf das „Hoch“
- In der Ansage vorher: „Statt ‚Hoch‘ zähle ich mit: Runter … eins … Runter … zwei.“ Auch beim Einstufungstest

---

## 35. Seitenwechsel Weltbeste Dehnung
**Status:** ✅ umgesetzt in 4.7

- 5 s reichen knapp nicht, weil man erst in den Stand zurück muss
- Neu: 6 s, Ansage „Seite wechseln: zurück in den Stand, dann anderes Bein nach vorn, Hände innen neben den Fuß“

---

## 36. Muskeln sichtbar machen
**Status:** ✅ umgesetzt in 4.7 (Entwurf: Körperkarte schlicht aus Flächen, Liste „Sätze je Bereich“ bleibt)

- Muskel-Schilder pro Übung: Hauptmuskeln kräftig, mitarbeitende blass; in Übungsbeschreibung und Einweisung
- Körperkarte: einfache Silhouette vorn/hinten mit eingefärbten Muskeln
- Wochenübersicht der Muskeln im Verlauf: Körperkarte nach den letzten 7 Tagen eingefärbt, ergänzt die Balance der Bewegungsmuster

---

## 37. Lücken in der Muskelabdeckung
**Status:** ✅ umgesetzt in 4.7

Gut abgedeckt: Beine vorn, Po, Beinrückseite, Brust, oberer Rücken, Rumpf vorn/seitlich, unterer Rücken. Lücken:
- **Schultern, Drücken nach oben:** Pike-Liegestütz (später mit Kettlebell Schulterdrücken)
- **Waden:** Wadenheben, auf einer Stufe für mehr Bewegung
- **Hüfte seitlich** (Abduktoren, kleiner Gesäßmuskel; stabilisiert die Knie): seitliches Beinheben im Liegen, mit Band Seitwärtsgehen
- **Rumpf gegen Drehung:** Bird Dog, mit Band später Pallof-Press
- **Senkrechtes Ziehen ohne Stange:** bleibt schwierig; Hinweis auf die Klimmzugstange
- Bizeps, Trizeps, Unterarme arbeiten bei Liegestütz, Rudern, Hängen mit, keine eigenen Übungen
- Neue Bewegungsmuster „Schultern“ und „Waden/Hüfte seitlich“, damit der Plan die neuen Übungen einbaut

---

## 38. Fehler: Kettlebell überspringt eine Hüftbeuge-Stufe
**Status:** ✅ behoben in 4.8

- Aufgefallen in der Auswertung der Trainingsdaten (Sicherung vom 27.12.)
- Der Knopf „Ich habe eine Kettlebell“ hebt die Hüftbeuge auf Stufe 3. Das war vor 4.2 der Swing; seit die einbeinige Glute Bridge dazwischen steht, landet man dort, ohne Good Morning ausgereizt zu haben
- Neu: Stufe nur anheben, wenn die Übung davor ihr Maximum erreicht hat; vorhandene Daten mit übersprungener Stufe einmalig reparieren

---

## 39. Tisch-Rudern als Zieh-Einstieg
**Status:** ✅ umgesetzt in 4.8

- Ohne Band und Stange ist Superman die einzige Zieh-Übung, bis 20 Wiederholungen erreicht sind; Superman trainiert aber vor allem den unteren Rücken
- Oberer Rücken, breiter Rückenmuskel und Bizeps kommen dadurch kaum dran, obwohl ein Tisch da ist
- Neu: mit Tisch startet die Zieh-Kette direkt bei Tisch-Rudern (leichter: Oberkörper steiler, Knie gebeugt); Superman bleibt als Rückenübung im Plan

---

## 40. Sanfte Steigerung bei Dauer-„fordernd“
**Status:** ✅ umgesetzt in 4.8

- In der Auswertung waren gut 60 % der Bewertungen „fordernd“; Liegestütz stand dadurch vier Wochen auf derselben Zahl
- „Fordernd“ ist der richtige Bereich (noch 2–3 saubere Wiederholungen übrig), in den roten Bereich muss man nicht
- Neu: nach ~6-mal „fordernd“ in Folge, saubere Form, kein Schmerz, fragt das Feedback „Nächstes Mal eine mehr versuchen?“; bei Nein bleibt es, erneute Frage frühestens nach 2 Wochen

---

## 41. Finisher wächst mit
**Status:** ✅ umgesetzt in 4.8

- Bergsteiger und Hampelmann laufen immer mit der Startdauer (30 s), obwohl das Feedback die gespeicherte Dauer erhöht und die Übungsansicht diese anzeigt
- Neu: Finisher nutzt die gelernte Dauer

---

## 42. Mess-Erinnerung auch abends
**Status:** ✅ umgesetzt in 4.8

- Die Karte „Heute früh messen?“ erscheint nur morgens; wer abends trainiert, sieht sie kaum
- Neu: nach dem Training Hinweis „Morgen früh messen?“, wenn eine Messung fällig ist

---

## 43. Training an Apple Health senden (über Kurzbefehl)
**Status:** ✅ umgesetzt in 4.8

- Eine PWA kommt nicht direkt an Apple Health; die Kurzbefehle-App kann aber schreiben
- Getestet am 27.12. auf dem iPhone: die Aktion „Training protokollieren“ (Typ, Datum, Dauer, Kalorien, Strecke) legt ein Training „Funktionelles Krafttraining“ mit Trainingszeit und Aktivitätskalorien an, es zählt für die Ringe
- Das Feld „Datum“ ist der Beginn des Trainings; mit „Aktuelles Datum“ liegt das Training in der Zukunft, darum gibt die App die echte Startzeit mit
- Umsetzung:
  - Knopf „An Apple Health senden“ in der Zusammenfassung, ruft `shortcuts://run-shortcut?name=…&input=text&text=<Start>;<Minuten>;<kcal>` auf
  - Schritt-für-Schritt-Anleitung für den Kurzbefehl (Text teilen, Datum erkennen, „Training protokollieren“)
  - Schalter in den Einstellungen, Knopf nur sichtbar, wenn eingerichtet
  - Optional: Gewicht und Bauchumfang nach dem Messen über „Gesundheitsdaten protokollieren“
- Grenzen: ein Tipp mit kurzem Sprung in die Kurzbefehle-App; kein Puls, Kalorien bleiben eine Schätzung

## 44. Liegestütze im Testvergleich
**Status:** ✅ umgesetzt in 4.9

- Wiederholter Einstufungstest (27.12.): weniger Liegestütze als beim ersten Test
- Grund: der erste Test lief noch frei, ohne Takt; seit 4.x gibt die Stimme den Takt vor (zügig runter, hoch), das ist strenger
- Idee: Tests ohne Takt im Vergleich als „andere Messart“ kennzeichnen, kein roter Rückgang; der neue Test gilt als neue Ausgangsbasis

## 45. Kniebeugen-Test: man passt sich dem Trainings-Takt an
**Status:** ✅ umgesetzt in 4.9

- 60 Sekunden, selbst zählen; nach Wochen mit Takt im Training macht man automatisch das gewohnte Tempo und kommt auf weniger, obwohl locker mehr gegangen wäre
- Der Test soll vergleichbar mit den Normtabellen (1-Minuten-Squat-Test) bleiben, darum kein Takt
- Idee: Ansage vorher „Diesmal ohne Takt: so zügig du sauber kannst“, Zwischenansagen bei 30 und 10 Sekunden mit „Tempo halten“; Vergleich mit dem ersten Test mit Hinweis versehen

## 46. Glute Bridge im Test zu leicht
**Status:** ✅ umgesetzt in 4.9

- Beidbeinig im Takt war keine große Herausforderung mehr, man macht einfach bis zum Maximum
- Bisher: bei erreichtem Maximum wird beim nächsten Test die einbeinige Variante vorgeschlagen (also erst in Wochen)
- Idee: bei erreichtem Maximum gleich anbieten „Einbeinig noch versuchen?“ (eine Seite, kurze Pause), Ergebnis zählt dann als einbeinig

## 47. Good Morning und Superman direkt hintereinander
**Status:** ✅ umgesetzt in 5.0

- Aufgefallen in der Auswertung der Trainingsdaten (Sicherung vom 29.12.): in den meisten Trainings folgt Superman direkt auf Good Morning, beide belasten den unteren Rücken
- Neu: nicht direkt hintereinander einplanen; wenn beide denselben Bereich treffen, lieber über die Trainings abwechseln
- Hängt mit 50 zusammen: mit einer echten Zugübung löst sich das Problem weitgehend

## 48. Bestwert-Versuch endet zu früh
**Status:** ✅ umgesetzt in 5.0

- Der Versuch stoppt beim Doppelten der Trainingsmenge; bei Kniebeuge, Goblet Squat und Good Morning wurde genau dieser Wert erreicht, der echte Bestwert liegt vermutlich höher
- Neu: Grenze deutlich höher setzen; bisherige Werte am Deckel als „mindestens“ behandeln

## 49. Leichteres Training nach zweimal 9–10
**Status:** ✅ umgesetzt in 5.0

- Die Zusammenfassung kündigt bei Gesamt-Anstrengung 9–10 an, dass nach zweimal in Folge das nächste Training leichter wird; der Wert fließt bisher aber nur in die Kalorien ein
- Neu: nach zwei Trainings in Folge mit 9–10 das nächste Training wirklich leichter planen und das im Vorschlag sagen

## 50. Echtes Ziehen fehlt ohne Band, Tisch und Stange
**Status:** ✅ umgesetzt in 5.0

- Ohne diese Geräte bleibt nur Superman. Breiter Rückenmuskel und Bizeps bekommen dann gar keine Sätze
- Superman zählt im Plan trotzdem als „Ziehen“. Dadurch sieht die Balance gut aus, und die Band-Empfehlung (Ziehen unter der Hälfte von Drücken) erscheint nie
- Neu: **einarmiges Kettlebell-Rudern**, abgestützt auf Stuhl oder Sofa, als Teil der Zieh-Kette
- Superman als Rückenübung führen (unterer Rücken Hauptarbeit, oberer Rücken arbeitet mit), im Wechsel mit der Hüftbeuge
- Band-Empfehlung nur an echten Zugübungen messen

## 51. Seitlicher Rumpf kommt zu spät
**Status:** ✅ umgesetzt in 5.0

- Seitstütz wird erst nach 75 Sekunden Unterarmstütz freigeschaltet; bis dahin arbeitet der seitliche Bauch nur mit
- Neu: Seitstütz mit kürzerer Startzeit im Wechsel mit dem Unterarmstütz, mit Band später Pallof-Press

## 52. Zu wenig Auswahl und Steigerung
**Status:** ✅ umgesetzt in 5.0

- **Hüftbeuge:** Good Morning endet bei 20; mit Kettlebell fehlt das rumänische Kreuzheben als Schritt vor dem Swing
- **Drücken:** nach 25 Liegestützen kommt nichts mehr; Füße erhöht oder langsamer absenken
- **Schultern:** nur Pike-Liegestütz; mit Band oder leichterer Kettlebell Schulterdrücken
- Keine neuen Bewegungsmuster: ein mittleres Training fasst nur 5 von 8, neue Übungen kommen als Wechsel oder Stufe hinein

## 53. Aussprache englischer Übungsnamen
**Status:** ✅ umgesetzt in 5.0, Rückmeldung vom iPhone ausstehend

- Die deutsche Stimme liest Goblet Squat, Kettlebell usw. deutsch vor
- Lösung: Liste mit Lautschrift, die nur an die Sprachausgabe geht; eine englische Stimme mitten im Satz würde stören
- Schreibweisen nach Gehör nachjustieren
