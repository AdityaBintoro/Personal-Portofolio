import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { useContent, type Language } from "./content";
import useScrollReveal from "./useScrollReveal";

// Tambahkan screenshot berurutan di src/screenshots/<id>/01.png, 02.png, dst.
const screenshots = import.meta.glob<string>("./screenshots/*/*.{webp,png,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});

function publicAssetUrl(fileName: string) {
  return `${import.meta.env.BASE_URL}${fileName}`;
}

type ProjectCopy = {
  name: string;
  category: string;
  description: string;
  features: string[];
  captions?: string[];
};

type Project = {
  id: string;
  repo: string;
  stack: string[];
  copy: Record<Language, ProjectCopy>;
};

const projectData: Project[] = [
  {
    id: "seruputinaja",
    repo: "SeruputinAja",
    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "shadcn/ui",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "bcrypt",
      "Zod",
      "Midtrans Snap",
    ],
    copy: {
      id: {
        name: "SeruputinAja",
        category: "Pemesanan & operasional kedai kopi",
        description:
          "SeruputinAja adalah aplikasi pemesanan dan kasir untuk kedai kopi. Pelanggan bisa memesan sendiri dan melacak pesanan hingga siap diambil. Kasir menangani pembayaran, barista memperbarui antrean, dan admin memantau penjualan serta mengelola katalog dari satu dasbor.",
        features: [
          "Katalog dengan filter kategori, keranjang, dan catatan untuk pesanan makan di tempat atau dibawa pulang",
          "Pembayaran tunai di kasir atau melalui GoPay, ShopeePay, dan QRIS di Midtrans Snap",
          "Pencatatan pesanan langsung, antrean berdasarkan status, serta struk termal atau PDF",
          "Ringkasan pesanan, pendapatan, dan jumlah menu aktif di dasbor admin",
          "Pengelolaan menu, kategori, serta akun dengan hak akses admin atau staf",
          "Laporan transaksi dengan filter periode dan status, pencarian pesanan, serta ekspor CSV",
        ],
        captions: [
          "Beranda kedai",
          "Pencarian dan filter menu",
          "Pilihan minuman dan harga",
          "Checkout dan ringkasan pesanan",
          "Pembayaran QRIS via Midtrans (uji coba)",
          "Papan antrean barista dan kasir",
          "Input pesanan di kasir",
          "Status pesanan dan pembayaran",
          "Cetak dan unduh struk",
          "Manajemen menu di panel admin",
          "Ringkasan pesanan, pendapatan, dan menu aktif",
          "Pengelolaan kategori menu",
          "Akun pengguna dan peran admin atau staf",
          "Rekap transaksi, filter laporan, dan ekspor CSV",
        ],
      },
      en: {
        name: "SeruputinAja",
        category: "Café ordering & operations",
        description:
          "SeruputinAja is an ordering and point-of-sale app for coffee shops. Customers place their own orders and track them until pickup. Cashiers handle payments, baristas update the queue, and managers monitor sales and manage the catalog from one dashboard.",
        features: [
          "Menu filters, a shopping cart, and special instructions for dine-in or takeaway orders",
          "Cash at the counter or GoPay, ShopeePay, and QRIS through Midtrans Snap",
          "In-person orders, a queue with status filters, and thermal or PDF receipts",
          "An admin dashboard showing orders, revenue, and active menu items",
          "Menu, category, and account management with separate admin and staff permissions",
          "Transaction reports with date and status filters, order search, and CSV export",
        ],
        captions: [
          "Café homepage",
          "Menu search and filters",
          "Drinks and prices",
          "Checkout and order summary",
          "QRIS payment via Midtrans (test mode)",
          "Order queue for baristas and cashiers",
          "Taking orders at the counter",
          "Order and payment status",
          "Print or download a receipt",
          "Menu management in the admin panel",
          "Orders, revenue, and active menu items",
          "Menu category management",
          "User accounts and admin or staff roles",
          "Transaction summary, report filters, and CSV export",
        ],
      },
    },
  },
  {
    id: "kasir",
    repo: "kasir-pos-flask",
    stack: ["Python", "Flask", "SQLite", "Jinja2", "Tailwind CSS", "Bootstrap 5"],
    copy: {
      id: {
        name: "Kasir POS",
        category: "Transaksi & stok toko",
        description:
          "POS Toko adalah aplikasi kasir berbasis Flask untuk mencatat penjualan dan mengelola stok. Saat pembayaran berhasil, aplikasi menyimpan rincian transaksi dan otomatis mengurangi stok barang yang terjual. Pemilik toko bisa melihat pendapatan harian dan menelusuri barang yang terjual.",
        features: [
          "Pencarian produk dan pembatasan jumlah belanja sesuai stok yang tersedia",
          "Perhitungan total tagihan, validasi pembayaran, dan perhitungan kembalian",
          "Pengelolaan produk, harga, dan stok dengan penanda untuk barang yang habis",
          "Riwayat transaksi dengan rincian barang dan struk siap cetak",
          "Laporan pendapatan, jumlah barang terjual, dan jumlah transaksi per hari",
        ],
        captions: [
          "Halaman kasir dan keranjang belanja",
          "Pengelolaan produk, harga, dan stok",
          "Riwayat transaksi dan cetak struk",
          "Laporan penjualan dan pendapatan harian",
        ],
      },
      en: {
        name: "Store POS",
        category: "Sales & inventory",
        description:
          "POS Toko is a Flask-based point-of-sale app for tracking sales and inventory. Each successful checkout saves an itemized transaction and automatically deducts the items sold from stock. Store owners can review daily revenue and see which products sold.",
        features: [
          "Product search and cart quantities limited to available stock",
          "Automatic totals, payment validation, and change calculation",
          "Product, price, and inventory management with out-of-stock indicators",
          "Itemized transaction history and printable receipts",
          "Daily reports on revenue, units sold, and transaction counts",
        ],
        captions: [
          "Checkout and shopping cart",
          "Product, price, and stock management",
          "Transaction history and receipt printing",
          "Daily sales and revenue report",
        ],
      },
    },
  },
  {
    id: "login-ci3",
    repo: "Sistem-Login-Codeigniter-3",
    stack: ["PHP", "CodeIgniter 3", "MySQL", "Bootstrap", "jQuery", "SB Admin 2"],
    copy: {
      id: {
        name: "Sistem Login CI3",
        category: "Autentikasi & hak akses",
        description:
          "Aplikasi autentikasi dan manajemen akses berbasis CodeIgniter 3 dan MySQL. Pengguna bisa mendaftar, memverifikasi akun melalui email, dan memperbarui profil. Di dasbor SB Admin 2, admin bisa memantau status akun dan menentukan menu yang dapat diakses setiap peran.",
        features: [
          "Registrasi dan aktivasi akun melalui email dengan token yang berlaku hingga 24 jam",
          "Login, logout, dan pengaturan ulang kata sandi melalui email",
          "Pengelolaan profil dan perubahan foto pengguna",
          "Ringkasan jumlah pengguna aktif dan tidak aktif",
          "Pengaturan peran, hak akses menu, dan pengelolaan submenu",
        ],
      },
      en: {
        name: "CI3 Login System",
        category: "Authentication & access control",
        description:
          "An authentication and access management app built with CodeIgniter 3 and MySQL. Users can register, verify their accounts by email, and update their profiles. The SB Admin 2 dashboard lets administrators monitor account status and control which menus each role can access.",
        features: [
          "Email registration and activation with a token valid for up to 24 hours",
          "Sign-in, sign-out, and password resets by email",
          "Profile editing and photo updates",
          "Dashboard totals for active and inactive users",
          "Role management, menu permissions, and submenu configuration",
        ],
      },
    },
  },
];

const projects = projectData.map((project) => ({ ...project, images: projectImages(project.id) }));

function projectImages(id: string) {
  return Object.keys(screenshots)
    .filter((path) => path.startsWith(`./screenshots/${id}/`))
    .sort()
    .map((path) => screenshots[path]);
}

function ProjectDetail({
  project: data,
  close,
}: {
  project: (typeof projects)[number];
  close: () => void;
}) {
  const { text, language } = useContent();
  const project = data.copy[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  const { images } = data;
  const caption = project.captions?.[slide] ?? `${text.image} ${slide + 1}`;
  const touchStart = useRef<number | null>(null);

  function moveSlide(direction: number) {
    setSlide((current) => (current + direction + images.length) % images.length);
  }

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useScrollReveal(dialog);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="detail-title"
      onCancel={close}
      onKeyDown={(e) => {
        if (images.length < 2) return;
        if (e.key === "ArrowLeft") moveSlide(-1);
        if (e.key === "ArrowRight") moveSlide(1);
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      className={`m-auto max-h-[90dvh] w-[92%] ${images.length ? "max-w-4xl" : "max-w-3xl"} overflow-y-auto overscroll-contain rounded-3xl bg-white text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm`}
    >
      <div className="relative">
        <button
          onClick={close}
          aria-label={text.closeDetails}
          className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-white ring-1 ring-black/10 transition-colors hover:bg-neutral-100 sm:right-6"
        >
          <X size={22} />
        </button>
        {images.length ? (
          <div
            className="@container mx-3 border-b border-neutral-200 sm:mx-6"
            role="region"
            aria-label={`${text.gallery}: ${project.name}`}
          >
            <div
              aria-live="polite"
              aria-atomic="true"
              className="flex min-h-16 items-center gap-3 py-3 pr-12 text-sm"
            >
              <span className="shrink-0 font-medium text-neutral-500 tabular-nums">
                {slide + 1} / {images.length}
              </span>
              <span className="border-l border-neutral-300 pl-3 font-semibold">{caption}</span>
            </div>
            <a
              href={images[slide]}
              target="_blank"
              rel="noreferrer"
              aria-label={`${text.fullSize}: ${caption}`}
              className="relative mx-auto block w-fit max-w-full cursor-zoom-in touch-pan-y touch-pinch-zoom overflow-hidden rounded-xl ring-1 ring-black/5"
              onTouchStart={(e) => {
                touchStart.current = e.touches.length === 1 ? e.touches[0].clientX : null;
              }}
              onTouchEnd={(e) => {
                if (touchStart.current === null) return;
                const distance = e.changedTouches[0].clientX - touchStart.current;
                if (Math.abs(distance) > 50) moveSlide(distance < 0 ? 1 : -1);
                touchStart.current = null;
              }}
            >
              <img
                key={images[slide]}
                className="block h-auto max-h-[max(53cqw,18rem)] w-auto max-w-full"
                src={images[slide]}
                alt={`${project.name} — ${caption}`}
              />
              <span className="absolute right-2 bottom-2 rounded-lg bg-black/70 p-2 text-white">
                <Maximize2 size={16} />
              </span>
            </a>
            {images.length > 1 && (
              <div className="flex items-center justify-between gap-2 py-2">
                <button
                  className="rounded-full bg-neutral-100 p-2 transition-colors hover:bg-ink hover:text-white"
                  aria-label={text.previous}
                  onClick={() => moveSlide(-1)}
                >
                  <ChevronLeft />
                </button>
                <div className="flex w-full max-w-56">
                  {images.map((image, index) => (
                    <button
                      key={image}
                      aria-label={project.captions?.[index] ?? `${text.image} ${index + 1}`}
                      aria-current={slide === index ? "true" : undefined}
                      className="group flex h-11 flex-1 items-center justify-center"
                      onClick={() => setSlide(index)}
                    >
                      <span
                        className={`h-1.5 rounded-full transition-[width,background-color] ${slide === index ? "w-4 bg-ink" : "w-1.5 bg-neutral-300 group-hover:bg-neutral-500"}`}
                      />
                    </button>
                  ))}
                </div>
                <button
                  className="rounded-full bg-neutral-100 p-2 transition-colors hover:bg-ink hover:text-white"
                  aria-label={text.next}
                  onClick={() => moveSlide(1)}
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        ) : (
          <img
            className="h-52 w-full object-cover sm:h-64"
            src={publicAssetUrl(`${data.id}.webp`)}
            alt=""
          />
        )}
        <div className="p-5 sm:p-6 sm:pb-8">
          <h3
            data-reveal="title"
            id="detail-title"
            className="font-display text-4xl font-bold tracking-tight"
          >
            <span>{project.name}</span>
          </h3>
          <div data-reveal="row" className="mt-4 flex flex-wrap gap-2">
            {data.stack.map((tech) => (
              <span key={tech} className="rounded-full bg-neutral-100 px-3 py-1 text-sm">
                {tech}
              </span>
            ))}
          </div>
          <p data-reveal="copy" className="mt-6 leading-relaxed text-neutral-600">
            <span>{project.description}</span>
          </p>
          <h4 className="mt-6 mb-2 font-semibold">{text.features}</h4>
          <ul data-reveal="row" className="list-disc space-y-1 pl-5 text-neutral-600">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <a
            className="pill mt-8"
            href={`https://github.com/AdityaBintoro/${data.repo}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub size={20} /> {text.github} <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const { text, language } = useContent();
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  return (
    <section id="project" className="bg-white">
      <div className="shell section-space">
        <h2 data-reveal="title">
          <span>{text.selectedProjects}.</span>
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-16 lg:gap-8">
          {projects.map((project) => (
            <button
              key={project.id}
              data-reveal="project"
              onClick={() => setSelected(project)}
              aria-haspopup="dialog"
              className="group text-left"
            >
              <div className="aspect-[1.92] overflow-hidden rounded-xl bg-neutral-200">
                <img
                  className="size-full object-cover transition duration-700 group-hover:scale-[1.025]"
                  src={project.images[0] ?? publicAssetUrl(`${project.id}.webp`)}
                  loading="lazy"
                  alt={project.copy[language].captions?.[0] ?? ""}
                />
              </div>
              <h3 className="mt-6 font-display text-[clamp(1.45rem,2vw,2rem)] font-semibold tracking-tight">
                {project.copy[language].name}
              </h3>
              <p className="mt-1 text-neutral-600">{project.copy[language].category}</p>
              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold">
                  {text.details}{" "}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
                {project.images.length > 0 && (
                  <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                    <Images size={15} /> {text.imageCount(project.images.length)}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
      {selected && <ProjectDetail project={selected} close={() => setSelected(null)} />}
    </section>
  );
}
