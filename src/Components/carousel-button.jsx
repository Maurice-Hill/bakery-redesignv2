import RightArrow from "../assets/Baking Icons_Controls_RightArrow.svg?react";
import { useEffect,useState } from "react";

function CarouselButtons({viewportRef,copyStride, firstCardMiddle,lastCardMiddle, onCorrection,measurementsValid}) {

    useEffect(() => {
        const viewport = viewportRef.current;

            if (!viewport) return;


        function handleScroll() {

 if (!measurementsValid) return;
// Copy 1's last card reaches the left edge
                if (viewport.scrollLeft + viewport.clientWidth <= firstCardMiddle )
            {

                onCorrection(true)

                //move forward a copy
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft += copyStride;
            viewport.style.scrollBehavior = "smooth";


              requestAnimationFrame(() => {
                    requestAnimationFrame(() => onCorrection(false));
                });
        }

            // Copy 3's first card reaches the right edge
else if (viewport.scrollLeft + viewport.clientWidth >= lastCardMiddle )
            {
            onCorrection(true)
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft -= copyStride;
                viewport.style.scrollBehavior = "smooth";

 requestAnimationFrame(() => {
                    requestAnimationFrame(() => onCorrection(false));
                });

                console.log(`handleScroll TRIGGERED\nCopyStride:${copyStride}\nclientWidth:${viewport.clientWidth}`);

            }
        }


        viewport.addEventListener("scrollend",handleScroll)

               return () => {
            viewport.removeEventListener("scrollend", handleScroll);
        }

        },[copyStride,firstCardMiddle,lastCardMiddle,onCorrection,measurementsValid]);

   function scrollBack() {


const viewport = viewportRef.current;
if (!viewport) return;

const card = viewport.querySelector("a");
if (!card) return;

    if (!viewport || !card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(card.parentElement).gap);

    viewport.scrollBy({
        left: -(cardWidth + gap),
        behavior: "smooth"
    }); };

// Scroll A single card on click
    function scrollNext() {
    const viewport = viewportRef.current;
if (!viewport) return;

   const cards = viewport.querySelectorAll(
        "[data-carousel-card]"
    );

  if (cards.length < 2) return;

    const firstCard = cards[0];
    const secondCard = cards[1];

 const firstLeft = firstCard.getBoundingClientRect().left;
    const secondLeft = secondCard.getBoundingClientRect().left;

  const distance = secondLeft - firstLeft;

    if (!Number.isFinite(distance) || distance <= 0) return;


    viewport.scrollBy({
        left: distance,
        behavior: "smooth"
    });
    };



    return(

        <div className="flex justify-center gap-md p-sm">
            <button onClick={scrollBack}>  <RightArrow className="w-2xl fill-white stroke-accent text-accent
 transition:all duration-200
 hover:scale-105 active:scale-95 active:opacity-60 rotate-180"/> </button>
            <button onClick={scrollNext}> <RightArrow className="w-2xl fill-transparent stroke-accent text-accent
 transition:all duration-200
 hover:scale-105 active:scale-95 active:opacity-60 "/> </button>
        </div>

    );
}

export default CarouselButtons
