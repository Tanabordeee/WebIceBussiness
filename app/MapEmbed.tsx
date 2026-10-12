"use client";

import dynamic from "next/dynamic";

const MapEmbedContent = dynamic(() => import("./MapEmbedContent"), { ssr: false });

export default function MapEmbed() {
  return <MapEmbedContent />;
}
