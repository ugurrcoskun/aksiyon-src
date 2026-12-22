# Aksiyon SRC Kursu

Çanakkale Merkez’deki Aksiyon SRC Kursu için Türkçe tanıtım sitesi. React ve Vite ile çalışır. Üretim derlemesi ana sayfayı statik HTML olarak hazırlar ve etkileşimleri tarayıcıda etkinleştirir.

## Yerelde çalıştırma

Node.js 20.19+ veya 22.12+ ile:

```sh
npm ci
npm run dev
```

`npm run build` komutu `dist/` klasörüne statik yayın dosyalarını yazar. `npm run preview` bu dosyaları yerelde gösterir.

## İçerik kaynakları

- İşletmenin cep telefonu ve adresi, paylaşılan Haritalar kaydı ile iki işletme rehberinde eşleşiyor. Sabit telefon ve e-posta, paylaşılan işletme profilinden alındı. 5,0 puan, 482 yorum ve üç yorum alıntısı, proje için paylaşılan Google Haritalar kaydına ait. [Google Haritalar](https://www.google.com/maps?cid=11849466619401197641) · [Instagram](https://www.instagram.com/canakkaleaksiyonsrckursu/) · [Yandex Maps](https://yandex.com.tr/maps/org/aksiyon_src_kursu/8941021486/) · [İşletme rehberi](https://rksworld.com/firma/canakkale/merkez/aksiyon-src-kursu-canakkale-src-belgesi)
- SRC mesleki yeterlilik belgelerinin kapsamı MEB kurs programlarına göre yazıldı. Kayıt ücreti, takvim, evrak listesi ve çalışma saatleri için işletme teyidi gerekiyor. Site başvuru ve kayıt sorularını kurs telefonuna yönlendirir. [MEB SRC kurs programları](https://ookgm.meb.gov.tr/www/src-kurs-programlari/icerik/968) · [UAB mevzuatı](https://uhdgm.uab.gov.tr/media/uhdgm/c1ia2r5u/myb-yonetmelik.pdf) · [e-Devlet SRC muafiyet başvurusu](https://www.turkiye.gov.tr/udvh-muafiyetli-src-belgesi-basvuru)
- Özel kurum listesi için Çanakkale’deki açık rehber MEBBİS verisini kaynak gösteriyor. MEBBİS’in doğrudan sayfası araştırma sırasında erişim hatası verdi. [Çanakkale kurs listesi](https://surucumedya.com/src-kurslari/canakkale/) · [MEBBİS](https://mebbis.meb.gov.tr/kurumlistesi.aspx)

## Kullanılan bileşenler ve görseller

- Arayüz ikonları Hugeicons Free Stroke Rounded setinden gelir. Hazır ikonlar Hugeicons’un resmi React bileşeniyle gösterilir. [21st Hugeicons kataloğu](https://21st.dev/community/icons/hugeicons) · [Hugeicons React belgeleri](https://hugeicons.com/docs/integrations/react/quick-start) · [MIT lisansı](./public/LICENSE-hugeicons.txt)

- shadcn/ui resmi CLI ile mevcut Vite projesine kuruldu. `Button`, `Card`, `Input`, `Textarea`, `Label`, `ToggleGroup`, `Accordion` ve `Dialog` bileşenleri doğrudan `src/components/ui/` altında bulunur ve sayfada kullanılır. Kartlar sanal tur bilgisi ve iletişim formunda, ToggleGroup belge seçiminde kullanılır. Eski özel buton, form ve diyalog stilleri kaldırıldı. Kapatma ve akordeon ikonları Hugeicons ile değiştirildi; kapatma etiketi Türkçeleştirildi. [Vite kurulumu](https://ui.shadcn.com/docs/installation/vite) · [MIT lisansı](./public/LICENSE-shadcn.txt)
- Tailwind CSS 4, `@tailwindcss/vite` üzerinden çalışır. `components.json` JavaScript, New York ve Radix tabanını tanımlar. Tema renkleri `src/shadcn.css` içinde, Aksiyon kırmızısı `--primary` değişkenindedir. Komponent eklemek için `npx shadcn@latest add <bileşen>` çalıştırılabilir.
- Üst menüdeki güneş / ay düğmesi açık ve koyu modu değiştirir. İlk ziyarette cihaz tercihi izlenir; elle yapılan seçim `aksiyon-theme` anahtarıyla tarayıcıda saklanır. İlk boya öncesi tema uygulanır; depolama engellendiğinde de geçiş çalışır. Sayfa yüzeyleri, form, yorumlar, diyaloglar ve sanal tur alanı ortak tema değişkenlerini kullanır.
- Açılıştaki fotoğraf kartı ve dört SRC eğitim kartı Aceternity UI **Apple Cards Carousel** kaynak kodundan uyarlandı. Kaydırıcı, fotoğraf üstü başlıklar, yuvarlak açma düğmesi ve Motion animasyonları bu hazır komponenti kullanır. Next.js / Tailwind bağımlılıkları mevcut Vite ve CSS yapısına çevrildi; açılır pencerelerde klavye odağı ve Escape desteği için Radix korundu. [Komponent](https://ui.aceternity.com/components/apple-cards-carousel) · [Kaynak kayıt](https://ui.aceternity.com/registry/apple-cards-carousel.json)
- Yorumlar Aceternity UI **Infinite Moving Cards** komponentinden uyarlandı. Hareketi duraklatma, ekran dışındayken durma ve azaltılmış hareket tercihi eklendi. [Komponent](https://ui.aceternity.com/components/infinite-moving-cards) · [Kaynak kayıt](https://ui.aceternity.com/registry/infinite-moving-cards.json)
- İndirilen orijinal kaynak kayıtları `vendor/aceternity/` klasöründe, Vite uyarlamaları `src/ui/` altında bulunur. 21st MCP aramasında fotoğraf paneli alternatifleri incelendi; günlük 2 kod indirme kotası dolduğundan bu iki komponent üreticinin resmi, herkese açık kayıt deposundan alındı.
- Sayfanın fotoğraflı açılışı ve süreç çizgisi [Muro referansının](https://muro-construction-website-template-v2.21st.app/) hareketleri incelenerek uyarlandı. Önceki çizgili aşama kartı, hizmet kutuları, tekrar eden kapsam galerisi ve ikon rozetleri kaldırıldı.
- Taşımacılık ve eğitim görselleri temsili stok fotoğraflardır. [Rodrigo Abreu](https://unsplash.com/photos/white-and-black-truck-near-mountain-at-daytime-lq9PxpwDZUk) · [C](https://unsplash.com/photos/white-coach-on-rural-road-q0eaRdD9cEA) · [Dmytro Nushtaiev](https://unsplash.com/photos/white-bus-on-road-at-night-oFZ7DU0p4Ec) · [Jon Champaigne](https://www.pexels.com/fr-fr/photo/un-semi-remorque-blanc-circule-sur-l-autoroute-au-crepuscule-40650628/) · [Swastik Arora](https://www.pexels.com/photo/audience-at-indoor-seminar-listening-attentively-39951331/) · [Caleb Oquendo](https://www.pexels.com/photo/focused-audience-member-in-a-seminar-34623871/)
- Kurs logosu paylaşılan Instagram kapak görselinden alındı. Harita işletmenin paylaşılan koordinatını gösterir. Manrope ve Barlow Condensed yerel dosyalardan yüklenir. [OpenStreetMap](https://www.openstreetmap.org/copyright) · [Manrope lisansı](./public/fonts/OFL-Manrope.txt) · [Barlow Condensed lisansı](./public/fonts/OFL-Barlow-Condensed.txt)
- 3D bölümünde fotoğrafsız örnek bir oda bulunur. Tur görüntüleyicisi ve önizleme görseli, gerçek mekân çekimleri geldiğinde bu bölümden değiştirilebilir. [Sayfa bileşeni](./src/app.jsx) · [3D görüntüleyici](./src/tour-viewer.jsx)
