import { useState } from "react";

function Header () {
    const [menuOpen, setMenuOpen] = useState(false);

    return (

         <header className="bg-secondary w-full drop-shadow-xl sticky top-0 z-50 ">

          <section className="flex flex-row justify-between p-sm ">


              <h1 className="font-script text-accent text-h3 ">  Divalicious Desserts  </h1>


              {/* Desktop Navigation */}
              <nav className="hidden md:block md:flex md:flex-row md:gap-2xl md:items-center md:text-white md:font-body md:font-bold">

                <ul className="flex flex-row gap-md font-body underline underline-offset-8">
                    <li><a href="#products"> Products </a> </li>
                    <li><a href="#about"> About Us</a> </li>
                    <li><a href="#contact"> Visit Us </a></li>
                </ul>

                  <button className="bg-accent transition duration-200 hover:scale-105 text-white cursor-pointer rounded-full p-2"> Order Now </button>
            </nav>

              {/*Mobile Hamburger*/}
              <button className="md:hidden flex flex-col gap-1.5 p-2"
                      onClick={() => setMenuOpen(!menuOpen)}
                      aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                      aria-expanded={menuOpen}
                      aria-controls="mobile-menu"
              >
                  <span className="w-6 h-0.5 bg-white"/>
                  <span className="w-6 h-0.5 bg-white"/>
                  <span className="w-6 h-0.5 bg-white"/>


              </button>

            </section>

             {/* Mobile Navigation */}
             <nav
                 className={`md:hidden grid transition-all duration-300 ease-in-out
                     ${menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
}`}
>

                 <div className="overflow-hidden">
                    <div className="flex flex-col gap-md p-lg font-body text-white font-bold items-center">
                        <a href="#products" onClick={() => setMenuOpen(false)}>
                                Products
                            </a>

                        <a href="#about" onClick={() => setMenuOpen(false)}>
                                                About Us
                                            </a>

                        <a href="#visit" onClick={() => setMenuOpen(false)}>
                                                Visit Us
                                            </a>

                     <button className="bg-accent text-white rounded-full p-2">
                         Order Now
                     </button>
                 </div>
                 </div>

                </nav>


            </header>

    )
}

export default Header
