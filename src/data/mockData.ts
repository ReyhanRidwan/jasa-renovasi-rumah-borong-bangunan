/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IMAGES } from "../constants/images";
import { FAQItem, ProjectData, ServiceData, Testimonial } from "../types";

export const SERVICES_DATA: ServiceData[] = [
  {
    id: "bangun-baru",
    title: "Bangun Rumah Baru",
    description: "Layanan pembangunan rumah dari nol dengan pondasi kokoh, rancangan arsitektur berkelas, pengerjaan presisi, serta garansi struktur tertulis demi kenyamanan masa depan hunian keluarga Anda.",
    image: IMAGES.services.bangunBaru,
    iconName: "Home",
    features: [
      "Perencanaan arsitektur & struktur 3D mendalam",
      "Pondasi cakar ayam kokoh disesuaikan jenis tanah",
      "Struktur beton bertulang dan bata merah berkualitas",
      "Instalasi listrik dan pipa air anti bocor bersertifikat",
      "Garansi pemeliharaan selama 1 tahun penuh"
    ]
  },
  {
    id: "renovasi-rumah",
    title: "Renovasi Rumah & Tingkat",
    description: "Solusi perbaikan atap bocor, peningkatan dinding, penambahan lantai (tingkat), renovasi fasad modern, hingga tata ruang interior baru untuk mengembalikan energi positif rumah Anda.",
    image: IMAGES.services.renovasiRumah,
    iconName: "Hammer",
    features: [
      "Perbaikan struktur atap (ganti baja ringan & genteng)",
      "Pekerjaan cor dak beton lantai atas anti rembes",
      "Desain fasad eksterior modern minimalis atau klasik",
      "Pengecatan ulang dinding exterior & interior tahan cuaca",
      "Pelebaran ruang keluarga atau penambahan kamar tidur"
    ]
  },
  {
    id: "arsitektur-interior",
    title: "Arsitektur & Desain Interior",
    description: "Visualisasikan tata ruang impian Anda melalui rancangan gambar kerja 2D detail, layout 3D photorealistic, penyusunan RAB sistematis, hingga kustomisasi furnitur interior premium.",
    image: IMAGES.services.arsitekturInterior,
    iconName: "DraftingCompass",
    features: [
      "Sketsa denah ruangan fungsional & efisien",
      "Desain 3D interior & eksterior resolusi tinggi",
      "Daftar Detail Bill of Quantity (RAB terperinci)",
      "Pembuatan kitchen set, wardrobe, & backdrop custom",
      "Pemilihan spek material interior estetis & fungsional"
    ]
  },
  {
    id: "borongan-konstruksi",
    title: "Jasa Borong Bangunan (All-In)",
    description: "Sistem pengerjaan terima kunci bebas repot. Kami mengelola seluruh rantai pasok material premium, manajemen tukang handal yang ramah, pengawasan berkala, hingga serah terima unit prima.",
    image: IMAGES.services.boronganKonstruksi,
    iconName: "HardHat",
    features: [
      "Pengadaan material standar nasional (SNI) tepercaya",
      "Manajemen tukang profesional berpola kerja rapi",
      "Laporan progres mingguan disertai foto/video",
      "Bebas sengketa biaya (fix price di kontrak awal)",
      "Pembersihan total (general cleaning) pasca proyek"
    ]
  }
];

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: "proyek-1",
    title: "Renovasi Rumah Klasik Modern",
    location: "Pd. Kacang, Tangerang Selatan",
    timeline: "Pengerjaan 90 Hari",
    challenges: "Rumah warisan keluarga yang sebelumnya lembab, tata ruang terisolasi gelap, serta struktur dak atap bagian belakang rapuh dan sering bocor saat musim hujan.",
    solutions: "Kami meninggikan langit-langit menjadi model drop ceiling, membongkar dinding pembatas kaku demi mengadopsi konsep open space yang luas, mengaplikasikan atap baja ringan berskala industri, dan memasang ventilasi skylight untuk pencahayaan alami optimal.",
    beforeImg: IMAGES.project1.before,
    afterImg: IMAGES.project1.after,
    gallery: IMAGES.project1.gallery
  },
  {
    id: "proyek-2",
    title: "Bangun Baru Minimalis Tropis",
    location: "Pondok Aren, Tangerang Selatan",
    timeline: "Pengerjaan 150 Hari",
    challenges: "Lahan memanjang berdimensi terbatas (120m²) namun klien membutuhkan 3 kamar tidur, sirkulasi udara natural tanpa perlu AC menyala 24 jam, serta area parkir mobil yang memadai.",
    solutions: "Menggunakan tata ruang split-level 2.5 lantai yang estetik. Kami mendesain inner courtyard terbuka (taman tengah mini) beratap kisi-kisi kayu pembatas cahaya, yang berperan vital menyalurkan arah angin dan limpahan sinar surya pagi ke seluruh ruangan.",
    beforeImg: IMAGES.project2.before,
    afterImg: IMAGES.project2.after,
    gallery: IMAGES.project2.gallery
  },
  {
    id: "proyek-3",
    title: "Renovasi Fasad & Interior Modern Japandi",
    location: "BSD City, Tangerang Selatan",
    timeline: "Pengerjaan 60 Hari",
    challenges: "Tampilan depan rumah yang kusam dan tidak mencerminkan jiwa muda pemiliknya. Interior bagian dalam terasa sempit akibat pemilihan furnitur bawaan developer yang kelewat besar.",
    solutions: "Melakukan redesain fasad depan menggunakan kombinasi conwood tahan cuaca bermotif kayu eksotis dan aksen cat abu-abu gelap. Sisi interior dipugar total mengadopsi konsep Japandi (Japanese-Scandinavian) dengan furnitur multifungsi buatan workshop kami sendiri.",
    beforeImg: IMAGES.project3.before,
    afterImg: IMAGES.project3.after,
    gallery: IMAGES.project3.gallery
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Bapak Rian Hermawan",
    role: "Pemilik Rumah Tingkat",
    projectType: "Renovasi Rumah Tingkat total",
    content: "Sangat puas dengan tim renovasi ini! Pengerjaan dak beton lantai 2 rapi sekali, tidak ada kebocoran sama sekali meskipun Tangerang Selatan sering diguyur hujan lebat. Tukang-tukangnya kooperatif dan laporan progres mingguan selalu dikirim.",
    rating: 5
  },
  {
    id: "t2",
    name: "Ibu Citra Lestari",
    role: "Ibu Rumah Tangga",
    projectType: "Bangun Rumah Minimalis Baru",
    content: "Awalnya takut bangun rumah dari nol karena takut biaya membengkak. Tapi di sini harganya fix sesuai kesepakatan kontrak awal. Hasil akhir estetis seperti desain 3D arsiteknya. Sangat direkomendasikan untuk wilayah Tangerang Selatan dan sekitarnya.",
    rating: 5
  },
  {
    id: "t3",
    name: "Bapak Dr. Hendroyono",
    role: "Dosen & Pemilik Ruko",
    projectType: "Renovasi Interior & Studio",
    content: "Pekerjaannya presisi, cepat, dan struktur bangunannya benar-benar kokoh. Renovasi instalasi listrik serta utilitas pipa air dikerjakan rapi di balik dinding. Kontraktor borongan terpercaya!",
    rating: 5
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "Bagaimana sistem pembayaran untuk bangun baru atau renovasi?",
    answer: "Sistem pembayaran kami menggunakan beberapa termin (bertahap) sesuai dengan progress fisik riil di lapangan. Biasanya dibagi menjadi 4-5 termin: Uang Muka (DP) di awal kontrak, dilanjutkan termin kedua setelah struktur pokok selesai, hingga termin retensi setelah masa pemeliharaan terlampaui.",
    category: "biaya"
  },
  {
    id: "faq-2",
    question: "Apakah saya bisa menggunakan desain arsitektur saya sendiri?",
    answer: "Tentu bisa. Kami akan mempelajari detail gambar kerja & RAB yang Anda miliki untuk penyesuaian spek di lapangan. Jika desain belum lengkap, divisi arsitek internal kami siap menyempurnakannya agar siap dibangun secara aman.",
    category: "layanan"
  },
  {
    id: "faq-3",
    question: "Berapa lama garansi konstruksi yang diberikan?",
    answer: "Kami memberikan garansi pemeliharaan selama 1 tahun penuh pasca serah terima kunci untuk kerusakan atap bocor, instalasi saluran air tersumbat, retak rambut dinding, atau kerusakan utilitas utama lainnya terkait dengan mutu kerja kami.",
    category: "waktu"
  },
  {
    id: "faq-4",
    question: "Apakah tim melayani survei lokasi dan konsultasi secara gratis?",
    answer: "Ya, layanan konsultasi awal, survei pengukuran lokasi, dan estimasi hitungan RAB kasar kami sediakan GRATIS untuk area Tangerang Selatan, Jakarta Selatan, Depok, dan sebagian Tangerang Kota.",
    category: "layanan"
  },
  {
    id: "faq-5",
    question: "Berapa lama durasi pembangunan rumah dari nol?",
    answer: "Pembangunan rumah dari nol rata-rata menyita waktu sekitar 4 hingga 6 bulan tergantung tingkat kerumitan desain, volume lantai (1, 2, atau 3 lantai), luas tapak bangunan, serta faktor cuaca musiman.",
    category: "waktu"
  },
  {
    id: "faq-6",
    question: "Material merek apa saja yang biasa digunakan?",
    answer: "Kami mengutamakan material berstandar SNI tepercaya. Untuk semen menggunakan Tiga Roda/Gresik, besi tulangan beton ulir SNI, pipa PVC Wavin/Rucika, kabel instalasi Supreme/Eterna, cat eksterior Dulux Weather Shield, dan keramik/granit porselen berkualitas kelas A.",
    category: "biaya"
  }
];
