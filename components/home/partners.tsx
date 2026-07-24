const PARTNERS = [
  "Title Verification Network",
  "Legal & Escrow Partners",
  "Licensed Surveyors Alliance",
  "Mortgage Advisory Partners",
  "Property Insurance Partners",
  "Diaspora Remittance Partners",
];

export function Partners() {
  return (
    <section className="border-y border-navy-100 bg-white py-12">
      <div className="container-fluid">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted Verification &amp; Service Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {PARTNERS.map((name) => (
            <span
              key={name}
              className="font-display text-sm font-semibold uppercase tracking-wide text-navy-300"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
