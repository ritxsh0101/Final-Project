import {BrowserRouter, Routes, Route} from "react-router-dom";
import {useState,useEffect} from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Categories from "./pages/Categories";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";

import "./style.css";


function App(){


const [cart,setCart]=useState(()=>{

const saved = localStorage.getItem("cart");

return saved ? JSON.parse(saved) : [];

});



useEffect(()=>{

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

},[cart]);



function addCart(item){

setCart([
...cart,
item
]);

}



function removeCart(id){

setCart(
cart.filter(
item=>item.id!==id
)
);

}



return(

<BrowserRouter>


<Navbar/>


<Routes>


<Route 
path="/" 
element={<Home/>}
/>


<Route

path="/shop"

element={
<Shop addCart={addCart}/>
}

/>


<Route

path="/product/:id"

element={
<Product addCart={addCart}/>
}

/>


<Route

path="/cart"

element={
<Cart

cart={cart}

removeCart={removeCart}

/>
}

/>


<Route
path="/categories"
element={<Categories/>}
/>



<Route
path="/about"
element={<About/>}
/>



<Route
path="/contact"
element={<Contact/>}
/>



</Routes>


<Footer/>


</BrowserRouter>

)


}


export default App;