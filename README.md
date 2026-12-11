# Cemre Yurtsever: kişisel site

React ve Vite ile yazılmış tek sayfalık portfolyo. Türkçe ve İngilizce; dil sağ üstteki TR / EN düğmesiyle değişir, seçim tarayıcıda hatırlanır. İlk açılışta tarayıcının diline bakılır.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/ klasörüne üretim çıktısı
```

Vercel bu repoya bağlı; `main` dalına gönderilen her değişiklik siteyi otomatik günceller.

## Metinleri değiştirmek

Sitedeki bütün yazılar `src/content.js` içinde, `tr` ve `en` olarak iki ayrı blokta durur. Yeni bir proje eklemek için iki bloktaki `projects` listesine de birer satır ekle.

## Dosyalar

- `src/content.js`: metinler ve bağlantılar
- `src/LanguageContext.jsx`: dil seçimi
- `src/components/`: sayfa bölümleri
- `src/index.css`: bütün stiller

Yazı tipleri Geist ve Geist Mono, `@fontsource-variable` paketleriyle sitenin içinden yüklenir. Piramit çizimi `src/components/Pyramid.jsx` içinde kodla üretilir.
