import { NavLink } from "react-router-dom";

import "./Header.css";

function Header() {
    return(
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <NavLink className="navbar-brand fw-bold" to="/">
                        JOHN DOE
                    </NavLink>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse justify-content-end" id="mainNav">
                        <ul className="navbar-nav text--uppercase">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/">
                                    Home 
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/services">
                                    Services
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/portfolio">
                                    Portfolio 
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contact">
                                    Contact
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/mentions-legales">
                                    Mention légales
                                </NavLink>
                            </li>
                        </ul>
                    </div>    
                </div>
            </nav>
        </header>
    )
}

export default Header;