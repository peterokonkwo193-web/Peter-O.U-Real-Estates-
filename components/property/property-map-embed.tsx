import { GeoPoint } from "@/lib/types";

export function PropertyMapEmbed({ coordinates, address }: { coordinates: GeoPoint; address: string }) {
  const src = `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=15&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-soft">
      <iframe
        title={`Map location for ${address}`}
        src={src}
        width="100%"
        height="360"
        loading="lazy"
        style={{ border: 0 }}
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
