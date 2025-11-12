import { services2 } from "@/constants";
import evcharging from "../assets/evchargingport.png";

const Services = () => {
  return (
    <section className="text-white flex flex-col items-center justify-center pt-40 gap-y-8">
      <p className="text-[#56AE02]">(Our Services)</p>
      <h1 className="text-6xl font-bold pb-6">Excellent & Best Service</h1>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam voluptas
        qui blanditiis sit accusamus maiores.
      </p>

      <div>
        <img src={evcharging} alt="evcharging image" className="absolute pl-86 pr-72 shrink-0 mt-24 h-14/12 lg:inline-block hidden"  />
        <div className=" relative grid grid-cols-1 md:gap-x-50 sm:justify-center sm:grid-cols-1 sm:px-20 md:grid-cols-2 lg:gap-x-140 gap-y-6 pt-48 ">
          {services2.map((service, index) => (
            <div
              key={index}
              className="flex flex-col border-2 rounded-lg border-[#56AE02] border-t-[#14191C] border-r-[#14191C]  justify-between p-6 w-70  "
            >
              <img
                src={service.src}
                alt={service.alt}
                className="bg-[#56AE02] rounded-full p-3 h-18 w-18"
              />
              <h2 className="text-2xl font-bold">{service.heading}</h2>
              <p className="line-clamp-4 text-[#696969]">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
