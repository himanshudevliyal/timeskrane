import Container from "@mui/material/Container";
import { FiPlus } from "react-icons/fi";

// One list drives both the visible FAQs and the FAQPage schema
// (built in src/app/page.js), so Google sees schema that matches the page.
export const homeFaqs = [
  {
    q: "What is an EOT crane?",
    a: "EOT stands for electric overhead travelling crane. It moves loads along a runway fixed high in a building. The bridge travels on rails, the hoist moves across the bridge, and the operator controls it from a pendant, a radio remote or a cabin.",
  },
  {
    q: "What are the various types of EOT crane?",
    a: "The main types are single girder, double girder and underslung (suspension) EOT cranes. Jib and gantry cranes are related overhead lifting options. The right type depends on your capacity, span, lift height, duty cycle and building.",
  },
  {
    q: "What is the difference between a single girder and a double girder EOT crane?",
    a: "A single girder crane has one bridge girder, so it is lighter and usually costs less. It suits light to medium duty work. A double girder crane has two girders, which gives higher capacity, longer span, better hook height and a stronger fit for heavy or continuous duty.",
  },
  {
    q: "What is the price of a 5 ton or 10 ton EOT crane in India?",
    a: "The price depends on capacity, span, lift height, duty class, hoist type, controls and runway length, so two cranes of the same tonnage can cost very different amounts. We do not quote a fixed per ton rate. Send us your load, span and duty details and we will prepare a quotation with a drawing.",
  },
  {
    q: "What is DBR in an EOT crane?",
    a: "DBR stands for dynamic braking resistor. It works with a variable frequency drive to absorb the energy produced when the motor slows down or lowers a load, which helps the crane stop smoothly and under control.",
  },
  {
    q: "How do I choose the right EOT crane manufacturer in India?",
    a: "Ask for a general arrangement drawing, not only a price. Check the duty class the crane is designed for, the standards followed, the testing done before dispatch and the after-sales support. Also compare the full scope, including hoist, controls, power supply, painting, load test and erection.",
  },
  {
    q: "Does Times Krane supply EOT cranes outside Faridabad?",
    a: "Yes. We are based in Faridabad and supply EOT cranes to plants across Delhi NCR and the rest of India, including installation and commissioning at your site.",
  },
];

export default function HomeFaq() {
  return (
    <div className="section bg-gray-100">
      <Container maxWidth="lg">
        <h2 className="text-3xl md:text-4xl text-center font-bold text-slate-800 leading-tight mb-10">
          Frequently Asked{" "}
          <span className="text-blue-700">Questions</span>
        </h2>

        {/* Native <details>: answers stay in the HTML (good for SEO) and
            open/close without any JavaScript. */}
        <div className="space-y-3">
          {homeFaqs.map((faq, i) => (
            <details
              key={faq.q}
              className="group bg-white border-l-4 border-transparent shadow-sm open:border-[#E3BC17]"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-[#091B3C] hover:text-blue-700 [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <FiPlus className="shrink-0 text-xl text-blue-700 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="px-6 pb-5 text-slate-600 leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </div>
  );
}
