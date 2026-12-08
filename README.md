<a id="turkce"></a>

# osmancandesign · Web Uygulamaları

🇹🇷 Türkçe · [🇬🇧 English](#english)

Bu depoda tarayıcıda çalışan iki uygulama var. İkisi de kurulum gerektirmez; telefonda **Chrome → ⋮ → "Uygulamayı yükle / Ana ekrana ekle"** ile uygulama gibi kullanılabilir.

| Uygulama | Ne işe yarar | Aç |
|---|---|---|
| **Barak Pista Bahçe Yönetim** | Antep fıstığı bahçeleri için gübre, ilaç, stok, işçilik ve hasat takibi | [osmancandesign.github.io/github.io](https://osmancandesign.github.io/github.io/) |
| **QR Kod Oluşturucu** | Link veya metinden renkli, logolu QR kod üretir; PNG ve SVG indirir | [osmancandesign.github.io/github.io/qr](https://osmancandesign.github.io/github.io/qr/) |

## Barak Pista Bahçe Yönetim

Antep fıstığı bahçesinin günlük kayıtlarını tek yerde tutar.

- Bahçe tanımlama (alan, dekar)
- Gübre planı ve ilaçlama tank karışımı
- Ürün / stok takibi, ödünç ve iade
- Yakıt, işçilik, ödeme ve borç kayıtları
- Hava durumu ve yıllar arası karşılaştırma
- Yedek indirme / yükleme, yazdırma veya PDF olarak kaydetme

Veriler kullanıcının kendi tarayıcısında saklanır.

## QR Kod Oluşturucu

- Link veya metin (Türkçe karakter destekli)
- QR ve arka plan rengi, hazır renk setleri, şeffaf arka plan
- Nokta stili (kare, yuvarlak, nokta) ve köşe gözü stili
- Ortaya logo ekleme; logo eklenince hata toleransı otomatik en yükseğe çıkar
- Kontrast, ters renk ve kenar boşluğu uyarıları
- PNG (512–4096 px) ve SVG indirme, SVG kodunu kopyalama
- Hiçbir veri sunucuya gönderilmez; bir kez açıldıktan sonra internetsiz de çalışır

> İpucu: Baskıdan önce QR'ı 2–3 farklı telefonla okutun. En güvenli sonuç: koyu QR, açık zemin, kare stil.

## Klasör yapısı

```
/            Barak Pista (index.html, manifest.json, sw.js, icons/)
/qr/         QR Kod Oluşturucu (index.html, manifest.json, sw.js, icons/)
```

Site GitHub Pages ile `main` dalından yayınlanır. Bir dosyayı değiştirip `main`'e göndermek, siteyi birkaç dakika içinde günceller.

---

<a id="english"></a>

# osmancandesign · Web Apps

[🇹🇷 Türkçe](#turkce) · 🇬🇧 English

This repository hosts two browser-based apps. Neither needs installing; on a phone, use **Chrome → ⋮ → "Install app / Add to Home screen"** to use them like a native app.

| App | What it does | Open |
|---|---|---|
| **Barak Pista Orchard Manager** | Fertilizer, spraying, stock, labor and harvest tracking for pistachio orchards (Turkish UI) | [osmancandesign.github.io/github.io](https://osmancandesign.github.io/github.io/) |
| **QR Code Generator** | Creates colored QR codes with an optional center logo; downloads PNG and SVG (Turkish UI) | [osmancandesign.github.io/github.io/qr](https://osmancandesign.github.io/github.io/qr/) |

## Barak Pista Orchard Manager

Keeps a pistachio orchard's day-to-day records in one place.

- Orchard setup (area in decares)
- Fertilizer plan and spray-tank mixes
- Product / stock tracking, loans and returns
- Fuel, labor, payment and debt records
- Weather and year-over-year comparison
- Backup download / restore, print or save as PDF

Data is stored in the user's own browser.

## QR Code Generator

- Link or plain text (full Turkish character support)
- Foreground and background colors, presets, transparent background
- Module style (square, rounded, dot) and finder-eye style
- Center logo; error correction switches to the highest level automatically
- Warnings for low contrast, inverted colors and small quiet zone
- PNG (512–4096 px) and SVG download, copy SVG code
- Nothing is sent to a server; works offline after the first visit

> Tip: test the code with 2–3 different phones before printing. Safest result: dark code, light background, square style.

## Folder structure

```
/            Barak Pista (index.html, manifest.json, sw.js, icons/)
/qr/         QR Code Generator (index.html, manifest.json, sw.js, icons/)
```

The site is published with GitHub Pages from the `main` branch. Pushing a change to `main` updates the live site within a few minutes.
