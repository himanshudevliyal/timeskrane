import Link from "next/link";
import Container from "@mui/material/Container";
import { FiChevronRight } from "react-icons/fi";
import Navbar from "@/componts/nav";
import Footer from "@/componts/footer";

export const metadata = {
  title: "Page Not Found | Timeskrane",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
    {/* Navbar + 404 fill the first screen; footer follows below.
        White background so it blends into the footer's white top area. */}
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />

      <div className="flex-1 flex items-center bg-white">
        <Container maxWidth="md">
          <div className="text-center py-8">
            <div className="text-[110px] md:text-[160px] font-extrabold leading-none text-[#003366]">
              4<span className="text-[#F4CC07]">0</span>4
            </div>
            <h1 className="mt-4 text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
              Page <span className="text-blue-700">Not Found</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              The page you are looking for may have been moved or no longer
              exists. Please check the address or go back to the home page.
            </p>

            {/* Same button style as the home page */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link href="/" className="flex rounded-sm items-center btn">
                <span className="shadow-lg items-center bg-blue-700 hover:bg-blue-800 text-white font-bold px-4 py-2">
                  <span className="flex-1 text-center mr-2">BACK TO HOME</span>
                </span>
                <span className="bg-blue-500 shadow-lg py-2 px-2">
                  <FiChevronRight className="text-white text-2xl font-bold" />
                </span>
              </Link>
              <Link href="/contact" className="flex rounded-sm items-center btn">
                <span className="shadow-lg items-center bg-[#F4CC07] hover:bg-[#E3BC17] text-[#003366] font-bold px-4 py-2">
                  <span className="flex-1 text-center mr-2">CONTACT US</span>
                </span>
                <span className="bg-[#E3BC17] shadow-lg py-2 px-2">
                  <FiChevronRight className="text-[#003366] text-2xl font-bold" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>

    <Footer />
    </>
  );
}
