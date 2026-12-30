'use client';

import { useEffect, useRef } from "react";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import CountryFlagAndName from "../card/CountryFlagAndName";
import { findCountryByCode } from "@/utils/countries";
import Title from "./Title";

const markerIcon = L.icon({
    iconUrl: '/marker-icon.png',
    iconSize: [20, 33],
    iconAnchor: [10, 33]
});


function PropertyMap({ countryCode }: { countryCode: string }) {

    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mapRef.current) return;

        const [lat, lng] = findCountryByCode(countryCode)?.location ?? [51.505, -0.09];
        const map = L.map(mapRef.current, { scrollWheelZoom: false }).setView([lat, lng], 5);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        L.marker([lat, lng], { icon: markerIcon }).addTo(map);

        return () => {
            map.remove()
        }
    }, [countryCode]);

    return (
        <div className="mt-4">
            <div className="mb-4">
                <Title text='Where you will be staying' />
                <CountryFlagAndName countryCode={countryCode} />
            </div>
            <div ref={mapRef} className="h-[50vh] rounded-lg relative z-0" />
        </div>
    )
}

export default PropertyMap;