import {Inter} from 'next/font/google'
import {ReactNode} from "react";
import './globals.css'
import {MenubarComponent} from "@/components/menubar/MenubarComponent";

const inter = Inter({subsets: ['latin']})

export default function RootLayout({children}: { children: ReactNode }): JSX.Element {
    return (
        <html lang="en">
        <body className={inter.className}>
        <header>
            <MenubarComponent/>
        </header>
        {children}
        </body>
        </html>
    )
}
