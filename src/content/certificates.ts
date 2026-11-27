// Sertifikat & penghargaan. Sebagian dari web lama (pages/Academic.tsx), sisanya ditambahkan Argy.
import type { Locale } from "./projects";

/** Baris di halaman Tentang: juara lomba, penghargaan PDPI dan KOPASEBA, lalu sisanya. Urutan array = urutan tampil di dalam grup. */
export type CertificateGroup = "podium" | "pdpi" | "other";

export type CertificateCategory = "course" | "competition" | "organization" | "other";

export interface Certificate {
  id: string;
  group: CertificateGroup;
  title: Record<Locale, string>;
  issuer: string;
  date: string; // 'YYYY-MM' atau 'YYYY'
  category?: CertificateCategory;
  result?: Record<Locale, string>;
  desc?: Record<Locale, string>;
  /** Gambar untuk kartu dan lightbox. Untuk sertifikat PDF: render halaman pertama ke JPG (pdftoppm). */
  image?: string;
  /** PDF yang diunduh pengunjung (wajib: semua sertifikat bisa diunduh). Bila aslinya gambar, dibungkus menjadi PDF satu halaman. */
  file: string;
  credentialUrl?: string;
}

export const certificates: Certificate[] = [
  {
    id: "farmers-english-competition",
    group: "podium",
    title: { id: "Farmers English Competition · Essay", en: "Farmers English Competition · Essay" },
    issuer: "Farmers English Competition",
    date: "2025",
    category: "competition",
    result: { id: "Juara 1", en: "1st Place" },
    desc: {
      id: "Essay tentang peran pemuda mengurangi polusi udara dalam ruangan lewat tanaman Sansevieria, sekaligus peluang wirausaha hijau.",
      en: "An essay on how youth can reduce indoor air pollution with Sansevieria plants, while opening green entrepreneurship opportunities.",
    },
    image: "/certificates/farmers-english-competition-2025.jpg",
    file: "/certificates/farmers-english-competition-2025.pdf",
  },
  {
    id: "um-epic-2026",
    group: "podium",
    title: {
      id: "Entrepreneurship Innovation Competition (EPIC) 2026",
      en: "Entrepreneurship Innovation Competition (EPIC) 2026",
    },
    issuer: "Science Entrepreneurship (SE) BEM FMIPA, Universitas Negeri Malang",
    date: "2026-09",
    category: "competition",
    result: { id: "Juara 2", en: "2nd Place" },
    desc: {
      id: 'Meraih Juara 2 pada Entrepreneurship Innovation Competition (EPIC) 2026 bertema "From Creative Ideas to Impactful Business Solutions", yang diselenggarakan pada 17 September 2026 oleh Science Entrepreneurship (SE), subdivisi BEM FMIPA Universitas Negeri Malang.',
      en: 'Won 2nd Place at the Entrepreneurship Innovation Competition (EPIC) 2026, themed "From Creative Ideas to Impactful Business Solutions", held on 17 September 2026 by Science Entrepreneurship (SE), a sub-division of the BEM FMIPA, Universitas Negeri Malang.',
    },
    image: "/certificates/um-epic-juara-2-2026.jpg",
    file: "/certificates/um-epic-juara-2-2026.pdf",
  },
  {
    id: "uad-indonesian-counseling-competition",
    group: "podium",
    title: {
      id: "Indonesian Counseling Competition · Lomba Essay",
      en: "Indonesian Counseling Competition · Essay",
    },
    issuer: "HMPS Bimbingan dan Konseling, Universitas Ahmad Dahlan",
    date: "2026",
    category: "competition",
    result: { id: "Harapan 1", en: "1st Runner-Up" },
    desc: {
      id: "Meraih Harapan 1 pada kategori Lomba Essay dalam Indonesian Counseling Competition, periode 2026/2027.",
      en: "Won 1st Runner-Up in the Essay Competition category of the Indonesian Counseling Competition, 2026/2027 period.",
    },
    image: "/certificates/uad-indonesian-counseling-competition-2026.jpg",
    file: "/certificates/uad-indonesian-counseling-competition-2026.pdf",
  },
  {
    id: "pdpi-direktori-anggota",
    group: "pdpi",
    title: { id: "Penghargaan PDPI · Direktori Anggota", en: "PDPI Award · Member Directory" },
    issuer: "Pengurus Pusat Perhimpunan Dokter Paru Indonesia",
    date: "2025",
    category: "organization",
    result: { id: "Apresiasi Karya", en: "Recognition Award" },
    desc: {
      id: 'Penghargaan atas penciptaan aplikasi web "Direktori Anggota Perhimpunan Dokter Paru Indonesia" yang membantu masyarakat mengakses profil dokter spesialis paru di seluruh Indonesia.',
      en: 'Recognition for creating the "Indonesian Pulmonology Association Member Directory" web app, which helps the public look up pulmonologist profiles across Indonesia.',
    },
    image: "/certificates/pdpi-direktori-2025.jpg",
    file: "/certificates/pdpi-direktori-2025.pdf",
  },
  {
    id: "pdpi-klik-pdpi",
    group: "pdpi",
    title: { id: "Penghargaan PDPI · Website Klik PDPI", en: "PDPI Award · Klik PDPI Website" },
    issuer: "Pengurus Pusat Perhimpunan Dokter Paru Indonesia",
    date: "2026-09",
    category: "organization",
    result: { id: "Penghargaan", en: "Award" },
    desc: {
      id: 'Penghargaan atas penciptaan dan pengembangan website "Klik PDPI" yang bermanfaat sebagai sarana informasi dan layanan digital bagi anggota serta masyarakat.',
      en: 'Recognition for creating and developing the "Klik PDPI" website, which serves as an information and digital service platform for members and the public.',
    },
    image: "/certificates/pdpi-klik-pdpi-2026.jpg",
    file: "/certificates/pdpi-klik-pdpi-2026.pdf",
  },
  {
    id: "kopaseba-website",
    group: "pdpi",
    title: { id: "Penghargaan KOPASEBA · Website KOPASEBA", en: "KOPASEBA Award · KOPASEBA Website" },
    issuer: "Pengurus Koperasi Paru Sejahtera Bahagia (KOPASEBA)",
    date: "2025-11",
    category: "organization",
    result: { id: "Penghargaan", en: "Award" },
    desc: {
      id: 'Apresiasi atas penciptaan program/aplikasi "Website Koperasi Paru Sejahtera Bahagia (KOPASEBA)", yang bermanfaat bagi anggota dan masyarakat sebagai sarana informasi, katalog produk mitra, serta layanan unit usaha dan keanggotaan bagi dokter spesialis paru di seluruh Indonesia.',
      en: 'Appreciation for creating the "Koperasi Paru Sejahtera Bahagia (KOPASEBA) Website", which serves members and the public as a source of information, a partner product catalog, and business-unit and membership services for pulmonologists across Indonesia.',
    },
    image: "/certificates/kopaseba-website-2025.jpg",
    file: "/certificates/kopaseba-website-2025.pdf",
  },
  {
    id: "gemini-certified-student",
    group: "other",
    title: { id: "Gemini Certified Student (Universitas)", en: "Gemini Certified Student (University)" },
    issuer: "Google for Education",
    date: "2026-09",
    category: "course",
    result: { id: "Berlaku 23/09/2026 – 23/09/2029", en: "Valid 23/09/2026 – 23/09/2029" },
    desc: {
      id: "Kualifikasi dari Google for Education yang menunjukkan pengetahuan, keterampilan, dan kompetensi dasar dalam menggunakan AI Google di lingkungan pendidikan.",
      en: "A Google for Education qualification demonstrating foundational knowledge, skills, and competence in using Google AI in educational settings.",
    },
    image: "/certificates/gemini-certified-student-2026.jpg",
    file: "/certificates/gemini-certified-student-2026.pdf",
  },
  {
    id: "tax-center-sv-ipb",
    group: "other",
    title: { id: "Website Developer · Tax Center SV IPB", en: "Website Developer · Tax Center SV IPB" },
    issuer: "Tax Center Sekolah Vokasi IPB University",
    date: "2026",
    category: "organization",
    result: { id: "Sertifikat Apresiasi", en: "Appreciation Certificate" },
    desc: {
      id: "Penghargaan atas kontribusi sebagai Website Developer dalam mengembangkan dan mengelola website resmi Tax Center SV IPB.",
      en: "Recognition for contributions as a Website Developer in building and maintaining the official Tax Center SV IPB website.",
    },
    image: "/certificates/tax-center-sv-ipb-2026.jpg",
    file: "/certificates/tax-center-sv-ipb-2026.pdf",
  },
  {
    id: "itfest-uiux",
    group: "other",
    title: { id: "ITFest · UI/UX Design", en: "ITFest · UI/UX Design" },
    issuer: "ITFest",
    date: "2025",
    category: "competition",
    result: { id: "Peserta", en: "Participant" },
    desc: {
      id: "Peserta IT Festival 2025 (23–24 Agustus 2025). Merancang Nutriscan, aplikasi web (Next.js & Laravel) yang memakai AI (computer vision & NLP) untuk mengenali makanan dari foto, mengestimasi nilai gizi, dan memberi rekomendasi pola makan.",
      en: "Participant in IT Festival 2025 (23–24 August 2025). Designed Nutriscan, a web app (Next.js & Laravel) that uses AI (computer vision & NLP) to identify food from photos, estimate nutrition and recommend eating patterns.",
    },
    image: "/certificates/itfest-2025.png",
    file: "/certificates/itfest-2025.pdf",
  },
];
