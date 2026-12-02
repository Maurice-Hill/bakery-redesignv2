import './App.css';
import Featured from "./Components/featured.jsx";
import product from "./Data/data.jsx";
import heroImage from "./assets/heroImage.jpg";
import Header from "./Components/header.jsx";
import Carousel from './Components/carousel.jsx';
function App() {

  return (
    <>

        <Header/>
            {/*Hero Section*/}
        <section className="bg-tertiary text-bg  font-body font-bold p-lg">
            <div className="grid grid-cols-1 md:grid-cols-2  gap-lg  mx-auto">

                <div className="flex flex-col justify-center items-center text-center gap-md max-w-max p-2 self-center ">
                    <h2 className="text-h2 max-w-fit">
                        Home of Delectable Desserts & <span className="font-script">Scrumptious Food</span>
                    </h2>


                    <p className="text-h4 text balance font-semibold wrap-normal w-5/7 ">Freshly baked bread, crisp autumn air, and a little warmth.
    Pull up a chair. There’s always room for you here.</p>


    <div className="flex gap-md my-2">
        <button className="bg-accent text-bg text-xl cursor-pointer rounded-full p-3 transition-transform duration-200 hover:scale-105 "> Place a Custom Order  </button>
                    <button className="bg-transparent text-xl text-bg  border transition duration-200 hover:scale-105 cursor-pointer rounded-lg p-2"> Explore Our Menu </button>
                </div>

                </div>

                <div className='w-full max-w-[520px] aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-t-full   '>
                    <img className="w-full h-full object-cover  " src={heroImage} alt="A table filled with sweets"/>
                </div>
            </div>
                   </section>

                {/*Product Section*/}
        <section className="my-5 flex flex-col gap-md ">
            <h3 className="text-h2 text-center p-lg font-script font-bold"> Our Picks </h3>
            {product.map((item) => (
                <Featured key={item.id} product={item} />
            ))}
      </section>

        <Carousel/>

        <footer className='bg-footer w-full'>


            <div className='grid grid-cols-1 sm:grid-cols-3 gap-xl max-w-6xl p-lg mx-auto items-start '>

                    <div className='flex flex-col gap-xs text-description font-body font-semibold'>
                        <h5 className='block text-h5 font-body font-semibold text-names'> Bakery Hours</h5>
                        <span className='block text-h6 text-description'> Sunday-Tuesday: Closed  </span>
                        <span className='block text-h6 text-description'> Wednesday: 12PM-5PM</span>
                        <span className='block text-h6 text-description'> Thursday-Friday: 11:00AM-5:00PM </span>
                        <span className='block text-h6 text-description'> Saturday: 11:00AM-3PM </span>
                    </div>


                    <div className='flex flex-col gap-xs text-description font-body font-semibold'>
                        <h5 className=' text-h5 font-body font-semibold text-names '> Pay us a Visit </h5>
                        <span className='text-description block'> 4144 Broadway, Gary, IN </span>
                        <span className='text-description font-body font-semibold '> +1 219-239-2698 </span>
                    </div>

                <div className='flex flex-col gap-xs text-description font-body font-semibold '>
                        <h5 className=' text-h5 font-body text-names'> Explore </h5>
                    <a href='#' className='w-fit transition-colors  focus-visible:underline hover:underline underline-offset-5 '>Menu </a>
                        <a href='#' className='w-fit transition-all focus-visible:underline hover:underline underline-offset-5'> Custom Orders </a>
                        <a href='#' className='w-fit transition-all focus-visible:underline hover:underline underline-offset-5'> Contact </a>
                        <a href='#' className='w-fit transition-all focus-visible:underline hover:underline underline-offset-5'> About </a>
                    </div>

                </div>
            </footer>
    </>
  )
}

export default App
