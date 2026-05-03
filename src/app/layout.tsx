import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import React from 'react';
import Link from 'next/link';
import {ChevronRightIcon} from '@heroicons/react/20/solid';
import Image from 'next/image';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flora & Sauna - Kurzurlaub direkt vor deiner Haustür",
  description: "Flora und Sauna bedeutet Kurzurlaub direkt vor deiner Haustür. Treffe dich mit Freunden, erzähl von deinen Abenteuern und schwitz den Stress des Alltags einfach raus!",
};

// Placeholder components for missing imports
function Promotion() {
  return (
    <div className="bg-yellow-100 p-2 text-center text-sm">
      <p>🎉 Special Offer: Book your sauna experience today!</p>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Flora & Sauna
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/about" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                About
              </Link>
              <Link href="/booking" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                Booking
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Simple breadcrumb component (simplified version)
function Breadcrumbs() {
  return (
    <nav
      className="flex bg-gradient-to-t from-[#FFFAF1] to-[#F8F3EA] pr-6 pb-2 md:pl-2 md:pr-8 md:pb-3 lg:pl-2 lg:pr-12 lg:pb-3"
      aria-label="Breadcrumb"
    >
      <div
        role="list"
        className="flex flex-row items-center space-x-2 pt-2"
      >
        <div>
          <div className="flex flex-row">
            <div className="flex flex-row">
              <div className="flex flex-row">
                <Link
                  href="/"
                  className="ml-4 text-[12px] font-regular text-[#4F4F4F] hover:text-gray-700 hover:underline"
                >
                  Home
                </Link>
                <div className="flex items-center justify-center">
                  <ChevronRightIcon className="mx-auto ml-3 h-3 w-3 text-gray-500"></ChevronRightIcon>
                </div>
                <Link
                  href="/saunaboot"
                  className="ml-4 text-[12px] font-regular text-[#4F4F4F] hover:text-gray-700 hover:underline"
                >
                  Saunaboot
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navigation = {
    main: [
      {name: 'About', href: '#'},
      {name: 'Blog', href: '#'},
      {name: 'Jobs', href: '#'},
      {name: 'Press', href: '#'},
      {name: 'Accessibility', href: '#'},
      {name: 'Partners', href: '#'},
    ],
    social: [
      {
        name: 'Instagram',
        href: '#',
        icon: (props: React.SVGProps<SVGSVGElement>) => (
          <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
            <path
              fillRule="evenodd"
              d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
      {
        name: 'YouTube',
        href: '#',
        icon: (props: React.SVGProps<SVGSVGElement>) => (
          <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
            <path
              fillRule="evenodd"
              d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
    ],
  };

  return (
    <html lang="de">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div>
          <Promotion />
          <Navbar />
          <main role="main" id="mainContent" className="relative">
            <Breadcrumbs />
            <div className="">{children}</div>
          </main>
          <footer>
            <footer className="bg-[#222222]">
              <div className="max-w-7xl ml-6 mr-6 overflow-hidden py-10 sm:py-12 lg:px-8">
                <nav
                  className="-mb-6 sm:flex sm:justify-center"
                  aria-label="Footer"
                ></nav>
                <div className="h-20 w-full flex justify-between">
                  <div className="h-20 w-20">
                    <Image 
                      src="https://cdn.shopify.com/s/files/1/0627/9571/0692/files/Kopie_von_Nur_Schrift.svg?v=1699250186"
                      alt="Flora & Sauna Logo"
                      width={80}
                      height={80}
                    />
                  </div>
                  <div className="text-white">
                    <div className="flex space-x-4 mt-5 ">
                      {navigation.social.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          className="text-white hover:cursor-pointer"
                        >
                          <span className="sr-only">{item.name}</span>
                          <item.icon className="h-6 w-6" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-white font-[Avenir-Regular] text-xs ml-1">
                  Flora und Sauna bedeutet Kurzurlaub direkt vor deiner Haustür.
                  Treffe dich mit Freunden, erzähl von deinen Abenteuern und schwitz
                  den Stress des Alltags einfach raus!
                </div>
                <div className="flex flex-col text-white text-xs ml-1 font-[Avenir-Regular] mt-8">
                  <div className="mb-2">Fan Shop</div>
                  <div className="mb-2">Stellplatz-Angebot</div>
                  <div className="mb-2">Über Flora&Sauna</div>
                  <div className="mb-2">FAQ</div>
                  <div className="mb-2">Zahlung</div>
                  <div className="mb-2">Widerrufsrecht & Stornierung</div>
                  <div className="mb-2">Datenschutzerklärung</div>
                  <div className="mb-2">AGB und Kundeninformation</div>
                  <div className="mb-2">Impressum</div>
                </div>
                <div className="mt-10 text-white font-[Avenir-Regular] text-xs">
                  <div>©️2023 Flora&Sauna - mit ❤ gemacht in Essen</div>
                </div>
              </div>
            </footer>
          </footer>
        </div>
      </body>
    </html>
  );
}