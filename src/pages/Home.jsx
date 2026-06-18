import instruments from "../data/instruments";
import {Link} from "react-router-dom";


function Home(){


return(

<div className="home">


<section className="hero">


<h1>
Create Your Sound
</h1>


<p>
Premium musical instruments for every musician
</p>


<Link to="/shop">

<button>
Explore Collection
</button>

</Link>


</section>



<section>


<h1 className="sectionTitle">
New Arrivals 🎸
</h1>



<div className="homeProducts">


{
instruments.slice(0,4).map(item=>(


<Link

key={item.id}

to={`/product/${item.id}`}

className="productLink"

>


<div className="homeCard">


<img

src={item.image}

/>



<div className="homeInfo">


<h2>
{item.name}
</h2>


<p>
{item.brand}
</p>


<h3>
${item.price}
</h3>


</div>


</div>


</Link>


))

}


</div>


</section>



<section className="featured">


<h1>
Find Your Perfect Instrument
</h1>


<p>
Explore guitars, pianos, drums and professional instruments.
</p>


<Link to="/categories">

<button>
Browse Categories
</button>

</Link>


</section>



</div>

)

}


export default Home;