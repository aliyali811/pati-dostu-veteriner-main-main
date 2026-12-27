# Pati Dostu Veteriner

Türkçe, mobil uyumlu veteriner kliniği projesi. React, TypeScript ve Vinext ile hazırlanmıştır.

## Çalıştırma

Node.js 22.13 veya üstü gerekir.

```powershell
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_wide_psynapse.sql
npm run dev
```

Veritabanı hazırlama komutunu yalnızca ilk kurulumda uygulayın. Geliştirme adresi: http://127.0.0.1:5173

## Sayfalar

- `/`: Ana sayfa
- `/hizmetler`: Genel muayene, aşılama, kısırlaştırma, diş taşı temizliği, mikroçip ve acil destek
- `/hakkimizda`: Klinik hakkında
- `/sik-sorulanlar`: Kaynak bağlantılarıyla aşı ve bakım rehberi
- `/randevu`: Randevu talep formu
- `/iletisim`: İletişim formu

Acil numara ortak sayfa bileşeninde, Flexbox ile düzenlenen `position: sticky` üst banttadır. `tel:+902240000000` bağlantısı telefon aramasını başlatır. Tüm form alanları etiketlidir; klavye odağı, mobil menü ve azaltılmış hareket tercihi desteklenir.

## Form kayıtları

Her iki form `/api/talepler` uç noktasına gönderilir. Sunucu alanları doğrular ve talepleri Cloudflare D1 `requests` tablosuna kaydeder. Başarılı kayıt bir talep numarası üretir. Randevu talebi kesin rezervasyon değildir.

E-posta/SMS bildirimi veya hekim yönetim paneli bağlı değildir. Kayıtlar sunucu veritabanında tutulur ve herkese açık bir listeleme uç noktası yoktur. Yerel kayıt sayısını kontrol etmek için:

```powershell
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --command 'SELECT kind, count(*) AS count FROM requests GROUP BY kind'
```

Yerel test kayıtları ve veritabanı Git veya dağıtım paketine dahil edilmez. Barındırılan sürümün kendi veritabanı vardır; şema göçleri Sites tarafından uygulanır.

## Kontroller

`npx tsc --noEmit` ve üretim derlemesi kullanıldı. Sayfa yanıtları, tüm sayfalarda acil bağlantısı, form kayıtları, zorunlu alanlar, geçmiş tarih ve kaynak denetimi kontrol edildi. Masaüstü ve 390 piksel mobil görünüm tarayıcıda incelendi.

Bu bir eğitim projesidir. Verilen telefon numarası temsilidir; gerçek klinik yayını için telefon, adres ve bildirim bağlantısı eklenmelidir.

Fotoğraflar: Unsplash. Sağlık içeriği kaynakları ilgili rehber sayfasında bağlantılıdır.
