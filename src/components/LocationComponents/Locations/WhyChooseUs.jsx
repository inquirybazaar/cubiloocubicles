
"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";

import {
    FaAward,
    FaBuilding,
    FaHandshake,
    FaDraftingCompass,
    FaHeadset,
    FaLayerGroup,
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
} from "react-icons/fa";

import "swiper/css";

const iconMap = {
    experience: FaAward,
    projects: FaBuilding,
    partners: FaHandshake,
    engineering: FaDraftingCompass,
    support: FaHeadset,
    products: FaLayerGroup,
};

export default function WhyChooseUs({
    eyebrow = "THE CUBILOO ADVANTAGE",
    title = "Why Choose Cubiloo Cubicles",
    highlight = "for Restroom Cubicle Solutions?",
    description,
    subDescription,
    features = [],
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
        setProgress(
            Math.max(0, Math.min(1, swiper.progress || 0))
        );
    };

    return (
        <section className="relative bg-white text-[#10110C] py-10 md:py-15 overflow-hidden">

            {/* Background Decoration */}
            <div
                className="absolute -top-48 -right-48
        w-[550px] h-[550px] rounded-full
        border border-black/[0.04] pointer-events-none"
            />

            <div
                className="absolute -top-32 -right-32
        w-[430px] h-[430px] rounded-full
        border border-black/[0.04] pointer-events-none"
            />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* SECTION HEADER */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-16 items-end mb-5 md:mb-8">
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75 }}
                    >
                        <div className="flex items-center gap-4 mb-2">
                            <span className="w-12 h-[2px] bg-[#E8F000]" />

                            <span className="text-xs font-medium uppercase tracking-[0.22em]">
                                {eyebrow}
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] xl:text-[50px] leading-[1.12] tracking-tight">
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
                        className="lg:border-l lg:border-black/15 lg:pl-8"
                    >
                        {description && (
                            <p className="text-[#666666] text-sm sm:text-base leading-[1.4]">
                                {description}
                            </p>
                        )}

                        {subDescription && (
                            <p className="text-[#444444] text-sm sm:text-base leading-[1.4] mt-3">
                                {subDescription}
                            </p>
                        )}
                    </motion.div>
                </div>

                {/* FEATURES SLIDER */}
                {features.length > 0 && (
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
                                    slidesPerView: 3,
                                    spaceBetween: 24,
                                },
                            }}
                            className="!overflow-hidden"
                        >
                            {features.map((feature, index) => {
                                const Icon =
                                    iconMap[feature.icon] || FaCheckCircle;

                                return (
                                    <SwiperSlide
                                        key={feature.id || index}
                                        className="!h-auto !flex"
                                    >
                                        <article
                                            className="group relative w-full min-h-[340px]
                      flex flex-col bg-[#F5F3ED]
                      border border-black/[0.08]
                      p-4 sm:p-6 overflow-hidden
                      hover:border-[#B6BD00]
                      transition-all duration-500"
                                        >

                                            {/* Decorative Circle */}
                                            <div
                                                className="absolute -top-20 -right-20
                        w-48 h-48 rounded-full
                        border border-black/[0.05]
                        group-hover:scale-125
                        transition-transform duration-700
                        pointer-events-none"
                                            />

                                            {/* TOP ICON & NUMBER */}
                                            <div className="relative flex items-center justify-between mb-5">

                                                {/* Icon */}
                                                <div
                                                    className="w-[65px] h-[65px]
                          bg-white border border-black/10
                          flex items-center justify-center
                          text-[#10110C]
                          group-hover:bg-[#E8F000]
                          group-hover:border-[#E8F000]
                          transition-all duration-500"
                                                >
                                                    <Icon size={29} />
                                                </div>

                                                {/* Index */}
                                                <span className="text-xs tracking-[0.2em] text-black/40">
                                                    / {String(index + 1).padStart(2, "0")}
                                                </span>

                                            </div>

                                            {/* STATISTIC OR KEYWORD */}
                                            {feature.value && (
                                                <div className="relative mb-2">
                                                    <span
                                                        className="font-serif text-[44px]
                            sm:text-[52px] xl:text-[60px]
                            leading-none tracking-tight
                            text-[#10110C]"
                                                    >
                                                        {feature.value}
                                                    </span>

                                                    {feature.unit && (
                                                        <span className="ml-2 text-sm text-[#747900] font-medium">
                                                            {feature.unit}
                                                        </span>
                                                    )}
                                                </div>
                                            )}

                                            {/* Feature Title */}
                                            <h3
                                                className="relative font-serif
                        text-xl sm:text-2xl leading-[1.25]"
                                            >
                                                {feature.title}
                                            </h3>

                                            {/* Decorative Line */}
                                            <div
                                                className="w-10 h-[2px] bg-[#E8F000]
                        mb-5 mt-2 group-hover:w-20
                        transition-all duration-500"
                                            />

                                            {/* Description */}
                                            <p
                                                className="relative flex-1 text-[#666666]
                        text-sm leading-[1.5]"
                                            >
                                                {feature.description}
                                            </p>

                                            {/* Bottom Label */}
                                            {feature.label && (
                                                <div
                                                    className="relative flex items-center
                          gap-2 mt-4 pt-4 border-t border-black/10"
                                                >
                                                    <FaCheckCircle
                                                        size={13}
                                                        className="text-[#747900]"
                                                    />

                                                    <span
                                                        className="text-[10px] sm:text-[11px]
                            uppercase tracking-[0.13em]
                            font-medium text-[#555555]"
                                                    >
                                                        {feature.label}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Hover Bottom Line */}
                                            <div
                                                className="absolute bottom-0 left-0
                        w-0 h-[4px] bg-[#E8F000]
                        group-hover:w-full
                        transition-all duration-700"
                                            />

                                        </article>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>

                        {/* SLIDER CONTROLS */}
                        <div className="flex items-center justify-between gap-4 sm:gap-8 mt-5 md:mt-8">

                            {/* Counter */}
                            <div className="flex items-baseline gap-2 shrink-0">
                                <span className="font-serif text-[#10110C] text-3xl sm:text-4xl">
                                    {String(activeIndex + 1).padStart(2, "0")}
                                </span>

                                <span className="text-black/30">/</span>

                                <span className="text-black/50 text-sm">
                                    {String(features.length).padStart(2, "0")}
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="relative flex-1 h-[2px] bg-black/10 overflow-hidden">
                                <motion.div
                                    className="absolute left-0 top-0 h-full bg-[#A5AD00]"
                                    animate={{
                                        width: `${(1 / features.length +
                                            progress * (1 - 1 / features.length)) *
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
                                    aria-label="Previous feature"
                                    disabled={isBeginning}
                                    onClick={() => swiperRef.current?.slidePrev()}
                                    className="w-11 h-11 sm:w-14 sm:h-14
                  rounded-full border border-black/20
                  flex items-center justify-center
                  text-[#10110C] hover:bg-[#E8F000]
                  hover:border-[#E8F000]
                  transition-all duration-300
                  disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <FaArrowLeft size={16} />
                                </button>

                                <button
                                    type="button"
                                    aria-label="Next feature"
                                    disabled={isEnd}
                                    onClick={() => swiperRef.current?.slideNext()}
                                    className="w-11 h-11 sm:w-14 sm:h-14
                  rounded-full bg-[#E8F000]
                  flex items-center justify-center
                  text-[#10110C] hover:bg-[#10110C]
                  hover:text-white transition-all duration-300
                  disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <FaArrowRight size={16} />
                                </button>

                            </div>
                        </div>

                    </motion.div>
                )}

            </div>
        </section>
    );
}
