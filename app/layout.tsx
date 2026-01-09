import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Ominy Café Kuřim | Rodinná kavárna s dětským koutkem',
    description: 'Přijďte si vychutnat výběrovou kávu a domácí dobroty v útulné rodinné kavárně v Kuřimi. Dětský koutek s hračkami Elis Design, venkovní zahrada a příjemná atmosféra.',
    keywords: 'kavárna Kuřim, rodinná kavárna, dětský koutek, výběrová káva, domácí dobroty, Ominy Café',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="cs">
            <body>{children}</body>
        </html>
    )
}
