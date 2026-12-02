import "@/styles/globals.css";
import { Metadata } from "next";
import { Divider } from "@heroui/divider";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/rabbit.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <html suppressHydrationWarning lang="en">
        <head />
        <body className="min-h-dvh bg-background font-sans antialiased">
          <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
            <div className="relative flex flex-col min-h-dvh">
              <Navbar />
              <main className="w-full flex-grow">{children}</main>
              <Divider />
              <Footer />
            </div>
          </Providers>
        </body>
      </html>
    </>
  );
}
