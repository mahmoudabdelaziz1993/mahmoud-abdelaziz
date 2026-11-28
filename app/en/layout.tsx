// app/en/layout.tsx
import { ThemeProvider } from "@/components/theme-provider";
import { Fira_Sans } from "next/font/google";
import { DirectionProvider } from "@/components/ui/direction";
import Script from "next/script";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en");

const firaSans = Fira_Sans({
    subsets: ["latin"],
    // Load every weight the UI actually uses so the browser never has to
    // synthesise medium/semibold/black (which looks muddy at small sizes).
    weight: ["400", "500", "600", "700", "900"],
    style: ["normal"],
    display: "swap",
    variable: "--font-default",
    fallback: ["system-ui", "sans-serif"],
});

export default function EnLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" dir="ltr" suppressHydrationWarning>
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
                    }}
                />
            </head>
            <body className={`${firaSans.variable} antialiased`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <DirectionProvider dir="ltr">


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