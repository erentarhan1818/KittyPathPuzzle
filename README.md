# Kedi Yolunu Bul / Kitty Path Puzzle

Expo SDK 54, React Native ve TypeScript ile hazırlanmış çevrimdışı mobil yol bulmaca oyunu.

## Çalıştırma

```bash
npm install
npx expo start
```

MVP, Expo Go içinde reklam SDK’sını yüklemeden çalışır. Reklam yerleşimleri arayüzde görünür; native Google Mobile Ads entegrasyonu `src/config/ads.ts` içinden sonraki yayın adımında etkinleştirilir.

## Özellikler

- Deterministic generator ile 240 oynanabilir bölüm
- Kolay, Normal, Zor ve Uzman zorlukları
- Doğru yol animasyonu, yanlış hamle ve kalp sistemi
- İpucu, ekstra can, yeniden başlatma ve bölüm tamamlama akışları
- Türkçe/İngilizce dil desteği
- AsyncStorage ile cihazda ilerleme, coin ve ayar kaydı
- Tamamen çevrimdışı oyun; hesap, backend ve veritabanı yok

## Yapı

- `app/`: Expo Router rota dosyaları
- `src/components/`: ortak UI ve oyun bileşenleri
- `src/game/`: level generator ve oyun tipleri
- `src/screens/`: ekranlar
- `src/storage/`: yerel oyun durumu
- `src/i18n/`, `src/theme/`, `src/config/`: dil, tasarım ve yapılandırma
# KittyPathPuzzle
