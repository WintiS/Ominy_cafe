'use client'

import { Coffee, Facebook, Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-dark-espresso text-warm-beige">
            <div className="container-custom section-padding">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Coffee className="w-8 h-8 text-accent-gold" />
                            <h3 className="text-2xl font-bold font-playfair">Ominy Café</h3>
                        </div>
                        <p className="text-warm-beige/70 mb-4">
                            Rodinná kavárna s domácí atmosférou v srdci Kuřimi.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-warm-beige/10 hover:bg-accent-gold flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-warm-beige/10 hover:bg-accent-gold flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Rychlé odkazy</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#o-nas" className="text-warm-beige/70 hover:text-accent-gold transition-colors">
                                    O nás
                                </a>
                            </li>
                            <li>
                                <a href="#menu" className="text-warm-beige/70 hover:text-accent-gold transition-colors">
                                    Naše nabídka
                                </a>
                            </li>
                            <li>
                                <a href="#detsky-koutek" className="text-warm-beige/70 hover:text-accent-gold transition-colors">
                                    Dětský koutek
                                </a>
                            </li>
                            <li>
                                <a href="#recenze" className="text-warm-beige/70 hover:text-accent-gold transition-colors">
                                    Recenze
                                </a>
                            </li>
                            <li>
                                <a href="#kontakt" className="text-warm-beige/70 hover:text-accent-gold transition-colors">
                                    Kontakt
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Otevírací doba</h4>
                        <ul className="space-y-2 text-warm-beige/70">
                            <li className="flex justify-between">
                                <span>Pondělí–Pátek</span>
                                <span className="font-medium">8:00–18:00</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sobota–Neděle</span>
                                <span className="font-medium">9:00–17:00</span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Kontakt</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-warm-beige/70">
                                <MapPin className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                                <span>Kuřim, Česká republika</span>
                            </li>
                            <li className="flex items-start gap-2 text-warm-beige/70">
                                <Phone className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                                <span>+420 XXX XXX XXX</span>
                            </li>
                            <li className="flex items-start gap-2 text-warm-beige/70">
                                <Mail className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                                <span>info@ominycafe.cz</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-warm-beige/20 text-center">
                    <p className="text-warm-beige/60 flex items-center justify-center gap-2 flex-wrap">
                        <span>© 2026 Ominy Café. Vytvořeno s</span>
                        <Heart className="w-4 h-4 text-accent-gold fill-accent-gold" />
                        <span>v Kuřimi</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
