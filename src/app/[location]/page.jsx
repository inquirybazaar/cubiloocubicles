
import React from "react";
import { notFound, redirect } from "next/navigation";

import ToiletPartitionsLocation from "@/components/Location/ToiletPartitionsLocation";
import ToiletCubiclesLocation from "@/components/Location/ToiletCubiclesLocation";
import partitionCities, { cubicleCities, commercialToilet, restroomCubicle } from "@/components/Location/city";
import CommercialToilet from "@/components/Location/CommercialToilet";
import RestroomCubicle from "@/components/Location/RestroomCubicle";

const partitionPrefix = "toilet-partitions-manufacturer-in-";
const cubiclePrefix = "toilet-cubicles-manufacturers-in-";
const commercialPrefix = "commercial-toilet-cubicle-in-";
const restroomPrefix = "restroom-cubicle-in-";

// Page-specific meta descriptions that replace the default city template.
const descriptionOverrides = {
  "toilet-cubicles-manufacturers-in-delhi":
    "Cubiloo is a trusted toilet cubicles manufacturer in Delhi. Explore durable, stylish toilet cubicle systems for offices, malls and schools. Get a quote.",
  "toilet-partitions-manufacturer-in-delhi":
    "Toilet partitions manufacturer in Delhi. Cubiloo offers durable partition systems with quality materials, modern designs and professional installation.",
};

async function getLocationData(location) {
  if (location.startsWith(partitionPrefix)) {
    const city = location.replace(partitionPrefix, "");
    const cityPath = `/${location}/`;

    const isListedCity = partitionCities.some(
      (item) => item.href === cityPath
    );

    if (!isListedCity) return null;

    return {
      city,
      type: "partition",
      title: `Toilet Partitions Manufacturer in ${formatCity(city)} | Cubiloo Cubicles`,
      description: `Looking for a toilet partitions manufacturer in ${formatCity(city)}? Cubiloo offers premium toilet partition solutions with quality materials, modern designs, and professional installation.`,
    };
  }

  if (location.startsWith(cubiclePrefix)) {
    const city = location.replace(cubiclePrefix, "");
    const cityPath = `/${location}/`;

    const isListedCity = cubicleCities.some(
      (item) => item.href === cityPath
    );

    if (!isListedCity) return null;

    return {
      city,
      type: "cubicle",
      title: `Toilet Cubicles Manufacturers in ${formatCity(city)} | Cubiloo Cubicles`,
      description: `Cubiloo is a trusted toilet cubicles manufacturer in ${formatCity(city), ""}. Explore durable, stylish and high-quality toilet cubicle solutions for commercial and public spaces.`,
    };
  }

  if (location.startsWith(commercialPrefix)) {
    const city = location.replace(commercialPrefix, "");
    const cityPath = `/${location}/`;

    const isListedCity = commercialToilet.some(
      (item) => item.href === cityPath
    );

    if (!isListedCity) return null;

    return {
      city,
      type: "commercial",
      title: `Commercial Toilet Cubicles in ${formatCity(city)} | Cubiloo Cubicles`,
      description: `Looking for commercial toilet cubicles in ${formatCity(city)}? Explore durable, customized toilet cubicle systems from Cubiloo for offices, malls, hotels and institutions.`,
    };
  }

  if (location.startsWith(restroomPrefix)) {
    const city = location.replace(restroomPrefix, "");
    const cityPath = `/${location}/`;

    const isListedCity = restroomCubicle.some((item) => item.href === cityPath);

    if (!isListedCity) return null;

    return {
      city,
      type: "restroom",
      title: `Restroom Cubicle in ${formatCity(city)} | Cubiloo Cubicles`,
      description: `Looking for restroom cubicles in ${formatCity(city)}? Cubiloo offers modern, durable and customized restroom cubicle systems for offices, malls, hotels and institutions.`,
    };
  }

  return null;
}

function formatCity(city) {
  return city.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

export async function generateMetadata({ params }) {
  const { location } = await params;
  const data = await getLocationData(location);

  if (!data) {
    return {
      title: "Page Not Found | Cubiloo",
      description: "The requested location page could not be found.",
    };
  }

  return {
    title: data.title,
    description: descriptionOverrides[location] || data.description,
    alternates: {
      canonical: `https://www.cubiloocubicles.com/${location}`,
    },
  };
}

export default async function LocationPage({ params }) {
  const { location } = await params;
  const data = await getLocationData(location);

  if (!data) redirect("/");

  if (data.type === "partition") {
    return <ToiletPartitionsLocation city={formatCity(data.city)} />;
  }

  if (data.type === "cubicle") {
    return <ToiletCubiclesLocation city={formatCity(data.city)} />;
  }

  if (data.type === "commercial") {
    return <CommercialToilet city={formatCity(data.city)} />;
  }

  if (data.type === "restroom") {
    return <RestroomCubicle city={formatCity(data.city)} />;
  }

  notFound();
}