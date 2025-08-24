import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Obsydian Gaming | Premium Minecraft, Rust & GTA FiveM Servers",
        template: "%s | Obsydian Gaming"
    },
    description: "Join Obsydian Gaming's premium game servers! Experience GunGens Minecraft with custom weapons, upcoming OPPrisons, Rust survival, and GTA FiveM roleplay. Play at obsydian.gg",
    keywords: [
        "minecraft server",
        "gungens",
        "opprisons",
        "rust server",
        "gta fivem",
        "roleplay server",
        "gaming community",
        "pvp minecraft",
        "survival games",
        "multiplayer gaming",
        "obsydian.gg",
        "obsydian gaming"
    ],
    authors: [{ name: "Obsydian Gaming" }],
    creator: "Obsydian Gaming",
    publisher: "Obsydian Gaming",

    // Open Graph / Facebook
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://obsydian.gg",
        siteName: "Obsydian Gaming",
        title: "Obsydian Gaming | Premium Gaming Servers",
        description: "Join thousands of players in premium Minecraft GunGens, upcoming Rust & GTA FiveM servers. Experience next-level gaming at obsydian.gg",
        images: [
            {
                url: "/og-image.jpg", // You'll need to create this image (1200x630px)
                width: 1200,
                height: 630,
                alt: "Obsydian Gaming - Premium Game Servers",
            },
            {
                url: "/og-image-square.jpg", // Optional square version (1200x1200px)
                width: 1200,
                height: 1200,
                alt: "Obsydian Gaming Logo",
            },
        ],
    },

    // Twitter Card
    twitter: {
        card: "summary_large_image",
        site: "@obsydiangaming", // Replace with your actual Twitter handle
        creator: "@obsydiangaming",
        title: "Obsydian Gaming | Premium Gaming Servers",
        description: "Join thousands of players in premium Minecraft GunGens, upcoming Rust & GTA FiveM servers. Experience next-level gaming at obsydian.gg",
        images: ["/twitter-image.jpg"], // 1200x600px recommended
    },

    // Additional metadata
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    // App-specific metadata
    applicationName: "Obsydian Gaming",
    category: "gaming",
    classification: "Gaming Community",

    // Verification (add your verification codes)
    verification: {
        google: "your-google-verification-code", // Replace with actual code
        // yandex: "your-yandex-verification-code",
        // bing: "your-bing-verification-code",
    },

    // Additional meta tags
    other: {
        "theme-color": "#8B5CF6", // Purple theme color
        "msapplication-TileColor": "#8B5CF6",
        "apple-mobile-web-app-capable": "yes",
        "apple-mobile-web-app-status-bar-style": "black-translucent",
        "format-detection": "telephone=no",
        // Gaming-specific meta tags
        "game-server": "obsydian.gg",
        "game-types": "minecraft,rust,gta-fivem",
        "content-rating": "teen", // Adjust based on your content
    },

    // Manifest for PWA (if you plan to add PWA features)
    manifest: "/manifest.json",

    // Icons
    icons: {
        icon: [
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
            { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        ],
        apple: [
            { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
        other: [
            {
                rel: "mask-icon",
                url: "/safari-pinned-tab.svg",
                color: "#8B5CF6",
            },
        ],
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
        <head>
            {/* Additional meta tags that can't be set via Metadata API */}
            <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
            <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

            {/* Preconnect to external domains for better performance */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />

            {/* DNS prefetch for external resources you might use */}
            <link rel="dns-prefetch" href="//discord.com" />
            <link rel="dns-prefetch" href="//twitter.com" />
            <link rel="dns-prefetch" href="//youtube.com" />

            {/* Schema.org structured data for gaming organization */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        name: "Obsydian Gaming",
                        url: "https://obsydian.gg",
                        logo: "https://obsydian.gg/logo.png",
                        description: "Premium gaming servers for Minecraft, Rust, and GTA FiveM with custom gameplay experiences",
                        sameAs: [
                            "https://discord.gg/obsydian", // Replace with actual links
                            "https://twitter.com/obsydiangaming",
                            "https://youtube.com/obsydiangaming"
                        ],
                        contactPoint: {
                            "@type": "ContactPoint",
                            contactType: "customer service",
                            availableLanguage: "English"
                        },
                        offers: {
                            "@type": "Offer",
                            category: "Gaming Services",
                            description: "Premium game server hosting and community services"
                        }
                    })
                }}
            />

            {/* Gaming-specific structured data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "VideoGame",
                        name: "GunGens Minecraft Server",
                        description: "Premium Minecraft server with custom weapon systems and tactical gameplay",
                        gamePlatform: "PC",
                        applicationCategory: "Game",
                        operatingSystem: "Cross-platform",
                        publisher: {
                            "@type": "Organization",
                            name: "Obsydian Gaming"
                        }
                    })
                }}
            />
        </head>
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        {children}
        </body>
        </html>
    );
}