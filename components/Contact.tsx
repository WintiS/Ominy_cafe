'use client'

import { MapPin, Clock, Phone, Mail, Car, Euro } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function Contact() {
    const contactInfo = [
        {
            icon: MapPin,
            title: 'Adresa',
            content: 'Kuřim, Česká republika',
            color: 'from-accent-gold to-dark-espresso'
        },
        {
            icon: Clock,
            title: 'Otevírací doba',
            content: 'Po–Pá: 8:00–18:00\nSo–Ne: 9:00–17:00',
            color: 'from-soft-sage to-accent-gold'
        },
        {
            icon: Phone,
            title: 'Telefon',
            content: '+420 XXX XXX XXX',
            color: 'from-dark-espresso to-soft-sage'
        },
        {
            icon: Mail,
            title: 'Email',
            content: 'info@ominycafe.cz',
            color: 'from-accent-gold to-soft-sage'
        }
    ]

    const features = [
        {
            icon: Car,
            title: 'Bezproblémové parkování',
            description: 'Dostatek parkovacích míst přímo u kavárny'
        },
        {
            icon: Euro,
            title: 'Férové ceny',
            description: 'Kvalita za rozumnou cenu pro celou rodinu'
        }
    ]

    return (
        <section id="kontakt" className="section-padding bg-white">
            <div className="container-custom">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-dark-espresso mb-4">
                            Praktické informace
                        </h2>
                        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full mb-6"></div>
                        <p className="text-lg text-dark-espresso/70 max-w-2xl mx-auto">
                            Vše, co potřebujete vědět před návštěvou
                        </p>
                    </div>
                </AnimatedSection>

                {/* Contact cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {contactInfo.map((info, index) => (
                        <AnimatedSection key={index} delay={0.1 * (index + 1)}>
                            <div className="bg-gradient-to-br from-light-cream to-warm-beige rounded-2xl p-6 shadow-lg card-hover text-center h-full">
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-4 shadow-md`}>
                                    <info.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="font-bold text-dark-espresso mb-2">{info.title}</h3>
                                <p className="text-dark-espresso/70 text-sm whitespace-pre-line">{info.content}</p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {features.map((feature, index) => (
                        <AnimatedSection key={index} delay={0.3 + 0.1 * index}>
                            <div className="bg-gradient-to-br from-soft-sage/10 to-accent-gold/10 rounded-2xl p-8 border-2 border-accent-gold/20">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-accent-gold flex items-center justify-center flex-shrink-0">
                                        <feature.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-dark-espresso mb-2">{feature.title}</h3>
                                        <p className="text-dark-espresso/70">{feature.description}</p>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

                {/* Map placeholder */}
                <AnimatedSection delay={0.5}>
                    <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video bg-gradient-to-br from-soft-sage/30 to-warm-beige/30">
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="text-center text-dark-espresso/60">
                                <MapPin className="w-20 h-20 mx-auto mb-4 opacity-50" />
                                <p className="text-lg font-playfair">Mapa - Kuřim</p>
                                <p className="text-sm mt-2">Zde bude interaktivní mapa</p>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
