

function ProductCard({products}) {

    return (
        <div>
            <img src={products.img} alt=""/>

            <div>
                <span>{products.name} </span>
                <span> {products.price} </span>
                <p> {products.description} </p>
                <a href={products.link} aria-label="View Product Button"> View </a>
            </div>
        </div>
    );
}

export default ProductCard
