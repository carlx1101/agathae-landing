"use client";

const clients = [
  { name: "Petronas", abbr: "PETRONAS" },
  { name: "Maybank", abbr: "MAYBANK" },
  { name: "CIMB Group", abbr: "CIMB" },
  { name: "Tenaga Nasional", abbr: "TNB" },
  { name: "AirAsia", abbr: "AIRASIA" },
  { name: "Telekom Malaysia", abbr: "TM" },
  { name: "Maxis", abbr: "MAXIS" },
  { name: "Public Bank", abbr: "PUBLIC BANK" },
  { name: "RHB Bank", abbr: "RHB" },
  { name: "Axiata Group", abbr: "AXIATA" },
];

export function ClientsMarquee() {
  return (
    <section className="bg-white border-b border-gray-100 py-10 overflow-hidden">
      <div className="relative flex">
        {/* First track */}
        <div className="flex animate-marquee whitespace-nowrap">
          {clients.map((client) => (
            <div
              key={client.name}
              className="inline-flex items-center justify-center mx-10 min-w-[120px]"
            >
              <span className="text-xl font-bold tracking-tight text-gray-300 hover:text-blue-600 transition-colors duration-300 select-none">
                {client.abbr}
              </span>
            </div>
          ))}
        </div>

        {/* Duplicate for seamless loop */}
        <div className="flex animate-marquee whitespace-nowrap" aria-hidden="true">
          {clients.map((client) => (
            <div
              key={`dup-${client.name}`}
              className="inline-flex items-center justify-center mx-10 min-w-[120px]"
            >
              <span className="text-xl font-bold tracking-tight text-gray-300 hover:text-blue-600 transition-colors duration-300 select-none">
                {client.abbr}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
