

function CarouselViewport({viewportRef,children}) {
    return (
        <div ref={viewportRef} className="overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-smooth pt-md pb-lg  px-lg ">
            {children}
        </div>
    );
}

export default CarouselViewport
