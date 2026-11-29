import RightArrow from "../assets/Baking Icons_Controls_RightArrow.svg?react";
import { useEffect,useRef} from "react";

function CarouselButtons({viewportRef,copyStride, firstCardMiddle,lastCardMiddle, onCorrection,measurementsValid}) {
const correctionLock = useRef(false);
    useEffect(() => {
        const viewport = viewportRef.current;

            if (!viewport) return;

        function handleScroll() {

 if (!measurementsValid || correctionLock.current) return;

  const track = viewport.querySelector("[data-carousel-track]");
    if (!track) return;

const trackRect = track.getBoundingClientRect();

    const viewportRightInTrackSpace =
        viewport.getBoundingClientRect().right - trackRect.left;

const viewportRect = viewport.getBoundingClientRect();

const viewportLeftInTrackSpace =
    viewportRect.left + viewport.clientLeft - trackRect.left;

console.log({
    scrollLeft: viewport.scrollLeft,
    viewportWidth: viewport.clientWidth,
    viewportRight: viewport.scrollLeft + viewport.clientWidth,
    firstBoundary: firstCardMiddle,
    lastBoundary: lastCardMiddle,
    firstCondition: viewport.scrollLeft + viewport.clientWidth <= firstCardMiddle,
    lastCondition: viewport.scrollLeft + viewport.clientWidth >= lastCardMiddle
});
// Copy 1's last card reaches the left edge
                if (viewportLeftInTrackSpace <= firstCardMiddle )
            {

                correctionLock.current = true;
                onCorrection(true)

                //move forward a copy
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft += copyStride;

              requestAnimationFrame(() => {
                  requestAnimationFrame(() =>{
            viewport.style.scrollBehavior = "smooth";
                      correctionLock.current = false;
                      onCorrection(false);
                  } );

                });
                console.log(`handleScroll TRIGGERED\nCopyStride:${copyStride}\nclientWidth:${viewport.clientWidth}`);
        }

            // Copy 3's first card reaches the right edge
else if (viewportRightInTrackSpace >= lastCardMiddle )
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

        <div className="hidden absolute inset-y-0 left-0 right-0 md:flex justify-between gap-md p-sm pointer-events-none">
            <button className="pointer-events-auto p-lg rounded-full" onClick={scrollBack}>  <svg
    className="w-20 h-20 text-accent transition-transform duration-200
    hover:scale-110 active:scale-95
 pointer-events-auto rotate-180 "
    viewBox="0 0 24 24"
>
    <path
        d="M9 18 L15 12 L9 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
    />
             </svg>
            </button>

            <button className="pointer-events-auto p-lg rounded-full" onClick={scrollNext}>
             <svg
    className="w-20 h-20 text-accent transition-transform duration-200
    hover:scale-110 active:scale-95 "
    viewBox="0 0 24 24"
>
    <path
        d="M9 18 L15 12 L9 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
    />
             </svg>
            </button>
        </div>

    );
}

export default CarouselButtons
