import './App.css';
import Featured from "./Components/featured.jsx";
import product from "./Data/data.jsx";
import heroImage from "./assets/heroImage.jpg";
import Header from "./Components/header.jsx";

function App() {

  return (
    <>

        <Header/>
            {/*Hero Section*/}
        <section className="bg-tertiary grid grid-cols-1 md:grid-cols-2 p-lg gap-lg font-body font-bold">
            <div className="flex flex-col justify-center items-center text-center gap-md max-w-max p-2 self-center ">
                <h2 className="text-h2 max-w-fit"> <span className="font-script">Warm Bakes,</span><br/>
                    Warm Hearts.
                </h2>


                <p className="text-h4 font-semibold wrap-normal w-5/7 ">Freshly baked bread, crisp autumn air, and a little warmth.
Pull up a chair. There’s always room for you here.</p>


 <div className="flex gap-md my-2">
                <button className="bg-accent text-white text-xl cursor-pointer rounded-full p-3 transition duration-200 hover:bg-sky-700 "> Order Now </button>
                <button className="bg-transparent text-xl  border-1 transition duration-200 hover:bg-accent text-black cursor-pointer rounded-full p-2"> Explore Our Menu </button>
            </div>

            </div>
            <img className="w-full h-full object-cover rounded-t-full pr-2" src={heroImage} alt="A table filled with sweets"/>
                   </section>


                {/*Product Section*/}
        <section className="my-5 flex flex-col gap-md ">
            <h3 className="text-h2 text-center p-lg font-script font-bold"> Our Picks </h3>
            {product.map((product) => (
                <Featured product={product} />
            ))}
      </section>


    </>
  )
}

export default App
