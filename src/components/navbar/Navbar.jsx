import './navbar.css'
import { Link } from "react-router-dom";

const Navbar = () => {


  return (
    <nav>
        <div id='image-div'>
            <img src="/logo-Photoroom.png" alt="app logo" />
        </div>
        <div>
          <Link to="/favorites">❤️ Favorites</Link>
        </div>
    </nav>
  )
}

export default Navbar
