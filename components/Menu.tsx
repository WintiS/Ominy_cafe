'use client'

import { Coffee, Cake, ShoppingBag } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function Menu() {
    const menuCategories = [
        {
            icon: Coffee,
            title: 'Výběrová káva & horké nápoje',
            description: 'Espresso, cappuccino, latte a další speciality z kvalitních kávových zrn. Také nabízíme čaje a horkou čokoládu.',
            color: 'from-dark-espresso to-accent-gold'
        },
        {
            icon: Cake,
            title: 'Domácí sladké i slané dobroty',
            description: 'Čerstvé domácí koláče, zákusky a obložené housky "jako od maminky". Vše připravujeme s láskou.',
            color: 'from-accent-gold to-warm-beige'
        },
        {
            icon: ShoppingBag,
            title: 'Vždy plná vitrína',
            description: 'Naše vitrína je neustále doplňována čerstvými dobrotami. Vždy si u nás vyberete něco dobrého.',
            color: 'from-soft-sage to-warm-beige'
        }
    ]

    return (
        <section id="menu" className="section-padding bg-gradient-to-br from-light-cream to-warm-beige">
            <div className="container-custom">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-dark-espresso mb-4">
                            Naše nabídka
                        </h2>
                        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full mb-6"></div>
                        <p className="text-lg text-dark-espresso/70 max-w-2xl mx-auto">
                            Vybíráme jen to nejlepší pro vaše chuťové pohárky
                        </p>
                    </div>
                </AnimatedSection>

                <div className="grid md:grid-cols-3 gap-8">
                    {menuCategories.map((category, index) => (
                        <AnimatedSection key={index} delay={0.1 * (index + 1)}>
                            <div className="bg-white rounded-3xl p-8 shadow-lg card-hover h-full">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 shadow-md`}>
                                    <category.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-dark-espresso mb-4">
                                    {category.title}
                                </h3>
                                <p className="text-dark-espresso/70 leading-relaxed">
                                    {category.description}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

                {/* Special highlight */}
                <AnimatedSection delay={0.5}>
                    <div className="mt-12 bg-white rounded-3xl p-8 shadow-xl text-center max-w-3xl mx-auto border-2 border-accent-gold/20">
                        <p className="text-xl text-dark-espresso/80 font-medium italic">
                            "Obložená houska jako od maminky – to je náš speciál!"
                        </p>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
