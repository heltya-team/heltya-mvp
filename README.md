# 🧬 HELTYA — Kişisel Sağlık & Yaşam Simülatörü

> **HSD MAKÜ — KodRota Ulusal Hackathon 2026** | **Tema:** BM SKA 3 — Sağlık ve Kaliteli Yaşam  
> **Canlı Demo (PWA):** https://heltya-team.github.io/heltya-mvp/

---

## 🎯 Problem: "Normal Kilo Paradoksu"

Geleneksel sağlık uygulamaları yalnızca kalori ve tartı odağında çalışır. Oysa **BKİ (BMI) normal görünse bile** duygusal yeme, kısıtlama–telafi döngüsü, tartı kaygısı ve gece yeme gibi davranışsal örüntüler uzun vadeli metabolik ve psikolojik sağlığı sessizce bozar.

- **TÜİK Türkiye Sağlık Araştırması 2025** verilerine göre Türkiye'de 15+ yaş obezite oranı %20,2'den (2022) **%21,8'e** yükselmiştir ([TÜİK](https://veriportali.tuik.gov.tr/tr/press/53990)).
- **Dünya Sağlık Örgütü (WHO)** verilerine göre dünyada 18+ yetişkinlerin **%45'i (2,6 milyar)** fazla kilolu, **%16'sı (940 milyon)** obezdir ([WHO](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight)).
- Akademik literatür, kontrolsüz yeme, duygusal yeme ve gece yeme davranışlarının BKİ ile anlamlı ilişkisini ortaya koymaktadır ([DergiPark, 2026](https://dergipark.org.tr/tr/pub/gsbdergi/article/1830932)).

---

## 💡 Çözüm: HELTYA

**HELTYA**, kullanıcıyı suçlamadan ve baskı kurmadan davranışsal sağlık risklerini görünür kılan, **API anahtarı gerektirmeyen (0 TL token maliyetli)** ve **KVKK dostu (tarayıcı içi yerel işleme)** bir **3D Bio-İkiz Sağlık Simülatörüdür**.

### Öne Çıkan Özellikler
- **🧬 İnteraktif 3D Holografik Bio-İkiz (`Three.js`):** 360° döndürülebilir vücut modeli; kalp, beyin/stres ve kalori telemetrisi; sağlıklı öğünlerde pozitif dopamin animasyonları, riskli/yüksek şekerli öğünlerde anlık görsel uyarı ve tek tıkla sağlıklı alternatif önerisi.
- **📷 Anahtarsız Akıllı Öğün & Barkod Tarayıcı:**
  - Donanım hızlandırmalı `BarcodeDetector` + yerel Türkiye barkod sözlüğü + **Open Food Facts** açık veri API'si.
  - Tarayıcı içinde çalışan **Tesseract.js (OCR)** + **TensorFlow.js (`MobileNet v2`)** ile bulut API anahtarına ihtiyaç duymadan öğün ve paket analizi.
- **🛡️ Hastalık/Hassasiyet Bazlı Limit Motoru:** Diyabet, Hipertansiyon, Çölyak, Laktoz İntoleransı, Kolesterol, Reflü ve İnsülin Direnci için şeker, sodyum ve doymuş yağ eşik takibi.
- **📊 90 Günlük Yerel Geçmiş Kasası & Besin Tabloları:** Veriler cihazda (`localStorage`) saklanır; trend grafikleri, günlük toplam besin dağılımı ve menü denge yorumu üretilir.
- **📱 PWA (Progressive Web App):** Mobil ve masaüstünde uygulama gibi kurulabilir, hızlı açılır.

---

## 🔒 Yapay Zeka Güvenlik Sınırları (3 Katmanlı Mimari)

HELTYA, tıbbi etik ve güvenlik gereği deterministik hesaplamalar ile yapay zeka yorumlarını birbirinden ayırır:

| Yetki Seviyesi | Kapsam |
| :--- | :--- |
| **🟢 Bağımsız (Otonom)** | Besin/barkod okuma, şeker oranı ve değerli öğün skoru hesaplama, 3D Bio-İkiz görselleştirme, baskısız farkındalık geri bildirimi. |
| **🟡 Onaylı (Kullanıcı Kontrolünde)** | Öğün porsiyon onayı (`0.5x / 1x / 1.5x`), sağlıklı alternatif değişimi, kişisel limit/hassasiyet ayarları, yerel geçmiş temizleme. |
| **🔴 Yasak (Kesin Kırmızı Çizgi)** | Tıbbi tanı koyma, ilaç/reçete önerme, acil müdahale yönlendirmesi yapma, kullanıcı verisini izinsiz üçüncü taraf sunuculara aktarma. |

> **⚠️ Yasal Uyarı:** HELTYA yalnızca kişisel farkındalık ve yaşam tarzı gözlemi amaçlıdır; **tıbbi tanı, tedavi veya reçete yerine geçmez.**

---

## 🗂️ Proje Mimarisi

```text
heltya-mvp/
├── index.html        # 3D Bio-İkiz arayüzü, anahtarsız AI/OCR/barkod tarayıcı ve simülatör
├── calculations.js   # Deterministik sağlık, besin ve davranışsal eşik hesaplamaları
├── safety.js         # AI güvenlik sınırları ve tıbbi kırmızı çizgi kontrolleri
├── ai-agents.js      # 3 farklı AI rolü (koçluk, farkındalık, alternatif öneri) metin mantığı
├── data.json         # Kullanıcı profilleri ve 4 davranışsal örüntü eşik veri seti
├── manifest.json     # PWA uygulama manifesti
├── sw.js             # Service Worker (PWA önbellekleme)
└── README.md         # Proje dokümantasyonu
