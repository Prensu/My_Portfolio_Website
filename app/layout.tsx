import type { Metadata } from "next"
import "@fontsource-variable/inter"
import "@fontsource/caveat/latin-600.css"
import "./globals.css"
import "./chat.css"
import { Header } from "../components/Shell"
import { Chat } from "../components/Chat"
import { profile } from "../lib/profile"

export const metadata: Metadata = {
  title: { default: profile.name + " | " + profile.role, template: "%s · " + profile.name },
  description:
    "Prensu Dangol builds full-stack web applications and AI tools in Nepal. Explore projects, technologies and case studies.",
  icons: { icon: "/mark.svg" },
  metadataBase: new URL("https://prensu.com.np"),
  openGraph: {
    siteName: profile.name,
    type: "website",
    images: [{
      url: "/portfolio.jpg",
      width: 1200,
      height: 630,
      alt: "Prensu Dangol’s interactive portfolio with a mechanical keyboard of developer tools",
    }],
  },
  twitter: { card: "summary_large_image" },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('pd-night')==='true')document.documentElement.dataset.theme='night'}catch{}",
          }}
        />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Chat />
      </body>
    </html>
  )
}
