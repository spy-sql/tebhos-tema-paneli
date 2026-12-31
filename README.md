# TEBHOS — Özel Tema & Duvar Kağıdı Paketi

TEBHOS masaüstü uygulaması için **Özel Duvar Kağıdı (GIF / WebP / PNG / JPG)** ve **modüler renk/efekt temaları** sunan CSS tema paketi.

## Özellikler

- **Canlı Hareketli Arka Plan:** `styles.css` üzerinden Genel Akış, DM'ler ve üye listesi arkasında yüksek canlılıkta duvar kağıdı gösterir.
- **Akıllı Katman Ayrımı:** Videolar, resimler, profil kartları, modallar, açılır menüler, davet kartları ve üst başlık çubuğu (`#general`) kendi orijinal arka planını ve netliğini korur.
- **Modüler Tema & Efekt Dosyaları:** TEBHOS'un **Temalar → Temalarınız** menüsünden tek tıkla açıp kapatılabilir:
  - `styles.css` — Ana duvar kağıdı motoru
  - `tema-siber-mor.css` — Siber Mor vurgu ve tonu
  - `tema-zumrut.css` — Zümrüt Yeşili vurgu ve tonu
  - `tema-gun-batimi.css` — Gün Batımı vurgu ve tonu
  - `efekt-bulanik.css` — Duvar kağıdını yumuşak şekilde bulanıklaştırır
  - `efekt-parlak-duvar-kagidi.css` — Duvar kağıdının opaklığını artırır
- **Görsel Oluşturucu (`duvar-kagidi-olusturucu.html`):** Tarayıcıda açarak kendi görselini sürükle-bırak ile yükleyebilir, renk ve opaklık ayarlayıp `styles.css` olarak kaydedebilirsin.

## Kurulum (TEBHOS)

1. Bu depoyu bilgisayarına indir (ZIP olarak indirip klasöre çıkar veya `git clone` ile çek).
2. **TEBHOS** uygulamasını aç ve **Ayarlar → Temalar → Temalarınız** bölümüne git.
3. **Klasörü içe aktar** butonuna tıkla ve bu klasörü seç.
4. `styles.css` anahtarının **açık** olduğundan emin ol.

## Kendi Duvar Kağıdını Ekleme

1. **TEBHOS → Ayarlar → Temalar → Öğeler** bölümünden istediğin resmi veya hareketli `.gif` / `.webp` dosyasını yükle.
2. Yüklediğin öğenin referansını kopyala (ör. `tebhos-theme-asset("dosya_adi.gif")`).
3. `styles.css` içindeki `--tebhos-wallpaper` satırını kendi referansınla değiştir:
   ```css
   :root {
     --tebhos-wallpaper: tebhos-theme-asset("dosya_adi.gif");
   }
   ```
   *(TEBHOS klasörü izlediği için kaydettiğin anda otomatik güncellenir.)*
