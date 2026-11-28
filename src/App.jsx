import './App.css';
import Featured from "./Components/featured.jsx";
import product from "./Data/data.jsx";
import heroImage from "./assets/heroImage.jpg";
import Header from "./Components/header.jsx";
import Carousel from './Components/carousel.jsx';
import CarouselViewport from './Components/carousel-viewport.jsx';
import CarouselTrack from './Components/track.jsx';
import CarouselControls from './Components/carousel-button.jsx';
import ProductCard from './Components/productCard.jsx';
import products from './Data/products.jsx';
function App() {

  return (
    <>

        <Header/>
            {/*Hero Section*/}
        <section className="bg-tertiary text-bg grid grid-cols-1 md:grid-cols-2 p-lg gap-lg font-body font-bold">
            <div className="flex flex-col justify-center items-center text-center gap-md max-w-max p-2 self-center ">
                <h2 className="text-h2 max-w-fit"> <span className="font-script">Warm Bakes,</span><br/>
                    Warm Hearts.
                </h2>


                <p className="text-h4 font-semibold wrap-normal w-5/7 ">Freshly baked bread, crisp autumn air, and a little warmth.
Pull up a chair. There’s always room for you here.</p>


 <div className="flex gap-md my-2">
     <button className="bg-accent text-bg text-xl cursor-pointer rounded-full p-3 transition-transform duration-200 hover:scale-105 "> Order Now </button>
                <button className="bg-transparent text-xl text-bg  border-1 transition duration-200 hover:scale-105 cursor-pointer rounded-lg p-2"> Explore Our Menu </button>
            </div>

            </div>
            <img className="w-full h-full object-cover rounded-t-full pr-2" src={heroImage} alt="A table filled with sweets"/>
                   </section>


                {/*Product Section*/}
        <section className="my-5 flex flex-col gap-md ">
            <h3 className="text-h2 text-center p-lg font-script font-bold"> Our Picks </h3>
            {product.map((product) => (
                <Featured key={product.id} product={product} />
            ))}
      </section>

        <Carousel>
                <CarouselTrack>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product}/>
                            ))}
                </CarouselTrack>

        </Carousel>

    </>
  )
}

export default App
