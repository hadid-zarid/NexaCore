import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Menu, X, Truck, Building2, PackageCheck, ShieldCheck,
  ChevronRight, Mail, Phone, MapPin,
  Globe, MessageSquare, Share2, ArrowRight, ChevronDown
} from 'lucide-react';
import { productsData } from '../data/products';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const products = [
  {
    id: "semen-padang",
    name: "Semen Padang",
    desc: "Produk unggulan dengan kualitas SNI yang telah teruji melintasi zaman. Cocok untuk segala tipe bangunan, menjamin konstruksi yang kokoh dan tahan lama.",
    img: "/images/semen-padang.png"
  },
  {
    id: "semen-dynamix",
    name: "Semen Dynamix",
    desc: "Semen serba guna dengan Micro Filler Particle. Mudah diaplikasikan, hasil lebih rapat, dan memberikan perlindungan ekstra untuk bangunan Anda.",
    img: "/images/semen-dynamix.png"
  },
  {
    id: "semen-merdeka",
    name: "Semen Merdeka",
    desc: "Semen berkualitas tinggi dari SIG. Pilihan ekonomis dengan mutu terjamin untuk proyek-proyek residensial maupun komersial skala menengah.",
    img: "/images/semen-merdeka.png"
  }
];

const projects = [
  { title: "Pembangunan Jalan Tol Trans-Sumatera", category: "Infrastruktur Publik", img: "linear-gradient(135deg, #111827, #4B5563)" },
  { title: "Kompleks Bendungan Koto Panjang", category: "Proyek Pemerintah", img: "linear-gradient(135deg, #7F1D1D, #4B5563)" },
  { title: "Pembangunan Apartemen Sentral", category: "Proyek Swasta", img: "linear-gradient(135deg, #1E3A8A, #4B5563)" },
];

const NavLink = ({ href, children, mobile, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className={`hover:text-primary transition-colors duration-300 font-semibold ${mobile ? 'block py-3 text-2xl text-dark' : 'text-sm uppercase tracking-widest text-dark'}`}
  >
    {children}
  </a>
);

const faqsData = [
  {
    q: "Apakah ada minimum pemesanan (Minimum Order Quantity)?",
    a: "Untuk melayani efisiensi armada logistik, batas pemesanan adalah muatan mulai dari ritase tertentu sesuai jenis truk. Namun, untuk partai yang lebih kecil, kami sarankan Anda langsung menghubungi representatif sales kami untuk pengecekan rute pengiriman searah."
  },
  {
    q: "Bagaimana mekanisme pembayaran untuk proyek skala besar?",
    a: "Kami memfasilitasi ragam metode pembayaran termasuk CBD (Cash Before Delivery) untuk transaksi awal, hingga skema termin/Tempo untuk mitra strategis maupun proyek berkesinambungan (mengikuti syarat kelayakan kredit dan persetujuan manajemen)."
  },
  {
    q: "Apakah wilayah pengirimannya mencakup ke luar Provinsi Riau?",
    a: "Ya, jalur ekspedisi dan jangkauan distribusi logistik kami menjangkau ke seluruh daerah di Sumatera. Melalui sokongan armada pengangkut yang memadai, kami siap memastikan ketepatan waktu pengiriman suplai material hingga ke titik lokasi proyek Anda terlepas dari jaraknya di Pulau Sumatera."
  }
];

const FAQItem = ({ faq, isOpen, onClick }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
    className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:border-primary/50 transition-colors bg-white mt-4"
  >
    <button 
      onClick={onClick} 
      className="w-full text-left px-6 py-6 lg:px-8 flex justify-between items-center gap-6 focus:outline-none bg-gray-50 hover:bg-gray-100 transition-colors"
    >
      <span className="font-bold text-lg text-dark">{faq.q}</span>
      <ChevronDown className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div className="px-6 py-6 lg:px-8 text-gray-600 font-medium leading-relaxed border-t border-gray-100 bg-white">
            {faq.a}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-light font-sans text-dark relative selection:bg-accent selection:text-dark">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b border-gray-200 ${isScrolled ? 'glass-panel py-3' : 'bg-white py-5 shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center">
              <img src="/images/logo.png" alt="PT RIS Investindo Sarana Logo" className="h-16 md:h-20 object-contain" />
            </Link>
          </div>

          <div className="hidden lg:flex gap-8 items-center">
            <NavLink href="#about">Tentang</NavLink>
            <NavLink href="#products">Produk</NavLink>
            <NavLink href="#partners">Mitra</NavLink>
            <NavLink href="#contact">Kontak</NavLink>
          </div>

          <button className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-red-800 text-white rounded font-medium transition-all group">
            Pesan Sekarang
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button className="lg:hidden text-dark" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-6"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500 hover:text-dark">
                <X className="w-10 h-10" />
              </button>
            </div>
            <div className="flex flex-col gap-6 mt-12 items-center text-center">
              <NavLink href="#about" mobile onClick={() => setIsMobileMenuOpen(false)}>Tentang</NavLink>
              <NavLink href="#products" mobile onClick={() => setIsMobileMenuOpen(false)}>Produk</NavLink>
              <NavLink href="#partners" mobile onClick={() => setIsMobileMenuOpen(false)}>Mitra</NavLink>
              <NavLink href="#contact" mobile onClick={() => setIsMobileMenuOpen(false)}>Kontak</NavLink>
              <button className="mt-8 px-8 py-4 bg-primary text-white w-full rounded font-bold" onClick={() => setIsMobileMenuOpen(false)}>
                Pesan Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center py-32 overflow-hidden bg-industrial border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden" animate="visible" variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 px-4 py-2 rounded border border-primary/30 bg-primary/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span className="text-sm font-bold tracking-wide text-primary uppercase">Tangguh & Terpercaya</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight text-dark">
              Distributor Semen <br />
              <span className="text-primary">Terlengkap & Terpercaya</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-600 max-w-xl mb-10 font-medium leading-relaxed">
              Kebutuhan konstruksi menjadi lebih mudah. Kami menyediakan suplai semen berkualitas dari brand terkemuka: Semen Padang, Dynamix, dan Merdeka.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-primary text-white font-bold rounded hover:bg-black transition-colors flex items-center justify-center gap-2 group">
                Hubungi Marketing
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="#products" className="px-8 py-4 bg-white border border-gray-300 text-dark font-bold rounded hover:bg-gray-50 transition-colors text-center inline-flex justify-center items-center">
                Lihat Produk
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-[30px] border-primary/5 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 border-[20px] border-blue-500/5 rounded-full"
              />

              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-10 left-10 p-6 bg-white/80 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-2xl border border-white/50 z-20"
                >
                  <img src="/images/semen-padang.png" alt="Semen Padang" className="h-40 object-contain drop-shadow-xl" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute bottom-10 right-10 p-6 bg-white/80 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/50 z-30"
                >
                  <img src="/images/semen-dynamix.png" alt="Semen Dynamix" className="h-40 object-contain drop-shadow-xl" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10 bg-white/90 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-[0_30px_60px_rgba(0,0,0,0.15)] border border-white z-40 transform scale-110"
                >
                  <img src="/images/semen-merdeka.png" alt="Semen Merdeka" className="h-56 object-contain drop-shadow-2xl" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partners / Principals Section */}
      <section id="partners" className="py-16 bg-white border-b border-gray-100 relative overflow-hidden">
        {/* Decorator blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[50%] -left-[10%] w-[50%] h-[150%] bg-blue-50/50 transform rotate-12 blur-3xl rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Distributor Resmi dan Bermitra Dengan</h3>
            <p className="text-gray-600 mb-10 max-w-xl mx-auto font-medium">Lebih dari ratusan toko bangunan dan puluhan proyek strategis telah memberikan kepercayaannya bersama kami.</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {['logo-sig.png', 'logo-semen-padang.png', 'logo-dynamix.png', 'logo-semen-merdeka.png'].map((logo, idx) => (
                <div key={idx} className="relative group w-32 md:w-48 h-24 flex items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300">
                  <img src={`/images/${logo}`} alt="Mitra" className="max-w-full max-h-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-xs font-black text-primary tracking-widest uppercase mb-4">Profil PT Ris Investindo Sarana</motion.h2>
              <motion.h3 variants={fadeInUp} className="text-3xl md:text-5xl font-black mb-6 leading-tight">Melayani Kebutuhan Material Anda Sepenuh Hati</motion.h3>
              <motion.p variants={fadeInUp} className="text-gray-600 text-lg mb-8 leading-relaxed font-medium">
                Sebagai entitas distributor yang terpercaya, PT Ris Investindo Sarana fokus memasarkan semen berkualitas unggul dari PT SIG dan PT Semen Padang. Integritas dan kepuasan pelanggan adalah pondasi utama layanan pengiriman logistik kami. Tercatat sudah ribuan toko bangunan yang telah rutin bertransaksi dan membangun kemitraan bersama kami.
              </motion.p>

              <div className="flex gap-6 mt-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><Truck className="text-primary w-6 h-6" /></div>
                  <span className="font-bold">Distribusi<br />Cepat & Aman</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><ShieldCheck className="text-primary w-6 h-6" /></div>
                  <span className="font-bold">Originalitas<br />Terjamin 100%</span>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 relative">
              {[
                { num: "+2.500", label: "Toko Bangunan Bertransaksi" },
                { num: "50+", label: "Gudang Semen di sumatera" },
                { num: "3", label: "Tipe Semen Andalan" },
                { num: "100%", label: "Skor Ketepatan Waktu" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.5,
                    y: {
                      duration: 3 + i,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }
                  }}
                  className="bg-white p-8 rounded shadow-sm border-t-4 border-t-primary text-center md:text-left hover:shadow-lg transition-shadow"
                >
                  <span className="block text-3xl md:text-4xl font-black text-dark mb-2 text-primary">{stat.num}</span>
                  <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-industrial border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="mb-16 text-center"
          >
            <h2 className="text-xs font-black text-primary tracking-widest uppercase mb-4">Katalog Kami</h2>
            <h3 className="text-3xl md:text-5xl font-black leading-tight text-dark">Variasi Produk Semen Unggulan</h3>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto font-medium">Spesifikasi material semen terbaik untuk menyesuaikan kebutuhan konstruksi Anda, mulai dari renovasi kecil hingga mega proyek.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((prod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card-solid flex flex-col items-center group overflow-hidden"
              >
                <div className="w-full h-64 bg-white flex justify-center items-center p-6 border-b border-gray-100">
                  <img src={prod.img} alt={prod.name} className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 text-center flex flex-col flex-1 items-center justify-center w-full">
                  <h4 className="text-2xl font-black mb-3 text-primary">{prod.name}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm font-medium flex-1 mb-6">{prod.desc}</p>
                  <Link to={`/produk/${prod.id}`} className="font-bold text-primary group-hover:text-dark transition-colors flex items-center justify-center gap-2 border border-primary px-4 py-2 rounded">
                    Lihat Detail Produk <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-xs font-black text-primary tracking-widest uppercase mb-4">Pusat Bantuan</h2>
            <h3 className="text-3xl md:text-5xl font-black leading-tight text-dark">FAQ & Pertanyaan Rutin</h3>
          </motion.div>
          
          <div className="flex flex-col">
            {faqsData.map((faq, idx) => (
              <FAQItem 
                key={idx} 
                faq={faq} 
                isOpen={openFaqIndex === idx} 
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Split Section */}
      <section id="contact" className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row min-h-[600px]">

            {/* Contact Info */}
            <div className="lg:w-1/2 py-24 lg:pr-16 flex flex-col justify-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                <motion.h2 variants={fadeInUp} className="text-xs font-black text-primary tracking-widest uppercase mb-4">Kontak Penjualan</motion.h2>
                <motion.h3 variants={fadeInUp} className="text-4xl md:text-5xl font-black mb-8 leading-tight">Hubungi Kami Sekarang</motion.h3>
                <motion.p variants={fadeInUp} className="text-gray-600 mb-12 font-medium">
                  Pastikan ketersediaan stok Semen Padang, Dynamix, dan Merdeka bersama representatif sales PT Ris Investindo Sarana. Kami siap menyusun jadwal pengiriman yang paling efisien untuk Anda.
                </motion.p>

                <div className="space-y-8">
                  <motion.div variants={fadeInUp} className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-red-50 flex items-center justify-center text-primary rounded-full"><Mail className="w-6 h-6" /></div>
                    <div>
                      <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">Email</p>
                      <p className="font-bold text-lg">sales@risinvestindo.co.id</p>
                    </div>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-red-50 flex items-center justify-center text-primary rounded-full"><Phone className="w-6 h-6" /></div>
                    <div>
                      <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">WhatsApp / Telepon</p>
                      <a href="https://wa.me/6281372044275" target="_blank" rel="noreferrer" className="font-bold text-lg hover:text-primary transition-colors text-dark">0813-7204-4275</a>
                    </div>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-blue-50 flex items-center justify-center flex-shrink-0 text-primary rounded-full"><MapPin className="w-6 h-6" /></div>
                    <div>
                      <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">Kantor Pusat</p>
                      <p className="font-bold text-sm text-dark leading-relaxed">
                        Jl. By Pass Baru No.3, Tj. Saba Pitameh Nan XX, Kec. Lubuk Begalung, Kota Padang, Sumatera Barat 25224
                      </p>
                    </div>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-blue-50 flex items-center flex-shrink-0 justify-center text-primary rounded-full"><Building2 className="w-6 h-6" /></div>
                    <div>
                      <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">Gudang Penyimpanan Semen</p>
                      <p className="font-bold text-sm text-dark leading-relaxed">
                        Tersebar di seluruh daerah sumatera
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-1/2 py-24 lg:pl-16 relative">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gray-50 p-10 lg:p-12 border border-gray-200 rounded"
              >
                <div className="mb-8">
                  <h4 className="text-2xl font-black mb-2 text-dark">Permintaan Quotation</h4>
                  <p className="text-sm font-medium text-gray-600">Representatif kami akan segera membuatkan penawaran terbaik untuk Anda.</p>
                </div>
                <form className="space-y-6" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const nama = formData.get("nama");
                  const produk = formData.get("produk");
                  const detail = formData.get("detail");
                  
                  if(!nama || !detail) {
                    alert("Mohon lengkapi Nama dan Detail Pengiriman.");
                    return;
                  }
                  
                  const message = `Halo Sales PT Ris Investindo Sarana,\nSaya *${nama}*.\nSaya tertarik dengan produk *${produk}*.\n\nDetail Permintaan:\n${detail}\n\nMohon informasi quotation harganya. Terima kasih.`;
                  const encodedMessage = encodeURIComponent(message);
                  window.open(`https://wa.me/6281372044275?text=${encodedMessage}`, "_blank");
                }}>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-dark mb-2">Nama Perusahaan/Individu</label>
                    <input name="nama" type="text" className="w-full bg-white border border-gray-300 py-3 px-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors rounded" placeholder="Nama Anda" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-dark mb-2">Produk Diminati</label>
                    <select name="produk" className="w-full bg-white border border-gray-300 py-3 px-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors rounded">
                      <option value="Semen Padang">Semen Padang</option>
                      <option value="Semen Dynamix">Semen Dynamix</option>
                      <option value="Semen Merdeka">Semen Merdeka</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-dark mb-2">Pesan & Detail Pengiriman</label>
                    <textarea name="detail" className="w-full bg-white border border-gray-300 py-3 px-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none rounded" rows="4" placeholder="Kebutuhan sekian sak / ton..." required></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-primary text-white font-bold hover:bg-black transition-colors rounded uppercase tracking-widest mt-2 shadow-lg shadow-primary/30">
                    Kirim Pesan
                  </button>
                </form>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section id="location" className="py-24 bg-gray-50 relative border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-xs font-black text-primary tracking-widest uppercase mb-4">Temukan Kami</h2>
            <h3 className="text-3xl md:text-5xl font-black leading-tight text-dark">Kunjungi Kantor Pusat</h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full h-[500px] relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white group"
          >
            <iframe
              src="https://maps.google.com/maps?q=Jl.+By+Pass+Baru+No.3,+Tj.+Saba+Pitameh+Nan+XX,+Kec.+Lubuk+Begalung,+Kota+Padang,+Sumatera+Barat+25224&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Kantor Pusat PT Ris Investindo Sarana"
            ></iframe>
            
            {/* Interior shadow for depth */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_30px_rgba(0,0,0,0.1)]"></div>
            
            {/* Floating Glassmorphic Info Box */}
            <div className="absolute bottom-4 left-4 right-4 md:right-auto md:bottom-10 md:left-10 bg-white/95 backdrop-blur-xl p-6 md:p-8 rounded-xl shadow-xl border border-white/80 md:max-w-sm transform md:hover:-translate-y-2 transition-all duration-500">
               <div className="flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-lg text-dark">Gedung Pusat Operasional</h4>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-6 leading-relaxed">
                    Jl. By Pass Baru No.3, Tj. Saba Pitameh Nan XX, Kec. Lubuk Begalung, Kota Padang, Sumatera Barat 25224
                  </p>
                  <a href="https://maps.google.com/maps?q=Jl.+By+Pass+Baru+No.3,+Tj.+Saba+Pitameh+Nan+XX,+Kec.+Lubuk+Begalung,+Kota+Padang,+Sumatera+Barat+25224" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-bold rounded text-xs uppercase tracking-widest hover:bg-black transition-colors gap-2 w-full group/btn">
                    Dapatkan Penunjuk Arah
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white pt-20 pb-10 border-t-8 border-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex flex-col mb-6">
                <div className="bg-white p-4 rounded inline-block self-start">
                  <img src="/images/logo.png" alt="PT RIS Investindo Sarana Logo" className="h-12 object-contain" />
                </div>
              </div>
              <p className="text-gray-400 font-medium leading-relaxed max-w-sm mb-8 text-sm">
                Distributor terpercaya penggerak roda pembangunan. Memenuhi kebutuhan Semen Padang, Dynamix, dan Merdeka dengan standar tinggi.
              </p>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-widest mb-6">PT SIG Ecosystem</h4>
              <ul className="space-y-4 text-sm font-medium text-gray-400">
                <li><Link to="/produk/semen-padang" className="hover:text-primary transition-colors">Semen Padang</Link></li>
                <li><Link to="/produk/semen-dynamix" className="hover:text-primary transition-colors">Semen Dynamix</Link></li>
                <li><Link to="/produk/semen-merdeka" className="hover:text-primary transition-colors">Semen Merdeka</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-widest mb-6">Operasional Khusus</h4>
              <ul className="space-y-4 text-sm font-medium text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors">Jadwal Pengiriman Gudang</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Bantuan Retur / Klaim</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Konsultasi Harga Volume Besar</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500">
            <p>&copy; {new Date().getFullYear()} PT Ris Investindo Sarana. All rights reserved.</p>
            <p>Distributor Resmi Semen Indonesia Group.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
