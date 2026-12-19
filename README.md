HELTYA — Kişisel Sağlık ve Yaşam Simülatörü

**KodRota Hackathon · SKA 3: Sağlık ve Kaliteli Yaşam**

## 1. Problem
Mevcut beslenme ve aktivite uygulamalarının çoğu yalnızca kalori veya kilo takibine odaklanır. Oysa kilo ve BMI değerleri yetişkin referans aralığında (18.5–24.9) görünse bile; yüksek stres, düzensiz uyku ve yemekle ilişkili davranışsal örüntüler erken fark edilmediğinde ciddi sağlık risklerine dönüşebilmektedir.

## 2. Çözüm
**HELTYA**, fiziksel ölçümleri (kilo, boy, BMI, yağ %, kas kütlesi — akıllı tartı simülasyonu) kullanıcının kendi beyan ettiği beslenme, enerji dengesi, stres, uyku ve davranış verileriyle birleştiren tarayıcı tabanlı bir **Kişisel Sağlık ve Yaşam Simülatörüdür**.

- **4 Davranışsal Örüntü Tespiti:**
  1. Duygusal / Stres Kaynaklı Yeme (`stres >= 7/10` + `açlık olmadan yeme >= 2`)
  2. Aşırı Kısıtlama – Aşırı Yeme – Telafi (Suçluluk) Döngüsü
  3. Beden Algısı ve Tartı Kaygısı (normal BMI'a rağmen sık tartılma)
  4. Gece Yeme ve Düzensiz Uyku İlişkisi (`uyku < 6 saat` + geç saatlerde öğün)
- **Canlı Simülasyon & Gamification:** Anlık güncellenen Chart.js grafikleri, *Yaptım / Ertele / Yapmadım* görev kartları, baskısız motivasyon bildirimleri ve Nike Training Club egzersiz yönlendirmesi.
- **Somut Çıktı:** Diyetisyen, psikolog veya Aile Hekimi / Sağlıklı Hayat Merkezi ile paylaşılabilir **"Ön Değerlendirme & Gözlem Özeti (Tanı Değildir)"** PDF/yazdırma raporu.

## 3. AI Güvenlik ve Yetki Sınırları (3 Düzeyli Mimari)
HELTYA hiçbir koşulda tıbbi teşhis koymaz, ilaç veya tedavi/diyet reçetesi yazmaz:
- **Bağımsız:** Veri analizi, tahmini kalori/BMI hesaplama ve gözlem raporu hazırlama.
- **Onaylı:** Kullanıcının açık onayıyla uzman desteği ve sağlık kuruluşu yönlendirmesi.
- **Yasak:** Tıbbi teşhis koyma, ilaç önerme, tedavi veya kişiye özel tıbbi diyet reçetesi oluşturma.

## 4. Teknik Mimari ve Veri Şeffaflığı
- **Modüler Altyapı:** Tamamen ücretsiz, sunucusuz mimari (`index.html` + Tailwind CSS + Chart.js + saf JavaScript), GitHub Pages üzerinden canlı yayın.
  - `index.html`: Kullanıcı arayüzü, canlı kamera (`getUserMedia` + galeri seçeneği), bildirim önizlemesi ve PDF yazdırma çıktısı.
  - `calculations.js`: BMI, enerji dengesi ve risk skorunu yapay zekâdan bağımsız hesaplayan deterministik motor.
  - `safety.js`: Tıbbi teşhis, ilaç ve reçete ifadelerini filtreleyen güvenlik katmanı.
  - `ai-agents.js`: Sırayla çalışan 3 rollü Gemini API ajan sistemi (`dataAnalyst` → `lifestyleCoach` → `referralAgent`) ve kural tabanlı yedek (offline fallback) mod.
  - `data.json`: 3 örnek kullanıcı profili, 4 davranış örüntüsü eşiği ve örnek öğün kalori listesi.
- **Güvenlik & Çevrimdışı Yedek (Offline Fallback):** Canlı koda gizli API anahtarı gömülmez. API anahtarı veya internet bağlantısı olmasa dahi kural tabanlı analiz motoru kesintisiz çalışır.
- **Veri Şeffaflığı:** Tüm tartı ve öğün kalori değerleri tahmini/simülasyon verisidir (Yetişkin referansı: BMI 18.5–24.9).

## 5. Ekip
- **Sıla ÖZKUYUCU:** Arayüz & Yayın Lideri
- **Parastoo SHABANİ:** Veri, Hesaplama & Dokümantasyon Lideri
- **Yusuf TARIM:** AI İçeriği, Güvenlik & Test Lideri
