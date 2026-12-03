---
title: OCR Scanner: Text aus Bild PDF
name: OCRScanner
tagline: Dokumente auf dem Gerät in Text scannen. Suchen, kopieren, als PDF teilen.
project: OCRScanner
package: io.github.varian1.ocrscanner
version: 1.2.8
updated: 2026-12-02
privacy: https://kitvarastudio.github.io/privacy/ocrscanner.html
---

## Was die App kann

OCRScanner fotografiert eine Papierseite, richtet sie gerade aus und liest den Text direkt auf Ihrem Smartphone. Sie können den Text bearbeiten und kopieren, alle Ihre Scans durchsuchen und einen Scan als durchsuchbares PDF, als Textdatei oder als Bild teilen.

- Die Texterkennung läuft auf Ihrem Gerät und funktioniert ohne Internet.
- Kein Konto nötig. Ihre Scans bleiben auf Ihrem Smartphone und werden nie hochgeladen.
- Importieren Sie ein PDF oder teilen Sie Bilder aus anderen Apps.
- Kostenlos mit Werbung. Ein einmaliger Kauf von Premium entfernt die Werbung und bringt Werkzeuge, um mit mehreren Scans gleichzeitig zu arbeiten.

## Erste Schritte

1. Öffnen Sie OCRScanner. Die Liste **Scans** ist beim ersten Start leer.
2. Tippen Sie auf **Scan**, um die Kamera zu nutzen, oder auf **Import**, um vorhandene Fotos auszuwählen.
3. Erlauben Sie den Kamerazugriff, wenn Android danach fragt. Für den Import brauchen Sie keinen Zugriff auf Ihre ganze Fotomediathek.

![Die Liste Scans mit den Schaltflächen Scan und Import](shots/01-home.png)

Um schneller zu starten, halten Sie das App-Symbol gedrückt und wählen **Scan** oder **Import PDF**. Ist **App lock** aktiv, entsperren Sie zuerst die App. Wenn noch ungespeicherte Seiten geöffnet sind, fragt die App nach, bevor sie diese ersetzt.

## Eine Seite scannen

1. Tippen Sie auf **Scan** und richten Sie die Kamera auf die Seite. Ein Rahmen zeigt die Seitenränder, die die App findet. Tippen Sie auf den Auslöser, um das Foto aufzunehmen.
2. Auf **Review** werden die Seitenränder automatisch erkannt. Ziehen Sie eine blaue Ecke, wenn ein Rand nicht stimmt, oder tippen Sie auf **Full page**, um das ganze Foto zu behalten.
3. Wählen Sie einen Filter, um die Seite zu verbessern: **Original**, **Magic**, **Gray** oder **B&W**.
4. Tippen Sie auf **Rotate 90°**, wenn die Seite quer liegt, oder auf **Retake**, um sie neu zu fotografieren.
5. Tippen Sie auf **Recognize text**.

![Der Bildschirm Review mit den Seitenecken, den Filtern und der Schaltfläche Recognize text](shots/02-review.png)

Um mehrere Seiten in einem Dokument zu scannen, öffnen Sie den Scan später, tippen auf **⋯** und wählen **Add pages**. Die neuen Seiten werden in der Textsprache des Scans gelesen.

## Ein PDF importieren

OCRScanner liest bis zu 20 Seiten eines PDFs, mit Premium bis zu 50. Jede Seite wird als Bild gelesen, vorhandener Text im PDF wird also nicht verwendet.

1. Wählen Sie ein PDF in der Dateiauswahl Ihres Smartphones. Eine Speicherberechtigung ist nicht nötig.
2. Prüfen Sie die Seiten auf **Review**. Ist das PDF länger als das Limit, zeigt Review an, wie viele Seiten ausgelassen wurden.
3. Tippen Sie auf **Recognize text**.

Wenn Sie ohne Premium mehrere PDFs auswählen, wird nur das erste importiert, und Review weist Sie darauf hin.

Mit Premium können Sie bis zu 10 PDFs auf einmal auswählen. Jedes PDF wird zu einem eigenen Scan, benannt nach seiner Datei, und ohne den Schritt Review gelesen. Ein PDF, das sich nicht lesen lässt, wird übersprungen und am Ende des Imports mit Namen aufgelistet.

## Bilder aus anderen Apps teilen

Das funktioniert unter Android und auf dem iPhone.

1. Wählen Sie in Ihrer Galerie oder einer anderen App bis zu 20 Bilder aus und tippen Sie auf Teilen.
2. Wählen Sie OCRScanner.
3. Auf dem iPhone werden die Bilder gespeichert, und Sie werden gefragt, ob OCRScanner geöffnet werden soll. Sie öffnen sich beim nächsten Start der App.
4. Entsperren Sie die App, falls **App lock** aktiv ist. Die Bilder öffnen sich auf **Review** als neuer Scan.

Wenn noch ungespeicherte Seiten geöffnet sind, fragt die App nach, bevor sie diese ersetzt.

## Text lesen, bearbeiten und kopieren

1. Nach der Erkennung zeigt **Result** oben die Seite und darunter ihren Text.
2. Tippen Sie auf eine Textzeile, um zu sehen, wo sie auf der Seite steht. Tippen Sie auf ein Wort auf der Seite, um zu seiner Zeile zu springen.
3. Zeilen, bei denen sich die App unsicher ist, sind markiert. So sehen Sie, was Sie prüfen sollten.
4. Tippen Sie auf **Edit**, um den Text zu korrigieren, auf **Copy**, um ihn zu kopieren, oder auf **Share**, um ihn zu senden.
5. Tippen Sie auf **Save**, um den Scan in Ihrer Liste zu behalten.

![Der Bildschirm Result: oben die Seite, darunter der erkannte Text, mit Edit, Copy, Share und Save](shots/03-result.png)

Um den Text als Absätze statt als einzelne Zeilen zu kopieren und zu teilen, schalten Sie in den Einstellungen den Schalter für Absätze ein. Copy und Share verbinden dann die Zeilen jedes Absatzes. Die Textdatei, das PDF und Ihr gespeicherter Text bleiben unverändert.

## Einen Scan über seinen Text finden

1. Tippen Sie auf **Scans** auf **Search text in your scans**.
2. Geben Sie ein Wort ein. Jeder Scan, der es enthält, wird aufgelistet, die Fundstelle ist fett hervorgehoben.
3. Tippen Sie auf ein Ergebnis, um den Scan an dieser Stelle zu öffnen.

![Die Suche nach dem Wort „lighting“ findet den Scan, der es enthält](shots/04-search.png)

Um nur die Scans mit einem bestimmten Tag zu sehen, tippen Sie unter dem Suchfeld auf diesen Tag. Die Suche durchsucht dann nur diese Scans. Tippen Sie den Tag noch einmal an, um wieder alle Scans zu sehen.

## Text in einem Scan finden

1. Öffnen Sie einen Scan, tippen Sie auf **⋯** und wählen Sie **Find in scan**.
2. Geben Sie ein Wort ein. Die Suchleiste zeigt, wie viele Treffer es gibt.
3. Mit den Schaltflächen für Weiter und Zurück springen Sie von Treffer zu Treffer, über alle Seiten hinweg. Jeder Treffer ist auf der Seite markiert.
4. Schließen Sie die Suchleiste, wenn Sie fertig sind.

![Find in scan: die Suchleiste mit der Trefferzahl und einem markierten Treffer auf der Seite](shots/07-find.png)

## Teilen oder exportieren

1. Öffnen Sie einen Scan und tippen Sie auf die Teilen-Schaltfläche.
2. Wählen Sie ein Format:
   - **PDF**: die Seitenbilder mit durchsuchbarem Text dahinter.
   - **Text file**: reiner Text (.txt).
   - **Page image**: in Fotos speichern oder senden.
3. Wählen Sie die App, an die Sie die Datei senden möchten.

![Das Fenster zum Teilen oder Exportieren mit PDF, Text file und Page image](shots/05-share.png)

Beim Teilen können Sie auch einen Link zur App hinzufügen. Das ist optional.

## Mit mehreren Scans gleichzeitig arbeiten

1. Wählen Sie auf **Scans** die gewünschten Scans aus. Sie werden in der Reihenfolge verwendet, in der Sie sie auswählen.
2. Tippen Sie auf **Export** und wählen Sie **PDF**, **Text file** oder **Page images**. Zwei oder mehr Scans landen in einem PDF oder einer Textdatei.
3. Oder tippen Sie auf **⋯** und wählen Sie **Combine into one scan**. Wählen Sie dann **Keep the originals** oder **Delete the originals**.
4. Oder tippen Sie auf **Recognize text again**, wählen Sie eine Textsprache und bestätigen Sie. Von Ihnen bearbeiteter Text wird dabei ersetzt.

Mit einem ausgewählten Scan sind diese Aktionen kostenlos. Bei zwei oder mehr brauchen Sie Premium.

## Seiten umsortieren oder löschen

1. Öffnen Sie einen Scan, tippen Sie auf **⋯** und wählen Sie **Edit pages**.
2. Verschieben Sie eine Seite in der Liste nach vorn oder nach hinten.
3. Tippen Sie bei einer Seite auf **Delete**, um sie zu entfernen. Die letzte Seite lässt sich nicht löschen. Löschen Sie stattdessen den Scan.
4. Tippen Sie auf **Save**. Wenn Sie Seiten gelöscht haben, fragt die App vor dem Speichern einmal nach.

Jede Seite behält ihren Text, die Suche findet sie also weiterhin.

![Edit pages: Seitenminiaturen mit Schaltflächen zum Verschieben und Delete](shots/08-edit-pages.png)

## Umbenennen, taggen und löschen

1. Öffnen Sie einen Scan und tippen Sie auf **⋯**.
2. Wählen Sie **Rename**, um den Titel zu ändern, oder **Edit tags**, um Tags hinzuzufügen. Trennen Sie mehrere Tags mit Kommas.
3. Wählen Sie **Recognize text again**, um die Seiten noch einmal in einer anderen Textsprache zu lesen. Von Ihnen bearbeiteter Text wird dabei ersetzt.
4. Wählen Sie **Delete scan**, um den Scan von Ihrem Smartphone zu entfernen.

## Scans sichern und wiederherstellen

1. Tippen Sie auf **Scans** oben rechts auf das Einstellungssymbol.
2. Tippen Sie unter **Storage** auf **Back up scans**. Alle Ihre Scans werden in einer Datei gebündelt.
3. Wählen Sie, wo Sie die Datei speichern oder hin senden möchten. Die Datei ist nicht verschlüsselt, bewahren Sie sie daher an einem sicheren Ort auf.
4. Tippen Sie auf einem neuen Smartphone auf **Restore from backup** und wählen Sie die Datei. Die App fragt nach, bevor sie alle Scans auf dem Smartphone durch die Scans aus der Sicherung ersetzt.

## App sperren und Einstellungen ändern

1. Tippen Sie auf **Scans** oben rechts auf das Einstellungssymbol.
2. Schalten Sie **App lock** ein, damit vor dem Öffnen Ihrer Scans Fingerabdruck, Gesicht oder Bildschirmsperre verlangt wird.
3. Wählen Sie unter **Text language (OCR)** die Schrift Ihrer Dokumente. **Latin** umfasst unter anderem Englisch, Spanisch, Französisch, Deutsch und Indonesisch. Auch Chinesisch, Japanisch und Koreanisch sind kostenlos, ebenso Hindi und andere Devanagari-Schrift unter Android. Die App schlägt die Schrift vor, die zur Sprache Ihres Smartphones passt.
4. Tippen Sie auf **App language**, um die App in einer anderen Sprache als Ihr Smartphone zu nutzen.
5. Wählen Sie **Image quality** (Balanced oder Full) und das **Theme** (System, Light oder Dark).
6. Tippen Sie auf **How to use**, um diese Schritt-für-Schritt-Anleitung zu öffnen.
7. Tippen Sie auf **More apps from us**, um weitere Apps desselben Entwicklers zu sehen.

![Settings: Premium, App lock, Text language (OCR) und Image quality](shots/06-settings.png)

## Premium

Premium ist eine einmalige Zahlung, kein Abo. Öffnen Sie **Settings** und tippen Sie auf **See Premium**. Premium bringt Ihnen:

- Keine Werbung.
- Das Zusammenführen mehrerer Scans in einem PDF oder einer Textdatei.
- Das Kombinieren mehrerer Scans zu einem Scan.
- Den Import längerer PDFs: bis zu 50 statt 20 Seiten.
- Den Import von bis zu 10 PDFs auf einmal.
- Das gleichzeitige Senden der Seitenbilder mehrerer Scans.
- Das gleichzeitige erneute Lesen mehrerer Scans in einer Textsprache.

Wenn Sie Premium schon früher gekauft haben, tippen Sie auf dem Premium-Bildschirm auf **Restore purchase**.

## Fragen

**Funktioniert die App offline?**
Ja. Scannen, Texterkennung, Suche und Export laufen alle auf Ihrem Smartphone.

**Wo werden meine Scans gespeichert?**
Nur auf Ihrem Gerät. Wenn Sie die App deinstallieren, werden die Scans mit entfernt. Tippen Sie deshalb vorher in den Einstellungen auf **Back up scans**, um sie zu behalten.

**Der Text enthält Fehler. Was kann ich tun?**
Nehmen Sie das Foto bei gutem Licht und mit flach liegender Seite noch einmal auf, probieren Sie den Filter **Magic** oder **B&W** und prüfen Sie, ob **Text language (OCR)** zum Dokument passt. Einzelne Wörter können Sie mit **Edit** korrigieren.

**Kann die App Handschrift lesen?**
Sie ist für gedruckten Text gemacht. Handschrift wird oft falsch gelesen.

**Welche Sprachen kann die App lesen?**
Gedruckten Text in Sprachen mit lateinischer Schrift, Chinesisch, Japanisch und Koreanisch sowie unter Android Hindi und andere Devanagari-Schrift. Alle sind kostenlos.

## Datenschutz

Ihre Dokumente werden nie hochgeladen. Die kostenlose Version zeigt Werbung von Google AdMob. Lesen Sie die vollständige [Datenschutzerklärung](https://kitvarastudio.github.io/privacy/ocrscanner.html).
