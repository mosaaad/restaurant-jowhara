import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Clock, Phone, ArrowLeft, Star, GlassWater } from "lucide-react";

import exteriorImg from "./assets/exterior.png";
import platedDishImg from "./assets/plated-dish.png";
import diningRoomImg from "./assets/dining-room.png";
import chefHandsImg from "./assets/chef-hands.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="bg-background min-h-screen text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
          <img 
            src={exteriorImg} 
            alt="مطعم الجوهرة من الخارج" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="z-20 text-center px-6 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-primary tracking-tight drop-shadow-2xl">
              الجوهرة
            </h1>
            <p className="mt-8 text-xl md:text-3xl font-light tracking-widest text-foreground/90 uppercase">
              حيث يُصبح العشاء ذكرى
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 flex flex-col items-center gap-4"
          >
            <span className="text-sm font-light tracking-widest text-primary/80">اكتشف التجربة</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-primary/80 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* 2. CONCEPT / STORY SECTION */}
      <section className="py-32 px-6 md:px-12 max-w-5xl mx-auto text-center relative z-10">
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <Star className="w-8 h-8 text-primary mx-auto mb-8 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-medium leading-relaxed md:leading-relaxed text-foreground/90">
            ليس مجرد مكان لتناول الطعام، بل هو <span className="text-primary font-bold">مسرح للحواس</span>. في قلب الرياض، نقدم لك تجربة استثنائية صُممت لأولئك الذين يقدرون التفاصيل ويطلبون الكمال في كل لحظة.
          </h2>
        </motion.div>
      </section>

      {/* 3. THE ATMOSPHERE */}
      <section className="py-24 relative z-10 bg-card/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h3 className="text-sm font-bold tracking-[0.3em] text-primary mb-4 uppercase">الأجواء</h3>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">همس الفخامة</h2>
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed font-light mb-8">
              ستائر مخملية تعزل صخب المدينة، إضاءة خافتة تعانق الزخارف الذهبية، وأجواء صُممت لتكون الخفية المثالية لاجتماعاتك الهامة واحتفالاتك التي لا تُنسى.
            </p>
            <button className="group flex items-center gap-3 text-primary hover:text-foreground transition-colors duration-300">
              <span className="text-lg tracking-widest border-b border-primary/30 pb-1 group-hover:border-foreground/30 transition-colors">احجز طاولتك الخاصة</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform duration-300" />
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 aspect-[4/5] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary/10 z-10 mix-blend-overlay" />
            <img 
              src={diningRoomImg} 
              alt="أجواء غرفة الطعام" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 4. CULINARY ART */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/5] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-black/20 z-10" />
            <img 
              src={chefHandsImg} 
              alt="فن الطهي" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-bold tracking-[0.3em] text-primary mb-4 uppercase">الحرفة</h3>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">إتقان يروي قصة</h2>
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed font-light">
              كل طبق يخرج من مطبخنا هو لوحة فنية استغرقت أياماً من التحضير. ندمج التراث العربي العريق مع تقنيات الطهي العالمية الحديثة، لنقدم لك نكهات تتحدث بلغة الإبداع الخالص.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. MENU HIGHLIGHTS */}
      <section className="py-32 relative z-10 bg-card/50 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <GlassWater className="w-8 h-8 text-primary mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl md:text-6xl font-bold">رحلة الذواقة</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 flex flex-col gap-12"
            >
              {[
                {
                  title: "طاولة الجمبري الملكي",
                  desc: "روبيان خليجي طازج بصوص الزعفران والليمون المحمر",
                  price: "٣٨٠ ريال"
                },
                {
                  title: "ضلع الواغيو الأسترالي",
                  desc: "مطهو ببطء لـ٤٨ ساعة بتوابل عربية فاخرة",
                  price: "٦٥٠ ريال"
                },
                {
                  title: "صدر الحمامة المحشية",
                  desc: "بالتمر والمكسرات والورد البلدي المقطف يدوياً",
                  price: "٢٩٠ ريال"
                },
                {
                  title: "ترين كريمة بالهيل والمسك",
                  desc: "ختام ملكي لعشاء لا يُنسى مع رقائق الذهب الخالص",
                  price: "١٨٠ ريال"
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  variants={fadeInUp}
                  className="group"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-3 gap-4">
                    <h4 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h4>
                    <span className="text-xl font-light text-primary/80 whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <div className="w-full h-[1px] bg-border mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                  </div>
                  <p className="text-lg text-foreground/60 font-light">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-5 aspect-[3/4] relative hidden lg:block sticky top-32"
            >
              <img 
                src={platedDishImg} 
                alt="طبق حصري" 
                className="w-full h-full object-cover rounded-none shadow-2xl"
              />
              <div className="absolute inset-0 border border-primary/20 m-4 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. DETAILS & RESERVATION */}
      <section className="py-32 relative z-10">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-16 text-primary">شرفنا بزيارتك</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
              <div className="flex flex-col items-center gap-4">
                <MapPin className="w-8 h-8 text-primary" />
                <h4 className="text-xl font-bold">الموقع</h4>
                <p className="text-foreground/70 font-light text-lg">حي السفارات، الرياض<br/>المملكة العربية السعودية</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <Clock className="w-8 h-8 text-primary" />
                <h4 className="text-xl font-bold">ساعات العمل</h4>
                <p className="text-foreground/70 font-light text-lg">يومياً<br/>من ٦ مساءً حتى منتصف الليل</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <Phone className="w-8 h-8 text-primary" />
                <h4 className="text-xl font-bold">الحجوزات</h4>
                <p className="text-foreground/70 font-light text-lg dir-ltr">+966 11 000 0000</p>
              </div>
            </div>

            <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-5 text-xl font-bold tracking-wider transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(234,179,8,0.2)]">
              تأكيد الحجز
            </button>
            <p className="mt-6 text-sm text-foreground/40 font-light">
              يُشترط الحجز المسبق. نرجو الالتزام بالزي الرسمي الأنيق.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="py-12 border-t border-border/40 relative z-10 bg-background">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold text-primary tracking-widest">الجوهرة</div>
          <p className="text-foreground/40 text-sm font-light">
            © {new Date().getFullYear()} مطعم الجوهرة. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

    </div>
  );
}