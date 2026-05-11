/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Map, 
  ShieldCheck, 
  Zap, 
  MessageCircle, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  LayoutDashboard,
  Timer,
  Info,
  ChevronDown,
  ArrowRight,
  Crosshair,
  Wifi,
  Database,
  Users,
  Activity
} from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

const WA_LINK = "https://wa.me/6289527560809";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [scrolled, setScrolled] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Apakah joki ini aman?",
      answer: "Sangat aman. Kami menggunakan metode manual dan profesional tanpa menggunakan aplikasi pihak ketiga yang dilarang. Keamanan akun pelanggan adalah prioritas utama kami."
    },
    {
      question: "Berapa lama pengerjaan joki NTE?",
      answer: "Waktu pengerjaan bervariasi tergantung pada beban kerja dan antrean, namun rata-rata selesai dalam 1-3 hari tergantung paket yang dipilih."
    },
    {
      question: "Bagaimana cara melakukan pemesanan?",
      answer: "Klik tombol 'WhatsApp' untuk langsung terhubung dengan admin. Kamu akan dipandu untuk proses pembayaran dan penyerahan data akun dengan aman."
    },
    {
      question: "Bisa request joki yang tidak ada di list?",
      answer: "Tentu bisa! Silahkan konsultasi langsung dengan admin untuk joki kustom yang tidak tertera di daftar harga."
    },
    {
      question: "Kapan admin mulai memproses akun saya?",
      answer: "Admin akan mulai memproses akun Anda segera setelah pembayaran dikonfirmasi dan data akun divalidasi. Biasanya dalam kurang dari 12 jam."
    },
    {
      question: "Apa saja metode pembayaran yang diterima?",
      answer: "Kami menerima berbagai metode pembayaran digital seperti DANA, OVO, GoPay, ShopeePay, serta transfer bank (BCA/Mandiri/BNI/BRI)."
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden bg-[#050505] text-white selection:bg-primary/30 scroll-smooth">
      {/* Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 grid-pattern opacity-[0.15]" />
        <div className="absolute inset-0 noise opacity-[0.03] pointer-events-none" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      {/* Sticky Mobile Order Button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: scrolled ? 1 : 0, scale: scrolled ? 1 : 0.8 }}
        className="fixed bottom-8 right-8 z-[100] md:hidden"
      >
        <a 
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_0_30px_rgba(37,211,102,0.4)]"
        >
          <MessageCircle size={30} className="text-white fill-white" />
        </a>
      </motion.div>

      {/* Floating Tactical Nav */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-out ${scrolled ? 'w-[90%] md:w-[500px]' : 'w-[95%] md:w-[900px]'}`}>
        <div className="glass px-6 sm:px-8 py-3 sm:py-4 rounded-2xl sm:rounded-3xl flex items-center justify-between border-white/[0.05] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Gamepad2 size={18} className="text-white" />
            </div>
            <span className="font-display font-black tracking-tighter text-base sm:text-xl hidden xs:block">
              JOKI NTE <span className="text-primary italic">BY WANTHEJAINERO</span>
            </span>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-8 text-[10px] sm:text-sm font-bold uppercase tracking-widest">
            <div className="hidden md:flex items-center gap-8 text-white/40">
              <a href="#home" className="hover:text-white transition-colors relative group">
                Beranda
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all" />
              </a>
              <a href="#services" className="hover:text-white transition-colors relative group">
                Layanan
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all" />
              </a>
              <a href="#contact" className="hover:text-white transition-colors relative group">
                Kontak
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all" />
              </a>
            </div>
            <a 
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="bg-white text-black px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary hover:text-white transition-all shadow-xl active:scale-95"
            >
              Order Sekarang
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-32 sm:pt-40 pb-16 sm:pb-24 px-6 lg:px-24 z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-8 sm:space-y-12"
          >
            <div className="space-y-6 sm:space-y-8">
              <motion.div variants={itemVariants} className="hud-tag flex items-center gap-3 w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Layanan Joki NTE Terpercaya
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-5xl sm:text-7xl md:text-[7rem] lg:text-[8rem] font-display font-black leading-[0.85] sm:leading-[0.8] tracking-tighter text-gradient">
                JOKI NTE <br />
                <span className="text-primary text-glow-primary italic">by WanTheJainero</span>
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-lg sm:text-xl md:text-2xl text-white/40 font-medium max-w-2xl leading-relaxed">
                Progres akun NTE Anda jadi lebih cepat dan mudah. <span className="text-white">Aman, terpercaya, dan profesional.</span>
              </motion.p>
            </div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center">
              <motion.a 
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                animate={{ 
                  scale: [1, 1.01, 1],
                  boxShadow: [
                    "0 0 15px rgba(255,0,60,0.3), inset 0 0 5px rgba(255,0,60,0.1)",
                    "0 0 35px rgba(255,0,60,0.6), inset 0 0 10px rgba(255,0,60,0.2)",
                    "0 0 15px rgba(255,0,60,0.3), inset 0 0 5px rgba(255,0,60,0.1)"
                  ]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 50px rgba(255,0,60,0.8), inset 0 0 15px rgba(255,0,60,0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="group w-full sm:w-auto px-8 sm:px-12 py-5 sm:py-6 rounded-2xl font-black text-lg sm:text-xl bg-primary text-white flex items-center justify-center gap-6 transition-all neon-button"
              >
                ORDER SEKARANG <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 glass rounded-[60px] p-6 border-white/10 group overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)]">
               {/* Aesthetic Background Layer */}
               <div className="absolute inset-0 opacity-20 blur-3xl scale-150 rotate-12">
                 <img 
                    src="https://storage.ghost.io/c/b9/32/b9320fa4-9d41-450c-82d4-f517eadd2af7/content/images/2026/05/image-36-1.png" 
                    className="w-full h-full object-cover"
                    alt=""
                  />
               </div>

               {/* Main Character Layer */}
               <motion.div 
                 animate={{ 
                    y: [0, -10, 0],
                    scale: [1, 1.02, 1]
                 }}
                 transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                 className="relative z-10 mask-image p-4"
               >
                 <img 
                    src="https://storage.ghost.io/c/b9/32/b9320fa4-9d41-450c-82d4-f517eadd2af7/content/images/2026/05/image-36-1.png" 
                    alt="Lacrimosa NTE Character"
                    className="w-full h-auto object-contain drop-shadow-[0_0_100px_rgba(255,0,60,0.3)] filter brightness-110"
                  />
               </motion.div>

               {/* Tactical Widgets */}
               <div className="absolute top-12 left-12 z-20 space-y-4">
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="w-12 h-0.5 bg-primary" />
                  <div className="text-[10px] font-black tracking-[0.5em] text-primary">AKTIF</div>
               </div>
            </div>

            {/* Tactical Grid Overlay */}
            <div className="absolute inset-x-0 inset-y-0 z-20 pointer-events-none grid grid-cols-4 grid-rows-4 opacity-[0.05]">
               {[...Array(16)].map((_, i) => (
                 <div key={i} className="border-[0.5px] border-white/10" />
               ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Gulir untuk Eksplorasi</span>
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* Bento Services Section */}
      <section id="services" className="relative py-20 sm:py-32 px-6 lg:px-20 z-10">
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div className="space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-lg border border-primary/20 uppercase tracking-widest">
                Daftar Layanan
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none">
                Pilihan <span className="text-primary italic">Joki</span>
              </h2>
            </div>
            <p className="text-white/40 max-w-sm text-sm md:text-right font-medium leading-relaxed">
              Pilihan joki terbaik untuk progres akun Anda. Semua dikerjakan oleh pro player berpengalaman dengan keamanan terjamin.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-8">
            
            {/* Explore Map - Large Bento */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="md:col-span-4 lg:col-span-4 glass-card p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[4rem] relative overflow-hidden flex flex-col justify-between min-h-[450px] sm:min-h-[500px]"
            >
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none grayscale brightness-200">
                 <Map size={500} className="text-primary -mr-32 -mt-10 rotate-12" />
              </div>

              <div className="space-y-8 sm:space-y-12 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-primary/20 text-primary ring-1 ring-primary/40 shadow-inner">
                    <Map size={32} className="sm:w-10 sm:h-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-4xl font-display font-black tracking-tightest uppercase">JOKI NTE EXPLORE MAP</h3>
                    <p className="text-white/30 font-bold uppercase tracking-widest text-[9px] sm:text-xs">Eksplorasi Menyeluruh Distrik</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    { name: "New Herland District", price: "Rp 85k", icon: <TrendingUp size={16} /> },
                    { name: "Miguel District", price: "Rp 85k", icon: <TrendingUp size={16} /> },
                    { name: "Ilussion Towns", price: "Rp 75k", icon: <TrendingUp size={16} /> },
                    { name: "Bridge Crossings", price: "Rp 50k", icon: <TrendingUp size={16} /> },
                    { name: "Unheard Shoes", price: "Rp 60k", icon: <TrendingUp size={16} /> },
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="flex justify-between items-center p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/5 hover:border-primary/40 transition-all group/item hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-primary/40">{item.icon}</span>
                        <span className="text-white/60 group-hover/item:text-white font-bold transition-colors text-sm sm:text-base">{item.name}</span>
                      </div>
                      <span className="font-mono text-primary font-black text-base sm:text-lg">{item.price}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-8 sm:mt-12">
                <div className="flex items-center gap-4 text-primary font-black text-[9px] sm:text-[10px] uppercase tracking-[0.4em] bg-primary/5 w-fit px-5 sm:px-6 py-2 rounded-full border border-primary/10">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  RATING KEANDALAN 100%
                </div>
                <p className="text-[10px] sm:text-xs font-bold text-white/40 italic">
                  *“Jika ingin joki yang tidak tertera di list, silahkan hubungi admin.”
                </p>
              </div>
            </motion.div>

            {/* Anomaly Commission - Square Bento */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="md:col-span-2 lg:col-span-2 glass-card p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[4rem] relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-accent/10 to-transparent opacity-50" />
              
              <div className="space-y-8 sm:space-y-10 relative z-10">
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-accent/20 text-accent w-fit ring-1 ring-accent/40">
                  <Zap size={32} className="sm:w-10 sm:h-10 fill-current" />
                </div>
                <div className="space-y-4 sm:space-y-5">
                  <h3 className="text-3xl sm:text-4xl font-display font-black tracking-tightest uppercase">CLEAR ANOMALY COMMISSION</h3>
                  <p className="text-white/30 font-bold uppercase tracking-widest text-[9px] sm:text-[10px] leading-widest italic">Penyelesaian Misi Komisi</p>
                </div>
              </div>

              <div className="relative z-10 pt-12 sm:pt-16">
                 <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">Biaya Komisi</div>
                 <div className="flex items-baseline gap-3">
                   <span className="text-5xl sm:text-6xl font-display font-black text-accent tracking-tighter">90k</span>
                   <span className="text-[10px] sm:text-xs text-white/20 uppercase font-black tracking-widest italic">/ sesi</span>
                 </div>
                 <a 
                   href={WA_LINK}
                   target="_blank"
                   rel="noreferrer"
                   className="w-full mt-8 sm:mt-10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-accent text-white font-black uppercase tracking-[0.2em] text-xs sm:text-sm hover:scale-[1.03] transition-all text-center block shadow-[0_20px_40px_rgba(168,85,247,0.3)] active:scale-95"
                 >
                    INISIASI RAID
                 </a>
              </div>
            </motion.div>

            {/* Account Care - Square Bento */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="md:col-span-2 lg:col-span-3 glass-card p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[4rem] relative overflow-hidden flex flex-col justify-between min-h-[380px] sm:min-h-[400px]"
            >
               <div className="absolute top-0 right-0 p-8 opacity-10">
                 <LayoutDashboard size={120} />
               </div>

               <div className="space-y-8 sm:space-y-10 relative z-10">
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/5 text-white w-fit ring-1 ring-white/10 shadow-xl">
                  <LayoutDashboard size={32} className="sm:w-10 sm:h-10" />
                </div>
                <div>
                   <h3 className="text-3xl sm:text-4xl font-display font-black tracking-tightest uppercase">JASA RAWAT AKUN</h3>
                   <p className="text-white/30 font-bold uppercase tracking-widest text-[9px] sm:text-[10px] mt-2">Pemeliharaan Akun Rutin</p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6 pt-10 sm:pt-12 relative z-10">
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-white/[0.02] border border-white/5 flex items-center justify-between group/p hover:bg-white/[0.05] hover:border-white/20 transition-all cursor-pointer"
                >
                    <div className="flex flex-col">
                      <span className="font-black text-white/40 group-hover/p:text-white transition-colors text-[10px] sm:text-xs tracking-widest uppercase">1 Minggu</span>
                      <span className="text-white/20 text-[9px] sm:text-[10px] font-bold">Rawat Akun Standar</span>
                    </div>
                    <span className="font-mono text-primary font-black text-xl sm:text-2xl">Rp 35k</span>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-primary to-primary/80 text-white flex items-center justify-between shadow-[0_30px_60px_rgba(255,0,60,0.3)] active:scale-[0.98] transition-all cursor-pointer border border-white/20"
                >
                    <div>
                      <span className="font-black text-xl sm:text-2xl uppercase tracking-tighter">3 Minggu</span>
                      <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mt-1">Gila-gilan Efisiensi</div>
                    </div>
                    <span className="font-mono font-black text-3xl sm:text-4xl italic">Rp 165k</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Support - Rectangle Bento */}
            <motion.a 
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -5 }}
              className="md:col-span-2 lg:col-span-3 glass-card p-8 sm:p-10 rounded-[2.5rem] sm:rounded-[3rem] bg-[#25D366] relative overflow-hidden group cursor-pointer border-none block"
            >
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/30 rounded-full blur-[100px]" />
              
              <div className="h-full flex flex-col justify-between text-white">
                <div className="space-y-6">
                  <div className="p-3 sm:p-4 rounded-2xl bg-white/20 w-fit">
                    <MessageCircle size={32} className="fill-white" />
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tighter leading-[0.9]">Ingin joki yang<br/>tidak tertera di list?</h3>
                  <p className="text-white/80 font-bold text-sm">Silahkan konsultasi dengan admin</p>
                </div>
                
                <div className="flex items-center justify-between w-full mt-8 sm:mt-10">
                  <div className="flex items-center gap-2 font-black text-[9px] sm:text-[10px] uppercase tracking-widest bg-white/20 px-3 sm:px-4 py-2 rounded-full border border-white/10">
                    Konsultasi Sekarang <ChevronRight size={16} />
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <MessageCircle size={20} className="sm:w-6 sm:h-6 text-[#25D366]" />
                  </div>
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
            {[
              {
                title: "PROSES AMAN",
                desc: "Setiap joki dikerjakan dengan sangat hati-hati dan menjaga privasi akun Anda tetap aman.",
                icon: <ShieldCheck size={32} />
              },
              {
                title: "PLAYER PRO",
                desc: "Tim kami terdiri dari pemain berpengalaman yang menguasai setiap sudut map dan misi.",
                icon: <Users size={32} />
              },
              {
                title: "PENGERJAAN CEPAT",
                desc: "Penjadwalan yang efisien memastikan joki Anda dimulai sesegera mungkin setelah order.",
                icon: <Activity size={32} />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-8 sm:p-10 rounded-[2.5rem] sm:rounded-[3rem] glass border-white/[0.03] space-y-6 group hover:border-primary/20 transition-all"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/[0.03] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                  {item.icon}
                </div>
                <h4 className="text-xl sm:text-2xl font-display font-black tracking-tight">{item.title}</h4>
                <p className="text-white/40 leading-relaxed font-bold text-xs sm:text-sm tracking-wide">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 sm:py-24 px-6 lg:px-20 z-10 bg-white/[0.01] border-y border-white/5">
         <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
            {[
              { label: "Pesanan Selesai", value: "14,200+" },
              { label: "Anggota Elite", value: "850" },
              { label: "Rata-rata Mulai", value: "9m 12d" },
              { label: "Tingkat Keberhasilan", value: "99.9%" },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2 sm:space-y-3">
                <div className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tighter text-glow-primary">{stat.value}</div>
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.4em] text-primary/60">{stat.label}</div>
              </div>
            ))}
         </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-20 sm:py-32 px-6 lg:px-20 z-10 border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-12 sm:space-y-16">
          <div className="text-center space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-lg border border-primary/20 uppercase tracking-widest">
                Pertanyaan Umum
             </div>
             <h2 className="text-4xl sm:text-6xl font-display font-black uppercase tracking-tighter">FAQ</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i}
                className="rounded-3xl border border-white/10 overflow-hidden glass"
              >
                <button 
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg sm:text-xl font-bold">{faq.question}</span>
                  <ChevronDown className={`transition-transform duration-300 ${expandedFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {expandedFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/10"
                    >
                      <div className="p-6 sm:p-8 text-white/50 leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Action Section */}
      <section id="contact" className="relative py-24 sm:py-40 px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-10 sm:p-16 md:p-32 rounded-[3rem] sm:rounded-[5rem] relative overflow-hidden border-primary/20 shadow-[-20px_-20px_50px_rgba(255,255,255,0.02)]"
          >
             {/* Tactical Background element */}
             <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none select-none">
                < Crosshair className="absolute -top-20 -right-20 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] text-white" />
             </div>
             
             <div className="relative z-10 text-center space-y-8 sm:space-y-12">
                <div className="space-y-4 sm:space-y-6">
                   <div className="inline-block p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-primary/10 text-primary animate-bounce">
                     <Gamepad2 size={32} className="sm:w-10 sm:h-10" />
                   </div>
                  <h2 className="text-4xl sm:text-6xl md:text-[8rem] lg:text-[10rem] font-display font-bold tracking-tighter leading-none uppercase">Siap <span className="text-primary italic">Order?</span></h2>
                  <p className="text-base sm:text-lg md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed text-white/40">
                    Jangan tunda lagi, amankan slot joki Anda sekarang juga bersama spesialis terbaik kami.
                  </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-8">
                  <a 
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full md:w-auto px-10 sm:px-16 py-6 sm:py-8 rounded-[1.5rem] sm:rounded-[2rem] bg-white text-black font-bold text-xl hover:scale-105 transition-transform shadow-[0_20px_50px_rgba(255,255,255,0.1)] flex items-center justify-center gap-4 group"
                  >
                    Hubungi Kami <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform sm:w-7 sm:h-7" />
                  </a>
                  <a 
                    href="#faq"
                    className="w-full md:w-auto px-10 sm:px-16 py-6 sm:py-8 rounded-[1.5rem] sm:rounded-[2rem] glass font-bold text-xl hover:bg-white/5 transition-all text-center"
                  >
                    Lihat FAQ
                  </a>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 sm:py-28 px-6 z-10 border-t border-white/5 bg-[#030303]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 md:gap-8">
          <div className="md:col-span-6 space-y-6 sm:space-y-8">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <Gamepad2 size={24} className="text-white" />
                </div>
                <span className="text-2xl sm:text-3xl font-display font-black tracking-tighter uppercase whitespace-nowrap">JOKI NTE <span className="text-primary italic">BY WTJ</span></span>
             </div>
             <p className="text-white/40 font-medium max-w-sm leading-relaxed text-sm sm:text-base">
                Penyedia jasa joki NTE terpercaya sejak 2024. Fokus pada kepuasan dan keamanan akun pelanggan di setiap layanan kami.
             </p>
          </div>

          <div className="md:col-span-3 space-y-6 sm:space-y-8">
            <h4 className="font-bold uppercase tracking-widest text-xs text-primary/80">Daftar Map</h4>
            <div className="flex flex-col gap-4 sm:gap-6 text-white/50 text-sm font-semibold">
              <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">Herland Pusat <ExternalLink size={14} /></span>
              <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">Miguel Heights <ExternalLink size={14} /></span>
              <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">Sistem Subway <ExternalLink size={14} /></span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6 sm:space-y-8">
            <h4 className="font-bold uppercase tracking-widest text-xs text-primary/80">Keamanan</h4>
            <div className="flex flex-col gap-4 sm:gap-6 text-white/50 text-sm font-semibold">
              <span className="hover:text-white transition-colors cursor-pointer">Tanpa Jejak</span>
              <span className="hover:text-white transition-colors cursor-pointer">Sistem Aman</span>
              <span className="hover:text-white transition-colors cursor-pointer">Kerahasiaan Akun</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 sm:mt-28 pt-10 sm:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-10">
          <span className="text-white/20 text-[9px] sm:text-[10px] uppercase font-black tracking-[0.4em] sm:tracking-[0.6em] text-center md:text-left">© 2024 // WANTHEJAINERO NTE</span>
          <div className="flex gap-8 sm:gap-12 text-[9px] sm:text-[10px] uppercase font-black tracking-[0.2em] text-white/20">
             <span className="hover:text-primary cursor-pointer transition-colors">Privasi</span>
             <span className="hover:text-primary cursor-pointer transition-colors">Keamanan</span>
             <span className="hover:text-primary cursor-pointer transition-colors">Cookies</span>
          </div>
        </div>
      </footer>

      {/* Decorative HUD Details */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100] opacity-[0.05] hidden sm:block">
         <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white" />
         <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white" />
         <div className="absolute top-6 left-6 font-mono text-[8px] tracking-[0.4em] uppercase">Status: Online</div>
         <div className="absolute bottom-6 left-6 font-mono text-[8px] tracking-[0.4em] uppercase">Koneksi: Aman</div>
         <div className="absolute bottom-6 right-6 font-mono text-[8px] tracking-[0.4em] uppercase text-primary">WantheJainero NTE</div>
      </div>
      
      {/* Scroll to Top / Floating elements */}
      <div className="scanline-ef" />
      
      {/* Decorative Scanline Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[99] bg-gradient-to-b from-transparent via-white/[0.01] to-transparent bg-[length:100%_4px] opacity-10" />
    </div>
  );
}
