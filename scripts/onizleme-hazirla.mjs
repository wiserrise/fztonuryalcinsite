// Önizleme kopyası: `npm run build` çıktısını (dist) _onizleme klasörüne kopyalar ve
// yalnız kopyada şunları yapar (canlı derleme değişmez):
// - noindex: her sayfaya robots meta, _headers ile X-Robots-Tag, robots.txt Disallow: /
// - form kapalı: gönderim tarayıcıda durdurulur, formsubmit adresleri geçersiz adrese çevrilir
//   (ziyaretçi mesajı müşterinin e-postasına gitmez)
// - Google etiketi yüklenmez (Ads/GA4 hesabına önizleme ziyareti ve dönüşüm düşmez)
// - köşede küçük "Önizleme" etiketi
// Yayın: node scripts/onizleme-hazirla.mjs && npx wrangler deploy -c wrangler.onizleme-wiserrise.jsonc
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const kaynak = join(kok, 'dist')
const hedef = join(kok, '_onizleme')
if (!existsSync(join(kaynak, 'index.html'))) throw new Error('dist yok: önce npm run build')

rmSync(hedef, { recursive: true, force: true })
cpSync(kaynak, hedef, { recursive: true })

const GTAG = /<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=[^"]+"><\/script>/g
const FORM = /https:\/\/formsubmit\.co\//g
const ekBas =
  '<meta name="robots" content="noindex, nofollow">' +
  '<script>document.addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation();' +
  'var f=e.target;if(!f.querySelector(".onizleme-form-notu")){var p=document.createElement("p");' +
  'p.className="onizleme-form-notu";p.style.cssText="margin:.75rem 0 0;color:#b42318;font-weight:600";' +
  'p.textContent="Önizleme: form gönderimi kapalı.";f.appendChild(p)}},true);</script>'
const etiket =
  '<div style="position:fixed;left:8px;bottom:8px;z-index:2147483647;background:#111;color:#fff;' +
  'font:600 12px/1.6 system-ui,sans-serif;padding:2px 8px;border-radius:4px;opacity:.85;pointer-events:none">Önizleme</div>'

let sayfa = 0
let gtagSilinen = 0
let js = 0
function gez(klasor) {
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad)
    if (statSync(yol).isDirectory()) { gez(yol); continue }
    // Search Console doğrulama dosyası gerçek alan adına ait; önizlemede gerekmez.
    if (/^google[0-9a-f]+\.html$/.test(ad)) { rmSync(yol); continue }
    if (ad.endsWith('.html')) {
      let h = readFileSync(yol, 'utf8')
      gtagSilinen += (h.match(GTAG) || []).length
      h = h.replace(GTAG, '').replace(FORM, 'https://onizleme.invalid/')
      if (!h.includes('<head>') || !h.includes('</body>')) throw new Error('beklenmeyen HTML: ' + yol)
      h = h.replace('<head>', '<head>' + ekBas).replace('</body>', etiket + '</body>')
      writeFileSync(yol, h)
      sayfa++
    } else if (ad.endsWith('.js')) {
      const s = readFileSync(yol, 'utf8')
      if (FORM.test(s)) { writeFileSync(yol, s.replace(FORM, 'https://onizleme.invalid/')); js++ }
      FORM.lastIndex = 0
    }
  }
}
gez(hedef)

writeFileSync(join(hedef, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
const basliklar = readFileSync(join(hedef, '_headers'), 'utf8')
writeFileSync(join(hedef, '_headers'), basliklar.trimEnd() + '\n\n/*\n  X-Robots-Tag: noindex, nofollow\n')

console.log(`_onizleme hazır: ${sayfa} sayfa, ${gtagSilinen} Google etiketi çıkarıldı, ${js} JS dosyasında form adresi kapatıldı`)
