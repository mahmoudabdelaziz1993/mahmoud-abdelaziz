// app/ar/layout.tsx
import { ThemeProvider } from "@/components/theme-provider";
import { Beiruti } from "next/font/google";
import { DirectionProvider } from "@/components/ui/direction";
import Script from "next/script";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("ar");

const beiruti = Beiruti({
    // `latin` keeps the English skill names and brand words from falling
    // back to a different typeface inside the Arabic page.
    subsets: ["arabic", "latin"],
    // Beiruti is a variable font — one file covers 200–900, so every
    // font-weight utility renders a true weight instead of a synthesised one.
    weight: "variable",
    style: ["normal"],
    display: "swap",
    variable: "--font-default",
    fallback: ["system-ui", "sans-serif"],
});

export default function ArLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ar" dir="rtl" suppressHydrationWarning>
            <head>
                <Script
                    strategy="afterInteractive"
                    src={`https://www.googletagmanager.com/gtag/js?id=G-H0690135DY`}
                />
                <Script
                    id="gtag-init"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-H0690135DY');
    `,
                    }} />
            </head>
            <body className={`${beiruti.variable} antialiased`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <DirectionProvider dir="rtl">

                        {/* Header - RTL aligned */}



                        {/* Main content */}
                        <main className="grid container w-full max-w-5xl px-4 pb-20 lg:mx-auto">

                            {children}
                        </main>
                    </DirectionProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}