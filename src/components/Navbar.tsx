import { NavItems } from "@/constants";
import { useEffect } from "react";
import { IoMenu } from "react-icons/io5";
import { useMenuStore } from "@/store";

const Navbar = () => {
  const { openMenubar, isMobile, setIsMobile, toggleMenubar } = useMenuStore();

  useEffect(() => {
    const checkScreenSize = () => {
      const isMobileSize = window.innerWidth < 1024;
      setIsMobile(isMobileSize);
    };

    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, [setIsMobile]);

  return (
    <>
      <section className="fixed top-0 left-0 right-0 bg-gradient-to-bottom from-black/20 to-bg-inherit text-white flex justify-between items-center pt-5 pb-4 pr-10 sm:px-10 md:px-20 lg:pr-40 z-10">
        <a href="#" className="font-bold text-4xl pl-10 lg:pl-20">
          <span className="text-[#96E64C]">EV</span>Hub
        </a>
        <div className="lg:flex items-center gap-6 hidden ">
          {NavItems.map((item, index) => (
            <ul className="" key={index}>
              <a
                href={item.href}
                className="hover:text-[#96E64C] hover:cursor-pointer"
              >
                {item.label}
              </a>
            </ul>
          ))}
        </div>

        {isMobile && (
          <div
            className={`z-20 absolute bg-[#1E1E1E]/95 backdrop-blur-md w-full flex flex-col gap-y-4 left-0 right-0 transition-all duration-700 ease-in-out
            ${
              openMenubar
                ? "max-h-[500px] opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-full"
            }`}
            style={{
              top: "100%",
              transitionDelay: openMenubar ? "0ms" : "500ms",
            }}
          >
            {NavItems.map((item, index) => (
              <ul
                className={`pt-6 pb-4 pl-10 border border-t-[#474646] border-b-0 border-x-0 w-full flex items-center transition-all duration-700 ease-in-out ${
                  openMenubar
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-8"
                }`}
                style={{
                  transitionDelay: openMenubar
                    ? `${index * 100 + 300}ms`
                    : "0ms",
                }}
                key={index}
              >
                <a
                  className="text-sm font-normal hover:text-[#96E64C] transition-colors duration-300"
                  href={item.href}
                >
                  {item.label}
                </a>
              </ul>
            ))}
            <hr
              className={`bg-[#9EE870] h-0.5 border-0 transition-all duration-700 ease-out ${
                openMenubar
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-8"
              }`}
              style={{
                transitionDelay: openMenubar
                  ? `${NavItems.length * 100 + 300}ms`
                  : "0ms",
              }}
            />
          </div>
        )}

        <button className="bg-[#7CE045] px-6 py-3 rounded-full text-black font-semibold hover:scale-[0.95] transition-all duration-1000 ">
          Get Started
        </button>

        {isMobile && (
          <button
            onClick={toggleMenubar}
            className="bg-[#96E64C] text-black text-3xl p-2 rounded-lg inline lg:hidden "
          >
            <IoMenu />{" "}
          </button>
        )}
      </section>
      <hr className="bg-[#9EE870] h-0.5 border-0 " />
    </>
  );
};

export default Navbar;
