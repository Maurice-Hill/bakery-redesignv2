import useReveal from "../Hooks/scrollReveal";

function Featured({product}) {
    const [ref,visible] = useReveal();
    return (
        <section ref={ref} className={`flex flex-col md:items-center gap-md
 ${product.imgSide === "left" ? "md:flex-row-reverse" : "md:flex-row"}
 transition-all duration-800 delay-200 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>


        <img className="flex-1 object-cover" src={product.img} alt={product.description}/>

            <div className=" flex flex-1 flex-col items-center gap-md">
                <h3 ref={ref} className={`font-script text-h2 font-bold text-center text-accent
 transition-all duration-1200 delay-300 ease-out
${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}> {product.category}<img className="inline w-32 h-32" src={product.icon} alt=""/></h3>
                <p ref={ref} className={`font-body text-h4 font-medium w-1/2 text-center
 transition-all duration-1200 delay-400 ease-out
${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}> {product.phrase} </p>
                <button ref={ref} className={`bg-accent max-w-fit text-white font-body font-bold self-center cursor-pointer rounded-full p-3
 [transition:scale_200ms,opacity_1200ms_ease-out_500ms,translate_1200ms_ease-out_500ms]
hover:scale-105
${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}> View {product.category} </button>
        </div>


    </section>
    )};

        export default Featured
