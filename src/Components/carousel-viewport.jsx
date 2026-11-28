
{/* Clips the overflow -- adjust this for responsive behavior */}
function CarouselViewport({children}) {
    return (
        <div className="overflow-x-auto  pt-md pb-lg  px-lg ">
            {children}
        </div>
    );
}

export default CarouselViewport
