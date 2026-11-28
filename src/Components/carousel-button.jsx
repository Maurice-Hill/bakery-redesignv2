import RightArrow from "../assets/Baking Icons_Controls_RightArrow.svg?react";
import { useEffect } from "react";

function CarouselButtons({viewportRef,copyWidth, middleCopyStartPos, firstCardMiddle,lastCardMiddle}) {
  const upperBoundary = middleCopyStartPos + copyWidth;
    const lowerBoundary = middleCopyStartPos - copyWidth;

    useEffect(() => {
const viewport = viewportRef.current;
        function handleScroll () {

                if (viewport.scrollLeft <= firstCardMiddle )
        {
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft += copyWidth;
            viewport.style.scrollBehavior = "smooth";
        }

if (viewportRef.current?.scrollLeft >= lastCardMiddle )
            {
                viewport.style.scrollBehavior = "auto";
            viewport.scrollLeft -= copyWidth;
            viewport.style.scrollBehavior = "smooth";
        }

        }

        viewport.addEventListener("scrollend", handleScroll);

        return () => {
            viewport.removeEventListener("scrollend", handleScroll);
        }
    },[copyWidth,lowerBoundary,upperBoundary,firstCardMiddle,lastCardMiddle])

   function scrollBack() {
        viewportRef.current?.scrollBy({
            left:-300,
            behavior:"smooth"
        });


 };


    function scrollNext() {
        viewportRef.current?.scrollBy({
            left:300,
            behavior:"smooth"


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
