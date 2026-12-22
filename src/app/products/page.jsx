import React from 'react'
import Products from './Products'

export const metadata = {
    title: "Toilet Cubicles & Restroom Partitions | Cubiloo Cubicles",
    description:
        "Browse Cubiloo toilet cubicles in Classic and Kids ranges, plus urinal modesty panels. HPL, compact laminate and stainless steel in custom sizes.",
    alternates: {
        canonical: "https://www.cubiloocubicles.com/products",
    },
};

export default async function page({ searchParams }) {
    const params = await searchParams;
    const search = params?.search;

    return (
        <Products searchQuery={Array.isArray(search) ? search[0] || "" : search || ""} />
    )
}
