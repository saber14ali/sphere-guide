"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calculator,
  MessageCircle,
  Droplets,
  Shield,
  Home as HomeIcon,
  Heart,
  ArrowLeft,
  Sparkles,
  Users,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function HomePage() {
  const { t, direction } = useLanguage();
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Droplets,
      title: t.home.features.items.wash.title,
      desc: t.home.features.items.wash.desc,
      color: "from-blue-500 to-cyan-500",
      shadow: "shadow-blue-500/20",
    },
    {
      icon: HomeIcon,
      title: t.home.features.items.shelter.title,
      desc: t.home.features.items.shelter.desc,
      color: "from-amber-500 to-orange-500",
      shadow: "shadow-amber-500/20",
    },
    {
      icon: Heart,
      title: t.home.features.items.health.title,
      desc: t.home.features.items.health.desc,
      color: "from-rose-500 to-pink-500",
      shadow: "shadow-rose-500/20",
    },
    {
      icon: Shield,
      title: t.home.features.items.protection.title,
      desc: t.home.features.items.protection.desc,
      color: "from-emerald-500 to-teal-500",
      shadow: "shadow-emerald-500/20",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-white via-soft-gray to-primary/5">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-32 left-1/4 w-4 h-4 bg-primary/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-32 right-1/3 w-3 h-3 bg-primary-light/30 rounded-full"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              {t.home.hero.badge}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground leading-tight mb-6"
          >
            {t.home.hero.titlePrefix}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary-dark">
              {t.home.hero.titleHighlight}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-6 leading-relaxed"
          >
            {t.home.hero.subtitle}
          </motion.p>

          {/* Description */}
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-base text-text-muted/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {t.home.hero.description}
          </motion.p>

          {/* Animated Globe Icon */}
          <motion.div
            custom={2.5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex justify-center mb-10"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-xl shadow-primary/30">
                  <Users className="w-10 h-10 text-white" />
                </div>
              </div>
              {/* Orbiting elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center shadow-md">
                  <Droplets className="w-3 h-3 text-white" />
                </div>
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center shadow-md">
                  <Heart className="w-3 h-3 text-white" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/calculator"
              className="group flex items-center gap-3 px-8 py-3.5 bg-gradient-to-l from-primary to-primary-dark text-white rounded-2xl font-bold text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Calculator className="w-5 h-5" />
              {t.home.hero.ctaCalculator}
              <ArrowIcon className={`w-4 h-4 transition-transform ${direction === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </Link>
            <Link
              href="/chatbot"
              className="group flex items-center gap-3 px-8 py-3.5 bg-white text-foreground rounded-2xl font-bold text-base border-2 border-gray-200 hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 text-primary" />
              {t.home.hero.ctaChatbot}
              <ArrowIcon className={`w-4 h-4 transition-transform ${direction === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-black text-foreground mb-4">
              {t.home.features.title}
            </h2>
            <p className="text-text-muted max-w-xl mx-auto">
              {t.home.features.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className={`group relative p-6 rounded-2xl bg-white border border-gray-100 hover:border-transparent hover:shadow-xl ${feature.shadow} transition-all duration-300`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-soft-gray">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-black text-foreground">
                {t.home.about.title}
              </h2>
            </div>
            <div className="space-y-4 text-text-muted leading-relaxed">
              <p>{t.home.about.p1}</p>
              <p>{t.home.about.p2}</p>
              <p>{t.home.about.p3}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
