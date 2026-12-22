export const business = {
  name: "Aksiyon SRC Kursu",
  fullName: "Aksiyon SRC Kursu – Çanakkale SRC Belgesi",
  tagline: "Çanakkale’de SRC belgesinde kalitenin adresi",
  address: "Barbaros, Troya Cd. 29/B",
  district: "17100 Çanakkale Merkez / Çanakkale",
  plusCode: "4CM6+PQ Çanakkale Merkez",
  hours: "09:00 – 21:00 (Perşembe açılış 09:00 · Google Haritalar kaydı)",
  phone: "0553 947 10 00",
  phoneIntl: "+90 553 947 10 00",
  phoneHref: "tel:+905539471000",
  whatsappHref: "https://wa.me/905539471000",
  landline: "0286 213 00 10",
  landlineHref: "tel:+902862130010",
  email: "aksiyonsrckursucanakkale@gmail.com",
  instagram: "https://www.instagram.com/canakkaleaksiyonsrckursu/",
  instagramHandle: "@canakkaleaksiyonsrckursu",
  googleMaps: "https://www.google.com/maps?cid=11849466619401197641",
  directions: "https://www.google.com/maps/dir/?api=1&destination=40.1343086%2C26.4119689",
  score: "5,0",
  reviewCount: "482",
  ratingNote: "Paylaşılan Google Haritalar kaydındaki puan ve yorum sayısıdır; anlık güncellik değişebilir.",
};

export const sources = {
  meb: "https://ookgm.meb.gov.tr/www/src-kurs-programlari/icerik/968",
  edevlet: "https://www.turkiye.gov.tr/udvh-mesleki-yeterlilik-belgesi-sorgulamaduzenleme",
  waiver: "https://www.turkiye.gov.tr/udvh-muafiyetli-src-belgesi-basvuru",
};

export const navigation = [
  { label: "Ana Sayfa", href: "#anasayfa" },
  { label: "Belgeler", href: "#belgeler" },
  { label: "Süreç", href: "#surec" },
  { label: "3D Tur", href: "#sanal-tur" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "SSS", href: "#sss" },
  { label: "İletişim", href: "#iletisim" },
];

export const heroStages = [
  {
    id: "belge",
    stepCode: "01",
    tabLabel: "Belge Seçimi",
    tabSub: "SRC 1 – 4",
    stageTitle: "Doğru SRC türünü belirleyin.",
    description:
      "Yolcu veya yük taşımacılığı yapacağınız araç sınıfına ve yurt içi / uluslararası sefer bölgenize göre uygun SRC belgesini seçin.",
    image: "/images/src-karayolu.webp",
    imageMobile: "/images/src-karayolu-small.webp",
    stats: [
      { value: "SRC 1–4", label: "Temel kapsam" },
      { value: "Yolcu / Yük", label: "Taşıma ayrımı" },
      { value: "MEB", label: "Kurs programları" },
    ],
    ctaLabel: "Belgeleri karşılaştır",
    ctaHref: "#belgeler",
  },
  {
    id: "kayit",
    stepCode: "02",
    tabLabel: "Kayıt & Evrak",
    tabSub: "Troya Cd. 29/B",
    stageTitle: "Evrak ve dönem bilgisini alın.",
    description:
      "Güncel kayıt belgeleri, ücret bilgisi ve bir sonraki eğitim grubu hakkında bilgi almak için Barbaros’taki şubemizi ziyaret edin veya arayın.",
    image: "/images/roadmap/coach.webp",
    imageMobile: "/images/roadmap/coach-small.webp",
    stats: [
      { value: "0553 947", label: "Mobil / WhatsApp" },
      { value: "0286 213", label: "Sabit hat" },
      { value: "Troya Cd.", label: "Çanakkale Merkez" },
    ],
    ctaLabel: "Ön bilgi formuna git",
    ctaHref: "#iletisim",
  },
  {
    id: "egitim",
    stepCode: "03",
    tabLabel: "Eğitim Süreci",
    tabSub: "Ders programı",
    stageTitle: "Anlaşılır dersler ve yakın takip.",
    description:
      "Kursiyer yorumlarında da öne çıktığı gibi, kayıt aşamasından eğitimlere kadar anlaşılır anlatım ve bilgilendirme desteği sunulur.",
    image: "/images/roadmap/city-bus.webp",
    stats: [
      { value: "Birebir", label: "Süreç rehberliği" },
      { value: "Düzenli", label: "Bilgilendirme" },
      { value: "3D Demo", label: "Sınıf önizleme" },
    ],
    ctaLabel: "3D demo alanı",
    ctaHref: "#sanal-tur",
  },
  {
    id: "sinav",
    stepCode: "04",
    tabLabel: "Sınav Hazırlığı",
    tabSub: "Sınav takibi",
    stageTitle: "Sınava yönelik bilgilendirme.",
    description:
      "Ders zamanları, sınav tarihi ve başvuru adımları konusunda bilgilendirme mesajlarıyla sürecinizi planlı şekilde takip edin.",
    image: "/images/roadmap/truck-cab.webp",
    stats: [
      { value: "MEB", label: "Resmî sınav" },
      { value: "e-Devlet", label: "Belge sorgulama" },
      { value: "Çanakkale", label: "Merkez şube" },
    ],
    ctaLabel: "Sık sorulan sorular",
    ctaHref: "#sss",
  },
];

export const marqueeItems = [
  { label: "SRC 1 · ULUSLARARASI YOLCU", style: "wide" },
  { label: "SRC 2 · YURT İÇİ YOLCU", style: "serif" },
  { label: "SRC 3 · ULUSLARARASI YÜK", style: "bold" },
  { label: "SRC 4 · YURT İÇİ YÜK & KARGO", style: "tight" },
  { label: "ÇANAKKALE MERKEZ · BARBAROS", style: "mono" },
  { label: "TROYA CD. 29/B", style: "wide" },
  { label: "MEB SRC KURS PROGRAMLARI", style: "bold" },
  { label: "E-DEVLET BELGE SORGULAMA", style: "serif" },
];

export const programs = [
  {
    code: "01",
    id: "SRC 1",
    title: "Uluslararası yolcu taşımacılığı",
    summary: "Uluslararası seferlerde yolcu taşıyan ticari araç sürücüleri için.",
    scope:
      "Uluslararası yolcu taşımacılığı yapacak sürücülerin mesleki yeterlilik programıdır. Mevzuat kapsamında SRC 1 belgesi, SRC 2 belgesi kapsamını da karşılar.",
    category: "Yolcu taşımacılığı",
    range: "Uluslararası & Yurt içi",
    icon: "globe",
    image: "/images/roadmap/coach.webp",
    imagePosition: "52% 65%",
  },
  {
    code: "02",
    id: "SRC 2",
    title: "Yurt içi yolcu taşımacılığı",
    summary: "Türkiye içinde taksi, dolmuş, servis ve otobüs ile yolcu taşıyanlar için.",
    scope:
      "Türkiye sınırları içinde ticari yolcu taşımacılığı (şehir içi, şehirler arası otobüs, servis ve minibüs) yapacak sürücülerin mesleki yeterlilik programıdır.",
    category: "Yolcu taşımacılığı",
    range: "Yurt içi",
    icon: "bus",
    image: "/images/roadmap/city-bus.webp",
    imagePosition: "50% 50%",
  },
  {
    code: "03",
    id: "SRC 3",
    title: "Uluslararası yük taşımacılığı",
    summary: "Uluslararası hatlarda eşya ve kargo taşıyan tır ve kamyon sürücüleri için.",
    scope:
      "Uluslararası eşya ve kargo taşımacılığı yapacak sürücülerin mesleki yeterlilik programıdır. Mevzuat kapsamında SRC 3 belgesi, SRC 4 kapsamını da karşılar.",
    category: "Yük & kargo taşımacılığı",
    range: "Uluslararası & Yurt içi",
    icon: "route",
    image: "/images/src-karayolu.webp",
    imagePosition: "62% 52%",
  },
  {
    code: "04",
    id: "SRC 4",
    title: "Yurt içi yük taşımacılığı",
    summary: "Türkiye içinde kamyon, kamyonet ve panelvanla eşya/kargo taşıyanlar için.",
    scope:
      "Türkiye sınırları içinde ticari amaçla yük, eşya ve kargo taşımacılığı yapacak sürücülerin alması gereken temel mesleki yeterlilik belgesidir.",
    category: "Yük & kargo taşımacılığı",
    range: "Yurt içi",
    icon: "truck",
    image: "/images/roadmap/truck-cab.webp",
    imagePosition: "75% 45%",
  },
  {
    code: "05",
    id: "Muafiyet",
    title: "Sınavsız (muafiyetli) SRC bilgisi",
    summary: "Mevzuattaki muafiyet koşullarını taşıyan sürücüler için e-Devlet yönlendirmesi.",
    scope:
      "Mevzuattaki tarih ve ehliyet şartlarını sağlayan sürücüler, sınavsız SRC başvurularını doğrudan e-Devlet kapısı üzerinden sorgulayabilirler.",
    category: "Resmî yönlendirme",
    range: "e-Devlet kapısı",
    icon: "shield",
    image: "/images/src-karayolu.webp",
    imagePosition: "28% 58%",
    externalUrl: sources.waiver,
    externalLabel: "e-Devlet muafiyet sayfası",
  },
  {
    code: "06",
    id: "Danışmanlık",
    title: "Belge seçimi & kayıt danışmanlığı",
    summary: "Hangi SRC belgesinin uygun olduğunu ve evrak listesini öğrenin.",
    scope:
      "Yapacağınız taşımacılık türüne göre doğru SRC belgesini belirlemek, başvuru evraklarını ve güncel eğitim takvimini öğrenmek için ekibimizle görüşebilirsiniz.",
    category: "Başvuru desteği",
    range: "Çanakkale Merkez",
    icon: "phone",
    image: "/images/konum.webp",
    imagePosition: "50% 50%",
  },
];

export const impactStats = {
  heroValue: "5,0",
  heroLabel: "Google Haritalar kaydında 5,0 puan ve 482 değerlendirme.",
  heroDesc:
    "Paylaşılan Google Haritalar verisindeki değerlendirmelerde öne çıkanlar: süreç boyunca yakın iletişim, düzenli hatırlatma ve anlaşılır ders anlatımı.",
  disclaimer: business.ratingNote,
  metrics: [
    { value: "482", label: "Paylaşılan Google Haritalar yorumu" },
    { value: "SRC 1–4", label: "Yolcu ve yük mesleki yeterlilik kapsamları" },
  ],
};

export const expandableScopes = [
  {
    number: "01",
    id: "SRC 1",
    title: "Uluslararası Yolcu",
    shortDesc: "Otobüs ve yurt dışı yolcu hatları",
    detail:
      "Türkiye çıkışlı veya yurt dışı hatlarda ticari yolcu taşımacılığı yapan sürücüler içindir. Mevzuata göre SRC 1 belgesi, SRC 2 yerine de geçerlidir.",
    vehicleTypes: "Şehirler arası & uluslararası yolcu otobüsleri, turizm araçları",
    image: "/images/roadmap/coach.webp",
    position: "50% 60%",
  },
  {
    number: "02",
    id: "SRC 2",
    title: "Yurt İçi Yolcu",
    shortDesc: "Servis, minibüs, taksi ve şehir içi otobüs",
    detail:
      "Yalnızca Türkiye sınırları içerisinde ticari yolcu taşımacılığı yapacak sürücülerin alması gereken mesleki yeterlilik belgesidir.",
    vehicleTypes: "Taksi, dolmuş, öğrenci/personel servisi, yurt içi otobüs",
    image: "/images/roadmap/city-bus.webp",
    position: "50% 52%",
  },
  {
    number: "03",
    id: "SRC 3",
    title: "Uluslararası Yük",
    shortDesc: "Sınır ötesi eşya ve tır taşımacılığı",
    detail:
      "Uluslararası kara yolu yük, eşya ve kargo taşımacılığı yapan sürücüler için düzenlenir. Mevzuata göre SRC 3 belgesi, SRC 4 yerine de geçerlidir.",
    vehicleTypes: "Uluslararası tır, çekici, konteyner ve ağır yük araçları",
    image: "/images/src-karayolu.webp",
    position: "62% 52%",
  },
  {
    number: "04",
    id: "SRC 4",
    title: "Yurt İçi Yük & Kargo",
    shortDesc: "Kamyon, kamyonet ve şehir içi dağıtım",
    detail:
      "Türkiye sınırları içinde ticari yük, eşya veya kargo taşımacılığı yapan kamyon, kamyonet ve panelvan sürücüleri için zorunludur.",
    vehicleTypes: "Kamyon, kamyonet, panelvan, nakliye ve dağıtım araçları",
    image: "/images/roadmap/truck-cab.webp",
    position: "74% 48%",
  },
];

export const showcaseSlides = [
  {
    id: "tour-demo",
    badge: "İnteraktif 3D Demo",
    headline: "Gelmeden önce keşfedin.",
    subheadline:
      "Kursu çevrim içi gezebileceğiniz alanı hazırlıyoruz. Şimdilik örnek boş odayı döndürebilir, mekânı farklı açılardan inceleyebilirsiniz.",
    isDemo3D: true,
    facts: [
      { key: "Görünüm", value: "Örnek boş oda" },
      { key: "Gezinme", value: "Sürükleyerek döndürün" },
      { key: "Gerçek kurs turu", value: "Fotoğraflar eklendiğinde açılacak" },
      { key: "Adres", value: "Barbaros, Troya Cd. 29/B" },
    ],
  },
  {
    id: "konum",
    badge: "Barbaros Merkez Şube",
    headline: "Troya Cd. 29/B Konumu.",
    subheadline:
      "Çanakkale Merkez Barbaros Mahallesi’ndeki kurs adresimizi OpenStreetMap harita önizlemesi üzerinden inceleyin veya doğrudan yol tarifi alın.",
    image: "/images/konum.webp",
    isMap: true,
    facts: [
      { key: "Kurum", value: business.fullName },
      { key: "Adres", value: business.address },
      { key: "İlçe / İl", value: business.district },
      { key: "Google Maps Kodu", value: business.plusCode },
      { key: "Telefon / WhatsApp", value: business.phone },
      { key: "Sabit Telefon", value: business.landline },
    ],
  },
];

export const scopeGalleryColumns = [
  [
    {
      tall: true,
      title: "Uluslararası Karayolu Taşımacılığı",
      subtitle: "SRC 3 kapsamındaki ağır vasıta seferleri",
      image: "/images/src-karayolu.webp",
      position: "64% 52%",
    },
    {
      tall: false,
      title: "Şehir İçi Ticari Taşımacılık",
      subtitle: "SRC 2 · Dolmuş, servis ve şehir içi hatlar",
      image: "/images/roadmap/city-bus.webp",
      position: "50% 50%",
    },
  ],
  [
    {
      tall: false,
      title: "Uzun Yol Otobüs & Turizm",
      subtitle: "SRC 1 / SRC 2 yolcu taşımacılığı kapsamı",
      image: "/images/roadmap/coach.webp",
      position: "52% 68%",
    },
    {
      tall: true,
      title: "Yurt İçi Yük & Nakliye",
      subtitle: "SRC 4 · Kamyon, kamyonet ve kargo araçları",
      image: "/images/roadmap/truck-cab.webp",
      position: "74% 45%",
    },
  ],
  [
    {
      medium: true,
      title: "Barbaros / Troya Cd. 29/B",
      subtitle: "Çanakkale Merkez harita konumu",
      image: "/images/konum.webp",
      position: "50% 50%",
    },
    {
      medium: true,
      title: "Kayıt ve Evrak Desteği",
      subtitle: "0553 947 10 00 · 0286 213 00 10",
      image: "/images/src-karayolu-small.webp",
      position: "48% 54%",
    },
  ],
];

export const enrollmentSteps = [
  {
    number: "01",
    title: "Taşımacılık türünüzü belirleyin",
    description:
      "Yolcu mu yoksa yük/kargo mu taşıyacağınıza, seferlerinizin yurt içi mi uluslararası mı olduğuna göre SRC 1, 2, 3 veya 4 arasından doğru kapsamı netleştirin.",
  },
  {
    number: "02",
    title: "Kursla iletişime geçip güncel bilgi alın",
    description:
      "Güncel başvuru evraklarını, ders saatlerini, dönem açılış tarihini ve ücret bilgisini telefon, WhatsApp veya yüz yüze görüşme ile öğrenin.",
  },
  {
    number: "03",
    title: "Eğitimi tamamlayıp sınava hazırlanın",
    description:
      "Kayıt sonrasında eğitim programına katılın, hatırlatma ve bilgilendirmeleri takip ederek sınav sürecinizi düzenli biçimde tamamlayın.",
  },
];

export const reviews = [
  {
    initials: "TY",
    name: "Taha Yavaş",
    meta: "Paylaşılan Google Haritalar yorumu · 1 ay önce",
    quote:
      "Tüm süreç boyunca her konuda yardımcı olan ve son derece memnun kaldığım bir kurum oldu Aksiyon Src. Serhat Bey başta olmak üzere tüm idari personele ve Kadir Erkoyun hocam başta olmak üzere tüm öğretici kadroya teşekkür ediyorum. Gönül rahatlığıyla herkese tavsiye ediyorum.",
  },
  {
    initials: "AU",
    name: "Ali Us",
    meta: "Paylaşılan Google Haritalar yorumu · 2 ay önce",
    quote:
      "Tüm süreçte baştan sona yanımızda olmaları gerçekten çok güzel bir davranış. Her gün atılan hatırlatma ve bilgilendirme mesajları sayesinde kafamda en ufak bir soru işareti kalmadan sınava gittim.",
  },
  {
    initials: "NK",
    name: "Nadir Korkut",
    meta: "Paylaşılan Google Haritalar yorumu · 2 ay önce",
    quote:
      "Aksiyon Src Kursu için gerçekten memnun kaldığım bir süreç oldu. İlgili, anlatımları anlaşılır ve sınava yönelik oldukça faydalı bilgiler veriyorlar. Kayıt sürecinden eğitimlere kadar her konuda yardımcı oldular.",
  },
];

export const highlightBadges = [
  { title: "SRC 1 – SRC 4", subtitle: "Yolcu ve yük kapsamları", icon: "truck" },
  { title: "MEB Programı", subtitle: "Resmî müfredat bilgisi", icon: "book-open" },
  { title: "e-Devlet", subtitle: "Belge & muafiyet sorgusu", icon: "shield" },
  { title: "Troya Cd. 29/B", subtitle: "Çanakkale Merkez konum", icon: "map-pin" },
  { title: "0553 947 10 00", subtitle: "Telefon ve WhatsApp", icon: "phone" },
];

export const questions = [
  {
    title: "SRC belgesi nedir?",
    answer:
      "SRC, karayolunda ticari amaçla yolcu veya yük taşımacılığı yapan sürücülerin alması gereken mesleki yeterlilik belgesidir. Belgenin türü taşıdığınız yolcu ya da yüke ve sefer bölgenize göre belirlenir.",
    link: { href: sources.meb, label: "MEB SRC kurs programları" },
  },
  {
    title: "Hangi SRC belgesine ihtiyacım var?",
    answer:
      "Uluslararası yolcu taşımacılığında SRC 1, yurt içi yolcu taşımacılığında SRC 2 kullanılır. Uluslararası eşya/kargo taşımacılığında SRC 3, yurt içi eşya/kargo taşımacılığında SRC 4 kullanılır.",
  },
  {
    title: "Kayıt için hangi evraklar gerekiyor?",
    answer:
      "Kayıt evrakları başvuracağınız belge türüne ve sürücü belgesi durumunuza göre değişiklik gösterebilir. Başvuru öncesi güncel evrak listesini teyit etmek için kursu doğrudan arayabilirsiniz.",
  },
  {
    title: "Kurs ücreti ve yeni dönem tarihleri nedir?",
    answer:
      "Güncel kurs ücreti, sıradaki eğitim grubu başlangıcı ve ders saatleri için kursu telefonla arayabilir veya WhatsApp üzerinden mesaj gönderebilirsiniz.",
    link: { href: business.phoneHref, label: business.phone + " hattını ara" },
  },
  {
    title: "Sınavsız (muafiyetli) SRC belgesi almak mümkün mü?",
    answer:
      "Mevzuattaki muafiyet koşullarını karşılayan sürücüler başvurularını e-Devlet üzerinden yapabilirler. Hak sahipliği ve güncel başvuru ekranı için resmî hizmeti kontrol edebilirsiniz.",
    link: { href: sources.waiver, label: "e-Devlet muafiyetli SRC başvurusu" },
  },
];
