
"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";

import {
    FaShieldAlt,
    FaUserShield,
    FaBroom,
    FaPalette,
    FaThLarge,
    FaTools,
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
} from "react-icons/fa";

import "swiper/css";

const iconMap = {
    durability: FaShieldAlt,
    privacy: FaUserShield,
    maintenance: FaBroom,
    aesthetics: FaPalette,
    space: FaThLarge,
    hardware: FaTools,
};

export default function CubicleBenefits({
    eyebrow = "DESIGNED FOR PERFORMANCE",
    title = "Commercial Toilet Cubicles",
    highlight = "for High-Traffic Washrooms",
    description,
    subDescription,
    benefits = [],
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
        setProgress(Math.max(0, Math.min(1, swiper.progress || 0)));
    };

    return (
        <section className="relative bg-[#F5F3ED] text-[#10110C] py-10 md:py-15 overflow-hidden">

            {/* Background Decoration */}
            <div
                className="absolute -top-40 -right-40 w-[500px] h-[500px]
        rounded-full border border-black/[0.04]
        pointer-events-none"
            />

            <div
                className="absolute -top-28 -right-28 w-[400px] h-[400px]
        rounded-full border border-black/[0.04]
        pointer-events-none"
            />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* SECTION HEADER */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-16 items-start mb-5 md:mb-8">

                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75 }}
                    >
                        <div className="flex items-center gap-4 mb-2">
                            <span className="w-12 h-[2px] bg-[#E8F000]" />

                            <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em]">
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
                    {/* <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.15 }}
                        className="lg:border-l lg:border-black/15 lg:pl-8"
                    >
                        {description && (
                            <p className="text-[#666666] text-sm sm:text-base leading-[1.85]">
                                {description}
                            </p>
                        )}

                        {subDescription && (
                            <p className="text-[#444444] text-sm sm:text-base leading-[1.85] mt-3">
                                {subDescription}
                            </p>
                        )}
                    </motion.div> */}
                </div>

                {/* BENEFITS SLIDER */}
                {benefits.length > 0 && (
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
                            onReachBeginning={updateSwiper}
                            onReachEnd={updateSwiper}
                            onFromEdge={updateSwiper}
                            slidesPerView={1}
                            spaceBetween={15}
                            speed={650}
                            grabCursor
                            watchOverflow
                            keyboard={{
                                enabled: true,
                                onlyInViewport: true,
                            }}
                            breakpoints={{
                                480: {
                                    slidesPerView: 1.25,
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
                                    spaceBetween: 22,
                                },
                            }}
                            className="!overflow-hidden"
                        >
                            {benefits.map((benefit, index) => {
                                const Icon = iconMap[benefit.icon] || FaCheckCircle;

                                return (
                                    <SwiperSlide
                                        key={benefit.id || index}
                                        className="!h-auto !flex"
                                    >
                                        <article
                                            className="group relative w-full min-h-[300px]
                      flex flex-col bg-white border border-black/[0.08]
                      p-4 sm:p-6 overflow-hidden
                      hover:bg-[#10110C] hover:border-[#10110C]
                      transition-all duration-500"
                                        >

                                            {/* Large Outline Number */}
                                            <span
                                                aria-hidden="true"
                                                className="absolute top-3 right-4
                        text-[76px] sm:text-[90px] font-serif
                        leading-none text-transparent
                        select-none pointer-events-none
                        group-hover:opacity-30 transition-opacity duration-500"
                                                style={{
                                                    WebkitTextStroke: "1px #C8C8BF",
                                                }}
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            {/* Icon */}
                                            <div
                                                className="relative z-10 w-[65px] h-[65px]
                        flex items-center justify-center
                        bg-[#F5F3ED] border border-black/[0.06]
                        text-[#10110C] mb-7
                        group-hover:bg-[#E8F000]
                        group-hover:border-[#E8F000]
                        group-hover:scale-105
                        transition-all duration-500"
                                            >
                                                <Icon size={29} />
                                            </div>

                                            {/* Benefit Title */}
                                            <h3
                                                className="relative z-10 font-serif text-nowrap
                        text-[25px] sm:text-[25px]
                        leading-[1.2] text-[#10110C]
                        group-hover:text-white
                        transition-colors duration-500"
                                            >
                                                {benefit.title}
                                            </h3>

                                            {/* Decorative Line */}
                                            <div
                                                className="w-10 h-[2px] bg-[#C4CC00]
                        mb-5 mt-2 group-hover:bg-[#E8F000]
                        group-hover:w-20 transition-all duration-500"
                                            />

                                            {/* Description */}
                                            <p
                                                className="relative z-10 text-[#666666]
                        text-sm leading-[1.4] flex-1
                        group-hover:text-white/65
                        transition-colors duration-500"
                                            >
                                                {benefit.description}
                                            </p>

                                            {/* Bottom Label */}
                                            {benefit.label && (
                                                <div
                                                    className="relative z-10 flex items-center
                          gap-2 mt-4 pt-4 border-t border-black/10
                          group-hover:border-white/15
                          transition-colors duration-500"
                                                >
                                                    <FaCheckCircle
                                                        size={12}
                                                        className="text-[#747900]
                            group-hover:text-[#E8F000]"
                                                    />

                                                    <span
                                                        className="text-[10px] uppercase
                            tracking-[0.14em] font-medium
                            text-[#777777] group-hover:text-white/70"
                                                    >
                                                        {benefit.label}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Hover Bottom Border */}
                                            <div
                                                className="absolute bottom-0 left-0
                        w-0 h-[4px] bg-[#E8F000]
                        group-hover:w-full transition-all duration-700"
                                            />

                                        </article>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                    </motion.div>
                )}

            </div>
        </section>
    );
}
