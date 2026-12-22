import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactModal from "@/components/ContactModal";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diptesh Shahi Thakuri | Identity & Access Management",
  description:
    "Identity lifecycle labs, Active Directory, technical support and software engineering by Diptesh Shahi Thakuri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-surface text-on-surface">
        <script dangerouslySetInnerHTML={{ __html: "try{var theme=localStorage.getItem('portfolio-theme');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme}catch{}" }} />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        {children}
        <ContactModal />
        <ScrollToTop />
      </body>
    </html>
  );
}
