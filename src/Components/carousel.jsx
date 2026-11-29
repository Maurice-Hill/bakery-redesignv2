import { useRef, useState } from "react";
import CarouselViewport from "./carousel-viewport";
import CarouselControls from "./carousel-button";
import Track from "./track";
function Carousel() {
    const sectionRef= useRef(null);
    const [strideWidth,setStrideWidth] = useState(0);
    const [fMiddle,setfMiddle] = useState(0);
    const [lMiddle,setlMiddle] = useState(0);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    const [measurementsValid,setMeasurementsValid] = useState(false);

    return (
        <section className="w-full h-fit pt-lg bg-tertiarydark">
            <h3 className="text-h2 font-script text-names ml-md mb-lg"> Our Customers' favorites </h3>
            <CarouselViewport viewportRef={sectionRef}>
                <Track setMeasurementsValid={setMeasurementsValid} transitionEnabled={transitionEnabled} lMiddle={setlMiddle} fMiddle={setfMiddle} onStrideChange={setStrideWidth}  viewport={sectionRef}/>
                </CarouselViewport>

            <CarouselControls measurementsValid={measurementsValid} onCorrection={setTransitionEnabled} lastCardMiddle={lMiddle} firstCardMiddle={fMiddle}  copyStride={strideWidth}  viewportRef={sectionRef}/>
        </section>
    );
}

export default Carousel
