"use client";

import { motion } from "framer-motion";
import { Heart, Globe, Mail, Linkedin } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-b from-soft-gray to-gray-100 border-t border-gray-200"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                                <Globe className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="text-lg font-bold text-foreground">
                                {t.common.appName}
                            </h3>
                        </div>
                        <p className="text-sm text-text-muted leading-relaxed">
                            {t.home.hero.subtitle}. {t.home.hero.description}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-foreground">{t.common.menu}</h4>
                        <div className="space-y-2">
                            <Link
                                href="/"
                                className="block text-sm text-text-muted hover:text-primary transition-colors"
                            >
                                {t.common.home}
                            </Link>
                            <Link
                                href="/calculator"
                                className="block text-sm text-text-muted hover:text-primary transition-colors"
                            >
                                {t.common.calculator}
                            </Link>
                            <Link
                                href="/chatbot"
                                className="block text-sm text-text-muted hover:text-primary transition-colors"
                            >
                                {t.common.chatbot}
                            </Link>
                        </div>
                    </div>

                    {/* Developer & Contact */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-foreground">Contact</h4>
                        <div className="space-y-3">
                            <p className="text-sm text-text-muted flex items-center gap-2">
                                <Heart className="w-4 h-4 text-primary" />
                                Developed by: <span className="font-bold text-foreground">Saber Ali</span>
                            </p>
                            <div className="flex items-center gap-3">
                                <a
                                    href="mailto:saber13536@gmail.com"
                                    className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 hover:shadow-sm transition-all"
                                    aria-label="Email"
                                >
                                    <Mail className="w-4 h-4" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/saber-ali-saber"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 hover:shadow-sm transition-all"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-10 pt-6 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-text-muted">
                            © {new Date().getFullYear()} {t.common.appName}. {t.home.footer.rights}.
                        </p>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/10">
                            <Heart className="w-3.5 h-3.5 text-primary" />
                            <span className="text-xs font-medium text-primary">
                                {t.home.footer.disclaimer}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.footer>
    );
}
