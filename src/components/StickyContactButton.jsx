"use client";

import { useState } from "react";
import { handleCallClick, handleWhatsappClick } from "@/libs/track";
import { usePathname } from "next/navigation";

import { FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall, FiArrowUpRight } from "react-icons/fi";

import BrochureDownload from "@/components/BrochureDownload";

const brandGradient =
  "linear-gradient(90deg, #b8c900 0%, #dddf00 35%, #f0f542 65%, #a9c000 100%)";

export default function StickyContactButton() {
  const pathname = usePathname();

  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  // Open brochure popup
  const handleBrochureOpen = () => {
    setIsBrochureOpen(true);
  };

  // Close brochure popup
  const handleBrochureClose = () => {
    setIsBrochureOpen(false);
  };

  // Hide buttons on admin pages
  if (pathname.startsWith("/admin")) return null;

  const buttonStyle =
    "group flex h-12 w-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white text-[#222] shadow-lg transition-all duration-300 ease-in-out hover:w-36 hover:rounded-full hover:justify-start hover:px-4";

  return (
    <>
      {/* ==========================================
          LEFT SIDE - DOWNLOAD BROCHURE BUTTON
      ========================================== */}

      <div className="fixed bottom-6 left-3 z-[999] sm:bottom-8 sm:left-8">
        <button
          type="button"
          onClick={handleBrochureOpen}
          aria-label="Download brochure"
          style={{
            background: brandGradient,
          }}
          className="
            group
            relative
            flex
            items-center
            justify-between
            gap-3
            overflow-hidden
            rounded-full
            py-2
            pl-4
            pr-2
            text-black
            shadow-[0_5px_25px_rgba(184,201,0,0.25)]
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-[0_8px_30px_rgba(184,201,0,0.4)]
            active:scale-95
            sm:gap-3
            sm:pl-
            sm:pr-2.5
          "
        >
          {/* Button Text */}
          <span className="whitespace-nowrap text-xs font-bold sm:text-sm">
            Get Brochure
          </span>

          {/* Black Circular Arrow */}
          <span
            className="
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-black
              text-white
              transition-transform
              duration-300
              group-hover:rotate-12
              sm:h-10
              sm:w-10
            "
          >
            <FiArrowUpRight
              size={21}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </button>
      </div>

      {/* ==========================================
          RIGHT SIDE - CALL & WHATSAPP
      ========================================== */}

      <div className="fixed bottom-6 right-4 z-[999] flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">

        {/* Call Button */}
        <a
          onClick={() =>
            handleCallClick({
              source: "Website",
            })
          }
          href="tel:+919797977832"
          aria-label="Call us"
          className={buttonStyle}
        >
          <FiPhoneCall
            size={20}
            className="shrink-0 text-red-500"
          />

          <span className="hidden whitespace-nowrap text-sm font-semibold group-hover:block">
            Call us
          </span>
        </a>

        {/* WhatsApp Button */}
        <a
          onClick={() =>
            handleWhatsappClick({
              source: "Website",
            })
          }
          href="https://wa.me/917837830803"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="
            group
            flex
            h-12
            w-12
            items-center
            justify-center
            gap-2
            overflow-hidden
            rounded-full
            bg-[#25D366]
            text-white
            shadow-lg
            transition-all
            duration-300
            ease-in-out
            hover:w-36
            hover:justify-start
            hover:rounded-full
            hover:bg-[#20bd5a]
            hover:px-4
          "
        >
          <FaWhatsapp
            size={25}
            className="shrink-0"
          />

          <span className="hidden whitespace-nowrap text-sm font-semibold group-hover:block">
            WhatsApp
          </span>
        </a>
      </div>

      {/* ==========================================
          BROCHURE DOWNLOAD POPUP
      ========================================== */}

      {isBrochureOpen && (
        <BrochureDownload
          isOpen={isBrochureOpen}
          onClose={handleBrochureClose}
          brochureUrl="/Brochure.pdf"
        />
      )}
    </>
  );
}