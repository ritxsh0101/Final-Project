import {useParams} from "react-router-dom";
import instruments from "../data/instruments";


function Product({addCart}){


const {id}=useParams();


const product=instruments.find(
item=>item.id == id
);



return(

<div className="productPage">


<img 
src={product.image}
/>


<h1>
{product.name}
</h1>


<h2>
Brand: {product.brand}
</h2>


<p>
Made: {product.year}
</p>


<h2>
${product.price}
</h2>


<p>
{product.description}
</p>



<button

onClick={()=>addCart(product)}

>

Add To Cart 🛒

</button>



</div>

)

}


export default Product;