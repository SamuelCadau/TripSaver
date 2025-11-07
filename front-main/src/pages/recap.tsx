import {useLocation} from "react-router-dom";
import Item from "../componenents/item";
import React from "react";
import {Link} from "react-router-dom";

/**
 * render recap page
 * @constructor
 */
const Recap = () => {
  const {state} = useLocation()

  return (
    <>
      <div className={'cards-container'}>
        <h2>Résumé de votre sélection</h2>
        <div className={'recap__search'}>
          <ul>
            <li>Votre trajet : {state.state.flight.state.startPlace} - {state.state.flight.state.destinationPlace}</li>
            <li>Du {state.state.flight.state.startDate} au {state.state.flight.state.endDate}</li>
            <li>Classe de voyage : {state.state.flight.state.travelClass}</li>
            <li>Voyageurs : {state.state.flight.state.nbAdults}
              {' adulte'}{state.state.flight.state.nbAdults > 1 && 's'} et {state.state.flight.state.nbChildren} enfant{state.state.flight.state.nbChildren > 1 && 's'}</li>
            <li>{!state.state.flight.state.escale ? 'Avec escale' : 'Sans escale'}</li>
            <li>Budget {state.state.flight.state.maxPrice} €</li>
          </ul>
        </div>

        <h2>Votre vol</h2>
        <div className={'flight'}>
          <div className={'flight__results'}>
            <div className={'flight__details'}>
              <div className={'flight__details--departure'}>
                <div className={'flight__details--company'}>RYANAIR</div>
                { state.state.flight?.flightResult?.itineraries?.departureFlight.segments.map((segment: {[key: string]: any}, index: number) => {
                  return (
                    <div className={'flight__details--way'} key={`recap-dep-${index}`}>
                      <span>{segment.departure.iataCode}</span>
                      <div className={'flight__details--dotArrow flight__details--dotArrow--left'} />
                      <div className={'flight__details--arrow'} />
                      <div className={'flight__details--dotArrow flight__details--dotArrow--right'} />
                      <span>{segment.arrival.iataCode}</span>
                    </div>
                  )
                })}
              </div>
              <div className={'flight__details--return'}>
                <div className={'flight__details--company'}>AIR FRANCE</div>
                { state.state.flight?.flightResult?.itineraries.returnFlight.segments.map((segment: {[key: string]: any}, index: number) => {
                  return (
                    <div className={'flight__details--way'} key={`recap-ret-${index}`}>
                      <span>{segment.departure.iataCode !== segment.arrival.iataCode && segment.departure.iataCode}</span>
                      <div className={'flight__details--dotArrow flight__details--dotArrow--left'} />
                      <div className={'flight__details--arrow'} />
                      <div className={'flight__details--dotArrow flight__details--dotArrow--right'} />
                      <span>{segment.arrival.iataCode}</span>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className={'separator'}/>
            <div className={'flight__prices'}>
              <div className={'flight__prices__amount'}>{parseFloat(String(state.state.flight?.flightResult?.price.grandTotal / (state.state.flight.state.nbAdults + state.state.flight.state.nbChildren))).toFixed(2)} € / personne</div>
              <div className={'flight__prices__amount'}>{state.state.flight?.flightResult?.price.grandTotal} € au total</div>
            </div>
          </div>
        </div>
        <h2>Votre Hotel</h2>
        {state.state.hotelData ? (
          <Item item={state.state.hotelData}  continue={false} onClick={() => {}} vol={{}}/>
        ) : (
          <p>Aucun hôtel sélectionné.</p>
        )}
        <h2>Votre diner</h2>
        {state?.resto ? (
          <div className={'resto__card'}>
            <img
              className={'resto__card__img'}
              src={`https://picsum.photos/seed/${encodeURIComponent(state?.resto?.name ?? 'restaurant')}/400/300`}
              alt={'resto'}
            />
            <h5>{state?.resto?.name}</h5>
          </div>
        ) : (
          <p>Aucun restaurant sélectionné.</p>
        )}
        <br/>
        <Link to={'/'} className={'flight__prices__button'}>Terminer</Link>
      </div>
    </>
  )
}

export default Recap;
