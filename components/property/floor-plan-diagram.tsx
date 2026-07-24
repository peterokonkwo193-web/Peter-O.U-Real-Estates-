"use client";

/**
 * Procedurally generated schematic floor plan derived from the property's
 * room counts. Stands in for a real architectural drawing until one is
 * uploaded via the admin dashboard.
 */
export function FloorPlanDiagram({
  bedrooms,
  bathrooms,
  sizeSqm,
}: {
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number;
}) {
  const rooms = [
    { label: "Living Room", w: 2 },
    ...Array.from({ length: Math.max(bedrooms, 1) }, (_, i) => ({
      label: `Bedroom ${i + 1}`,
      w: 1,
    })),
    { label: "Kitchen", w: 1 },
    ...Array.from({ length: Math.max(bathrooms, 1) }, (_, i) => ({
      label: `Bathroom ${i + 1}`,
      w: 0.6,
    })),
  ];

  const cols = 4;

  return (
    <div className="rounded-2xl border border-navy-100 bg-navy-50/50 p-5">
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {rooms.map((room, i) => (
          <div
            key={room.label + i}
            style={{ gridColumn: `span ${Math.min(cols, Math.round(room.w * 2))} / span ${Math.min(cols, Math.round(room.w * 2))}` }}
            className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border-2 border-dashed border-navy-200 bg-white p-2 text-center"
          >
            <span className="text-[0.65rem] font-semibold uppercase tracking-wide text-navy-500">
              {room.label}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Schematic layout · Approx. {sizeSqm} sqm total · Not to scale
      </p>
    </div>
  );
}
