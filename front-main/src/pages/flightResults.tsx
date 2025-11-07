// display the flight results
import {Link, useLocation} from "react-router-dom";
import {useEffect, useState} from "react";
import {Oval} from 'react-loader-spinner'
import Request from "../api/request";
import {convertDuration} from "../utils/common";
import logger from "../utils/logger";

export const FlightResults = () => {
  let { state } = useLocation();
  const [flights, setFlights] = useState<Array<object>>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [emptyMessage, setEmptyMessage] = useState<string | null>(null)

  const submitSearch = async () => {
    if (
      !state?.startPlace ||
      !state?.destinationPlace ||
      !state?.startDate ||
      !state?.endDate
    ) {
      setError("Paramètres de recherche manquants.");
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    setEmptyMessage(null);
    const flightRequest = new Request('/flights',
      {
        originLocationCode: state?.startPlace,
        destinationLocationCode: state?.destinationPlace,
        departureDate: state?.startDate,
        returnDate: state?.endDate,
        adults: state?.nbAdults,
        children: state?.nbChildren,
        travelClass: state?.travelClass,
        nonStop: state?.escale,
        max: 20,
      }
    )
    try {
      const response = await flightRequest.getFlight()
      if (!response || (response as any).error) {
        throw new Error((response as any)?.error ?? "Erreur de récupération des vols.");
      }
      let results: any[] | ((prevState: object[]) => object[]) = [];
      // @ts-ignore
      response?.data?.forEach((data) =>{
        if (Object.keys(data)[0] !== 'dictionaries' && (!state?.maxPrice || data?.price?.total <= state?.maxPrice)){
          // @ts-ignore
          results.push(data);
        }
      })
      setFlights(results);
      if (results.length === 0) {
        setEmptyMessage("Aucun vol ne correspond à votre recherche.");
      }

    } catch (e) {
      logger.error("Failed to load flights", e);
      setError("Impossible de récupérer les vols. Veuillez réessayer ultérieurement.");
      setFlights([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    (async () => {
      await submitSearch();
    })()}, [state]);

  return (
    <>
      {isLoading ? (
        <div className={'load-spinner'} data-testid="flightTestId">
          <Oval
            height={80}
            width={80}
            color="#34466A"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
            ariaLabel='oval-loading'
            secondaryColor="#34466A"
            strokeWidth={2}
            strokeWidthSecondary={2}
          />
        </div>
      ) : error ? (
        <div className="flight__message flight__message--error">{error}</div>
      ) : emptyMessage ? (
        <div className="flight__message">{emptyMessage}</div>
      ) : (
        flights.map((flightResult: {[key: string]: any}, index: number) => {
          let departureDuration: Array<string> = []
          let returnDuration: Array<string> = []
          flightResult?.itineraries?.departureFlight.segments.map((segment: {[key: string]: any}) => {
            departureDuration.push(segment.duration)
          })
          flightResult?.itineraries.returnFlight.segments.map((segment: {[key: string]: any}) => {
            returnDuration.push(segment.duration)
          })
          return (
          <div className={'flight'} key={flightResult?.id ?? index}>
            <div className={'flight__results'}>
              <div className={'flight__details'}>
                <div className={'flight__details--departure'}>
                  <div className={'flight__details--company'}>RYANAIR</div>
                  { flightResult?.itineraries?.departureFlight.segments.map((segment: {[key: string]: any}, segmentIndex: number) => {
                    return (
                  <div className={'flight__details--way'} key={`${flightResult?.id}-dep-${segmentIndex}`}>
                      <span>{segment.departure.iataCode}</span>
                      <div className={'flight__details--dotArrow flight__details--dotArrow--left'} />
                      <div className={'flight__details--arrow'} />
                      <div className={'flight__details--dotArrow flight__details--dotArrow--right'} />
                      <span>{segment.arrival.iataCode}</span>
                  </div>
                    )
                  })}
                  <span className={'flight__details--time'}>{convertDuration(departureDuration)}</span>
                </div>
                <div className={'flight__details--return'}>
                  <div className={'flight__details--company'}>AIR FRANCE</div>
                  { flightResult?.itineraries.returnFlight.segments.map((segment: {[key: string]: any}, segmentIndex: number) => {
                    return (
                      <div className={'flight__details--way'} key={`${flightResult?.id}-ret-${segmentIndex}`}>
                        <span>{segment.departure.iataCode !== segment.arrival.iataCode && segment.departure.iataCode}</span>
                        <div className={'flight__details--dotArrow flight__details--dotArrow--left'} />
                        <div className={'flight__details--arrow'} />
                        <div className={'flight__details--dotArrow flight__details--dotArrow--right'} />
                        <span>{segment.arrival.iataCode}</span>
                      </div>
                    )
                  })}
                  <div className={'flight__details--time'}>{convertDuration(returnDuration)}</div>
                </div>
              </div>
                <div className={'separator'}/>
              <div className={'flight__prices'}>
                <div className={'flight__prices__amount'}>{parseFloat(String(flightResult?.price.grandTotal / (state.nbAdults + state.nbChildren))).toFixed(2)} € / personne</div>
                <div className={'flight__prices__amount'}>{flightResult?.price.grandTotal} € au total</div>
                <Link to={'/hotels'} state={{state, flightResult}} className={'flight__prices__button'}>Choisir ce vol</Link>
              </div>
            </div>
          </div>
        )
      })
      )}
    </>
  )
}
