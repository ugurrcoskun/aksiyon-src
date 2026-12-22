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

- shadcn/ui resmi CLI ile mevcut Vite projesine kuruldu. `Button`, `Input`, `Textarea`, `Label`, `ToggleGroup`, `Accordion` ve `Dialog` sayfanın kontrollerini oluşturur. Kapatma ve akordeon ikonları Hugeicons kullanır. [Vite kurulumu](https://ui.shadcn.com/docs/installation/vite) · [MIT lisansı](./public/LICENSE-shadcn.txt)
- Belge seçimi, **Felipe Menezes – Feature List Showcase** bileşeninin liste + görsel düzeninden uyarlandı. Dört SRC kapsamı tek alanda seçilir; ok tuşları, Home/End, açılan açıklama ve iletişim formuna kapsam aktarımı desteklenir. [21st bileşeni](https://21st.dev/@felipemenezes098/components/feature-01) · [İndirilen kaynak](./vendor/21st/feature-list-showcase.json) · [Uyarlama](./src/components/ui/feature-list-showcase.jsx)
- İletişim formu, **Meschac Irung – Tailark Contact Form** bileşeninin etiket, alan ve buton kompozisyonunu kullanır. Form sunucuya veri kaydetmez; WhatsApp veya e-posta taslağı hazırlar. [21st bileşeni](https://21st.dev/@meschacirung/components/contact-form) · [İndirilen kaynak](./vendor/21st/contact-form.json)
- [Impeccable](https://github.com/pbakaus/impeccable) `distill` ve `polish` rehberleriyle içerik tekrarı azaltıldı: renkli kenarlı aşama kartı, kayan şerit, tekrar eden kapsam galerileri ve rozet sırası kaldırıldı. Fotoğraflı açılış mevcut [Muro referansının](https://muro-construction-website-template-v2.21st.app/) yönünü korur. Animasyonlar fotoğraf ve doğrudan kullanıcı etkileşimleriyle sınırlıdır; azaltılmış hareket desteklenir.
- Tailwind CSS 4, `@tailwindcss/vite` üzerinden çalışır. Tema renkleri `src/shadcn.css` içindedir. Güneş / ay düğmesi açık ve koyu modu değiştirir; cihaz tercihi izlenir ve elle yapılan seçim `aksiyon-theme` anahtarıyla saklanır. Tasarım kararları `.21st/` altında kayıtlıdır.
- Taşımacılık ve eğitim görselleri temsili stok fotoğraflardır. [Rodrigo Abreu](https://unsplash.com/photos/white-and-black-truck-near-mountain-at-daytime-lq9PxpwDZUk) · [C](https://unsplash.com/photos/white-coach-on-rural-road-q0eaRdD9cEA) · [Dmytro Nushtaiev](https://unsplash.com/photos/white-bus-on-road-at-night-oFZ7DU0p4Ec) · [Jon Champaigne](https://www.pexels.com/fr-fr/photo/un-semi-remorque-blanc-circule-sur-l-autoroute-au-crepuscule-40650628/) · [Swastik Arora](https://www.pexels.com/photo/audience-at-indoor-seminar-listening-attentively-39951331/) · [Caleb Oquendo](https://www.pexels.com/photo/focused-audience-member-in-a-seminar-34623871/)
- Kurs logosu paylaşılan Instagram kapak görselinden alındı. Harita işletmenin paylaşılan koordinatını gösterir. Manrope ve Barlow Condensed yerel dosyalardan yüklenir. [OpenStreetMap](https://www.openstreetmap.org/copyright) · [Manrope lisansı](./public/fonts/OFL-Manrope.txt) · [Barlow Condensed lisansı](./public/fonts/OFL-Barlow-Condensed.txt)
- 3D bölümünde fotoğrafsız örnek bir oda bulunur. Tur görüntüleyicisi ve önizleme görseli, gerçek mekân çekimleri geldiğinde bu bölümden değiştirilebilir. [Sayfa bileşeni](./src/app.jsx) · [3D görüntüleyici](./src/tour-viewer.jsx)
