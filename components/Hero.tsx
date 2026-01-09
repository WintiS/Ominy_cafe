'use client'

import { Coffee, Heart, Users, MapPin, Clock, Phone, Mail, Facebook, Instagram } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-warm-beige via-light-cream to-soft-sage">
            {/* Decorative background elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-64 h-64 bg-dark-espresso rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-soft-sage rounded-full blur-3xl"></div>
            </div>

            <div className="container-custom section-padding relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left content */}
                    <div className="text-center lg:text-left">
                        <AnimatedSection>
                            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-md">
                                <MapPin className="w-4 h-4 text-dark-espresso" />
                                <span className="text-sm font-medium text-dark-espresso">Kuřim</span>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.1}>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-dark-espresso mb-6 leading-tight">
                                Ominy Café
                            </h1>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <p className="text-xl sm:text-2xl text-dark-espresso/80 mb-4 font-light">
                                Rodinná kavárna s domácí atmosférou
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <p className="text-lg text-dark-espresso/70 mb-8 max-w-xl mx-auto lg:mx-0">
                                Místo, kde si rodiče mohou odpočinout u výběrové kávy a domácích dobrot,
                                zatímco děti si hrají v našem úžasném dětském koutku.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <a href="#kontakt" className="btn-primary inline-block">
                                Kde nás najdete
                            </a>
                        </AnimatedSection>

                        {/* Quick info badges */}
                        <AnimatedSection delay={0.5}>
                            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mt-12">
                                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
                                    <Coffee className="w-5 h-5 text-dark-espresso" />
                                    <span className="text-sm font-medium">Výběrová káva</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
                                    <Heart className="w-5 h-5 text-dark-espresso" />
                                    <span className="text-sm font-medium">Domácí dobroty</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
                                    <Users className="w-5 h-5 text-dark-espresso" />
                                    <span className="text-sm font-medium">Dětský koutek</span>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Right content - Image placeholder */}
                    <AnimatedSection delay={0.3} className="relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] bg-gradient-to-br from-accent-gold to-dark-espresso">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center text-white/90 p-8">
                                    <Coffee className="w-24 h-24 mx-auto mb-4 opacity-50" />
                                    <p className="text-lg font-playfair">Útulná atmosféra kavárny</p>
                                </div>
                            </div>
                            {/* Decorative corner */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-warm-beige/20 rounded-bl-full"></div>
                            <div className="absolute bottom-0 left-0 w-40 h-40 bg-soft-sage/20 rounded-tr-full"></div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-dark-espresso/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-1.5 bg-dark-espresso/50 rounded-full"></div>
                </div>
            </div>
        </section>
    )
}
