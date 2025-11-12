import { features } from "@/constants";
import videoimage from "../assets/videoimage.jpg";

const Features = () => {
  return (
    <section className="py-60 flex flex-col text-white px-10 md:px-20  lg:px-40 gap-y-6">
      {/* <div className="w-full h-full"> */}
        <p className="text-[#56AE02] font-semibold">(Main Features)</p>

        <p className="text-4xl font-bold">
          Elevate Your <span className="text-[#56AE02]"> ECO - Journey </span>
        </p>
        <p className="text-[#696969] line-clamp-2 pt-6 lg:text-xl">
          Lorem ipsum dolor, sit amet consectetur adipisicing <br /> elit. Ea
          corporis quod non reiciendis, ex est?
        </p>

        <div className="flex gap-x-6 gap-y-6 flex-col lg:gap-y-6 w-full h-full">
          <img
            src={videoimage}
            alt="video image"
            className="h-full w-full object-cover rounded-lg lg:h-96 "
          />
          <div className="flex flex-col md:flex-row gap-6 gap-y-6 ">
            {features.map((feature, index) => (
              <div
                key={index}
                className="border-2 rounded-lg border-[#56AE02] border-t-[#14191C] border-r-[#14191C] p-6 flex flex-col gap-y-4"
              >
                <p>{feature.header}</p>
                <h2 className="text-2xl font-bold">{feature.heading}</h2>
                <p className="pt-4 text-base tracking-wide text-[#696969]">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      {/* </div> */}
    </section>
  );
};

export default Features;
