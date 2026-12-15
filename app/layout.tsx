import type { Metadata } from "next"
import "@fontsource-variable/inter"
import "@fontsource/caveat/latin-600.css"
import "./globals.css"
import "./chat.css"
import { Header, Stage } from "../components/Shell"
import { Chat } from "../components/Chat"
import { profile } from "../lib/profile"

export const dynamic = "force-dynamic"
export const metadata: Metadata = {
  title: { default: profile.name + " | " + profile.role, template: "%s · " + profile.name },
  description:
    "Prensu Dangol builds full-stack web applications and AI tools in Nepal. Explore projects, technologies and case studies.",
  icons: { icon: "/mark.svg" },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <Stage>{children}</Stage>
        <Chat />
      </body>
    </html>
  )
}
