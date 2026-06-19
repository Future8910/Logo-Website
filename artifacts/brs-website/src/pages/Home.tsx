import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  MapPin, Clock, Star, Phone, MessageCircle, Instagram, Facebook, 
  ChevronRight, ArrowRight, Activity, Dumbbell, Users, Target, Shield, CheckCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/923058562226";

// Animations
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3">
          <img src="/brs-logo.jpg" alt="BRS Logo" className="w-12 h-12 rounded-full border border-primary/50" />
          <span className="font-heading font-bold text-xl tracking-wider hidden md:block">BODY RESHAPING STUDIO</span>
        </a>
        
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-muted-foreground uppercase tracking-widest">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#transformations" className="hover:text-primary transition-colors">Results</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <Button asChild className="font-heading uppercase tracking-wider font-bold rounded-none" data-testid="btn-nav-start">
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            Start Now <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </Button>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background/80 to-background z-10" />
        <img src="/hero.png" alt="Dramatic gym background" className="w-full h-full object-cover object-center" />
      </motion.div>

      <div className="container relative z-20 px-4 md:px-6 mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8"
          >
            <MapPin className="w-4 h-4" /> Rawalpindi's Premier Training Facility
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold uppercase tracking-tight leading-[0.9] mb-6"
          >
            Transform Your <span className="text-primary block md:inline">Body.</span><br/>
            Transform Your <span className="text-primary block md:inline">Life.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Rawalpindi's trusted body transformation studio helping you reshape your physique with expert coaching and proven training programs.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button size="lg" asChild className="w-full sm:w-auto font-heading uppercase tracking-widest font-bold text-lg h-14 px-8 rounded-none border-b-4 border-black/50 hover:translate-y-[2px] hover:border-b-2 transition-all active:border-b-0 active:translate-y-[4px]">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                Start Transformation
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto font-heading uppercase tracking-widest font-bold text-lg h-14 px-8 rounded-none border-2 hover:bg-white hover:text-black transition-colors">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Us
              </a>
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-primary fill-primary" /> 4.6 Rating (215+ Reviews)
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> Range Rd, Afshan Colony, RWP
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> Open 24 Hours (Most Days)
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-12 border-y border-white/5 bg-black/50 backdrop-blur-sm relative z-20">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Google Reviews", value: "215+" },
            { label: "Rating", value: "4.6★" },
            { label: "Transformations", value: "100+" },
            { label: "Availability", value: "24/7" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm uppercase tracking-widest text-primary font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <div className="text-primary font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-12 h-[2px] bg-primary block"></span> Who We Are
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase leading-tight mb-6">
              Not Just A Gym.<br/>A <span className="text-primary">Transformation</span> Studio.
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg">
              <p>
                Body Reshaping Studio (BRS) was built for one purpose: undeniable results. We don't believe in casual workouts or empty promises. We believe in discipline, expert guidance, and doing the hard work required to change your physique.
              </p>
              <p>
                Located in the heart of Rawalpindi at Afshan Colony, we provide a high-voltage, motivating environment where excuses die and transformations happen. Whether your goal is to shred fat, build serious muscle, or completely overhaul your lifestyle, our coaches have the system to get you there.
              </p>
            </div>
            <ul className="mt-8 space-y-4">
              {["Result-driven training methodology", "Elite coaching and personal attention", "Intense, supportive community of serious lifters"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle className="w-5 h-5 text-primary" /> {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-10 font-heading uppercase tracking-widest font-bold rounded-none" variant="outline" size="lg">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                Book A Consultation <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10 border border-white/10 p-2 bg-card">
              <img src="/about-gym.png" alt="BRS Interior" className="w-full h-full object-cover grayscale-[0.2] contrast-[1.2]" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/20 blur-3xl rounded-full z-0"></div>
            <div className="absolute top-1/2 -right-12 w-64 h-64 border border-primary/20 rounded-full z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Weight Loss Programs", icon: <Activity className="w-8 h-8" />, desc: "High-intensity fat burning protocols designed to strip away body fat while preserving muscle mass." },
    { title: "Muscle Building", icon: <Dumbbell className="w-8 h-8" />, desc: "Hypertrophy-focused training to pack on size, density, and real strength." },
    { title: "Personal Coaching", icon: <Users className="w-8 h-8" />, desc: "1-on-1 attention ensuring perfect form, accountability, and custom programming." },
    { title: "Body Transformation", icon: <Target className="w-8 h-8" />, desc: "Our signature total-overhaul programs. 12 to 16 weeks of rigorous training and nutrition." },
    { title: "Strength & Conditioning", icon: <Shield className="w-8 h-8" />, desc: "Athletic performance training for power, speed, and functional dominance." },
    { title: "Nutrition Guidance", icon: <CheckCircle className="w-8 h-8" />, desc: "Because you can't out-train a bad diet. Custom macros and meal strategies." }
  ];

  return (
    <section id="services" className="py-24 bg-card border-y border-white/5 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase mb-4">Our <span className="text-primary">Arsenal</span></h2>
          <p className="text-muted-foreground text-lg">We don't do generic workouts. We deploy targeted training systems engineered for specific outcomes.</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div 
              key={i}
              variants={fadeIn}
              className="bg-background border border-white/5 p-8 group hover:border-primary/50 transition-colors duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                {service.icon}
              </div>
              <div className="text-primary mb-6">{service.icon}</div>
              <h3 className="text-xl font-heading font-bold uppercase tracking-wide mb-3 text-white group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Transformations() {
  return (
    <section id="transformations" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="text-primary font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-12 h-[2px] bg-primary block"></span> Proof Is In The Work
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase">Real Transformations.<br/>Real <span className="text-primary">Results.</span></h2>
          </div>
          <Button variant="outline" className="font-heading uppercase tracking-widest font-bold rounded-none border-2">
            View All Proof <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden border border-white/10 bg-card p-2">
              <img src="/transformation1.png" alt="Transformation Result" className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
            </div>
            <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur border border-white/10 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <h4 className="font-heading font-bold uppercase text-xl mb-1">12-Week Shred</h4>
              <p className="text-primary font-bold text-sm">Lost 15kg Fat • Gained 3kg Muscle</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative cursor-pointer md:mt-16"
          >
            <div className="aspect-[3/4] overflow-hidden border border-white/10 bg-card p-2">
              <img src="/transformation2.png" alt="Transformation Result" className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
            </div>
            <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur border border-white/10 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <h4 className="font-heading font-bold uppercase text-xl mb-1">Mass Protocol</h4>
              <p className="text-primary font-bold text-sm">Gained 8kg Lean Mass</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { text: "Best gym for body transformation in Rawalpindi. The trainers actually care about your progress and push you past your limits.", author: "Hassan Ali", rating: 5 },
    { text: "Great trainers and amazing results. The discipline here is exactly what I needed to finally get in shape after years of quitting.", author: "Usman K.", rating: 5 },
    { text: "Highly disciplined and motivating environment. It's not a social club, it's a place to work. Best decision I made this year.", author: "Faisal M.", rating: 5 },
    { text: "Lost 12kg in 3 months. The nutrition guidance combined with the intense workouts changed my life completely.", author: "Ahmed R.", rating: 5 },
  ];

  return (
    <section className="py-24 bg-card border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent z-0" />
      
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase mb-4">Word On The <span className="text-primary">Street</span></h2>
          <div className="flex items-center justify-center gap-2 text-xl font-bold">
            <Star className="w-6 h-6 text-primary fill-primary" /> 4.6/5 Average Rating
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background p-6 border border-white/5 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic mb-6 flex-grow">"{review.text}"</p>
              <div className="font-heading font-bold tracking-wider uppercase text-white">— {review.author}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Social() {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase mb-2">Live From Our <span className="text-primary">Studio</span></h2>
            <p className="text-muted-foreground">Follow us for daily transformation updates and motivation.</p>
          </div>
          <div className="flex gap-4">
            <Button size="icon" variant="outline" asChild className="rounded-none border-2 hover:text-primary hover:border-primary">
              <a href="https://www.instagram.com/bodyreshapingstudio/" target="_blank" rel="noreferrer">
                <Instagram className="w-5 h-5" />
              </a>
            </Button>
            <Button size="icon" variant="outline" asChild className="rounded-none border-2 hover:text-primary hover:border-primary">
              <a href="https://www.facebook.com/bodyreshapingstudio" target="_blank" rel="noreferrer">
                <Facebook className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <motion.a
              href="https://www.instagram.com/bodyreshapingstudio/"
              target="_blank"
              rel="noreferrer"
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-square relative group overflow-hidden bg-card border border-white/10 block"
            >
              <img src={`/social${i}.png`} alt={`Instagram post ${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-card border-t border-white/5 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase mb-6">Ready To <span className="text-primary">Commit?</span></h2>
            <p className="text-muted-foreground text-lg mb-10">Stop waiting for the perfect time. The time is now. Contact us to start your transformation journey.</p>
            
            <div className="space-y-8 mb-10">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Location</h4>
                  <p className="text-muted-foreground">Range Rd, Afshan Colony<br/>Rawalpindi, Punjab, Pakistan</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Hours</h4>
                  <p className="text-muted-foreground">Open 24 Hours (Most Days)<br/>Contact to confirm trainer availability</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Contact</h4>
                  <p className="text-muted-foreground text-xl font-bold text-white">0305 8562226</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="font-heading uppercase tracking-widest font-bold rounded-none">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Us
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-heading uppercase tracking-widest font-bold rounded-none border-2">
                <a href="tel:+923058562226">
                  <Phone className="w-5 h-5 mr-2" /> Call Now
                </a>
              </Button>
            </div>
          </div>
          
          <div className="bg-background border border-white/10 p-2 h-[400px] lg:h-auto min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3322.6841753715873!2d73.0118!3d33.6135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM2JzQ4LjYiTiA3M8KwMDAnNDIuNSJF!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(1) contrast(1.2)" }} 
              allowFullScreen={false} 
              loading="lazy"
              title="BRS Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="flex items-center gap-3">
            <img src="/brs-logo.jpg" alt="BRS Logo" className="w-10 h-10 rounded-full border border-primary/50" />
            <span className="font-heading font-bold text-xl tracking-wider">BODY RESHAPING STUDIO</span>
          </div>
          
          <div className="flex gap-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#transformations" className="hover:text-primary transition-colors">Results</a>
          </div>
          
          <div className="flex gap-4">
            <a href="https://www.instagram.com/bodyreshapingstudio/" className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noreferrer">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/bodyreshapingstudio" className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noreferrer">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="text-center text-muted-foreground/50 text-sm pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; 2024 Body Reshaping Studio. All rights reserved.</p>
          <p>Range Rd, Afshan Colony, Rawalpindi</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all duration-300"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      data-testid="btn-floating-whatsapp"
    >
      <MessageCircle className="w-8 h-8" />
    </motion.a>
  );
}

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Transformations />
      <Testimonials />
      <Social />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
