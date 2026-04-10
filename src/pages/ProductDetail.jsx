import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, CheckCircle2, Leaf, Shield, Package, 
  MapPin, Phone, Mail, ChevronRight, Droplets, Droplet, Sun, Thermometer,
  Zap, Hammer, Building, Home, LayoutPanelTop, Award
} from 'lucide-react';
import { productsData } from '../data/products';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// Helper component for attractive icons in Keunggulan
const FeatureIcon = ({ text }) => {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('rekat')) return <Zap className="w-5 h-5 text-yellow-500" />;
  if (lowerText.includes('mudah')) return <Hammer className="w-5 h-5 text-blue-500" />;
  if (lowerText.includes('kedap')) return <Droplets className="w-5 h-5 text-cyan-500" />;
  if (lowerText.includes('suhu') || lowerText.includes('rendah')) return <Thermometer className="w-5 h-5 text-orange-500" />;
  if (lowerText.includes('kuat') || lowerText.includes('halus')) return <Award className="w-5 h-5 text-purple-500" />;
  if (lowerText.includes('ramah') || lowerText.includes('lingkungan')) return <Leaf className="w-5 h-5 text-green-500" />;
  
  return <CheckCircle2 className="w-5 h-5 text-green-500" />;
};

// Helper component for Aplikasi icons
const AppIcon = ({ text }) => {
  const lowerText = text.toLowerCase();
  if (lowerText.includes('perumahan')) return <Home className="w-6 h-6" />;
  if (lowerText.includes('panel') || lowerText.includes('dinding')) return <LayoutPanelTop className="w-6 h-6" />;
  return <Building className="w-6 h-6" />;
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = productsData[id];

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>
        <Link to="/" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light font-sans text-dark selection:bg-accent selection:text-dark overflow-x-hidden">
      {/* Simple Navbar */}
      <nav className="w-full bg-white border-b border-gray-200 py-4 shadow-sm z-50 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src="/images/logo.png" alt="PT RIS Investindo Sarana Logo" className="h-12 md:h-14 object-contain" />
          </Link>
          <Link to="/" className="text-xs md:text-sm font-bold flex items-center gap-2 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" /> <span className="hidden md:inline">Kembali ke Beranda</span>
          </Link>
        </div>
      </nav>

      {/* Product Hero */}
      <section className="pt-16 pb-20 bg-industrial border-b border-gray-200 relative overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6 }}
              className="md:w-5/12 bg-white rounded-2xl shadow-2xl border border-gray-100 p-12 flex items-center justify-center aspect-square relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
              <img src={product.image} alt={product.name} className="max-h-full object-contain filter drop-shadow-xl group-hover:scale-105 transition-transform duration-500 relative z-10" />
            </motion.div>
            
            <motion.div 
              initial="hidden" animate="visible" variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
              className="md:w-7/12"
            >
              <motion.div variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black tracking-widest uppercase mb-6 shadow-sm border border-primary/20">
                {product.tagline}
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-7xl font-black mb-6 text-dark tracking-tight">
                {product.name}
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-gray-600 text-lg leading-relaxed font-medium mb-10 max-w-2xl bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-gray-200/50">
                {product.description}
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex gap-4">
                <a href="#spesifikasi" className="px-6 py-3 bg-white border border-gray-300 text-dark font-bold rounded hover:bg-gray-50 transition-colors shadow-sm">
                  Lihat Spesifikasi
                </a>
                <a href="https://wa.me/6281372044275" target="_blank" rel="noreferrer" className="px-6 py-3 bg-primary text-white font-bold rounded hover:bg-black transition-colors flex items-center gap-2">
                  Konsultasi Harga <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specifications & Cards */}
      <section id="spesifikasi" className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-xs font-black text-primary tracking-widest uppercase mb-4">Informasi Teknis</h2>
            <h3 className="text-3xl font-black text-dark">Data Spesifikasi Produk</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} className="card-solid p-8 flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <div className="w-16 h-16 bg-white border-2 border-green-100 shadow-sm rounded-full flex items-center justify-center mb-8 text-green-600 relative z-10">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-4 relative z-10">Ramah Lingkungan</h3>
              <p className="font-bold text-lg text-dark relative z-10">{product.specs.emisi}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: 0.1 }} className="card-solid p-8 flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <div className="w-16 h-16 bg-white border-2 border-blue-100 shadow-sm rounded-full flex items-center justify-center mb-8 text-blue-600 relative z-10">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-4 relative z-10">Nilai TKDN</h3>
              <p className="font-black text-4xl text-blue-900 mb-2 relative z-10">{product.specs.tkdn}</p>
              <p className="text-xs text-gray-500 font-bold tracking-wide relative z-10">Tingkat Komponen Dalam Negeri</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: 0.2 }} className="card-solid p-8 flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <div className="w-16 h-16 bg-white border-2 border-orange-100 shadow-sm rounded-full flex items-center justify-center mb-8 text-orange-600 relative z-10">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-4 relative z-10">Kemasan Tersedia</h3>
              <div className="flex flex-col gap-3 w-full mt-2 relative z-10">
                {product.specs.kemasan.map((k, i) => (
                  <div key={i} className="bg-white py-3 px-4 rounded border border-gray-200 font-bold text-dark shadow-sm flex items-center justify-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {k}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Aplikasi & Keunggulan */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 lg:gap-24">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-xs font-black text-primary tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary rounded"></span> Panduan Penggunaan
            </h2>
            <h3 className="text-3xl font-black mb-8 text-dark">Aplikasi Rekomendasi</h3>
            <div className="grid gap-4">
              {product.aplikasi.map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all group">
                  <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                    <AppIcon text={item} />
                  </div>
                  <span className="font-bold text-gray-800 text-lg">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-xs font-black text-primary tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary rounded"></span> Keunggulan Material
            </h2>
            <h3 className="text-3xl font-black mb-8 text-dark">Kenapa Memilih {product.name}?</h3>
            <div className="space-y-4">
              {product.keunggulan.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-white hover:border-blue-200 hover:shadow-sm transition-all">
                  <div className="bg-gray-50 p-2 rounded-lg border border-gray-100 mt-1">
                    <FeatureIcon text={item} />
                  </div>
                  <div className="flex-1 text-left">
                    <span className="font-bold text-dark text-lg block mb-1">{item.split(' ').slice(0, 3).join(' ')}</span>
                    <span className="font-medium text-gray-500 text-sm">{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Copy */}
      <footer className="bg-dark text-white pt-16 pb-10 border-t-8 border-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="bg-white p-4 rounded inline-block self-start md:self-center">
              <img src="/images/logo.png" alt="PT RIS Investindo Sarana Logo" className="h-10 object-contain" />
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-gray-400">
              <Link to="/produk/semen-padang" className="hover:text-primary transition-colors">Semen Padang</Link>
              <Link to="/produk/semen-dynamix" className="hover:text-primary transition-colors">Dynamix</Link>
              <Link to="/produk/semen-merdeka" className="hover:text-primary transition-colors">Merdeka</Link>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500 text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} PT Ris Investindo Sarana. All rights reserved.</p>
            <p>Distributor Resmi Semen Indonesia Group.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
