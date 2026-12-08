
"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";

import {
    FaClipboardList,
    FaDraftingCompass,
    FaLayerGroup,
    FaIndustry,
    FaTools,
    FaCheckDouble,
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
} from "react-icons/fa";

import "swiper/css";

const iconMap = {
    assessment: FaClipboardList,
    design: FaDraftingCompass,
    selection: FaLayerGroup,
    manufacturing: FaIndustry,
    installation: FaTools,
    inspection: FaCheckDouble,
};

export default function ProjectExecution({
    eyebrow = "OUR WORKING PROCESS",
    title = "Restroom Cubicle",
    highlight = "Project Execution Process",
    description,
    subDescription,
    steps = [],
    background = "#F5F3ED",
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
        <section
            style={{ backgroundColor: background }}
            className="relative text-[#10110C] py-12 md:py-15 overflow-hidden"
        >
            {/* Background Decoration */}
            <div
                className="absolute -top-40 -right-40
        w-[500px] h-[500px] rounded-full
        border border-black/[0.04] pointer-events-none"
            />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* SECTION HEADER */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-16 items-end mb-8 md:mb-10">
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75 }}
                    >
                        <div className="flex items-center gap-4 mb-3">
                            <span className="w-12 h-[2px] bg-[#E8F000]" />

                            <span className="text-xs font-medium uppercase tracking-[0.22em]">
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
                        className="lg:border-l lg:border-black/15 lg:pl-8"
                    >
                        {description && (
                            <p className="text-[#666666] text-sm sm:text-base leading-[1.85]">
                                {description}
                            </p>
                        )}

                        {subDescription && (
                            <p className="text-[#333333] text-sm sm:text-base leading-[1.85] mt-3">
                                {subDescription}
                            </p>
                        )}
                    </motion.div>
                </div>

                {/* PROCESS SLIDER */}
                {steps.length > 0 && (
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
                                    slidesPerView: 4,
                                    spaceBetween: 24,
                                },
                            }}
                            className="!overflow-hidden"
                        >
                            {steps.map((step, index) => {
                                const Icon =
                                    iconMap[step.icon] || FaCheckCircle;

                                return (
                                    <SwiperSlide
                                        key={step.id || index}
                                        className="!h-auto !flex"
                                    >
                                        <div className="group relative w-full flex flex-col">

                                            {/* TIMELINE INDICATOR */}
                                            <div className="relative flex items-center mb-5">

                                                {/* Step Circle */}
                                                <div
                                                    className="relative z-10 w-12 h-12
                          sm:w-14 sm:h-14 rounded-full
                          bg-[#E8F000] border border-[#D5DD00]
                          flex items-center justify-center
                          text-[#10110C] font-serif text-xl
                          group-hover:bg-[#10110C]
                          group-hover:text-[#E8F000]
                          group-hover:border-[#10110C]
                          transition-all duration-500"
                                                >
                                                    {String(index + 1).padStart(2, "0")}
                                                </div>

                                                {/* Connecting Line */}
                                                <div
                                                    className="flex-1 h-[1px]
                          bg-black/15 relative"
                                                >
                                                    <div
                                                        className="absolute left-0 top-0
                            w-0 h-full bg-[#A5AD00]
                            group-hover:w-full
                            transition-all duration-700"
                                                    />
                                                </div>

                                                {/* End Point */}
                                                <span className="w-2 h-2 rounded-full bg-[#B6BD00]" />

                                            </div>

                                            {/* PROCESS CARD */}
                                            <article
                                                className="relative flex-1 flex flex-col
                        min-h-[300px] bg-white
                        border border-black/[0.08]
                        p-4 sm:p-5 xl:p-6 overflow-hidden
                        group-hover:border-[#B6BD00]
                        transition-all duration-500"
                                            >

                                                {/* Large Background Number */}
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute -bottom-6 -right-1
                          text-[150px] font-serif leading-none
                          text-transparent pointer-events-none
                          select-none group-hover:opacity-50
                          transition-opacity duration-500"
                                                    style={{
                                                        WebkitTextStroke: "1px #E4E4DC",
                                                    }}
                                                >
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                {/* Step Label */}
                                                <div className="relative flex items-center justify-between mb-4">

                                                    <span
                                                        className="text-[11px] uppercase
                            tracking-[0.2em] text-[#747900]
                            font-semibold"
                                                    >
                                                        STEP / {String(index + 1).padStart(2, "0")}
                                                    </span>

                                                    <FaArrowRight
                                                        size={15}
                                                        className="text-black/30
                            group-hover:text-[#747900]
                            group-hover:translate-x-1
                            transition-all duration-300"
                                                    />

                                                </div>

                                                {/* Icon */}
                                                <div
                                                    className="relative z-10 w-[64px] h-[64px]
                          bg-[#F5F3ED] border border-black/[0.06]
                          flex items-center justify-center
                          text-[#10110C] mb-4
                          group-hover:bg-[#E8F000]
                          group-hover:border-[#E8F000]
                          transition-all duration-500"
                                                >
                                                    <Icon size={28} />
                                                </div>

                                                {/* Title */}
                                                <h3
                                                    className="relative z-10 font-serif
                          text-base xl:text-[20px]
                          leading-[1.2]"
                                                >
                                                    {step.title}
                                                </h3>

                                                {/* Decorative Line */}
                                                <div
                                                    className="relative w-10 h-[2px]
                          bg-[#C4CC00] mb-5 mt-2
                          group-hover:w-20
                          transition-all duration-500"
                                                />

                                                {/* Description */}
                                                <p
                                                    className="relative z-10 flex-1
                          text-[#666666] text-sm leading-[1.6]"
                                                >
                                                    {step.description}
                                                </p>

                                                {/* Optional Label */}
                                                {step.label && (
                                                    <div
                                                        className="relative z-10 flex items-center
                            gap-2 mt-4 pt-4 border-t border-black/10"
                                                    >
                                                        <FaCheckCircle
                                                            size={12}
                                                            className="text-[#747900]"
                                                        />

                                                        <span
                                                            className="text-[10px] uppercase
                              tracking-[0.12em] font-medium
                              text-[#666666]"
                                                        >
                                                            {step.label}
                                                        </span>
                                                    </div>
                                                )}

                                                {/* Hover Bottom Line */}
                                                <div
                                                    className="absolute bottom-0 left-0
                          w-0 h-[3px] bg-[#E8F000]
                          group-hover:w-full
                          transition-all duration-700"
                                                />

                                            </article>
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>

                        {/* SLIDER CONTROLS */}
                        <div className="flex items-center justify-end gap-4 sm:gap-8 mt-5">

                            {/* Navigation Buttons */}
                            <div className="flex items-center gap-2 sm:gap-3 shrink-0">

                                <button
                                    type="button"
                                    aria-label="Previous step"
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
                                    aria-label="Next step"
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
