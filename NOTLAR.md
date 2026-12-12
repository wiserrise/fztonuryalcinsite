# fztonuryalcin-site: site kararları

## Önizleme (12.12.2026)
- Adres: https://onur.wiserrise.com (ek ad: onur-onizleme.wiserrise.com). Worker `fztonuryalcin-onizleme`, Wisbury Cloudflare hesabı (fd526); müşterinin hesabı ve alan adı etkilenmez.
- Yayın: `npm run build && node scripts/onizleme-hazirla.mjs && npx wrangler deploy -c wrangler.onizleme-wiserrise.jsonc`
- `scripts/onizleme-hazirla.mjs` yalnız `_onizleme` kopyasını değiştirir: noindex (meta + X-Robots-Tag), robots Disallow, form gönderimi tarayıcıda durdurulur ve formsubmit adresi geçersizdir (mesaj müşteriye gitmez), Google etiketi yüklenmez (Ads'e önizleme dönüşümü düşmez), köşede "Önizleme" etiketi. Canlı derlemede (`dist`) bunların hiçbiri yoktur.
- Canlı yayın değişmedi: `npx wrangler deploy` (wrangler.jsonc, müşteri hesabı 095977), Padişah onayıyla.

## Blog kaynak gösterimi (12.12.2026)
- Sitedeki PubMed kaynaklı yazılarda (tenisçi dirseği, kulunç, omuz sıkışma, testis ağrısı vb.) atıflar metin içinde `[1]` olarak durur; yazı sonunda kaynak listesi yoktur. Topuk dikeni yazısı da bu düzenle eklendi. Görünür kaynak listesi istenirse metni Kılavuz verir; bütün yazılara uygulanacaksa şablon kararıdır.
- Blog şablonu (`blogSemasi`) FAQPage üretmez; yalnız BlogPosting + kırıntı.
