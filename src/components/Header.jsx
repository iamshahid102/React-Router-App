import { NavLink } from "react-router";

const Header = () => {
    return (

        // < !--Navbar -- >
        <header class="navbar">
            <div class="container nav-container">
                <h1 class="logo">ShopEasy</h1>
                <nav>
                    <ul class="nav-links">
                        <li><NavLink className="nav-link" to="/">Home</NavLink></li>
                        <li><NavLink className="nav-link" to="/about">About</NavLink></li>
                        <li><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>






        // <nav className="navbar navbar-expand-lg bg-primary">
        //     <div>
        //         <h1 className="navbar-brand px-3">Navbar</h1>
        //     </div>
        //     <ul className="navbar-nav">
        //         <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
        //         <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
        //         <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
        //     </ul>
        // </nav>
    )
}

export default Header;