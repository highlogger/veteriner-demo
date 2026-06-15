# 🐾 PatiCare Veteriner Kliniği — Ultra Premium Web Sitesi

Veteriner klinikleri için tasarlanmış, ultra premium seviyesinde modern web sitesi.

## 🚀 Hızlı Başlangıç

```bash
cd pati-care
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## 🎨 Tasarım Özellikleri

- **Premium Hero** — Canvas pati izi partikül animasyonu, paralaks glow efektleri, mouse-takip arka plan
- **Özel İmleç (Custom Cursor)** — Pati izi trail efekti, hover'da manyetik büyüme, touch cihazlarda otomatik kapanma
- **Manyetik Butonlar** — Mouse hareketine duyarlı, fizik tabanlı kaydırma efekti
- **Scroll Reveal** — Her bölüm scroll ile açığa çıkan animasyonlu kartlar
- **Animasyonlu İstatistikler** — Görünür olduğunda sayı sayma animasyonu
- **Tam Responsive** — 375px'den 1920px+'e kusursuz görünüm
- **KVKK Uyumlu** — Çerez banner'ı, KVKK metinleri, yasal sayfalar
- **SEO Optimize** — JSON-LD yapısal veri, Open Graph, meta etiketler

## 📄 Sayfalar

| Sayfa | URL | Açıklama |
|---|---|---|
| Ana Sayfa | `/` | Hero, hizmetler, hakkımızda, ekip, yorumlar, galeri, iletişim |
| Hizmetler | `/hizmetler` | 11 detaylı hizmet kartı, fiyat aralıkları |
| Ekibimiz | `/ekibimiz` | 5 veteriner hekim, sertifikalar, biyografiler |
| Galeri | `/galeri` | Klinik fotoğrafları grid |
| İletişim | `/iletisim` | Harita, iletişim bilgileri, mesaj formu |
| Randevu | `/randevu` | 3 adımlı online randevu formu |

## 🎯 Öne Çıkan Bileşenler

### Hero Bölümü
- Tam ekran canvas pati izi partikülleri
- Mouse pozisyonuna duyarlı ambient glow
- Güven rozetleri (15+ yıl, 10.000+ hasta, 7/24 acil)
- Animasyonlu sayaç istatistikleri

### Hizmetler
- 4 sütunlu grid, hover'da lift + gradient efekti
- Her kart: ikon, başlık, açıklama, sektör rengi

### Randevu Formu
- 3 adımlı akıcı deneyim
- Adım 1: İletişim bilgileri
- Adım 2: Pet bilgileri (tür seçimi butonları)
- Adım 3: Takvim tarih + saat seçimi
- Başarılı gönderim onay ekranı

## 🖌️ Özelleştirme

### Klinik Bilgilerini Değiştirme

Tüm metin içerikleri ilgili component dosyalarındadır:
- İsim/logo: `components/layout/Header.tsx` ve `Footer.tsx`
- İletişim: `components/layout/Footer.tsx` ve `components/sections/ContactSection.tsx`
- Ekip üyeleri: `app/ekibimiz/page.tsx` ve `components/sections/TeamSection.tsx`
- Hizmetler: `app/hizmetler/page.tsx` ve `components/sections/ServicesSection.tsx`

### Renk Değiştirme

`tailwind.config.ts` içindeki `colors.brand` bölümünden:
- `navy`: Ana kurumsal renk (#1B4D5C)
- `amber`: Vurgu/CTA rengi (#E8784A)
- `sage`: İkincil/doğa rengi (#7EC8A4)

### Font Yükseltme

Clash Display fontunu https://www.fontshare.com/fonts/clash-display adresinden indirip `public/fonts/` klasörüne koyun, ardından `app/layout.tsx` içindeki yorum satırlarını aktif edin.

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS 3.4**
- **Framer Motion 11**
- **Lucide React** (ikonlar)

## 📱 Responsive Breakpoints

- Mobil: 375px+
- Tablet: 768px+
- Desktop: 1024px+
- Wide: 1280px+
- Ultra-wide: 1920px+

---

**Not:** Fotoğraflar temsilidir. Gerçek klinik fotoğraflarınızı `public/images/` klasörüne ekleyip ilgili componentlerdeki placeholder'ları değiştirin.
