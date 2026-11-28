function Carousel({children}) {
    return (
        <section className="w-full h-fit pt-lg bg-tertiarydark">
            <h3 className="text-h2 font-script text-names ml-md mb-lg"> Our Customers' favorites </h3>
            {children}
        </section>
    );
}

export default Carousel
