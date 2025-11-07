import React from "react";
import { Link } from "react-router-dom";

/**
 * render the navbar
 * @constructor
 */
function Navbar () {
    return (
        <React.StrictMode>
            <div className={'navbar'}>
              <Link to={'/'} className={'navbar__left'}>
                <img src='/src/assets/main_logo.png' alt="trip saver main logo" className={'navbar__logo'}/>
                <h1 className={'navbar__main-title'}>TripSaver</h1>
              </Link>
              {/*<img src="/src/assets/account-icon.png" alt="account icon" className={'navbar__account-icon'}/>*/}
            </div>
        </React.StrictMode>
    )
}

export default Navbar;
