# fztonuryalcin-site: site kararları

## Önizleme (12.12.2026)
- Adres: https://onur.wiserrise.com (ek ad: onur-onizleme.wiserrise.com). Worker `fztonuryalcin-onizleme`, Wisbury Cloudflare hesabı (fd526); müşterinin hesabı ve alan adı etkilenmez.
- Yayın: `npm run build && node scripts/onizleme-hazirla.mjs && npx wrangler deploy -c wrangler.onizleme-wiserrise.jsonc`
- `scripts/onizleme-hazirla.mjs` yalnız `_onizleme` kopyasını değiştirir: noindex (meta + X-Robots-Tag), robots Disallow, form gönderimi tarayıcıda durdurulur ve formsubmit adresi geçersizdir (mesaj müşteriye gitmez), Google etiketi yüklenmez (Ads'e önizleme dönüşümü düşmez), köşede "Önizleme" etiketi. Canlı derlemede (`dist`) bunların hiçbiri yoktur.
- Canlı yayın değişmedi: `npx wrangler deploy` (wrangler.jsonc, müşteri hesabı 095977), Padişah onayıyla.

## Blog kaynak gösterimi (17.12.2026, Padişah kararı; 12.12 kararının yerine)
- Blog yazılarında kaynak numarası (`[1]`, `[2][3]`) GÖSTERİLMEZ: kaynak listesi olmadan okuyana hata gibi görünüyordu (Padişah 17.12: "numaraları kaldır, kural saçmaymış").
- `src/lib/atifsiz.js` numaraları sayfa üretilirken ayıklar (`BlogPost.jsx`: gövde, içindekiler, okuma süresi). `blogPosts.js` metni değişmez; 17.12'de 6 canlı yazıdaki 419 numara bu yolla kalktı.
- Yeni yazı metni `[n]` içermemeli (Kılavuz'a bildirildi); kaynak eşlemesi yalnız Kılavuz'un `.kaynak.md` denetim dosyasında durur. Metinde yine gelirse şablon ayıklar. Sitede görünür kaynak listesi yok.
- Blog şablonu (`blogSemasi`) FAQPage üretmez; yalnız BlogPosting + kırıntı.
