function NavBar(){
    return(
                    <nav className="navbar">
                        <div className="logo">
                            <h1>
                                urban<span>Wear</span>
                            </h1>
                        </div>
        
                        <ul className="nav-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#shops">Shop</a></li>
                            <li><a href="#wishlist">Wishlist</a></li>
                            <li><a href="#cart">Cart</a></li>
                            <li><a href="#register">Get Started</a></li>
                        </ul>
                    </nav>
    )
}
export default NavBar;