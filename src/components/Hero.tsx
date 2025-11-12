import headerImg from "../assets/header-img.jpg";
import { userImages } from "../constants/index";
import { FaCarAlt } from "react-icons/fa";

const Hero = () => {
  return (
    <section>
      <div>
        <img
          src={headerImg}
          alt="car image"
          className="h-full w-screen object-cover z-1 absolute"
        />
        <div className="z-2 relative pt-28 lg:pt-44 px-6 sm:px-10  md:px-20 lg:pl-40 lg:pr-20 flex flex-col gap-y-6">
          <div className="text-white flex flex-col gap-y-6">
            <p className="uppercase text-[#96E64C]">
              For Eneryone , every Business , Every Vehicle
            </p>
            <p className="text-4xl font-bold font-sans sm:text-5xl md:text-6xl lg:text-7xl">
              Unique Solutions for
              <p className="text-[#96E64C]">Charging Stations</p>
            </p>
            <p className="max-w-md">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />{" "}
              Sit ex neque perspiciatis sint amet nobis odio <br />{" "}
              exercitationem alias fugiat vero ut, aliquid tenetur iusto qui.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <button className="bg-[#3ED037] rounded-3xl flex py-2 px-6 gap-x-4 items-center text-xl">
              Test Drive <FaCarAlt className="text-xl font-thin" />
            </button>

            <div className="flex">
              {userImages.map((image, index) => (
                <img
                  key={index}
                  src={image.src}
                  alt={image.alt}
                  className={`h-10 w-10  rounded-full relative ${
                    index === 0
                      ? "z-10"
                      : index === 1
                      ? "z-20 -ml-3"
                      : "z-30 -ml-3 "
                  }`}
                />
              ))}
            </div>
            {/* <p className="text-[#3ED037] border-b-2 border-transparent hover:transition-all ease-in-out hover:">Let's Join Us</p> */}
            <p className="text-[#3ED037] relative inline-block pb-1 after:content-[''] after:absolute  after:bottom-0 after:right-0 after:h-[2px] after:w-full after:bg-[#96E64C] after:scale-x-0 after:transition-transform after:duration-700 after:ease-in-out after:origin-right hover:after:scale-x-100">
              Let's Join Us
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
