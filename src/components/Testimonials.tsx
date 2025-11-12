import { testimonials } from "@/constants";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useRef } from "react";

const Testimonials = () => {
  const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: false }));

  return (
    <section className="text-white px-10 sm:px-20 md:px-30 lg:px-40 flex lg:flex-row lg:justify-between lg:gap-x-20 flex-col gap-y-8 pb-20">
      <div className="flex flex-col lg:w-1/2 gap-y-5">
        <p className="text-[#56AE02]">(Testimonials)</p>
        <p className="text-4xl">
          WE are Trusted Over <br />
          <span className="text-[#56AE02]">40+ Countries </span>
        </p>
        <p className="text-xl">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Perspiciatis, earum!
        </p>
      </div>

      <Carousel plugins={[plugin.current]} className="w-full lg:w-1/2">
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="flex flex-col gap-x-3 ">
              <Card className="bg-black text-white border-2 border-[#56AE02] border-t-[#14191C] border-r-[#14191C] h-full w-full lg:w-96">
                <CardContent>
                  <p className="text-xl pb-8">{testimonial.text}</p>
                  <div className="flex gap-x-3 pt-2  ">
                    <img
                      src={testimonial.src}
                      alt={testimonial.alt}
                      className="h-10 w-10 rounded-full"
                    />
                    <div>
                      <p>{testimonial.name}</p>
                      <p>{testimonial.designation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default Testimonials;
