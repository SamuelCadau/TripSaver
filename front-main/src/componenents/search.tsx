import React, {FormEvent, useEffect, useRef, useState} from "react";
import {flightClass} from "../utils/optionFiltersEnums";
import {translateFlightClass} from "../utils/common";
import PaxModal from "./paxModal";
import Request from "../api/request";
import {Link} from "react-router-dom";

/**
 * render the search form component
 * @constructor
 */
const Search = () => {
  const flightClassList = translateFlightClass();
  const [startPlace, setStartPlace] = useState<string>('');
  const [destinationPlace, setDestinationPlace] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [nbAdults, setNbAdults] = useState<number>(2);
  const [nbChildren, setNbChildren] = useState<number>(0);
  const [travelClass, setTravelClass] = useState<string>(flightClass.ECONOMY);
  const [escale, setEscale] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [filters, setFilters] = useState<object>({})
  const [citySuggestion, setCitySuggestion] = useState<Array<string>>([])
  const [airportError, setAirportError] = useState<string | null>(null)
  const [dropdownHomeVisible, setDropdownHomeVisible] = useState(false)
  const [dropdownAwayVisible, setDropdownAwayVisible] = useState(false)
  const homeFetchTimeout = useRef<NodeJS.Timeout | null>(null);
  const awayFetchTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastQueryRef = useRef<string>("");

  const [isExpanded, setIsExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const awayRef = useRef<HTMLDivElement>(null);

  /**
   * get data from the pax modal component
   * @param data
   */
  const pull_data = (data: { [key: string]: number }) => {
    setNbAdults(data.countAdults);
    setNbChildren(data.countChildren)
  }

  const handleClick = () => {
    setIsExpanded(true);
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    // On masque la div affichée si l'utilisateur clique en dehors de la div dropdown
    if (dropdownRef.current && !dropdownRef.current.contains(event.relatedTarget as Node)) {
      setIsExpanded(false);
    }
  };

  /**
   * set filter on input changing
   */
  useEffect(() => {
    let iataStart = getIATACodes(startPlace);
    let iataDestination = getIATACodes(destinationPlace);
    setFilters(
      {
        ...filters,
        travelClass,
        startPlace: iataStart,
        destinationPlace: iataDestination,
        startDate,
        endDate,
        nbAdults,
        nbChildren,
        escale,
        maxPrice
      }
    )
  }, [travelClass, startPlace, destinationPlace, startDate, endDate, nbAdults, nbChildren, escale, maxPrice, citySuggestion])

  /**
   * api call to autocomplete from
   * @param value
   */
  const fetchHomePlace = async (value: string) => {
    setDropdownHomeVisible(true)
    if (homeFetchTimeout.current) {
      clearTimeout(homeFetchTimeout.current);
    }
    homeFetchTimeout.current = setTimeout(() => {
      fetchPlaces(value)
    }, 400);
  }

  /**
   * api call to autocomplete destination
   * @param value
   */
  const fetchAwayPlace = async (value: string) => {
    setDropdownAwayVisible(true)
    if (awayFetchTimeout.current) {
      clearTimeout(awayFetchTimeout.current);
    }
    awayFetchTimeout.current = setTimeout(() => {
      fetchPlaces(value)
    }, 400);
  }

  const clickOutsideHome = (event: React.FocusEvent<HTMLDivElement>) => {
    // if (event.currentTarget.id === 'startPlaceInput') {
    //   return
    // } else {
    //   setDropdownHomeVisible(false)
    // }
    if (homeRef.current && !homeRef.current.contains(event.relatedTarget as Node)) {
      setDropdownHomeVisible(false);
    }
  }

  const clickOutsideAway = (event: React.FocusEvent<HTMLDivElement>) => {
    if (awayRef.current && !awayRef.current.contains(event.relatedTarget as Node)) {
      setDropdownAwayVisible(false);
    }
  }

  /**
   * parse data to isolate IATA code
   * @param city
   */
  const getIATACodes = (city: string) => {
    let regex = /\(([^)]+)\)/g;
    let resultats = [];
    let match;

    while (match = regex.exec(city)) {
      resultats.push(match[1]);
    }
    return resultats[0]
  }

  /**
   * api call to get all autocomplete
   * @param place
   */
  const fetchPlaces = async (place: string) => {
    const trimmedPlace = place.trim();
    if (trimmedPlace === lastQueryRef.current) {
      return;
    }
    if (trimmedPlace.length < 2) {
      lastQueryRef.current = "";
      setCitySuggestion([]);
      setAirportError(null);
      return;
    }
    lastQueryRef.current = trimmedPlace;
    const cityRequest = new Request('/airports', {subType: 'AIRPORT', keyword: trimmedPlace})
    try {
      const response = await cityRequest.getAirport();
      // @ts-ignore
      if (response?.data.data.length == 0) {
        setCitySuggestion(['Aucune destination ne correspond à votre recherche'])
        setAirportError(null);
      }
      let arrayOfCities: Array<string> = [];
      // @ts-ignore
      response?.data.data.forEach((res: {[key: string]: any}) => {
        let city = res.address.cityName
        + ` (${res.iataCode}) `
        + res.name;
        arrayOfCities.push(city)
      })
      setCitySuggestion(arrayOfCities);
      setAirportError(null);
    } catch (e: any) {
      if (e?.response?.status === 401) {
        setCitySuggestion([])
        setAirportError('La connexion à l’API Amadeus a expiré. Veuillez réessayer dans quelques secondes.')
        lastQueryRef.current = "";
        return;
      }
      setCitySuggestion(['Aucune destination ne correspond à votre recherche'])
      setAirportError('Impossible de récupérer la liste des aéroports.')
      lastQueryRef.current = "";
    }
  }

  useEffect(() => {
    return () => {
      if (homeFetchTimeout.current) {
        clearTimeout(homeFetchTimeout.current);
      }
      if (awayFetchTimeout.current) {
        clearTimeout(awayFetchTimeout.current);
      }
    }
  }, [])

  // handle the changes of all inputs

  const handleChangeFlightClass = (e: FormEvent<HTMLSelectElement>) => {
    setTravelClass(e.currentTarget.value)
  }

  const handleChangeStartPlace = async (e: FormEvent<HTMLInputElement>) => {
    setStartPlace(e.currentTarget.value)
  }

  const handleChangeStartDate = (e: FormEvent<HTMLInputElement>) => {
    setStartDate(e.currentTarget.value)
  }

  const handleChangeEndDate = (e: FormEvent<HTMLInputElement>) => {
    setEndDate(e.currentTarget.value)
  }

  const handleChangeDestinationPlace = (e: FormEvent<HTMLInputElement>) => {
    setDestinationPlace(e.currentTarget.value)
  }

  const handleChangeEscale = (e: FormEvent<HTMLInputElement>) => {
    setEscale(e.currentTarget.checked)
  }

  const handleChangeMaxPrice = (e: FormEvent<HTMLInputElement>) => {
    let newValue = parseInt(e.currentTarget.value);
    setMaxPrice(newValue)
  }

  const setStartPlaceVySuggestion = (e: FormEvent<HTMLOptionElement>) => {
    setStartPlace(e.currentTarget.value)
    setDropdownHomeVisible(false)
  }

  const setAwayPlaceVySuggestion = (e: FormEvent<HTMLOptionElement>) => {
    setDestinationPlace(e.currentTarget.value)
    setDropdownAwayVisible(false)
  }

  return (
    <div className={'search'} data-testid={'searchTestId'}>
      <div className={'search__inputs'}>
        <div ref={homeRef} tabIndex={0}>
          <label htmlFor={'depart'} data-testid={'departure'} className={'searchInput__label'}>Départ</label>
          <input
            id={'startPlaceInput'}
            name={'depart'}
            type="text"
            className={'searchInput searchInput--text'}
            placeholder={'Ville ou Aéroport'}
            onChange={handleChangeStartPlace}
            onKeyUp={(e) => fetchHomePlace(e.currentTarget.value)}
            onClick={e => e.stopPropagation()}
            value={startPlace}
            onBlur={clickOutsideHome}
            autoComplete="off"          />

          {dropdownHomeVisible && <div className={'searchInput__options'}>
              {
                citySuggestion.map((city) => {
                  return(
                    <option
                      key={city}
                      className={'searchInput__options__value'}
                      onClick={setStartPlaceVySuggestion}>{city}</option>
                  )
                })
              }
            </div>}
        </div>
      <div tabIndex={0} ref={awayRef}>
          <label htmlFor="{'destination'}" className={'searchInput__label'}>Destination</label>
          <input
            id={'awayPlaceInput'}
            name={'destination'}
            type="text"
            className={'searchInput searchInput--text'}
            placeholder={'Où voulez vous aller'}
            onChange={handleChangeDestinationPlace}
            value={destinationPlace}
            onKeyUp={(e) => fetchAwayPlace(e.currentTarget.value)}
            onBlur={clickOutsideAway}
            autoComplete={'off'}
          />
          {dropdownAwayVisible && <div className={'searchInput__options'}>
            {
              citySuggestion.map((city) => {
                return(
                  <option
                    key={city}
                    className={'searchInput__options__value'}
                    onClick={setAwayPlaceVySuggestion}>{city}</option>
                )
              })
            }
          </div>}
        </div>
        <div>
          <label htmlFor="{'date-depart'}" className={'searchInput__label'}>Date de départ</label>
          <input
            name={'date-depart'}
            type="date"
            className={'searchInput searchInput--date'}
            onChange={handleChangeStartDate}
          />
        </div>
        <div>
          <label htmlFor="{'date-retour'}" className={'searchInput__label'}>Date de retour</label>
          <input
            name={'date-retour'}
            type="date"
            className={'searchInput searchInput--date'}
            onChange={handleChangeEndDate}
          />
        </div>
        <select className={'searchInput searchInput--dropdown'} value={travelClass} onChange={handleChangeFlightClass}>
          { flightClassList.map((flightClass) => {
            return (
              <option key={flightClass.label} value={flightClass.value}>{flightClass.label}</option>
            )
          })}
        </select>
        <div className="searchInput searchInput--pax" onClick={handleClick} onBlur={handleBlur} tabIndex={0} ref={dropdownRef}>
          <div className={'searchInput searchInput--nb-persons'} style={isExpanded ? {border: '2px solid #34466A', borderRadius: 4} : {}}>
            {nbAdults > 1 ? nbAdults + ' Adultes, ' : nbAdults + ' Adulte, '}
            { nbChildren > 1 ? nbChildren + ' Enfants' : nbChildren + ' Enfant'}
          </div>
          <div className="dropdown-container" >
            {isExpanded && <PaxModal func={pull_data} />}
          </div>
        </div>
        <div className={'checkbox-container'}>
          <input
            name={'escale'}
            type="checkbox"
            className={'searchInput searchInput--checkbox'}
            onChange={handleChangeEscale}
          />
          <label htmlFor="{'escale'}" className={'searchInput__label'}>Sans escale</label>
        </div>
        <input
          type="text"
          className={'searchInput searchInput--budget'}
          placeholder={'Budget max'}
          onChange={handleChangeMaxPrice}
        />
      </div>
      {airportError && <p className={'search__error'}>{airportError}</p>}
      <Link to={'flights'} className={'search__button'} state={filters}>Rechercher</Link>
    </div>
  )
};
export default Search;
