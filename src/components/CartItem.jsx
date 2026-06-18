function CartItem({item,removeCart}){


return(

<div className="card">


<h2>{item.name}</h2>

<p>
${item.price}
</p>


<button
onClick={()=>removeCart(item.id)}
>

Remove

</button>


</div>


)

}


export default CartItem;