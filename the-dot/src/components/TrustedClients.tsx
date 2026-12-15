"use client";

const clients = [
  { mark: "N", name: "Northstar Labs" },
  { mark: "A", name: "Aster House" },
  { mark: "F", name: "Fieldnote" },
  { mark: "M", name: "Morrow" },
  { mark: "K", name: "Kiteworks" },
  { mark: "O", name: "Orbit Works" },
];

function ClientLogo({
  index,
  mark,
}: {
  index: number;
  mark: string;
}) {
  const symbols = [
    <svg
      key="northstar"
      viewBox="0 0 40 40"
      className="h-[46%] w-[46%]"
      fill="none"
    >
      <path
        d="M20 5L23.8 16.2L35 20L23.8 23.8L20 35L16.2 23.8L5 20L16.2 16.2L20 5Z"
        fill="currentColor"
      />
    </svg>,

    <svg
      key="aster"
      viewBox="0 0 40 40"
      className="h-[46%] w-[46%]"
      fill="none"
    >
      <circle
        cx="20"
        cy="20"
        r="12"
        stroke="currentColor"
        strokeWidth="3"
      />
      <circle
        cx="20"
        cy="20"
        r="4"
        fill="currentColor"
      />
    </svg>,

    <svg
      key="fieldnote"
      viewBox="0 0 40 40"
      className="h-[46%] w-[46%]"
      fill="none"
    >
      <path
        d="M8 10H31L21 20L31 30H8V10Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>,

    <svg
      key="morrow"
      viewBox="0 0 40 40"
      className="h-[46%] w-[46%]"
      fill="none"
    >
      <path
        d="M7 29V11L20 23L33 11V29"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>,

    <svg
      key="kiteworks"
      viewBox="0 0 40 40"
      className="h-[46%] w-[46%]"
      fill="none"
    >
      <path
        d="M20 5L34 20L20 35L6 20L20 5Z"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M20 5V35"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>,

    <svg
      key="orbit"
      viewBox="0 0 40 40"
      className="h-[46%] w-[46%]"
      fill="none"
    >
      <ellipse
        cx="20"
        cy="20"
        rx="15"
        ry="7"
        stroke="currentColor"
        strokeWidth="2.5"
        transform="rotate(-30 20 20)"
      />
      <circle
        cx="20"
        cy="20"
        r="5"
        fill="currentColor"
      />
    </svg>,
  ];

  return (
    <div
      className="
        relative
        grid
        h-12
        w-12
        shrink-0
        place-items-center
        rounded-full
        border
        border-black/12
        bg-white
        text-black/60
        transition-colors
        duration-300
        group-hover:border-black
        group-hover:bg-black
        group-hover:text-white
        md:h-14
        md:w-14
      "
    >
      {symbols[index] ?? mark}
    </div>
  );
}

export function TrustedClients() {
  const marqueeClients = [...clients, ...clients];

  return (
    <section
      id="trusted-clients"
      className="
        relative
        w-full
        overflow-hidden
        border-y
        border-black/[0.06]
        bg-white
        px-6
        py-20
        text-brand
        md:px-12
        md:py-28
      "
    >
      {/* HEADER */}
      <div
        className="
          mx-auto
          mb-14
          w-full
          max-w-[1440px]
          md:mb-16
        "
      >
        <p
          className="
            font-sora
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.2em]
            text-text-muted
            md:text-[11px]
          "
        >
          Trusted clients
        </p>

        <h2
          className="
            mt-2
            max-w-[530px]
            font-sora
            text-[36px]
            font-bold
            leading-[0.94]
            tracking-[-0.055em]
            text-brand
            sm:text-[42px]
            md:text-[48px]
            lg:text-[54px]
          "
        >
          Teams we move with.
        </h2>
      </div>

      {/* MARQUEE */}
      <div className="client-marquee mx-auto max-w-[1440px] py-3">
        <div className="client-marquee-track gap-6 md:gap-10">
          {marqueeClients.map((client, idx) => {
            const clientIndex = idx % clients.length;
            return (
              <div
                key={`${client.name}-${idx}`}
                className="
                  group
                  flex
                  shrink-0
                  items-center
                  gap-4
                  rounded-full
                  border
                  border-black/[0.07]
                  bg-[#FAFAFA]
                  py-2.5
                  pl-2.5
                  pr-6
                  transition-colors
                  duration-300
                  hover:border-black/20
                  hover:bg-white
                "
              >
                <ClientLogo index={clientIndex} mark={client.mark} />
                <span
                  className="
                    whitespace-nowrap
                    font-sora
                    text-[14px]
                    font-semibold
                    tracking-[-0.02em]
                    text-brand/80
                    transition-colors
                    duration-300
                    group-hover:text-brand
                    md:text-[15px]
                  "
                >
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
