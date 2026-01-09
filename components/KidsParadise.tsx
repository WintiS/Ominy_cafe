'use client'

import { Baby, Trees, Sun, Sparkles } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function KidsParadise() {
    return (
        <section id="detsky-koutek" className="section-padding bg-white">
            <div className="container-custom">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-dark-espresso mb-4">
                            Dětský ráj
                        </h2>
                        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full mb-6"></div>
                        <p className="text-lg text-dark-espresso/70 max-w-2xl mx-auto">
                            Místo, kde si děti užijí spoustu zábavy a rodiče si odpočinou
                        </p>
                    </div>
                </AnimatedSection>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Indoor play area */}
                    <AnimatedSection delay={0.1}>
                        <div className="bg-gradient-to-br from-soft-sage/20 to-warm-beige/30 rounded-3xl p-8 shadow-lg h-full">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-accent-gold flex items-center justify-center">
                                    <Baby className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-dark-espresso">
                                    Vnitřní dětský koutek
                                </h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Sparkles className="w-5 h-5 text-accent-gold mt-1 flex-shrink-0" />
                                    <p className="text-dark-espresso/80">
                                        <strong>Hračky značky Elis Design</strong> – kvalitní a bezpečné hračky
                                        pro děti všech věkových kategorií
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Sparkles className="w-5 h-5 text-accent-gold mt-1 flex-shrink-0" />
                                    <p className="text-dark-espresso/80">
                                        Bezpečné prostředí pod dohledem, kde si děti mohou hrát a poznávat nové kamarády
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Sparkles className="w-5 h-5 text-accent-gold mt-1 flex-shrink-0" />
                                    <p className="text-dark-espresso/80">
                                        Dostatek prostoru pro aktivní hry i klidnější činnosti
                                    </p>
                                </div>
                            </div>

                            {/* Visual placeholder */}
                            <div className="mt-8 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-accent-gold/30 to-soft-sage/30 flex items-center justify-center">
                                <div className="text-center text-dark-espresso/60">
                                    <Baby className="w-16 h-16 mx-auto mb-2 opacity-50" />
                                    <p className="font-playfair">Vnitřní hrací koutek</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Outdoor garden */}
                    <AnimatedSection delay={0.2}>
                        <div className="bg-gradient-to-br from-warm-beige/30 to-soft-sage/20 rounded-3xl p-8 shadow-lg h-full">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-soft-sage flex items-center justify-center">
                                    <Trees className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-dark-espresso">
                                    Venkovní zahrada
                                </h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Sun className="w-5 h-5 text-soft-sage mt-1 flex-shrink-0" />
                                    <p className="text-dark-espresso/80">
                                        <strong>Pískoviště</strong> pro malé stavitele a kreativní hráče
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Sun className="w-5 h-5 text-soft-sage mt-1 flex-shrink-0" />
                                    <p className="text-dark-espresso/80">
                                        <strong>Trampolína</strong> pro aktivní zábavu a vyskakování energie
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Sun className="w-5 h-5 text-soft-sage mt-1 flex-shrink-0" />
                                    <p className="text-dark-espresso/80">
                                        <strong>Lehátka pro rodiče</strong> – odpočiňte si na slunci,
                                        zatímco máte děti na dohled
                                    </p>
                                </div>
                            </div>

                            {/* Visual placeholder */}
                            <div className="mt-8 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-soft-sage/30 to-warm-beige/30 flex items-center justify-center">
                                <div className="text-center text-dark-espresso/60">
                                    <Trees className="w-16 h-16 mx-auto mb-2 opacity-50" />
                                    <p className="font-playfair">Venkovní zahrada</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                {/* Bottom highlight */}
                <AnimatedSection delay={0.4}>
                    <div className="mt-12 bg-gradient-to-r from-accent-gold/10 to-soft-sage/10 rounded-3xl p-8 text-center border-2 border-accent-gold/20">
                        <p className="text-xl text-dark-espresso font-medium">
                            🎨 Úžasná kavárna se skvělým dětským koutkem – místo, kde si děti hrají a rodiče odpočívají! 🎨
                        </p>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
