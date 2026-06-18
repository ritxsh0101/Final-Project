import {Link} from "react-router-dom";
import "./Navbar.css";


function Navbar(){

return(

<nav className="navbar">

<div className="logo">
🎸 MelodyMart
</div>


<div className="navlinks">

<Link to="/">Home</Link>

<Link to="/shop">Shop</Link>

<Link to="/categories">Categories</Link>

<Link to="/cart">Cart</Link>

<Link to="/about">About</Link>

<Link to="/contact">Contact</Link>


</div>


</nav>

)

}

export default Navbar;