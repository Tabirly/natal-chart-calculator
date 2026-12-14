<div align="center">

# Doğum Haritası Hesaplama

**Doğum haritası, yükselen burç ve transit hesaplama. Tek satır kod, sunucu ve API anahtarı yok.**

[![Lisans](https://img.shields.io/badge/Lisans-MIT-2ea44f)](LICENSE) ![Diller](https://img.shields.io/badge/Diller-TR%20%7C%20EN-8b5cf6) ![TypeScript](https://img.shields.io/badge/TypeScript-React-3178c6) ![API anahtarı](https://img.shields.io/badge/API%20anahtar%C4%B1-gerekmez-0ea5e9)

### [Canlı dene](https://tabirly.com/astroloji/dogum-haritasi-hesaplama/) &nbsp;·&nbsp; [ZIP indir](https://github.com/Tabirly/natal-chart-calculator/archive/refs/heads/main.zip)

[English](README.md) · **Türkçe**

<img src="screenshots/tr.png" alt="Doğum Haritası Hesaplama - Ekran görüntüsü" width="860">

</div>

---

Herhangi bir sayfaya ekleyebileceğin eksiksiz bir doğum haritası aracı. Bütün hesaplar ziyaretçinin tarayıcısında yapılır.

## Özellikler

| | |
|---|---|
| **Gök cisimleri** | Güneş, Ay, Merkür’den Plüton’a gezegenler, Kuzey Ay Düğümü, geri hareket bilgisi |
| **Eksenler** | Yükselen burç ve tepe noktası |
| **Ev sistemleri** | Placidus, Tüm Burç, Eşit Ev |
| **Analiz** | Harita çarkı, açılar, element ve nitelik dağılımı |
| **Transitler** | Bugün ya da seçilen tarih, doğum haritasıyla karşılaştırmalı |
| **Yerler** | Hazır şehir listesi ve internetten arama, geçmiş saat dilimleri |

## Hızlı başlangıç

[ZIP dosyasını indirip](https://github.com/Tabirly/natal-chart-calculator/archive/refs/heads/main.zip) aç ve `tr.html` dosyasını tarayıcıda aç.

## Sitene ekleme

`dist/natal-chart.js` dosyasını sitene yükle ve şunu yapıştır:

```html
<div class="natal-chart" data-lang="tr"></div>
<script src="natal-chart.js"></script>
```

| Özellik | Değer | Anlamı |
|---|---|---|
| `data-lang` | `tr`, `en` | Arayüz dili (varsayılan `tr`) |
| `data-credit` | `off` | Alttaki kaynak satırını gizler |

Araç shadow root içinde çalışır; sitenin stilleriyle aracın stilleri birbirine karışmaz.

## Doğruluk

Gezegen konumları, yükselen, tepe noktası ve Placidus ev girişleri 1899 ile 2070 arasındaki on ayrı doğum bilgisiyle Swiss Ephemeris ile karşılaştırıldı. En büyük fark 0,53 yay dakikasıydı.

## Gizlilik ve dış servisler

Hesaplar tarayıcıda yapılır. Dışarıya yalnızca ziyaretçi doğum yeri için **Ara** düğmesine (ya da Enter’a) bastığında istek gider: yazdığı yer adı [OpenStreetMap Nominatim](https://nominatim.org/) servisine gönderilir. Bu servisin [kullanım sınırları](https://operations.osmfoundation.org/policies/nominatim/) vardır; çok ziyaretçili siteler kendi yer arama servisini kullanmalıdır (`src/services/nominatim.ts`).

## Kaynak koddan derleme

```
npm install
npm run build
```

```
en.html, tr.html      açmaya hazır sayfalar
dist/natal-chart.js   sitene ekleyeceğin tek dosya
src/                  TypeScript ve React kaynak kodu
```

## Kaynak satırı hakkında

Kaynak satırı canlı araca giden `nofollow` bir bağlantıdır. Bırakırsan seviniriz, zorunlu değil. Kullanılan kütüphanelerin lisansları `THIRD-PARTY-NOTICES.txt` dosyasında.

## Tabirly’den diğer ücretsiz araçlar

- [Zener Kartı Testi](https://github.com/Tabirly/zener-card-test): 25 turluk altıncı his kart testi
- [Ganzfeld Testi](https://github.com/Tabirly/ganzfeld-test): adım adım Ganzfeld deneyi

## Lisans

[MIT](LICENSE) © 2026 Tabirly. Hata ve öneriler için bir issue açabilirsin.

<div align="center">

Hazırlayan [Tabirly](https://tabirly.com/)

</div>
