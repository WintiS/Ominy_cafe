'use client'

import { Heart, Smile, Coffee } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function About() {
    return (
        <section id="o-nas" className="section-padding bg-white">
            <div className="container-custom">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-dark-espresso mb-4">
                            O nás
                        </h2>
                        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full"></div>
                    </div>
                </AnimatedSection>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image placeholder */}
                    <AnimatedSection delay={0.1}>
                        <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square bg-gradient-to-br from-soft-sage to-warm-beige">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center text-dark-espresso/70 p-8">
                                    <Heart className="w-20 h-20 mx-auto mb-4" />
                                    <p className="text-lg font-playfair">Hanka - majitelka Ominy Café</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Content */}
                    <div className="space-y-6">
                        <AnimatedSection delay={0.2}>
                            <h3 className="text-3xl font-bold text-dark-espresso mb-4">
                                Domácí atmosféra v srdci Kuřimi
                            </h3>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <p className="text-lg text-dark-espresso/80 leading-relaxed">
                                Vítejte v Ominy Café! Jsem Hanka, majitelka této rodinné kavárny,
                                a mým cílem je vytvořit místo, kde se budete cítit jako doma.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <p className="text-lg text-dark-espresso/80 leading-relaxed">
                                Naše kavárna je navržena s láskou pro rodiny s dětmi. Zatímco si vy
                                vychutnáváte šálek výběrové kávy nebo domácí dobroty, vaše děti si
                                mohou hrát v bezpečném a zábavném prostředí.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.5}>
                            <div className="grid sm:grid-cols-2 gap-6 mt-8">
                                <div className="bg-light-cream p-6 rounded-2xl card-hover">
                                    <Smile className="w-10 h-10 text-accent-gold mb-3" />
                                    <h4 className="font-semibold text-dark-espresso mb-2">Pro děti</h4>
                                    <p className="text-dark-espresso/70 text-sm">
                                        Bezpečný dětský koutek s kvalitními hračkami
                                    </p>
                                </div>
                                <div className="bg-light-cream p-6 rounded-2xl card-hover">
                                    <Coffee className="w-10 h-10 text-accent-gold mb-3" />
                                    <h4 className="font-semibold text-dark-espresso mb-2">Pro rodiče</h4>
                                    <p className="text-dark-espresso/70 text-sm">
                                        Klidné místo k odpočinku a skvělé občerstvení
                                    </p>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    )
}
