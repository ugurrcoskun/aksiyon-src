# Aksiyon SRC tasarım bağlamı

Fotoğraf odaklı, açık ve koyu modlu bir kurs tanıtım sitesi. Aksiyon kırmızısı, mevcut logo, yerel Manrope ve Hugeicons kullanılır. Tema değerleri `src/shadcn.css`, sayfa yerleşimi `src/styles.css` içindedir.

## Kararlar

- Kullanıcının Impeccable ile temizleme isteği doğrultusunda tekrarlar, renkli kenarlı aşama kartı, kayan şerit ve rozet sırası kaldırıldı.
- 21st Feature List Showcase (Felipe Menezes) belge seçimi için; Tailark Contact Form (Meschac Irung) form düzeni için uyarlandı. Orijinal kaynaklar `vendor/21st/` altında saklanır.
- shadcn/Radix kontrolleri klavye ve odak davranışını sağlar. Hareket; fotoğraf, belge geçişi, menü ve akordeon etkileşimleriyle sınırlıdır. Azaltılmış hareket tercihi desteklenir.
- Stok fotoğraflar temsili, boş oda gerçek kursu göstermeyen bir demodur. 3D görüntüleyici açıldığında yüklenir.
- Gerçek işletme fotoğrafları geldiğinde mevcut fotoğraf ve tur alanları değiştirilir; doğrulanmamış başarı oranı veya kurum rozeti eklenmez.
