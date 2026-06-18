import {useState} from "react";
import instruments from "../data/instruments";
import InstrumentCard from "../components/InstrumentCard";


function Categories(){


const [category,setCategory]=useState("");



const filtered=instruments.filter(
item=>item.category===category
);



return(

<div>


<h1>
Categories
</h1>



<div className="categoryButtons">


<button onClick={()=>setCategory("String")}>
🎸 String
</button>


<button onClick={()=>setCategory("Keyboard")}>
🎹 Keyboard
</button>


<button onClick={()=>setCategory("Percussion")}>
🥁 Percussion
</button>


<button onClick={()=>setCategory("Wind")}>
🎷 Wind
</button>


</div>



<div className="products">


{
filtered.map(item=>(

<InstrumentCard

key={item.id}

instrument={item}

addCart={()=>{}}

/>

))

}



</div>



</div>

)

}


export default Categories;