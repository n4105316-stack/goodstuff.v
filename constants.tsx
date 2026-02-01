
import React from 'react';
import { Package, StoreInfo } from './types';

export const STORE_INFO: StoreInfo = {
  name: "Goodstuff.v",
  instagram: "@Goodstuff.v",
  contact: "+62 851-7508-6755",
};

export const PACKAGES: Package[] = [
  {
    id: "A",
    name: "Paket A (Hemat)",
    price: "49.000",
    items: [
      "Roti Kacang Toples 400gr (Ori/Pandan)",
      "Kurma Premium",
      "Nextar Box",
      "Kartu Ucapan Eksklusif"
    ],
    color: "rose"
  },
  {
    id: "B",
    name: "Paket B (Favorit)",
    price: "59.000",
    items: [
      "Roti Kacang Toples 400gr (Ori/Pandan)",
      "Kurma Premium",
      "Mangkuk Keramik Cantik",
      "Tasbih Digital",
      "Kartu Ucapan Eksklusif"
    ],
    color: "amber"
  },
  {
    id: "C",
    name: "Paket C (Lengkap)",
    price: "69.000",
    items: [
      "Roti Kacang Toples 400gr (Ori/Pandan)",
      "Basreng Toples 250gr (Ori/Pedas)",
      "Tasbih Digital",
      "Kartu Ucapan Eksklusif"
    ],
    color: "indigo",
    isBestSeller: true
  },
  {
    id: "D",
    name: "Paket D (Tumbler)",
    price: "45.000",
    originalPrice: "55.000",
    items: [
      "Roti Kacang Toples 400ml (Ori/Pandan)",
      "Tumbler Aesthetic",
      "Tasbih Digital",
      "Kartu Ucapan Eksklusif"
    ],
    color: "teal"
  },
  {
    id: "E",
    name: "Paket E (Sultan)",
    price: "70.000",
    items: [
      "Roti Kacang Toples 400gr (Ori/Pandan)",
      "Kurma Premium",
      "Tasbih Digital",
      "Nextar Box",
      "Sajadah Travel",
      "Kartu Ucapan Eksklusif"
    ],
    color: "orange"
  }
];

export const KetupatIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor">
    <path d="M50 5 L95 50 L50 95 L5 50 Z" />
    <path d="M50 5 V95 M5 50 H95" stroke="white" strokeWidth="2" strokeOpacity="0.3" fill="none" />
    <rect x="45" y="90" width="10" height="20" rx="2" />
    <rect x="35" y="100" width="30" height="5" rx="1" />
  </svg>
);

export const StarIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
