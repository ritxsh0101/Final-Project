import instruments from "../data/instruments";
import InstrumentCard from "../components/InstrumentCard";


function Shop({addCart}){


return(

<div>


<h1>
🎸 Shop Instruments
</h1>



<div className="products">


{
instruments.map(item=>(


<InstrumentCard

key={item.id}

instrument={item}

addCart={addCart}

/>


))

}



</div>


</div>

)

}


export default Shop;