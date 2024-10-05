import Image from "next/image";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function HeroCarousel() {
  return (
    <Carousel className="w-full my-3 rounded-lg">
      <CarouselContent className="rounded-lg">
        <CarouselItem>
          <div className="relative">
            <Image
              className="w-full h-[250px] md:h-[400px] object-cover "
              width={800}
              height={450}
              src={
                "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              }
            />
            <div className="absolute bg-white shadow-2xl top-9 left-16 px-3 py-3 z-10 md:w-[50%] w-[70%]">
              <h1 className="text-2xl font-bold font-serif opacity-80">
                Today a reader, tomorrow a leader.
              </h1>
              <span className="line-clamp-3 mt-2 font-serif opacity-80">Leaders need a strong understanding of the world, different ideas, and the ability to make informed decisions. Reading exposes you to all of these things.</span>
            </div>
          </div>
        </CarouselItem>
        <CarouselItem>
          <div className="relative">
            <Image
              className="w-full h-[250px] md:h-[400px] object-cover "
              width={800}
              height={450}
              src={
                "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2698&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              }
            />
            <div className="absolute bg-white shadow-2xl top-9 left-16 px-3 py-3 z-10 md:w-[50%] w-[70%]">
              <h1 className="text-2xl font-bold font-serif opacity-80">
                A word after a word after a word is power.
              </h1>
              <span className="line-clamp-3 mt-2 font-serif opacity-80">Writers can create powerful narratives, ideas, and messages. It's a testament to the potential of language and the craft of writing.</span>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious className="ml-14" />
      <CarouselNext className="mr-14" />
    </Carousel>
  );
}
