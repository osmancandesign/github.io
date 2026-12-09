<a id="turkce"></a>

# osmancandesign · Web Uygulamaları

🇹🇷 Türkçe · [🇬🇧 English](#english)

Bu depoda tarayıcıda çalışan iki uygulama var. İkisi de kurulum gerektirmez; telefonda **Chrome → ⋮ → "Uygulamayı yükle / Ana ekrana ekle"** ile uygulama gibi kullanılabilir.

| Uygulama | Sürüm | Ne işe yarar | Aç |
|---|---|---|---|
| **Barak Pista Bahçe Yönetim** | v1.5 | Antep fıstığı bahçeleri için gübre, ilaç, stok, işçilik ve hasat takibi | [osmancandesign.github.io/github.io](https://osmancandesign.github.io/github.io/) |
| **QR Kod Oluştur ve Oku** | v1.4.2 | Renkli, logolu QR kod üretir (PNG/SVG); kamerayla veya resimden QR okur | [osmancandesign.github.io/github.io/qr](https://osmancandesign.github.io/github.io/qr/) |

## Barak Pista Bahçe Yönetim

Antep fıstığı bahçesinin günlük kayıtlarını tek yerde tutar.

- Bahçe tanımlama (alan, dekar)
- Gübre planı ve ilaçlama tank karışımı
- Ürün / stok takibi: SKT, karekod etiketi, ilaç defteri, ödünç ve iade
- Traktör, mazot stoğu ve bakım
- Yakıt, işçilik, ödeme ve borç kayıtları
- Hava durumu ve yıllar arası karşılaştırma
- Yedek indirme / yükleme, yazdırma veya PDF olarak kaydetme

Veriler kullanıcının kendi tarayıcısında saklanır.

## QR Kod Oluştur ve Oku

**Oku:**
- Kamerayla okuma: önce görüntü, "QR'ı oku"ya basınca tarama
- Galeriden fotoğraf veya ekran görüntüsünden okuma
- Okunan link önce gösterilir, "Linki aç" ile açılır

**Oluştur:**
- Link veya metin (Türkçe karakter destekli)
- QR ve arka plan rengi, hazır renk setleri, şeffaf arka plan
- Nokta stili (kare, yuvarlak, nokta) ve köşe gözü stili
- Ortaya logo ekleme; logo eklenince hata toleransı otomatik en yükseğe çıkar
- Kontrast, ters renk ve kenar boşluğu uyarıları
- PNG (512–4096 px) ve SVG indirme, SVG kodunu kopyalama
- Hiçbir veri sunucuya gönderilmez (okuma dahil); bir kez açıldıktan sonra internetsiz de çalışır

> İpucu: Baskıdan önce QR'ı 2–3 farklı telefonla okutun. En güvenli sonuç: koyu QR, açık zemin, kare stil.

## Sürüm Geçmişi

Sürüm numaraları GitHub'daki değişiklik kayıtlarına göre gruplanmıştır. En yeni sürüm en üsttedir.

### QR Kod Oluştur ve Oku

**v1.4.2 — 9 Aralık 2026 · Tarama teşhisi**
- Tarama sırasında süre, taranan kare sayısı, okuma motoru ve kamera çözünürlüğü görünür
- "Görüntüyü kaydet" düğmesi: kameranın o anki görüntüsünü kaydeder (sorun incelemek için)
- Taramada hata olursa tarama durmaz, devam eder; takılan telefon okuyucusu için süre sınırı

**v1.4.1 — 9 Aralık 2026 · Güncelleme düzeltmesi**
- Yüklü uygulama yeni sürümü artık hemen alır (önbellekte eski kopya kalmıyor), yeni sürüm gelince sayfa kendini bir kez yeniler
- Sürüm numarası uygulamada sekmelerin yanında görünür

**v1.4 — 9 Aralık 2026 · Basınca tara**
- Kamera önce yalnızca görüntüyü gösterir; tarama "QR'ı oku" düğmesine (ya da görüntüye) basınca başlar
- Tarama 10 saniye sürer, üstte ilerleme çubuğu görünür; okuyamazsa ne yapılacağını söyler
- Bilgisayarda Boşluk veya Enter tuşu da taramayı başlatır

**v1.3 — 9 Aralık 2026 · Yeni okuma motoru**
- ZXing okuma motoruna geçildi: bulanık, gürültülü ve düşük kontrastlı görüntülerde çok daha başarılı (testte 2/6 → 6/6)
- Bilgisayar kamerasıyla ve ekrandaki QR'larla okuma iyileşti
- Kamera görüntüsünde çözünürlük gösterilir

**v1.2 — 8 Aralık 2026 · Daha güçlü kamera okuma**
- "Kamerayı değiştir" düğmesi (yakını net çekmeyen lensten kurtulmak için), seçilen kamera hatırlanır
- Daha yüksek çözünürlük, sürekli odak, destekleyen telefonlarda yakınlaştırma
- Ekrandaki ve küçük QR'lar için iyileştirilmiş tarama

**v1.1 — 8 Aralık 2026 · QR okuma**
- Yeni "Oku" sekmesi: kamerayla canlı okuma ve resimden okuma
- Okunan linkin adresi gösterilir, "Linki aç" düğmesi
- Uygulama adı "QR Kod Oluştur ve Oku" oldu

**v1.0 — 8 Aralık 2026**
- İlk yayın: link/metin, renk seçimi, şeffaf arka plan
- Nokta ve köşe gözü stilleri
- Ortaya logo ekleme, otomatik hata toleransı
- Kontrast ve kenar boşluğu uyarıları
- PNG ve SVG indirme, SVG kodunu kopyalama
- Ana ekrana yükleme ve internetsiz çalışma

### Barak Pista Bahçe Yönetim

**v1.5 — 7 Aralık 2026 · İlaçlama ve hava durumu**
- İlaçlama: etiket dozu, tanker başına miktar, bahçe bazında ve dört bahçe toplamı, stok yeterlik kontrolü
- Hava durumu için varsayılan konum: Çatalca, Nizip

**v1.4 — 6 Aralık 2026 · Plan ve tank**
- Plan: ayın işleri, hava durumu uyarısı, dekara miktar, önerilen güçlendirme planı
- Tank sekmesi: Büyük tanker (5 ton), 2 tonluk tanker, Damlama tankı (100 lt), yapraktan, topraktan, fidan çubuğu
- 3.000 lt yaprak dozları; fidan çubuğu için su miktarı, en fazla gübre ve karıştırma sırası
- Her yöntemde ürün ekleme, aylık miktarı yerinde değiştirme, aydan çıkarma
- Plan düzenlemede yalnızca stoktaki ve plandaki ürünler

**v1.3 — 6 Aralık 2026 · Borç, kişiler, traktör**
- Borca alım, vade uyarısı, bayi ekstresi karşılaştırma
- Kişilerden borç, ürün ödünç / iade, kişi bilgisi
- Traktör ve yakıt: mazot stoğu, işe ve bahçeye göre kullanım, bakım
- Hedef zararlı listesi resmi adlarla

**v1.2 — 6 Aralık 2026 · Görünüm**
- Yeni renk paleti (turkuaz ve sarı), beyaz zemin, renkli yazı ve çerçeveler
- Karanlık modda da beyaz zemin, daha az yuvarlak köşeler
- Barak Pista logosu: başlık, uygulama simgesi, PDF ve etiketler

**v1.1 — 6 Aralık 2026 · Depo geliştirmeleri**
- Ürünlere not ve fotoğraf
- Son kullanma tarihi (SKT), karekod etiketleri, ilaç defteri
- Zeytin / fidan kayıtları, yıllık karşılaştırma, toplu fiyat güncelleme
- Yarım / çeyrek ambalaj girişi, "Kullandım" ekranı

**v1.0 — 5 Aralık 2026 · İlk yayın**
- Uygulamanın ilk hali, telefona yükleme desteği
- Depo: çuval / bidon adedi ve ambalaj türü

## Klasör yapısı

```
/            Barak Pista (index.html, manifest.json, sw.js, icons/)
/qr/         QR Kod Oluştur ve Oku (index.html, manifest.json, sw.js, zxing_reader.wasm, icons/)
```

Site GitHub Pages ile `main` dalından yayınlanır. Bir dosyayı değiştirip `main`'e göndermek, siteyi birkaç dakika içinde günceller.

---

<a id="english"></a>

# osmancandesign · Web Apps

[🇹🇷 Türkçe](#turkce) · 🇬🇧 English

This repository hosts two browser-based apps. Neither needs installing; on a phone, use **Chrome → ⋮ → "Install app / Add to Home screen"** to use them like a native app.

| App | Version | What it does | Open |
|---|---|---|---|
| **Barak Pista Orchard Manager** | v1.5 | Fertilizer, spraying, stock, labor and harvest tracking for pistachio orchards (Turkish UI) | [osmancandesign.github.io/github.io](https://osmancandesign.github.io/github.io/) |
| **QR Code Generator & Reader** | v1.4.2 | Creates colored QR codes with an optional logo (PNG/SVG); reads QR codes from the camera or an image (Turkish UI) | [osmancandesign.github.io/github.io/qr](https://osmancandesign.github.io/github.io/qr/) |

## Barak Pista Orchard Manager

Keeps a pistachio orchard's day-to-day records in one place.

- Orchard setup (area in decares)
- Fertilizer plan and spray-tank mixes
- Product / stock tracking: expiry dates, QR labels, pesticide log, loans and returns
- Tractor, diesel stock and maintenance
- Fuel, labor, payment and debt records
- Weather and year-over-year comparison
- Backup download / restore, print or save as PDF

Data is stored in the user's own browser.

## QR Code Generator & Reader

**Read:**
- Camera reading: live preview first, scan on "Read QR"
- Read from a photo or screenshot
- The scanned link is shown first, opened with "Open link"

**Create:**
- Link or plain text (full Turkish character support)
- Foreground and background colors, presets, transparent background
- Module style (square, rounded, dot) and finder-eye style
- Center logo; error correction switches to the highest level automatically
- Warnings for low contrast, inverted colors and small quiet zone
- PNG (512–4096 px) and SVG download, copy SVG code
- Nothing is sent to a server (reading included); works offline after the first visit

> Tip: test the code with 2–3 different phones before printing. Safest result: dark code, light background, square style.

## Version History

Version numbers are grouped from the GitHub change log. Newest first.

### QR Code Generator & Reader

**v1.4.2 — December 9, 2026 · Scan diagnostics**
- Elapsed time, frames scanned, decoder and camera resolution shown while scanning
- "Save frame" button saves the current camera image (for troubleshooting)
- Errors no longer stop a scan; timeout for a stuck built-in detector

**v1.4.1 — December 9, 2026 · Update fix**
- Installed app now picks up new versions right away (no stale cached copy) and reloads itself once when one arrives
- Version number shown next to the tabs

**v1.4 — December 9, 2026 · Tap to scan**
- The camera first shows a live preview only; scanning starts when you press "Read QR" (or tap the preview)
- Each scan runs for 10 seconds with a progress bar; tips are shown if nothing is found
- On a computer, Space or Enter also starts a scan

**v1.3 — December 9, 2026 · New decoding engine**
- Switched to the ZXing decoder: far better on blurry, noisy and low-contrast images (test: 2/6 → 6/6)
- Better reading with computer webcams and on-screen QR codes
- Camera resolution shown on the preview

**v1.2 — December 8, 2026 · Stronger camera scanning**
- "Switch camera" button (to escape lenses that can't focus up close); the choice is remembered
- Higher resolution, continuous focus, zoom on supported phones
- Better scanning of on-screen and small QR codes

**v1.1 — December 8, 2026 · QR reading**
- New "Read" tab: live camera scanning and reading from an image
- Scanned link's address is shown, with an "Open link" button
- App renamed to "QR Code Generator & Reader"

**v1.0 — December 8, 2026**
- First release: link/text, colors, transparent background
- Module and finder-eye styles
- Center logo with automatic error-correction level
- Contrast and quiet-zone warnings
- PNG and SVG download, copy SVG code
- Installable to home screen, works offline

### Barak Pista Orchard Manager

**v1.5 — December 7, 2026 · Spraying and weather**
- Spraying: label dose, amount per tanker, per-orchard and four-orchard totals, stock sufficiency check
- Default weather location: Çatalca, Nizip

**v1.4 — December 6, 2026 · Plan and tank**
- Plan: monthly tasks, weather warning, amount per decare, suggested strengthening plan
- Tank tab: large tanker (5 t), 2 t tanker, drip tank (100 L), foliar, soil, sapling rod
- 3,000 L foliar doses; water, maximum fertilizer and mixing order for the sapling rod
- Add products per method, edit monthly amounts in place, remove from a month
- Plan editing limited to products in stock or already in the plan

**v1.3 — December 6, 2026 · Debt, contacts, tractor**
- Purchases on credit, due-date warning, dealer statement comparison
- Debts with people, product loans / returns, contact details
- Tractor and fuel: diesel stock, usage by job and orchard, maintenance
- Target pest list with official names

**v1.2 — December 6, 2026 · Look and feel**
- New color palette (turquoise and yellow), white background, colored text and borders
- White background in dark mode too, less rounded corners
- Barak Pista logo: header, app icon, PDF and labels

**v1.1 — December 6, 2026 · Storage improvements**
- Notes and photos on products
- Expiry dates, QR labels, pesticide log
- Olive / sapling records, yearly comparison, bulk price update
- Half / quarter package entry, "Used" screen

**v1.0 — December 5, 2026 · First release**
- First version of the app, installable on phones
- Storage: sack / jerrycan count and package type

## Folder structure

```
/            Barak Pista (index.html, manifest.json, sw.js, icons/)
/qr/         QR Code Generator & Reader (index.html, manifest.json, sw.js, zxing_reader.wasm, icons/)
```

The site is published with GitHub Pages from the `main` branch. Pushing a change to `main` updates the live site within a few minutes.
