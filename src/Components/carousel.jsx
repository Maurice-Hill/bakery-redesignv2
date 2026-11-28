import { useRef } from "react";
import CarouselViewport from "./carousel-viewport";
import CarouselControls from "./carousel-button";

function Carousel({children}) {
    const sectionRef= useRef(null);
    return (
        <section className="w-full h-fit pt-lg bg-tertiarydark">
            <h3 className="text-h2 font-script text-names ml-md mb-lg"> Our Customers' favorites </h3>
            <CarouselViewport viewportRef={sectionRef}>
                {children}
                </CarouselViewport>

            <CarouselControls viewportRef={sectionRef}/>
        </section>
    );
}

export default Carousel
