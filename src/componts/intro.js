import Link from "next/link";
import Image from "next/image";
import Container from "@mui/material/Container";

export default function Intro() {
  return (
    <div className="section bg-white">
      <Container maxWidth="xl">
        <div className="grid grid-cols-12 items-center gap-8">
          <div className="col-span-12 md:col-span-5">
            <Image
              src="/img/eot-crane-manufacturers-in-india.jpg"
              width={1600}
              height={1060}
              sizes="(min-width: 768px) 40vw, 100vw"
              alt="EOT crane girder with Demag wire rope hoist installed by Times Krane"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          <div className="col-span-12 md:col-span-7 space-y-4 text-slate-600">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
              EOT Crane Manufacturers{" "}
              <span className="text-blue-700">in India</span>
            </h1>
            <p>
              Times Krane is one of the trusted EOT crane manufacturers in
              India, building overhead cranes in Faridabad for factories,
              workshops and heavy industry across the country. We design and
              manufacture single girder, double girder and underslung EOT
              cranes, and supply the hoist, controls and installation from one
              team. That means one point of contact from the first drawing to
              the day your crane starts lifting.
            </p>
            <p>
              Every crane is made to your span, lift height, duty cycle and
              building, so it fits your plant instead of almost fitting it. A
              workshop that lifts a few times a day needs a different crane from
              a steel bay that runs all shift, and we size the girders,
              gearboxes and controls to match. You can explore the full range on
              our{" "}
              <Link
                href="/eot-cranes"
                className="text-blue-700 font-semibold underline hover:text-blue-800"
              >
                EOT cranes page
              </Link>
              .
            </p>
            <p>
              Our cranes serve steel plants, foundries, precast and cement
              units, fabrication shops, auto component plants and warehouses. We
              also support our customers after installation, with operator
              training, spare parts and guidance on regular inspection, so the
              crane stays safe and productive for years.
            </p>
            <p>
              If you are planning a new bay or replacing an old crane, share
              your capacity, span, lift height and duty details and we will
              recommend the right type with a drawing and price.{" "}
              <Link
                href="/contact"
                className="text-blue-700 font-semibold underline hover:text-blue-800"
              >
                Request an EOT crane quotation
              </Link>{" "}
              and our team will respond with a suitable design.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
