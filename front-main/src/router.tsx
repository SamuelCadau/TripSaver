import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";
import App from "./App";
import Navbar from "./componenents/navbar";
import {FlightResults} from "./pages/flightResults";
import HotelsList from "./pages/hotelsList";
import RestaurantsList from "./pages/restaurantsList";
import Recap from "./pages/recap";
import ErrorPage from "./pages/errorPage";

/**
 * set up router of the app
 * @constructor
 */
const Router = () => {

    return (
      <BrowserRouter>
        <Navbar/>
          <Routes>
              <Route path="/" element={<App />} />
              <Route path="/flights" element={<FlightResults />} />
              <Route path="/hotels" element={<HotelsList />} />
              <Route path="/restaurants" element={<RestaurantsList />} />
              <Route path="/recap" element={<Recap />} />
              <Route path='*' element={<ErrorPage />}/>
          </Routes>
      </BrowserRouter>
    )
}

export default Router;
