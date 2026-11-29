import products from "../Data/products";
import ProductCard from "./productCard";
import { useRef,useEffect, useState } from "react";
function Track({viewport,onStrideChange,fMiddle,lMiddle,transitionEnabled
                ,setMeasurementsValid}) {
const [selectedIndex, setSelectedIndex] = useState(-1);

const trackRef = useRef(null);
    const copyRefs = useRef([]);

    const copyPosition = useRef(0) ;


    function initializePosition() {
        viewport.current.scrollLeft= copyPosition.current;
    }

    function calculateMeasurements() {

const startCopy = copyRefs.current[0];
const middleCopy = copyRefs.current[1];
const endCopy = copyRefs.current[2];

if (!startCopy || !middleCopy || !endCopy || !viewport.current) return;


const trackRect = trackRef.current.getBoundingClientRect();

const copyMeasurements = {
    first: startCopy.getBoundingClientRect().left - trackRect.left,
    middle: middleCopy.getBoundingClientRect().left - trackRect.left,
    last: endCopy.getBoundingClientRect().left - trackRect.left,

};
        copyMeasurements.stride =
    copyMeasurements.middle - copyMeasurements.first;

const firstCard = copyRefs.current[0].lastElementChild;
const lastCard = copyRefs.current[2].firstElementChild;

const firstCardRect = firstCard.getBoundingClientRect();
const lastCardRect = lastCard.getBoundingClientRect();


        onStrideChange(copyMeasurements.stride);
// Offset of the copy's center from the viewport's center

// screen start pos
copyPosition.current =
            (copyMeasurements.middle + middleCopy.offsetWidth / 2) -
            viewport.current.clientWidth / 2
        ;


        const firstCardMiddle = firstCardRect.left - trackRect.left
              + (firstCardRect.width / 2);

        const lastCardMiddle = lastCardRect.left - trackRect.left
              + (lastCardRect.width / 2)

        fMiddle(firstCardMiddle);
        lMiddle(lastCardMiddle);


        console.log(`measurements calculated. FirstCardMiddle:${firstCardMiddle}\nLastCardMiddle:${lastCardMiddle}
\n copyStride:${copyMeasurements.stride}
\n scrollLeft:${viewport.current.scrollLeft}`  )

        recalcComplete();
    }

    function recalcComplete() {
        setMeasurementsValid(true);
    }

    useEffect(() => {
    const viewportElement = viewport.current;
        const trackElement = trackRef.current;

        if (!viewportElement || !trackElement) return;

        calculateMeasurements();

        initializePosition();


 const observer = new ResizeObserver(() => {

                    setMeasurementsValid(false);

            calculateMeasurements();

  // Validate Scroll

        });

        observer.observe(viewportElement);
        observer.observe(trackElement);

        return () => observer.disconnect();


    },[])

    // Selection Behavior
useEffect(() => {
    const viewportElement = viewport.current;

    if (!viewportElement) return;

    let frame;

    function updateSelection() {
        const cards = trackRef.current?.querySelectorAll(
            "[data-carousel-card]"
        );

        if (!cards?.length) return;

        const viewportRect = viewportElement.getBoundingClientRect();

        const viewportCenter =
            viewportRect.left +
            viewportElement.clientLeft +
            viewportElement.clientWidth / 2;

        let closestIndex = -1;
        let closestDistance = Infinity;

        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();

            const cardCenter = rect.left + rect.width / 2;

            const distance = Math.abs(viewportCenter - cardCenter);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        setSelectedIndex(closestIndex);
    }

    function handleScroll() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(updateSelection);
    }

    updateSelection();

    viewportElement.addEventListener("scroll", handleScroll);

    return () => {
        viewportElement.removeEventListener("scroll", handleScroll);
        cancelAnimationFrame(frame);
    };

}, []);

    return (
        <div ref={trackRef} className="flex flex-row gap-2xl w-max  ">

            {[1,2,3].map((copy,index) => (

                <div className="flex flex-row gap-2xl " key={copy}
                     ref={el => copyRefs.current[index] = el}
                >

                    {products.map((product,productIndex) => {
                          const globalIndex =
                    index * products.length + productIndex;    return (
                    <ProductCard
                        key={`${copy}-${product.id}`}
                        product={product}
                        selected={selectedIndex === globalIndex}
transitionEnabled={transitionEnabled}

                    />
                        );
                    })}
                    </div>

            ))}

        </div>
    );
}

export default Track
