---
title: OCR Tarayıcı: Resimden Metin
name: OCRScanner
tagline: Belgeleri cihazında düzenlenebilir metne çevir. Ara, kopyala, PDF olarak paylaş.
project: OCRScanner
package: io.github.varian1.ocrscanner
version: 1.2.8
updated: 2026-12-02
privacy: https://kitvarastudio.github.io/privacy/ocrscanner.html
---

## Ne işe yarar

OCRScanner kâğıt bir sayfanın fotoğrafını çeker, düzeltir ve üzerindeki metni telefonunda okur. Metni düzenleyip kopyalayabilir, yaptığın tüm taramalarda arama yapabilir, taramayı aranabilir PDF, metin dosyası veya resim olarak paylaşabilirsin.

- Metin tanıma cihazında çalışır, internet gerekmez.
- Hesap yok. Taramaların telefonunda kalır, hiçbir yere yüklenmez.
- PDF içe aktarabilir veya diğer uygulamalardan resim paylaşabilirsin.
- Reklamlı ve ücretsiz. Tek seferlik Premium satın alma reklamları kaldırır ve birden fazla taramayla aynı anda çalışma araçları ekler.

## Başlarken

1. OCRScanner'ı aç. **Scans** listesi ilk açılışta boştur.
2. Kamerayı kullanmak için **Scan**'e, hazır fotoğrafları seçmek için **Import**'a dokun.
3. Android sorduğunda kamera iznini ver. İçe aktarma için tüm fotoğraf kitaplığına erişim gerekmez.

![Scan ve Import düğmeleriyle Scans listesi](shots/01-home.png)

Daha hızlı başlamak için uygulama simgesine uzun bas ve **Scan** veya **Import PDF**'i seç. **App lock** açıksa önce uygulamanın kilidini aç. Kaydedilmemiş sayfalar açıksa uygulama, onların yerine geçmeden önce sana sorar.

## Sayfa tara

1. **Scan**'e dokun ve kamerayı sayfaya doğrult. Bir ana hat, uygulamanın bulduğu sayfa kenarlarını gösterir. Fotoğrafı çekmek için deklanşör düğmesine dokun.
2. **Review** ekranında sayfa kenarları senin için bulunur. Bir kenar yanlışsa mavi köşeyi sürükle veya fotoğrafın tamamını tutmak için **Full page**'e dokun.
3. Sayfayı temizlemek için bir filtre seç: **Original**, **Magic**, **Gray** veya **B&W**.
4. Sayfa yan duruyorsa **Rotate 90°**'ye, yeniden çekmek için **Retake**'e dokun.
5. **Recognize text**'e dokun.

![Sayfa köşeleri, filtreler ve Recognize text düğmesiyle Review ekranı](shots/02-review.png)

Birden fazla sayfayı tek belgede taramak için taramayı sonra aç, **⋯**'e dokun ve **Add pages**'i seç. Yeni sayfalar, taramanın kendi metin dilinde okunur.

## PDF içe aktar

OCRScanner tek bir PDF'nin en fazla 20 sayfasını, Premium ile 50 sayfasını okur. Her sayfa resim olarak okunur, bu yüzden PDF'in içindeki hazır metin kullanılmaz.

1. Telefonunun dosya seçicisinde bir PDF seç. Depolama izni gerekmez.
2. **Review** ekranında sayfaları kontrol et. PDF sınırdan uzunsa Review kaç sayfanın dışarıda kaldığını söyler.
3. **Recognize text**'e dokun.

Premium olmadan birden fazla PDF seçersen yalnızca ilki içe aktarılır ve Review bunu sana söyler.

Premium ile aynı anda en fazla 10 PDF seçebilirsin. Her PDF, dosyasının adını taşıyan ayrı bir tarama olur ve Review adımı olmadan okunur. Okunamayan bir PDF atlanır ve içe aktarma bittiğinde adıyla listelenir.

## Diğer uygulamalardan resim paylaş

Bu özellik Android ve iPhone'da çalışır.

1. Galerinde veya başka bir uygulamada en fazla 20 resim seç ve paylaş'a dokun.
2. OCRScanner'ı seç.
3. iPhone'da resimler kaydedilir ve senden OCRScanner'ı açman istenir. Resimler uygulamayı bir sonraki açışında açılır.
4. **App lock** açıksa uygulamanın kilidini aç. Resimler yeni bir tarama olarak **Review** ekranında açılır.

Kaydedilmemiş sayfalar açıksa uygulama, onların yerine geçmeden önce sana sorar.

## Metni oku, düzenle ve kopyala

1. Tanımadan sonra **Result** ekranı üstte sayfayı, altta metnini gösterir.
2. Sayfada yerini görmek için bir metin satırına dokun. Satırına gitmek için sayfadaki bir kelimeye dokun.
3. Uygulamanın emin olmadığı satırlar vurgulanır, böylece nelere bakman gerektiğini bilirsin.
4. Metni düzeltmek için **Edit**'e, kopyalamak için **Copy**'ye, göndermek için **Share**'e dokun.
5. Taramayı listende tutmak için **Save**'e dokun.

![Result ekranı: üstte sayfa, altta tanınan metin; Edit, Copy, Share ve Save düğmeleriyle](shots/03-result.png)

Metni tek satırlar yerine paragraflar olarak kopyalamak ve paylaşmak için Ayarlar'daki paragraf düğmesini aç. Copy ve Share o zaman her paragrafın satırlarını birleştirir. Metin dosyası, PDF ve kayıtlı metnin değişmez.

## Taramayı metniyle bul

1. **Scans** ekranında **Search text in your scans**'e dokun.
2. Bir kelime yaz. Onu içeren her tarama, eşleşme kalın yazılmış hâlde listelenir.
3. Taramayı o eşleşmede açmak için bir sonuca dokun.

![“lighting” kelimesini aramak, onu içeren taramayı bulur](shots/04-search.png)

Yalnızca bir etiketi olan taramaları görmek için arama alanının altındaki etikete dokun. Arama o zaman sadece bu taramaların içine bakar. Tüm taramaları görmek için etikete yeniden dokun.

## Tarama içinde metin bul

1. Bir tarama aç, **⋯**'e dokun ve **Find in scan**'i seç.
2. Bir kelime yaz. Bulma çubuğu kaç eşleşme olduğunu gösterir.
3. Tüm sayfalarda eşleşmeden eşleşmeye geçmek için sonraki ve önceki düğmelerini kullan. Her eşleşme sayfada vurgulanır.
4. İşin bitince bulma çubuğunu kapat.

![Find in scan: eşleşme sayısını gösteren bulma çubuğu ve sayfada vurgulanmış bir eşleşme](shots/07-find.png)

## Paylaş veya dışa aktar

1. Bir tarama aç ve paylaş düğmesine dokun.
2. Bir biçim seç:
   - **PDF**: arkasında aranabilir metin bulunan sayfa resimleri.
   - **Text file**: düz metin (.txt).
   - **Page image**: Fotoğraflar'a kaydet veya gönder.
3. Göndereceğin uygulamayı seç.

![PDF, Text file ve Page image seçenekleriyle paylaş veya dışa aktar sayfası](shots/05-share.png)

Paylaşırken uygulamanın bağlantısını da ekleyebilirsin. Bu isteğe bağlıdır.

## Birden fazla taramayla aynı anda çalış

1. **Scans** ekranında istediğin taramaları seç. Seçtiğin sırayla kullanılırlar.
2. **Export**'a dokun ve **PDF**, **Text file** veya **Page images**'i seç. İki veya daha fazla tarama tek bir PDF'e ya da metin dosyasına girer.
3. Ya da **⋯**'e dokun ve **Combine into one scan**'i seç. Sonra **Keep the originals** veya **Delete the originals**'ı seç.
4. Ya da **Recognize text again**'e dokun, bir metin dili seç ve onayla. Düzenlediğin metin değiştirilir.

Tek tarama seçiliyken bu işlemler ücretsizdir. İki veya daha fazlasında Premium gerekir.

## Sayfaları yeniden sırala veya sil

1. Bir tarama aç, **⋯**'e dokun ve **Edit pages**'i seç.
2. Bir sayfayı listede daha öne veya daha arkaya taşı.
3. Bir sayfayı kaldırmak için o sayfada **Delete**'e dokun. Son sayfa silinemez; onun yerine taramayı sil.
4. **Save**'e dokun. Sayfa sildiysen uygulama kaydetmeden önce bir kez sana sorar.

Her sayfa kendi metnini korur, bu yüzden arama onu yine bulur.

![Edit pages: taşıma ve Delete düğmeleriyle sayfa küçük resimleri](shots/08-edit-pages.png)

## Yeniden adlandır, etiketle ve sil

1. Bir tarama aç ve **⋯**'e dokun.
2. Başlığı değiştirmek için **Rename**'i, virgülle ayırarak etiket eklemek için **Edit tags**'i seç.
3. Sayfaları başka bir metin dilinde yeniden okumak için **Recognize text again**'i seç. Düzenlediğin metin değiştirilir.
4. Taramayı telefonundan kaldırmak için **Delete scan**'i seç.

## Taramalarını yedekle ve geri yükle

1. **Scans** ekranında sağ üstteki ayarlar simgesine dokun.
2. **Storage** altında **Back up scans**'e dokun. Tüm taramaların tek dosyada toplanır.
3. Dosyanın kaydedileceği veya gönderileceği yeri seç. Dosya şifrelenmez, bu yüzden güvenli bir yerde tut.
4. Yeni bir telefonda **Restore from backup**'a dokun ve dosyayı seç. Uygulama, telefondaki tüm taramaları yedekteki taramalarla değiştirmeden önce sana sorar.

## Uygulamayı kilitle ve ayarları değiştir

1. **Scans** ekranında sağ üstteki ayarlar simgesine dokun.
2. Taramalar açılmadan önce parmak izi, yüz veya ekran kilidi istemek için **App lock**'u aç.
3. **Text language (OCR)** altında belgelerinin yazı sistemini seç. **Latin**; İngilizce, İspanyolca, Fransızca, Almanca, Endonezce ve daha fazlasını kapsar. Çince, Japonca ve Korece de ücretsizdir; Android'de Hintçe ve diğer Devanagari metinler de öyle. Uygulama, telefonunun dilinin kullandığı yazı sistemini önerir.
4. Uygulamayı telefonundan farklı bir dilde kullanmak için **App language**'e dokun.
5. **Image quality** (Balanced veya Full) ile **Theme** (System, Light veya Dark) seçeneklerini belirle.
6. Bu adım adım kılavuzu açmak için **How to use**'a dokun.
7. Aynı geliştiricinin diğer uygulamalarını görmek için **More apps from us**'a dokun.

![Ayarlar: Premium, App lock, Text language (OCR) ve Image quality](shots/06-settings.png)

## Premium

Premium tek seferlik bir ödemedir, abonelik değildir. **Settings**'i aç ve **See Premium**'a dokun. Şunları sağlar:

- Reklam yok.
- Birkaç taramayı tek PDF'te veya metin dosyasında birleştirme.
- Birkaç taramayı tek taramada birleştirme.
- Daha uzun PDF'leri içe aktarma: 20 yerine en fazla 50 sayfa.
- Aynı anda en fazla 10 PDF içe aktarma.
- Birkaç taramanın sayfa resimlerini aynı anda gönderme.
- Birkaç taramayı tek bir metin dilinde aynı anda yeniden okuma.

Daha önce Premium aldıysan Premium ekranında **Restore purchase**'a dokun.

## Questions

**İnternetsiz çalışır mı?**
Evet. Tarama, metin tanıma, arama ve dışa aktarma telefonunda çalışır.

**Taramalarım nerede tutuluyor?**
Yalnızca cihazında. Uygulamayı silersen taramalar da silinir. Onları saklamak için önce Settings'te **Back up scans**'e dokun.

**Metinde hatalar var. Ne yapabilirim?**
Fotoğrafı iyi ışıkta, sayfa düzken yeniden çek, **Magic** veya **B&W** filtresini dene ve **Text language (OCR)** ayarının belgeyle eşleştiğini kontrol et. Tek tek kelimeleri **Edit** ile de düzeltebilirsin.

**El yazısını okuyabilir mi?**
Basılı metin için yapılmıştır. El yazısı çoğu zaman yanlış okunur.

**Hangi dilleri okuyabilir?**
Latin alfabesini kullanan dillerdeki basılı metni, Çince, Japonca ve Korece'yi, ayrıca Android'de Hintçe ve diğer Devanagari metinleri okur. Hepsi ücretsizdir.

## Gizlilik

Belgelerin hiçbir zaman yüklenmez. Ücretsiz sürüm Google AdMob reklamları gösterir. Tam [gizlilik politikasını](https://kitvarastudio.github.io/privacy/ocrscanner.html) oku.
