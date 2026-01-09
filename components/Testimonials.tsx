'use client'

import { Star, Quote } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function Testimonials() {
    const testimonials = [
        {
            name: 'Míša',
            text: 'Úžasná kavárna se skvělým dětským koutkem! Děti si hrají s hračkami značky Elis Design a my si můžeme v klidu vychutnat kávu. Velmi příjemná paní majitelka Hanka.',
            rating: 5
        },
        {
            name: 'Martin',
            text: 'Konečně místo, kde se cítíme vítáni s dětmi. Venkovní zahrada s trampolínou je skvělá a obložená houska jako od maminky je prostě dokonalá!',
            rating: 5
        },
        {
            name: 'Ivana',
            text: 'Domácí atmosféra, výborná káva a vždy plná vitrína čerstvých dobrot. Děti milují pískoviště a my rodiče si užíváme klid na lehátkách. Naprostá spokojenost!',
            rating: 5
        }
    ]

    return (
        <section id="recenze" className="section-padding bg-gradient-to-br from-warm-beige to-light-cream">
            <div className="container-custom">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-dark-espresso mb-4">
                            Co o nás říkají hosté
                        </h2>
                        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full mb-6"></div>
                        <p className="text-lg text-dark-espresso/70 max-w-2xl mx-auto">
                            Přečtěte si zkušenosti našich spokojených zákazníků
                        </p>
                    </div>
                </AnimatedSection>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <AnimatedSection key={index} delay={0.1 * (index + 1)}>
                            <div className="bg-white rounded-3xl p-8 shadow-lg card-hover h-full relative">
                                {/* Quote icon */}
                                <div className="absolute top-6 right-6 opacity-10">
                                    <Quote className="w-16 h-16 text-dark-espresso" />
                                </div>

                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                                    ))}
                                </div>

                                {/* Review text */}
                                <p className="text-dark-espresso/80 leading-relaxed mb-6 relative z-10">
                                    "{testimonial.text}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3 pt-4 border-t border-dark-espresso/10">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-gold to-soft-sage flex items-center justify-center text-white font-bold text-lg">
                                        {testimonial.name[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-dark-espresso">{testimonial.name}</p>
                                        <p className="text-sm text-dark-espresso/60">Spokojený host</p>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    )
}
