import cPopImage from "../assets/cPop.jpg";
import CookieImage from "../assets/Cookie.png";
import CTreatsImage from "../assets/CTreats.jpg";
import cookieIcon from "../assets/Baking Icons_Cookie.svg";
import cakepopIcon from "../assets/Baking Icons_CPOP.svg";
import dippedIcon from "../assets/Baking Icons_SBerry.svg";
const product = [

    {
        id:'cakepops',
    category:"Cake Pops",
    phrase:"Handcrafted cakepops in seasonal flavors and custom designs.",
        icon:cakepopIcon,
    img:cPopImage,
    description:"Three Cakepops",
        imgSide:'left'
    },

    {
        id:'cookies',
        category:"Cookies",
        phrase:"Soft-baked, decorated to order. Perfect for any gathering.",
        icon:cookieIcon,
        img:CookieImage,
        description:"A pile of cookies with crumbs lying around",
        imgSide:'right'
    },

    {
        id:'dipped-treats',
      category:"Dipped Treats",
        phrase:"Chocolate-dipped strawberries, pretzels, and more.",
        icon:dippedIcon,
        img:CTreatsImage,
        description:"",
        imgSide: 'left'
    }
]

export default product;
