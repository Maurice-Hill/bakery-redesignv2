import useReveal from "../Hooks/scrollReveal";

function Featured({product}) {
    const [ref, visible] = useReveal();

    return (
        <section
            ref={ref}
            className={`flex flex-col md:items-center gap-md
            ${product.imgSide === "left" ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          <div className="flex-1 aspect-3/2 overflow-hidden">
    <img
        className={`w-full h-full object-contain mix-blend-multiply
        [transition:opacity_800ms_ease-out_200ms,translate_800ms_ease-out_200ms]
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
        src={product.img}
        alt={product.description}
    />
</div>
            <div className="flex flex-1 flex-col items-center gap-md">

                <div className="flex flex-col items-center">
                    <h3 className={`font-script text-h2 font-bold text-center text-accent
                    [transition:opacity_800ms_ease-out_200ms,translate_800ms_ease-out_200ms]
                    ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
                        {product.category}
                    </h3>

                    <img
                        className={`w-32 h-32
                        [transition:opacity_1200ms_ease-out_350ms,translate_1200ms_ease-out_350ms]
                        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                        src={product.icon}
                        alt=""
                    />
                </div>

                <p className={`font-body text-h4 text-balance font-medium w-1/2 text-center
                [transition:opacity_1200ms_ease-out_400ms,translate_1200ms_ease-out_400ms]
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
                    {product.phrase}
                </p>

                <button
                    className={`bg-accent max-w-fit text-white font-body font-bold self-center cursor-pointer rounded-full p-3
                    [transition:scale_200ms,opacity_1200ms_ease-out_500ms,translate_1200ms_ease-out_500ms]
                    hover:scale-105
                    ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                >
                    View {product.category}
                </button>

            </div>
        </section>
    );
}

export default Featured;
