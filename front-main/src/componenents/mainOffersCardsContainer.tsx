import React from "react";
import HomeCardTravelExample from "./homeCardTravelExample";
import {familyTrips, friendsTrips, weekendTrips} from "../utils/defaultTravels";
import {Link} from "react-router-dom";

/**
 * render for container of default trips
 * @constructor
 */
const MainOffersCardsContainer = () => {
  return (
    <React.StrictMode>
     <h2>Weekend en amoureux</h2>
      <div className={'cards-container--card'}>
        {weekendTrips.map((trip) => {
          return(
            <Link key={trip.destinationPlace} to={'flights'} state={trip}>
              <HomeCardTravelExample key={trip.destinationPlace} trip={trip?.cardContent} />
            </Link>
          )
        })}
      </div>
       <h2>Vacances en famille</h2>
      <div className={'cards-container--card'}>
        {familyTrips.map((trip) => {
          return (
            <Link key={trip.destinationPlace} to={'flights'} state={trip}>
              <HomeCardTravelExample key={trip.destinationPlace} trip={trip?.cardContent} />
            </Link>          )
        })}
      </div>
       <h2>City trip entre amis</h2>
      <div className={'cards-container--card'}>
        {friendsTrips.map((trip) => {
          return (
            <Link key={trip.destinationPlace} to={'flights'} state={trip}>
              <HomeCardTravelExample key={trip.destinationPlace} trip={trip?.cardContent} />
            </Link>          )
        })}
      </div>
    </React.StrictMode>
  )
};

export default MainOffersCardsContainer;
