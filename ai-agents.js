// HELTYA — 3 Rollü Yapay Zekâ Ajan Sistemi (Gemini API + Offline Fallback)
// Mimari: Ajan 1 (Analist) -> Ajan 2 (Koç) -> Ajan 3 (Yönlendirme)

async function geminiCagir(apiKey, sistemTalimati, kullaniciMesaji) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    system_instruction: { parts: [{ text: sistemTalimati }] },
    contents: [{ parts: [{ text: kullaniciMesaji }] }],
    generationConfig: { temperature: 0.4, maxOutputTokens: 250 }
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
}

// Ajan 1: Veri ve Örüntü Analisti
async function dataAnalyst(veri, apiKey) {
  const fallback =
    `BMI ${veri.bmi} (${veri.bmiMetin}, tahmini), yağ %${veri.yag}. Günlük enerji dengesi ${veri.net > 0 ? '+' : ''}${veri.net} kcal, stres ${veri.stres}/10, uyku ${veri.uyku} saat. Açlık olmadan yeme tekrarı ${veri.acliksiz} kez bildirildi. Risk skoru: ${veri.risk}/100 (${veri.riskSeviye}).`;

  if (!apiKey) return { metin: guvenlikKontrolu(fallback), mod: 'offline' };

  const talimat =
    'Sen HELTYA Veri ve Örüntü Analistisin. Sadece verilen sayısal ölçümleri ve davranış örüntülerini 2-3 kısa Türkçe cümleyle özetle. Asla tıbbi teşhis koyma, ilaç/reçete önerme.';
  const mesaj =
    `Veriler: BMI ${veri.bmi} (${veri.bmiMetin}), Yağ %${veri.yag}, Kas ${veri.kas}kg, Enerji dengesi ${veri.net} kcal, Stres ${veri.stres}/10, Uyku ${veri.uyku} saat, Açlık olmadan yeme ${veri.acliksiz} kez, Örüntüler: ${veri.oruntuler.join(', ') || 'Yok'}, Risk skoru: ${veri.risk}/100.`;

  const cikti = await geminiCagir(apiKey, talimat, mesaj);
  return { metin: guvenlikKontrolu(cikti || fallback), mod: 'gemini' };
}

// Ajan 2: Yaşam Tarzı ve Egzersiz Koçu
async function lifestyleCoach(veri, analistCiktisi, apiKey) {
  const fallback =
    veri.sucluluk || veri.net <= -600
      ? `Kısıtlama veya suçluluk bildirimi nedeniyle kilo verme/kalori açığı önerilmiyor. Bunun yerine baskısız 15 dakikalık esneme, nefes çalışması ve düzenli öğün rutini destekleniyor.`
      : veri.stres >= 7
        ? `Yüksek stres (${veri.stres}/10) ve ${veri.uyku} saat uyku gözlemlendi. Yoğun antrenman yerine 20 dk hafif yürüyüş ve uyku hijyeni dengeyi korumanı kolaylaştırabilir.`
        : `Enerji ve davranış dengen olumlu görünüyor. Mevcut alışkanlığını korumak için haftalık hafif hareket rutinine devam edebilirsin.`;

  if (!apiKey) return { metin: guvenlikKontrolu(fallback), mod: 'offline' };

  const talimat =
    'Sen HELTYA Yaşam Tarzı ve Egzersiz Koçusun. Yargılamayan, baskısız ve sürdürülebilir 2-3 Türkçe cümlelik hareket/uyku önerisi ver. Kısıtlama veya suçluluk varsa asla kalori açığı/kilo verme önerme. Tıbbi teşhis ve ilaç yasak.';
  const mesaj = `Analist özeti: ${analistCiktisi}\nSuçluluk/kısıtlama: ${veri.sucluluk ? 'Var' : 'Yok'}, Stres: ${veri.stres}/10, Uyku: ${veri.uyku} saat.`;

  const cikti = await geminiCagir(apiKey, talimat, mesaj);
  return { metin: guvenlikKontrolu(cikti || fallback), mod: 'gemini' };
}

// Ajan 3: Ön Değerlendirme ve Uzman Yönlendirme Ajanı
async function referralAgent(veri, analistCiktisi, kocCiktisi, apiKey) {
  const fallback =
    veri.oruntuler.length > 0
      ? `Tespit edilen örüntüler: ${veri.oruntuler.join(', ')} (tıbbi tanı değildir). Bu özeti kontrolün dahilinde bir diyetisyen, psikolog veya aile hekimi (Sağlıklı Hayat Merkezi) ile değerlendirmen önerilir.`
      : `Acil bir risk örüntüsü gözlemlenmedi. Düzenli gözlem sürdürülerek ihtiyaç duyulduğunda aile hekimi veya diyetisyenden görüş alınabilir.`;

  if (!apiKey) return { metin: guvenlikKontrolu(fallback), mod: 'offline' };

  const talimat =
    'Sen HELTYA Ön Değerlendirme ve Uzman Yönlendirme Ajanısın. İlk iki ajanın çıktısına dayanarak 2-3 Türkçe cümlelik teşhissiz bir gözlem özeti ve gerekirse diyetisyen/psikolog/aile hekimi yönlendirmesi yaz. Kesinlikle hastalık adı veya teşhis koyma.';
  const mesaj = `Analist: ${analistCiktisi}\nKoç: ${kocCiktisi}\nTespit edilen örüntüler: ${veri.oruntuler.join(', ') || 'Yok'}`;

  const cikti = await geminiCagir(apiKey, talimat, mesaj);
  return { metin: guvenlikKontrolu(cikti || fallback), mod: 'gemini' };
}

// 3 Ajanı Sırayla Çalıştıran Orkestratör
async function tumAjanlariCalistir(veri, apiKey) {
  try {
    const a1 = await dataAnalyst(veri, apiKey);
    const a2 = await lifestyleCoach(veri, a1.metin, apiKey);
    const a3 = await referralAgent(veri, a1.metin, a2.metin, apiKey);
    return {
      analist: a1.metin,
      koc: a2.metin,
      yonlendirme: a3.metin,
      mod: a1.mod === 'gemini' ? 'gemini' : 'offline'
    };
  } catch (err) {
    // API hata verirse güvenli offline moda düş
    const a1 = await dataAnalyst(veri, '');
    const a2 = await lifestyleCoach(veri, a1.metin, '');
    const a3 = await referralAgent(veri, a1.metin, a2.metin, '');
    return {
      analist: a1.metin,
      koc: a2.metin,
      yonlendirme: a3.metin,
      mod: 'fallback'
    };
  }
}
