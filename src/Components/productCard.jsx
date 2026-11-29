

function ProductCard({product,selected=false,transitionEnabled=true}) {

    return (
        <a data-carousel-card className={`flex shrink-0 snap-center
${transitionEnabled ? "transition-[opacity,transform] duration-300" : "transition-none"}
${selected ? "opacity-100 scale-100" : "opacity-60 scale-95"}`}
           href={product.link}>

            <div className="flex flex-col gap-md  p-lg border border-tertiary-active bg-tertiary rounded-md shadow-xl
transition-all duration-200 hover:shadow-lg  hover:-translate-y-1 hover:bg-tertiary-active
w-[clamp(16rem,34vw,20rem)]">

                <div className=" w-full aspect-square overflow-hidden rounded-full">
                    <img className="object-cover w-full h-full" src={product.img} alt=""/>
                </div>

                <div className="-mx-5 flex flex-col gap-sm">
                    <div>
                        <span className="block text-h4 text-names font-bold font-body">{product.name} </span>
                        <span className="font-body text-h5 text-prices font-medium"> ${product.price} </span>
                        <p className="text-description font-body text-h6"> {product.description} </p>
                    </div>
                    <span className="font-body font-normal  text-accent"> View </span>

                </div>
            </div>
        </a>
    );
}

export default ProductCard
