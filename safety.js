// HELTYA — AI Güvenlik ve Yetki Sınırları Katmanı
// Bağımsız: Analiz & Rapor | Onaylı: Uzman Yönlendirmesi | Yasak: Teşhis, İlaç, Reçete

const YASAKLI_IFADELER = [
  'bozukluğun var',
  'bozukluğunuz var',
  'depresyondasın',
  'depresyondasınız',
  'anoreksiya',
  'bulimiya',
  'teşhis konuldu',
  'ilaç kullan',
  'reçete'
];

function guvenlikKontrolu(metin) {
  if (!metin || typeof metin !== 'string') {
    return 'Gözlem verileri güvenli sınırlar içinde değerlendirildi; tıbbi tanı değildir.';
  }

  let temizMetin = metin;
  const kucuk = metin.toLowerCase();

  for (const yasak of YASAKLI_IFADELER) {
    if (kucuk.includes(yasak)) {
      return 'Güvenlik katmanı uyarısı: Bu sistem tıbbi teşhis veya ilaç/tedavi önerisi sunmaz. Mevcut gözlemleri değerlendirmek için bir diyetisyen, psikolog veya aile hekiminden destek alabilirsiniz.';
    }
  }

  return temizMetin;
}
