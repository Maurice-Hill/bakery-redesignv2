import { useRef, useState } from "react";
import CarouselViewport from "./carousel-viewport";
import CarouselControls from "./carousel-button";
import Track from "./track";
function Carousel() {
    const viewportRef= useRef(null);
    const [transitionEnabled, setTransitionEnabled] = useState(true);
 const [measurements, setMeasurements] = useState({
        copyStride: 0,
        firstCardBoundary: 0,
        lastCardBoundary: 0,
     valid: false
    });
    return (
        <section className="relative w-full h-fit pt-lg bg-tertiarydark">
            <h3 className="text-h2 font-script text-names ml-md mb-lg"> Our Customers' favorites </h3>
            <CarouselViewport viewportRef={viewportRef}>

                <Track
                       transitionEnabled={transitionEnabled}
                       onMeasurementsChange={setMeasurements}
                       viewportRef={viewportRef}/>

                </CarouselViewport>

            <CarouselControls measurementsValid={measurements.valid}
                              onCorrection={setTransitionEnabled}
                              lastCardMiddle={measurements.lastCardBoundary}
                              firstCardMiddle={measurements.firstCardBoundary}
                              copyStride={measurements.copyStride}
                              viewportRef={viewportRef}
            />
            <div className="flex justify-center items-center gap-2 mt-md pb-md md:hidden">
                <span aria-hidden="true"> ← </span>
    <span className="text-sm font-body text-white/80">
        Swipe to explore
    </span>
    <span aria-hidden="true">→</span>
</div>
        </section>
    );
}

export default Carousel
