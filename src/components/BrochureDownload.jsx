"use client";

import { useState, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import axios from "axios";

import {
  FiX,
  FiUser,
  FiPhone,
  FiDownload,
  FiFileText,
  FiShield,
  FiLoader,
} from "react-icons/fi";

const brandGradient =
  "linear-gradient(90deg, #b8c900 0%, #dddf00 35%, #f0f542 65%, #a9c000 100%)";

const initialFormData = {
  name: "",
  phone: "",
};

export default function BrochureDownload({
  isOpen,
  onClose,
  product = "N/A",
  brochureUrl = "/Brochure.pdf",
}) {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formId = useId();

  // Prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape" && !loading) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, loading, onClose]);

  // Reset error when popup opens
  useEffect(() => {
    if (isOpen) {
      setError("");
    }
  }, [isOpen]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
  };

  // Submit form and download brochure
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    // Name validation
    if (formData.name.trim().length < 2) {
      setError("Please enter your valid name.");
      return;
    }

    // Phone validation
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    const websiteUrl =
      window.location.hostname + window.location.pathname;

    try {
      const payload = {
        platform: websiteUrl || "Cubiloo Cubicles System",
        platformEmail: "cubiloocubicles@gmail.com",
        supplierToken: "6a9fb2bdd936bdc2bb1d6df7",
        name: formData.name.trim(),
        phone: formData.phone,
        email: "N/A",
        company: "N/A",
        place: "N/A",
        product: product || "N/A",
        message: "Customer requested to download the brochure.",
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (data?.success) {
        // Download brochure after successful submission
        const link = document.createElement("a");

        link.href = brochureUrl;
        link.download = "Cubiloo-Cubicles-Brochure.pdf";

        document.body.appendChild(link);

        link.click();

        link.remove();

        // Reset form
        setFormData(initialFormData);

        // Close popup
        onClose();
      } else {
        setError(
          data?.message ||
            "Submission failed. Please try again."
        );
      }
    } catch (submitError) {
      console.error(
        "Brochure form submission error:",
        submitError
      );

      setError(
        submitError?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm"
      onClick={() => !loading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${formId}-title`}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {/* ==============================
            MODAL HEADER
        ============================== */}

        <div className="relative overflow-hidden bg-[#111111] p-5 text-white">

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#dddf00]/15" />

          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#dddf00]/15" />

          {/* Close Button */}
          <button
            type="button"
            aria-label="Close brochure form"
            disabled={loading}
            onClick={onClose}
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all hover:rotate-90 hover:bg-white hover:text-black disabled:opacity-50"
          >
            <FiX size={20} />
          </button>

          {/* Brochure Icon */}
          <div
            style={{
              background: brandGradient,
            }}
            className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-black"
          >
            <FiFileText size={23} />
          </div>

          {/* Brand Label */}
          <div className="mb-2 flex items-center gap-2">
            <span className="h-[2px] w-6 bg-[#dddf00]" />

            <span className="text-[9px] font-semibold tracking-[0.25em] text-[#dddf00]">
              CUBILOO CUBICLES
            </span>
          </div>

          {/* Heading */}
          <h2
            id={`${formId}-title`}
            className="text-2xl font-semibold leading-tight tracking-tight"
          >
            Download Our Brochure
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
            Explore our premium toilet cubicle systems
            and customized restroom solutions.
          </p>
        </div>

        {/* ==============================
            FORM SECTION
        ============================== */}

        <form
          onSubmit={handleSubmit}
          className="space-y-3 p-5"
        >
          {/* Full Name */}
          <div>
            <label
              htmlFor={`${formId}-name`}
              className="mb-1.5 block text-sm font-semibold text-black"
            >
              Full Name
              <span className="ml-1 text-[#a9c000]">
                *
              </span>
            </label>

            <div className="relative">
              <FiUser
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-black/70"
              />

              <input
                id={`${formId}-name`}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                autoFocus
                required
                disabled={loading}
                className="h-11 w-full rounded-lg border border-gray-200 bg-[#f8f8f8] pl-11 pr-3 text-sm text-black outline-none transition-all placeholder:text-gray-400 focus:border-[#a9c000] focus:ring-2 focus:ring-[#dddf00]/20 disabled:opacity-60"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor={`${formId}-phone`}
              className="mb-1.5 block text-sm font-semibold text-black"
            >
              Phone Number
              <span className="ml-1 text-[#a9c000]">
                *
              </span>
            </label>

            <div className="flex h-11 items-center overflow-hidden rounded-lg border border-gray-200 bg-[#f8f8f8] transition-all focus-within:border-[#a9c000] focus-within:ring-2 focus-within:ring-[#dddf00]/20">

              <div className="flex shrink-0 items-center gap-2 border-r border-gray-200 px-3.5 text-black">
                <FiPhone size={17} />

                <span className="text-sm font-semibold">
                  +91
                </span>
              </div>

              <input
                id={`${formId}-phone`}
                type="tel"
                name="phone"
                inputMode="numeric"
                autoComplete="tel-national"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter mobile number"
                maxLength={10}
                required
                disabled={loading}
                className="h-full min-w-0 w-full bg-transparent px-3 text-sm text-black outline-none placeholder:text-gray-400 disabled:opacity-60"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600"
            >
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: brandGradient,
            }}
            className="group flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold text-black shadow-md transition-all duration-300 hover:brightness-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <FiLoader
                  size={19}
                  className="animate-spin"
                />

                Submitting...
              </>
            ) : (
              <>
                <FiDownload
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />

                Submit & Download
              </>
            )}
          </button>

          {/* Privacy Note */}
          <div className="flex items-center justify-center gap-2 text-center text-[10px] text-gray-500">
            <FiShield
              size={14}
              className="shrink-0 text-black/70"
            />

            <span>
              Your details are used for your brochure request.
            </span>
          </div>
        </form>

        {/* Bottom Gradient */}
        <div
          className="h-1.5 w-full"
          style={{
            background: brandGradient,
          }}
        />
      </div>
    </div>,
    document.body
  );
}