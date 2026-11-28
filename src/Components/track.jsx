import products from "../Data/products";
import ProductCard from "./productCard";
import { useRef,useEffect } from "react";
function Track({viewport,onStrideChange,fMiddle,lMiddle}) {

         const copyRefs = useRef([]);
    useEffect(() => {

const middleCopyRect = copyRefs.current[1].getBoundingClientRect();
const startCopyRect = copyRefs.current[0].getBoundingClientRect();



const firstCard = copyRefs.current[0].lastElementChild;
const lastCard = copyRefs.current[2].firstElementChild;

const firstCardRect = firstCard.getBoundingClientRect();
const lastCardRect = lastCard.getBoundingClientRect();

const copyStride = middleCopyRect.left - startCopyRect.left;

const viewportRect = viewport.current.getBoundingClientRect();
        onStrideChange(copyStride);
// Offset of the copy's center from the viewport's center

// screen start pos
const copyPosition =
  (middleCopyRect.left - viewportRect.left) +
  (middleCopyRect.width / 2) -
      (viewportRect.width / 2)
        ;
        viewport.current.scrollLeft= copyPosition;

        const firstCardMiddle = (firstCardRect.left + (firstCardRect.width / 2 ) - viewportRect.left );
        const lastCardMiddle = (lastCardRect.left + (lastCardRect.width / 2) - viewportRect.right);

        fMiddle(firstCardMiddle);
        lMiddle(lastCardMiddle);
    },[])



    return (
        <div className="flex flex-row gap-2xl w-max  ">

            {[1,2,3].map((copy,index) => (

                <div className="flex flex-row gap-2xl " key={copy}
                     ref={el => copyRefs.current[index] = el}
                >

                    {products.map(product =>
                        <ProductCard key={product.id} product={product}/>)
                    }
                    </div>

            ))}

        </div>
    );
}

export default Track
