import { createContext, useContext } from "react";

export type Language = "id" | "en";
export const LanguageContext = createContext<Language>("id");

const id = {
  nav: {
    home: "Beranda",
    about: "Tentang Saya",
    pendidikan: "Pendidikan",
    project: "Proyek",
    keahlian: "Keahlian",
    kontak: "Kontak",
  },
  navigation: "Menu utama",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
  contactMe: "Hubungi Saya",
  changeLanguage: "Ganti bahasa ke Inggris",
  greeting: "Halo, saya",
  intro:
    "Mahasiswa Ilmu Komputer yang membangun aplikasi web dengan tampilan sederhana dan mudah digunakan.",
  viewProjects: "Lihat Proyek",
  headline:
    "Saya Aditya, mahasiswa Ilmu Komputer di Universitas Cakrawala dengan minat besar di bidang pengembangan web.",
  bio: "Awalnya, saya penasaran bagaimana sebuah aplikasi bekerja di balik layar. Kini saya terbiasa membangun aplikasi web dari nol, mulai dari merancang antarmuka, menulis API di sisi server, hingga menyusun struktur basis data. Bagi saya, kode terbaik adalah kode yang rapi, fungsional, dan benar-benar berguna.",
  location: "Jakarta Timur, Jakarta Raya, Indonesia",
  university: "Universitas Cakrawala",
  major: "Ilmu Komputer",
  present: "Sekarang",
  selectedProjects: "Proyek Pilihan",
  details: "Lihat Detail",
  closeDetails: "Tutup detail",
  features: "Fitur utama",
  github: "Lihat di GitHub",
  gallery: "Galeri",
  image: "Gambar",
  imageCount: (count: number) => `${count} gambar`,
  fullSize: "Buka gambar ukuran penuh",
  previous: "Gambar sebelumnya",
  next: "Gambar berikutnya",
  skills: {
    Frontend: "Frontend",
    "Backend & Database": "Backend & Basis Data",
    "Tools & Workflow": "Alat & Alur Kerja",
  },
  collaborate: "Mari berkolaborasi.",
  copyEmail: "Salin email",
  copyPrompt: "Salin alamat email:",
  copied: "Disalin",
  backToTop: "Kembali ke atas",
};

const en: typeof id = {
  nav: {
    home: "Home",
    about: "About Me",
    pendidikan: "Education",
    project: "Projects",
    keahlian: "Skills",
    kontak: "Contact",
  },
  navigation: "Main navigation",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  contactMe: "Contact Me",
  changeLanguage: "Switch to Indonesian",
  greeting: "Hi, I'm",
  intro: "I'm a Computer Science student building web apps with simple, easy-to-use interfaces.",
  viewProjects: "View Projects",
  headline:
    "I'm Aditya, a Computer Science student at Cakrawala University with a strong interest in web development.",
  bio: "I got started because I wanted to know how apps work behind the scenes. Now I build web apps from scratch, from designing interfaces to writing server-side APIs and structuring databases. For me, the best code is clean, works well, and solves a real problem.",
  location: "East Jakarta, Greater Jakarta, Indonesia",
  university: "Cakrawala University",
  major: "Computer Science",
  present: "Present",
  selectedProjects: "Selected Projects",
  details: "View Details",
  closeDetails: "Close details",
  features: "Key features",
  github: "View on GitHub",
  gallery: "Gallery",
  image: "Image",
  imageCount: (count) => `${count} ${count === 1 ? "image" : "images"}`,
  fullSize: "Open full-size image",
  previous: "Previous image",
  next: "Next image",
  skills: {
    Frontend: "Frontend",
    "Backend & Database": "Backend & Database",
    "Tools & Workflow": "Tools & Workflow",
  },
  collaborate: "Let's work together.",
  copyEmail: "Copy email",
  copyPrompt: "Copy email address:",
  copied: "Copied",
  backToTop: "Back to top",
};

export function useContent() {
  const language = useContext(LanguageContext);
  return { language, text: language === "id" ? id : en };
}
