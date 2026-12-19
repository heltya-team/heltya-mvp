// HELTYA — Deterministik Hesaplama Motoru
// Tüm matematiksel hesaplar AI'dan bağımsız olarak burada yapılır.

function hesaplaSaglikVerileri(girdi) {
  const {
    kilo,
    boy,
    yag,
    kas,
    alinan,
    harcama,
    stres,
    uyku,
    acliksiz,
    sucluluk,
    tartiKaygi,
    geceYeme
  } = girdi;

  const bmi = kilo / ((boy / 100) ** 2);
  const net = alinan - harcama;
  const bmiNormal = bmi >= 18.5 && bmi <= 24.9;
  const bmiMetin =
    bmi < 18.5 ? 'Düşük' : bmiNormal ? 'Normal Aralık' : bmi < 30 ? 'Fazla Kilolu' : 'Yüksek';

  // 4 Davranışsal Örüntü Eşiği
  const oruntuler = [];
  if (stres >= 7 && acliksiz >= 2) oruntuler.push('Duygusal / Stres Kaynaklı Yeme');
  if (sucluluk || net <= -600) oruntuler.push('Kısıtlama & Telafi Döngüsü');
  if (tartiKaygi) oruntuler.push('Beden Algısı & Tartı Kaygısı');
  if (uyku < 6 && geceYeme) oruntuler.push('Gece Yeme & Düzensiz Uyku');

  // Risk Skoru (0–100)
  let risk = 10 + stres * 4 + acliksiz * 5;
  if (uyku < 6) risk += 12;
  if (sucluluk) risk += 12;
  if (tartiKaygi) risk += 10;
  if (geceYeme) risk += 8;
  if (Math.abs(net) > 500) risk += 8;
  risk = Math.max(5, Math.min(100, risk));

  const riskSeviye = risk >= 65 ? 'Yüksek Örüntü' : risk >= 40 ? 'Orta Örüntü' : 'Düşük Risk';

  return {
    kilo,
    boy,
    yag,
    kas,
    alinan,
    harcama,
    net,
    bmi: bmi.toFixed(1),
    bmiMetin,
    stres,
    uyku,
    acliksiz,
    sucluluk,
    tartiKaygi,
    geceYeme,
    risk,
    riskSeviye,
    oruntuler
  };
}
