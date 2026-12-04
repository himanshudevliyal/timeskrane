import Link from "next/link";
import Image from "next/image";
import Container from "@mui/material/Container";
import { FiChevronRight } from "react-icons/fi";

// prefix + city are both inside the link, so the full anchor text
// ("EOT Crane Manufacturers in Faridabad") is kept for SEO.
const regions = [
  {
    name: "North India",
    cities: [
      { prefix: "EOT Crane Manufacturers in", city: "Faridabad", href: "/crane/eot-crane-manufacturers-in-faridabad" },
      { prefix: "EOT Crane Manufacturer in", city: "Delhi NCR", href: "/eot-crane-manufacturer-in-delhi-ncr" },
      { prefix: "EOT Crane Manufacturer in", city: "Rajasthan", href: "/eot-crane-manufacturer-in-rajasthan" },
      { prefix: "EOT Crane Manufacturers in", city: "Ludhiana", href: "/eot-crane-manufacturers-in-ludhiana" },
    ],
  },
  {
    name: "South India",
    cities: [
      { prefix: "EOT Crane Manufacturers in", city: "Bangalore", href: "/eot-crane-manufacturers-in-bangalore" },
      { prefix: "EOT Crane Manufacturer in", city: "Karnataka", href: "/crane/eot-crane-manufacturer-in-karnataka" },
      { prefix: "EOT Crane Manufacturers in", city: "Chennai", href: "/eot-crane-manufacturers-in-chennai" },
    ],
  },
  {
    name: "West India",
    cities: [
      { prefix: "EOT Crane Manufacturers in", city: "Pune", href: "/crane/eot-crane-manufacturers-in-pune" },
      { prefix: "EOT Crane Manufacturer in", city: "Vadodara", href: "/eot-crane-manufacturer-in-vadodara" },
      { prefix: "EOT Crane Manufacturer in", city: "Vapi", href: "/eot-crane-manufacturer-in-vapi" },
    ],
  },
  {
    name: "East India",
    cities: [
      { prefix: "EOT Crane Manufacturer in", city: "West Bengal", href: "/eot-crane-manufacturer-in-west-bengal" },
    ],
  },
  {
    name: "Central India",
    cities: [
      { prefix: "EOT Crane Manufacturers in", city: "Bhopal", href: "/eot-crane-manufacturers-in-bhopal" },
    ],
  },
];

export default function Regions() {
  return (
    <div className="section bg-gray-100">
      <Container maxWidth="xl">
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight mb-4">
            EOT Crane Manufacturers{" "}
            <span className="text-blue-700">Across India</span>
          </h2>
          <p className="text-slate-600">
            From our manufacturing base in Faridabad, Timeskrane supplies,
            installs and services EOT cranes for factories across India, from
            Punjab and Rajasthan to Gujarat, Maharashtra, Karnataka, Tamil Nadu
            and West Bengal. Our engineers also support plants in Madhya
            Pradesh, Uttar Pradesh, Jharkhand, Andhra Pradesh, Telangana and
            Kerala. Select your region below for local details, typical
            applications and a direct quote.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {regions.map((region) => (
            <div key={region.name} className="min-w-0">
              <h3 className="text-lg font-bold text-[#091B3C] border-b-2 border-yellow-400 pb-2 mb-4">
                {region.name}
              </h3>
              <ul>
                {region.cities.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="flex items-start gap-1 text-slate-600 hover:text-blue-700 transition-colors"
                    >
                      <FiChevronRight className="mt-1 shrink-0 text-blue-700" />
                      <span>
                        {c.prefix} {c.city}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Don't see your city? — photo banner like the page headers */}
        <div className="relative mt-10 overflow-hidden">
          <Image
            src="/img/banner.jpg"
            alt=""
            fill
            sizes="(min-width: 1536px) 1536px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[rgba(0,61,116,0.75)]" />
          <div className="relative grid grid-cols-12 gap-6 items-center p-6 md:p-10 text-white">
            <div className="col-span-12 lg:col-span-9">
              <h3 className="text-2xl font-bold text-[#F4CC07] mb-2">
                Don&apos;t see your city?
              </h3>
              <p className="text-white/90">
                We supply and service EOT cranes across India, including
                Hyderabad, Mumbai, Nagpur, Surat, Rajkot, Indore, Jamshedpur,
                Kanpur and Kerala. Share your location and requirement, and our
                team will confirm delivery, installation and service for your
                site.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-3 lg:justify-self-end">
              <Link href="/contact" className="inline-flex rounded-sm items-center">
                <span className="shadow-lg bg-[#F4CC07] hover:bg-[#E3BC17] text-[#003366] font-bold px-4 py-2">
                  Share Your Requirement
                </span>
                <span className="bg-white shadow-lg py-2 px-2">
                  <FiChevronRight className="text-[#003366] text-2xl" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white border-l-4 border-[#E3BC17] shadow-sm px-6 py-4">
          <p className="text-slate-600">
            <span className="font-bold text-[#091B3C]">Planning a budget?</span>{" "}
            Read our guide to EOT crane costs by capacity.
          </p>
          <Link
            href="/blog/eot-crane-price-in-india-2026-complete-cost-guide-by-capacity"
            className="group inline-flex items-center gap-1 shrink-0 font-bold text-blue-700 hover:text-blue-800"
          >
            EOT crane price in India 2026 guide
            <FiChevronRight className="text-xl transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
