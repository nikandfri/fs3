'use client';

import Image from "next/image";
import React, {useEffect, useState} from 'react';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import Link from 'next/link';
import {ArrowLeftIcon, ShareIcon, PlusIcon} from '@heroicons/react/20/solid';
import DatePicker from 'react-datepicker';

// TypeScript interfaces
interface ProductImage {
  id: string;
  url: string;
  altText: string;
  width: number;
  height: number;
}

interface ProductMediaNode {
  image: ProductImage;
}

interface ProductOption {
  name: string;
  values: string[];
}

interface Product {
  id: string;
  title: string;
  handle: string;
  vendor: string;
  descriptionHtml: string;
  media: {
    nodes: ProductMediaNode[];
  };
  options: ProductOption[];
}

// Placeholder product data
const placeholderProduct: Product = {
  id: "placeholder-id",
  title: "Das Saunaboot",
  handle: "saunaboot",
  vendor: "Sauna Vendor",
  descriptionHtml: "<p>Ein wunderschönes Saunaboot auf dem Baldeneysee</p>",
  media: {
    nodes: [
      {
        image: {
          id: "img1",
          url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop",
          altText: "Saunaboot Hauptbild",
          width: 800,
          height: 600
        }
      },
      {
        image: {
          id: "img2",
          url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
          altText: "Saunaboot Innenraum",
          width: 400,
          height: 300
        }
      },
      {
        image: {
          id: "img3",
          url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
          altText: "Saunaboot Außenbereich",
          width: 400,
          height: 300
        }
      },
      {
        image: {
          id: "img4",
          url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
          altText: "Saunaboot Deck",
          width: 400,
          height: 300
        }
      },
      {
        image: {
          id: "img5",
          url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
          altText: "Saunaboot Sonnenuntergang",
          width: 400,
          height: 300
        }
      }
    ]
  },
  options: [
    {
      name: "Größe",
      values: ["Standard", "Groß"]
    }
  ]
};

interface GalleryProps {
  product: Product;
}

function Gallery({product}: GalleryProps) {
  useEffect(() => {
    let lightbox: PhotoSwipeLightbox | null = new PhotoSwipeLightbox({
      gallery: '#' + 'my-test-gallery',
      children: 'a',
      pswpModule: () => import('photoswipe'),
    });
    lightbox.init();

    return () => {
      if (lightbox) {
        lightbox.destroy();
        lightbox = null;
      }
    };
  }, []);
  
  return (
    <div className="flex flex-col relative">
      <div
        className="gap-1 mt-2 grid grid-cols-9 md:grid-cols-100 md:gap-0.5 pswp-gallery z-20 "
        id={'my-test-gallery'}
      >
        <div className=" h-52 md:h-72 col-start-1 col-end-7 sm:col-start-1 sm:col-end-7 md:col-start-1 md:col-end-64 sm:h-72 lg:h-84 xl:h-96 ">
          <a
            href={product.media.nodes[0].image.url}
            data-pswp-width={product.media.nodes[0].image.width}
            data-pswp-height={product.media.nodes[0].image.height}
            key={'Gallery0'}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              className="object-cover h-full rounded-l-lg hover:opacity-75 cursor-pointer"
              src={product.media.nodes[0].image.url}
              alt={product.media.nodes[0].image.altText}
              width={product.media.nodes[0].image.width}
              height={product.media.nodes[0].image.height}
              key={'special key'}
            />
          </a>
        </div>
        <div className=" col-start-7 col-end-10 sm:col-start-6 sm:col-end-10 md:col-start-64 md:col-end-101">
          <div className="grid grid-cols-1 grid-rows-2 gap-1 sm:grid-cols-1 sm:grid-rows-2 lg:grid-cols-2 lg:grid-rows-2 md:gap-0.5  h-52 sm:h-60 md:h-72 lg:h-84 xl:h-96 ">
            <div className="hidden lg:block h-full">
                              <a
                  href={product.media.nodes[1].image.url}
                  data-pswp-width={product.media.nodes[1].image.width}
                  data-pswp-height={product.media.nodes[1].image.height}
                  key={'Gallery4'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    className=" object-cover h-full  hover:opacity-75 cursor-pointer"
                    src={product.media.nodes[1].image.url}
                    alt={product.media.nodes[1].image.altText}
                    width={product.media.nodes[1].image.width}
                    height={product.media.nodes[1].image.height}
                  />
                </a>
            </div>
            <div className="h-full">
                              <a
                  href={product.media.nodes[2].image.url}
                  data-pswp-width={product.media.nodes[2].image.width}
                  data-pswp-height={product.media.nodes[2].image.height}
                  key={'Gallery3'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    className="object-cover h-full rounded-tr-lg hover:opacity-75 cursor-pointer"
                    src={product.media.nodes[2].image.url}
                    alt={product.media.nodes[2].image.altText}
                    width={product.media.nodes[2].image.width}
                    height={product.media.nodes[2].image.height}
                  />
                </a>
            </div>
            <div className="hidden lg:block h-full">
                              <a
                  href={product.media.nodes[3].image.url}
                  data-pswp-width={product.media.nodes[3].image.width}
                  data-pswp-height={product.media.nodes[3].image.height}
                  key={'Gallery2'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    className=" object-cover h-full  hover:opacity-75 cursor-pointer"
                    src={product.media.nodes[3].image.url}
                    alt={product.media.nodes[3].image.altText}
                    width={product.media.nodes[3].image.width}
                    height={product.media.nodes[3].image.height}
                  />
                </a>
            </div>
            <div className="h-full">
                              <a
                  href={product.media.nodes[4].image.url}
                  data-pswp-width={product.media.nodes[4].image.width}
                  data-pswp-height={product.media.nodes[4].image.height}
                  key={'Gallery1'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    className="object-cover h-full rounded-br-lg hover:opacity-75 cursor-pointer"
                    src={product.media.nodes[4].image.url}
                    alt={product.media.nodes[4].image.altText}
                    width={product.media.nodes[4].image.width}
                    height={product.media.nodes[4].image.height}
                  />
                </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mr-6 z-50">
        <Link
          className="absolute bottom-3 mx-auto right-2.5 rounded-3xl	h-9 w-[120px] sm:w-[129px] font-bold align-middle	bg-[#FFFFFF] text-[14px] text-black "
          href={'/pictures'}
        >
          <div className="flex flex-row justify-center items-center mx-auto h-[100%] min-w-[100%]">
            <div>Mehr (11)</div>
            <PlusIcon className="fill-[#A3686F] h-4"></PlusIcon>
          </div>
        </Link>
      </div>
    </div>
  );
}

interface PrintJsonProps {
  data: Product;
}

function PrintJson({data}: PrintJsonProps) {
  return (
    <details className="outline outline-2 outline-blue-300 p-2 my-2">
      <summary>Product JSON</summary>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </details>
  );
}

function SubHeader() {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isHoveredConnect, setIsHoveredConnect] = React.useState(false);

  return (
    <div className="flex flex-row w-full flex-wrap">
      <div className="lg:basis-2/3">
        <h1 className="text-2xl mt-2 text-[#222222] font-heading  sm:text-2xl ">
          Das Saunaboot
        </h1>
        <h2>
          5 Gäste · 3 Schlafzimmer · 1 Badezimmer · inkl. Tonstudio · 15ps
          Beiboot
        </h2>
      </div>
      <div className="lg:basis-1/3">
        <div className="mb-6 mt-5 flex flex-row min-w-full justify-end">
          <div
            className="cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div>
              {isHovered ? (
                <div className="rounded-full h-10 w-10 mr-4 my-2 flex items-center justify-center bg-[#222222]">
                  <div className="text-center	h-[40%] w-[40%] ">
                    <ArrowLeftIcon className="fill-white"></ArrowLeftIcon>
                  </div>
                </div>
              ) : (
                <div className="rounded-full h-10 w-10 mr-4 my-2 flex items-center justify-center border-2 shadow-sm	">
                  <div className="text-center	h-[40%] w-[40%] ">
                    <ArrowLeftIcon className="fill-[#2C2C2C]"></ArrowLeftIcon>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div
            className="cursor-pointer"
            onMouseEnter={() => setIsHoveredConnect(true)}
            onMouseLeave={() => setIsHoveredConnect(false)}
          >
            <div>
              {isHoveredConnect ? (
                <div className="rounded-full h-10 w-10 mr-4 my-2 flex items-center justify-center bg-[#222222]">
                  <div className="text-center	h-[40%] w-[40%] ">
                    <ShareIcon className="fill-white rotate-180"></ShareIcon>
                  </div>
                </div>
              ) : (
                <div className="rounded-full h-10 w-10 mr-4 my-2 flex items-center justify-center border-2 shadow-sm	">
                  <div className="text-center	h-[40%] w-[40%] ">
                    <ShareIcon className="fill-[#2C2C2C] rotate-180	"></ShareIcon>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button type="button" className="bg-[#222222] my-2">
            <Link href="https://anny.co/b/book/sauna-niklas-2vdw9qkphy">
              Jetzt Buchen
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
}

function BookingWidget() {
  const [date, setDate] = useState(new Date());
  return (
    <div className="mt-10">
      <div className="shadow-[0px_0px_64px_rgba(34,34,34,0.08)] bg-white box-border border-[1px] border-[#EBEBEB] rounded-lg h-64 w-full p-4 ">
        <h1>Saunaboot Essen-Baldeneysee</h1>
        <h2>Das erste überhaupt!</h2>
        <h3> Datum Auswahl</h3>
        <div>
          <DatePicker
            popperPlacement="bottom"
            showTimeSelect
            selected={date}
            onChange={(date: Date | null) => setDate(date || new Date())}
          />
          <input />
        </div>
      </div>
    </div>
  );
}

// Placeholder components for the missing imports
interface BookingProps {
  className?: string;
}

function Booking({className}: BookingProps) {
  return (
    <div className={className}>
      <h2>Booking Component Placeholder</h2>
      <p>This would contain the booking functionality</p>
    </div>
  );
}

function Video() {
  return (
    <div className="mt-8">
      <h2>Video Component Placeholder</h2>
      <p>This would contain video content</p>
    </div>
  );
}

function Extras() {
  return (
    <div className="mt-8">
      <h2>Extras Component Placeholder</h2>
      <p>This would contain additional services/features</p>
    </div>
  );
}

function Content() {
  return (
    <div className="mt-8">
      <h2>Content Component Placeholder</h2>
      <p>This would contain detailed content about the sauna boat</p>
    </div>
  );
}

interface PictureProps {
  source: string;
  text: string;
}

function Picture({source, text}: PictureProps) {
  return (
    <div className="mt-8">
      <h2>Picture Component Placeholder</h2>
      <p>Source: {source}</p>
      <p>Text: {text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex-grow p-4 md:p-4 lg:p-8 xl:p-8">
      <SubHeader></SubHeader>
      <Gallery product={placeholderProduct}></Gallery>
      <BookingWidget />
      {/*<PrintJson data={placeholderProduct} />*/}
      <Booking className="sm:mt-8"></Booking>
      <Video></Video>
      <Extras></Extras>
      <Content></Content>
      <Picture
        source="https://cdn.shopify.com/s/files/1/0627/9571/0692/files/Bildschirm_foto_2023-06-21_um_10.32.35.png?v=1687336603"
        text="ROUTE BERECHNEN"
      />
    </div>
  );
}
