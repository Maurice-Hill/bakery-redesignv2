import products from "../Data/products";
import ProductCard from "./productCard";
import { useRef,useEffect } from "react";
function Track({viewport,onWidthChange,middleCopyStartPos,fMiddle,lMiddle}) {

         const copyRefs = useRef([]);
    useEffect(() => {

const middleCopyRect = copyRefs.current[1].getBoundingClientRect();
        const endCopyRect = copyRefs.current[2].getBoundingClientRect();
        const startCopyRect = copyRefs.current[0].getBoundingClientRect();

const viewportRect = viewport.current.getBoundingClientRect();
        const width = middleCopyRect.width;
// to send buttons a copy width. Doesn't need to be middle
        onWidthChange(width);
// Offset of the copy's center from the viewport's center

// screen start pos
const copyPosition =
  (middleCopyRect.left - viewportRect.left) +
  (middleCopyRect.width / 2) -
      (viewportRect.width / 2)
        ;
        viewport.scrollLeft= copyPosition;

        // middle copy start pos
        const startPos = (middleCopyRect.left - viewportRect.left);

        const firstCardMiddle = (startCopyRect.left + (startCopyRect.width / 2 ) - viewportRect.left );
        const lastCardMiddle = (endCopyRect.left + (endCopyRect.width / 2) - viewportRect.right);

// Used for boundaries
        middleCopyStartPos(startPos);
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
