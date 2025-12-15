import { BiRightArrowAlt } from "react-icons/bi";
import { Link } from "react-router-dom";
import { PRODUCTS_ROUTE } from "../constants/routes";

const Hero = () => {
  return (
    <section className="py-12 md:py-20 px-5 bg-gradient-to-r from-cyan-50 via-white to-emerald-50">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-10">
          <div className="md:w-1/2">
            <span className="text-emerald-600 text-lg font-semibold ml-2">
              Trusted Online Medical Store
            </span>
            <h1 className="text-4xl md:text-6xl mt-5 mb-4 font-bold text-slate-900 leading-tight">
              Everything you need for better care, delivered fast.
            </h1>
            <p className="text-lg text-slate-700 ml-1 max-w-xl">
              Shop prescription essentials, OTC medicines, wellness devices, and
              daily care items from certified brands. Same-day dispatch and
              pharmacist-approved guidance keep your family healthy.
            </p>
            <div className="flex flex-wrap gap-3 mt-5 ml-1">
              <span className="px-3 py-1 bg-white border border-emerald-100 text-emerald-700 rounded-full text-sm shadow-sm">
                Genuine medicines
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 text-emerald-700 rounded-full text-sm shadow-sm">
                24/7 support
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 text-emerald-700 rounded-full text-sm shadow-sm">
                Free health tips
              </span>
            </div>
            <Link
              to={PRODUCTS_ROUTE}
              className="bg-emerald-600 hover:bg-emerald-700 py-3 px-8 text-white flex items-center mt-7 w-max rounded-lg shadow-lg transition"
            >
              Explore medicines <BiRightArrowAlt className="ml-2 text-2xl" />
            </Link>
          </div>
          <div className="md:w-1/2">
            <img
              src="/medical-hero.jpg"
              alt="Health products"
              className="w-full h-full rounded-[24px] shadow-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
