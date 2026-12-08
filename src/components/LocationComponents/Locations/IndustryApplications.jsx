
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Building2,
    ShoppingBag,
    Hotel,
    Hospital,
    GraduationCap,
    Plane,
    Factory,
    Utensils,
} from "lucide-react";

import "swiper/css";

const iconMap = {
    office: Building2,
    mall: ShoppingBag,
    hotel: Hotel,
    hospital: Hospital,
    school: GraduationCap,
    airport: Plane,
    factory: Factory,
    restaurant: Utensils,
};

export default function IndustryApplications({
    eyebrow = "INDUSTRIES WE SERVE",
    title = "Commercial Toilet Cubicle Solutions",
    highlight = "for Different Industries",
    description,
    subDescription,
    industries = [],
}) {
    const swiperRef = useRef(null);

    const [activeIndex, setActiveIndex] = useState(0);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const updateSwiper = (swiper) => {
        setActiveIndex(swiper.realIndex);
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <section className="relative bg-white text-[#10110C] py-12 md:py-15 overflow-hidden">

            {/* Background Glow */}
            <div
                className="absolute -top-40 right-0 w-[600px] h-[600px]
        bg-[#E8F000]/[0.06] blur-[150px] rounded-full
        pointer-events-none"
            />

            <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* SECTION HEADER */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-16 items-start mb-8 md:mb-12">

                    {/* Left Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="flex items-center gap-4 mb-3">
                            <span className="w-12 h-[2px] bg-[#E8F000]" />

                            <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#10110C]">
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

                    {/* Right Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="lg:border-l lg:border-black/15 lg:pl-6"
                    >
                        {description && (
                            <p className="text-[#666666] text-sm sm:text-base leading-[1.25]">
                                {description}
                            </p>
                        )}

                        {subDescription && (
                            <p className="text-[#333333] text-sm sm:text-base leading-[1.25] mt-2">
                                {subDescription}
                            </p>
                        )}
                    </motion.div>
                </div>

                {/* INDUSTRY SLIDER */}
                {industries.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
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
                            onBreakpoint={updateSwiper}
                            onUpdate={updateSwiper}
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
                            {industries.map((industry, index) => {
                                const Icon = iconMap[industry.icon] || Building2;

                                return (
                                    <SwiperSlide
                                        key={industry.id || index}
                                        className="!h-auto flex"
                                    >
                                        <article
                                            className="group relative w-full h-full flex flex-col
                      bg-[#F8F8F5] border border-black/10
                      hover:border-[#B6BD00]
                      transition-colors duration-500"
                                        >

                                            {/* CARD IMAGE */}
                                            <div className="relative h-[230px] sm:h-[250px] xl:h-[290px] overflow-hidden">

                                                <Image
                                                    src={industry.image}
                                                    alt={industry.imageAlt || industry.title}
                                                    fill
                                                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                                    className="object-cover object-center
                          transition-transform duration-700
                          group-hover:scale-110"
                                                />

                                                {/* Image Gradient */}
                                                <div
                                                    className="absolute inset-0 bg-gradient-to-t
                          from-black/40 via-transparent to-black/10"
                                                />

                                                {/* Arrow Decoration */}
                                                <div
                                                    className="absolute top-4 right-4 w-10 h-10
                          rounded-full border border-white/50
                          bg-white/90 text-[#10110C] backdrop-blur-md
                          flex items-center justify-center
                          group-hover:bg-[#E8F000]
                          group-hover:border-[#E8F000]
                          transition-all duration-300"
                                                >
                                                    <ArrowUpRight size={19} />
                                                </div>

                                                {/* Industry Icon */}
                                                <div
                                                    className="absolute bottom-0 left-2
                          w-[60px] h-[60px] bg-[#E8F000]
                          flex items-center justify-center text-[#10110C]"
                                                >
                                                    <Icon size={30} strokeWidth={1.5} />
                                                </div>

                                            </div>

                                            {/* CARD CONTENT */}
                                            <div className="relative flex-1 flex flex-col p-2 sm:px-4 py-3">

                                                <h3 className="font-serif mb-2 text-[#10110C] text-2xl xl:text-[25px] leading-[1.2]">
                                                    {industry.title}
                                                </h3>

                                                <div className="">
                                                    {industry.paragraphs?.map((paragraph, i) => (
                                                        <p
                                                            key={i}
                                                            className="text-[#666666] mt-2 text-sm leading-[1.85]"
                                                        >
                                                            {paragraph}
                                                        </p>
                                                    ))}
                                                </div>

                                                {/* Bottom Decorative Line */}
                                                <div
                                                    className="absolute bottom-0 left-0 w-0 h-[3px]
                          bg-[#E8F000] group-hover:w-full
                          transition-all duration-700"
                                                />

                                            </div>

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
