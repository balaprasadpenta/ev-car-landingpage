import { services, stats } from "@/constants";
import aboutimage1 from "../assets/about-img1.jpg";
import aboutimage2 from "../assets/about-img2.jpg";

const About = () => {
  return (
    <section className="text-white flex flex-col gap-y-6 pt-40 items-center justify-center  lg:pl-40 md:pl-30 sm:px-20 px-40">
      <div className="grid w-full gap-x-8 gap-y-6 justify-items-center items-center py-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((data, index) => (
          <div key={index} className="flex flex-col items-center gap-y-2">
            <h1 className="text-5xl">{data.heading}</h1>
            <p>{data.text}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col h-auto lg:flex-row md:flex-col sm:flex-col group lg:justify-between justify-center items-center relative gap-8">
        <div className="relative lg:mr-20 md:mr-8 sm:mr-4 mr-2 sm:pl-4 md:pl-8 flex-none">
          {/* Primary image: responsive sizes with sensible minimums so it scales down but doesn't disappear */}
          <img
            src={aboutimage1}
            alt="aboutimage1"
            className="relative z-10 rounded-2xl object-cover
                       w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-[420px] lg:h-[420px]
                       min-w-[120px] min-h-[120px]"
          />

          {/* Overlay image: positioned absolute and responsive */}
          <div
            className="absolute z-20 right-0 bottom-0 rounded-2xl overflow-hidden
                          w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 lg:w-64 lg:h-64
                          transform translate-x-6 translate-y-6"
          >
            <img
              src={aboutimage2}
              alt="aboutimage2"
              className="w-full h-full object-cover rounded-xl absolute group-hover:bg-linear-to-t from-[#56AF02] to-[#050A00]"
            />
          </div>
        </div>

        <div className="w-full ">
          {/* make this take full height and center vertically so it stays aligned with the image */}
          <div className="flex flex-col gap-y-6 justify-center h-full">
            <h3 className="text-[#96E64C]">(About Us)</h3>
            <p className="text-5xl font-bold ">
              Solutions of All EC
              <p className="text-[#96E64C]"> Charging Solutions </p>
            </p>
            <p className="text-[#696969] py-6">
              Lorem ipsum dolor sit amet consectetur adipisicing <br /> elit.
              Quod reprehenderit, voluptates distinctio corporis <br /> quasi
              consequuntur
            </p>

            <div className="flex gap-x-6 ">
              {services.map((service, index) => (
                <div className="">
                  <div
                    key={index}
                    className="border-4 border-[#325213] rounded-lg p-6 flex flex-col gap-y-4 bg-linear-to-t from-[#56AF02] to-[#050A00]"
                  >
                    <div className="border-[#325213] text-5xl border-4 p-3 rounded-full w-20">
                      {<service.symbol />}
                    </div>
                    <p className="text-3xl font-bold">
                      {service.heading1} <p>{service.heading2}</p>{" "}
                    </p>
                    <p className="text-sm">{service.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
