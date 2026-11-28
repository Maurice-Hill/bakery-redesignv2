import RightArrow from "../assets/Baking Icons_Controls_RightArrow.svg?react";
import { useEffect } from "react";

function CarouselButtons({viewportRef,copyStride,  firstCardMiddle,lastCardMiddle}) {

    useEffect(() => {
const viewport = viewportRef.current;
        function handleScroll () {

                if (viewport.scrollLeft <= firstCardMiddle )
        {
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft += copyStride;
            viewport.style.scrollBehavior = "smooth";
        }

if (viewport.scrollLeft >= lastCardMiddle )
            {
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft -= copyStride;
            viewport.style.scrollBehavior = "smooth";
        }

        }

        viewport.addEventListener("scrollend", handleScroll);

        return () => {
            viewport.removeEventListener("scrollend", handleScroll);
        }
    },[copyStride,,firstCardMiddle,lastCardMiddle])

   function scrollBack() {
         const viewport = viewportRef.current;
    const card = viewport.querySelector("a");

    if (!viewport || !card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(card.parentElement).gap);

    viewport.scrollBy({
        left: -(cardWidth + gap),
        behavior: "smooth"
    }); };


    function scrollNext() {
       const viewport = viewportRef.current;
    const card = viewport.querySelector("a");

    if (!viewport || !card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(card.parentElement).gap);

    viewport.scrollBy({
        left: cardWidth + gap,
        behavior: "smooth"
    });
    };



    return(

        <div className="flex justify-center gap-md p-sm">
            <button onClick={scrollBack}>  <RightArrow className="w-2xl fill-white stroke-accent text-accent
 transition:all duration-200
 hover:scale-105 active:scale-95 active:opacity-60 rotate-180"/> </button>
            <button onClick={scrollNext}> <RightArrow className="w-2xl fill-white stroke-accent text-accent
 transition:all duration-200
 hover:scale-105 active:scale-95 active:opacity-60 "/> </button>
        </div>

    );
}

export default CarouselButtons
