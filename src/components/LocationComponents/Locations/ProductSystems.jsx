
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";

import {
    FaWhatsapp,
    FaArrowLeft,
    FaArrowRight,
    FaArrowUp,
    FaEye,
} from "react-icons/fa";

import "swiper/css";
import { handleWhatsappClick } from "@/libs/track";

export default function ProductSystems({
    eyebrow = "OUR PRODUCT COLLECTION",
    title = "Explore Our Commercial",
    highlight = "Toilet Cubicle Systems",
    description,
    subDescription,
    products = [],
    whatsappNumber = "917837830803",
}) {
    const swiperRef = useRef(null);

    const [activeIndex, setActiveIndex] = useState(0);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const [progress, setProgress] = useState(0);

    const updateSwiper = (swiper) => {
        setActiveIndex(swiper.realIndex);
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
        setProgress(Math.max(0, Math.min(1, swiper.progress)));
    };

    const getWhatsappLink = (productName) => {
        const message = `Hello Cubiloo Cubicles, I am interested in ${productName}. Please share more details, specifications and pricing.`;

        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            message
        )}`;
    };

    return (
        <section className="relative bg-[#10110C] text-[#F5F3EC] py-12 md:py-20 overflow-hidden">

            {/* Background Decoration */}
            <div
                className="absolute -top-40 -right-40 w-[600px] h-[600px]
        bg-[#E8F000]/[0.04] blur-[150px] rounded-full
        pointer-events-none"
            />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* SECTION HEADER */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-16 items-end mb-8 md:mb-12">

                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75 }}
                    >
                        <div className="flex items-center gap-4 mb-5">
                            <span className="w-12 h-[2px] bg-[#E8F000]" />

                            <span className="text-xs uppercase tracking-[0.22em]">
                                {eyebrow}
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] xl:text-[54px] leading-[1.12] tracking-tight">
                            {title}

                            {highlight && (
                                <span className="block text-[#E8F000]">
                                    {highlight}
                                </span>
                            )}
                        </h2>
                    </motion.div>

                    {/* Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.15 }}
                        className="lg:border-l lg:border-white/15 lg:pl-8"
                    >
                        {description && (
                            <p className="text-white/65 text-sm sm:text-base leading-[1.85]">
                                {description}
                            </p>
                        )}

                        {subDescription && (
                            <p className="text-white/80 text-sm sm:text-base leading-[1.85] mt-3">
                                {subDescription}
                            </p>
                        )}
                    </motion.div>

                </div>

                {/* PRODUCT SLIDER */}
                {products.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Swiper
                            modules={[A11y, Keyboard, Autoplay]}
                            onSwiper={(swiper) => {
                                swiperRef.current = swiper;
                                updateSwiper(swiper);
                            }}
                            autoplay={{
                                delay: 4000,
                            }}
                            loop
                            onSlideChange={updateSwiper}
                            onResize={updateSwiper}
                            onUpdate={updateSwiper}
                            onProgress={updateSwiper}
                            slidesPerView={1}
                            spaceBetween={16}
                            speed={700}
                            grabCursor
                            watchOverflow
                            keyboard={{
                                enabled: true,
                                onlyInViewport: true,
                            }}
                            breakpoints={{
                                480: {
                                    slidesPerView: 1.2,
                                    spaceBetween: 16,
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 18,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 20,
                                },
                                1440: {
                                    slidesPerView: 4,
                                    spaceBetween: 24,
                                },
                            }}
                            className="!overflow-hidden"
                        >
                            {products.map((product, index) => (
                                <SwiperSlide
                                    key={product.id || index}
                                    className="!h-auto !flex"
                                >
                                    <article
                                        className="group relative w-full flex flex-col
                    bg-[#191A13] border border-white/10
                    hover:border-[#E8F000]/50
                    transition-colors duration-500 overflow-hidden"
                                    >

                                        {/* PRODUCT IMAGE */}
                                        <div className="relative w-full h-[260px] sm:h-[270px] xl:h-[290px] overflow-hidden bg-[#F5F5F0]">

                                            <Image
                                                src={product.image}
                                                alt={product.imageAlt || product.title}
                                                fill
                                                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1439px) 33vw, 25vw"
                                                className="object-cover object-center
                        transition-transform duration-700
                        group-hover:scale-105"
                                            />

                                            {/* Top Right View Button */}
                                            <Link
                                                href={product.href}
                                                aria-label={`View ${product.title}`}
                                                className="absolute top-4 right-4
                        w-10 h-10 rounded-full bg-white
                        text-[#10110C] flex items-center justify-center
                        hover:bg-[#E8F000] transition-colors duration-300"
                                            >
                                                <FaArrowUp
                                                    size={15}
                                                    className="rotate-45"
                                                />
                                            </Link>

                                            {/* Category Label */}
                                            {product.category && (
                                                <div
                                                    className="absolute bottom-0 left-0
                          bg-[#E8F000] text-[#10110C]
                          px-4 py-2 text-[10px] font-semibold
                          tracking-[0.12em] uppercase"
                                                >
                                                    {product.category}
                                                </div>
                                            )}

                                        </div>

                                        {/* PRODUCT CONTENT */}
                                        <div className="relative flex-1 flex flex-col p-2 sm:p-4">
                                            {/* Product Title */}
                                            <h3 className="font-serif text-2xl xl:text-[28px] leading-[1.2]">
                                                {product.title}
                                            </h3>

                                            {/* Decorative Line */}
                                            <div
                                                className="w-10 h-[2px] bg-[#E8F000]
                        mb-4 mt-2 group-hover:w-20
                        transition-all duration-500"
                                            />

                                            {/* Product Description */}
                                            <div className="">
                                                {product.paragraphs?.map((paragraph, i) => (
                                                    <p
                                                        key={i}
                                                        className="text-white/60 text-sm leading-[1.3]"
                                                    >
                                                        {paragraph}
                                                    </p>
                                                ))}
                                            </div>

                                            {/* PRODUCT BUTTONS */}
                                            <div className="grid grid-cols-[1fr_auto] gap-2 mt-4 pt-4 border-t border-white/10">

                                                {/* View Product */}
                                                <Link
                                                    href={product.href}
                                                    className="group/view inline-flex items-center
                          justify-center gap-2 bg-[#E8F000]
                          text-[#10110C] px-3 py-3.5
                          text-xs sm:text-sm font-semibold
                          hover:bg-white transition-colors duration-300"
                                                >
                                                    <FaEye size={15} />

                                                    <span>View Product</span>

                                                    <FaArrowRight
                                                        size={12}
                                                        className="group-hover/view:translate-x-1
                            transition-transform duration-300"
                                                    />
                                                </Link>

                                                {/* WhatsApp Button */}
                                                <a onClick={() => handleWhatsappClick({ source: "Website", })}
                                                    href={getWhatsappLink(product.title)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Enquire about ${product.title} on WhatsApp`}
                                                    className="inline-flex items-center justify-center
                          gap-2 px-4 py-3.5 border border-[#25D366]/40
                          text-[#25D366] hover:bg-[#25D366]
                          hover:text-white hover:border-[#25D366]
                          transition-all duration-300"
                                                >
                                                    <FaWhatsapp size={23} />
                                                </a>

                                            </div>
                                        </div>

                                        {/* Hover Bottom Line */}
                                        <div
                                            className="absolute bottom-0 left-0 h-[3px]
                      w-0 group-hover:w-full bg-[#E8F000]
                      transition-all duration-700"
                                        />

                                    </article>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* SLIDER CONTROLS */}
                        <div className="flex items-center justify-between gap-4 sm:gap-8 mt-5">

                            {/* Slide Counter */}
                            <div className="flex items-baseline gap-2 shrink-0">
                                <span className="font-serif text-[#E8F000] text-3xl sm:text-4xl">
                                    {String(activeIndex + 1).padStart(2, "0")}
                                </span>

                                <span className="text-white/30">/</span>

                                <span className="text-white/50 text-sm">
                                    {String(products.length).padStart(2, "0")}
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="relative flex-1 h-[2px] bg-white/15 overflow-hidden">
                                <motion.div
                                    className="absolute left-0 top-0 h-full bg-[#E8F000]"
                                    animate={{
                                        width: `${(1 / products.length +
                                            progress * (1 - 1 / products.length)) *
                                            100
                                            }%`,
                                    }}
                                    transition={{ duration: 0.4 }}
                                />
                            </div>

                            {/* Navigation Buttons */}
                            <div className="flex items-center gap-2 sm:gap-3 shrink-0">

                                <button
                                    type="button"
                                    aria-label="Previous product"
                                    disabled={isBeginning}
                                    onClick={() => swiperRef.current?.slidePrev()}
                                    className="w-11 h-11 sm:w-14 sm:h-14 rounded-full
                  border border-white/25 flex items-center justify-center
                  hover:bg-[#E8F000] hover:text-black
                  hover:border-[#E8F000] transition-all duration-300
                  disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <FaArrowLeft size={17} />
                                </button>

                                <button
                                    type="button"
                                    aria-label="Next product"
                                    disabled={isEnd}
                                    onClick={() => swiperRef.current?.slideNext()}
                                    className="w-11 h-11 sm:w-14 sm:h-14 rounded-full
                  bg-[#E8F000] text-[#10110C]
                  flex items-center justify-center
                  hover:bg-white transition-all duration-300
                  disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <FaArrowRight size={17} />
                                </button>

                            </div>
                        </div>

                    </motion.div>
                )}

            </div>
        </section>
    );
}
