function Cart({cart,removeCart}){


const total =
cart.reduce(
(sum,item)=>sum+item.price,
0
);



return(

<div className="cartPage">


<h1>
Your Cart 🛒
</h1>



{
cart.length===0 ?

<h2>
Your cart is empty
</h2>


:

cart.map(item=>(


<div className="cartItem">


<h2>
{item.name}
</h2>


<p>
${item.price}
</p>


<button
onClick={()=>removeCart(item.id)}
>

Remove

</button>


</div>


))

}



<h2>
Total: ${total}
</h2>



<button>
Checkout
</button>


</div>

)

}


export default Cart;