import {Link} from "react-router-dom";


function InstrumentCard({instrument,addCart}){


return(

<div className="productCard">


<Link 
to={`/product/${instrument.id}`}
className="productLink"
>


<img src={instrument.image}/>


</Link>



<div className="productInfo">


<h2>
{instrument.name}
</h2>


<p>
{instrument.brand}
</p>


<p>
{instrument.category}
</p>


<h3>
${instrument.price}
</h3>



<button

onClick={()=>addCart(instrument)}

>

Add To Cart

</button>


</div>


</div>

)

}


export default InstrumentCard;