import {Link, useLocation} from "react-router-dom";
import React, { useRef, useEffect, useState } from 'react';
import Request from "../api/request";
import mapboxgl from 'mapbox-gl';
import Item from "../componenents/item";
import {Oval} from "react-loader-spinner";
import logger from "../utils/logger";

const mapboxToken = process.env.MAPBOX_API_KEY?.trim();
const isMapboxConfigured = typeof mapboxToken === "string" && mapboxToken.length > 0;

if (isMapboxConfigured) {
  mapboxgl.accessToken = mapboxToken as string;
} else {
  logger.warn("MAPBOX_API_KEY is not set. Map rendering is disabled on the hotels list page.");
}

type MapboxMap = ReturnType<typeof mapboxgl.Map>;
type MapboxMarker = ReturnType<typeof mapboxgl.Marker>;

/**
 * render list of hotels page
 * @constructor
 */
const HotelsList = () => {
  let { state } = useLocation();

  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<MapboxMap | null>(null);
  const markersRef = useRef<MapboxMarker[]>([]);
  const [hotels, setHotels] = useState<Array<any>>([])
  const [zoom] = useState(9);
  const [isLoading, setIsLoading] = useState(true);
  const [hotelsMessage, setHotelsMessage] = useState<string | null>(null);

  useEffect(() => {
    getHotels().then()
  }, [])


  const getHotels = async () => {
    setIsLoading(true);
    setHotelsMessage(null);
    let hotelsRequest = new Request('/hotels/search/by-city', {cityCode: state?.state.destinationPlace})
    try {
      const response = await hotelsRequest.getHotelsByCity()
      // @ts-ignore
      let resultHotels = response?.data || [];
      const destinationCode = state?.state?.destinationPlace;
      const filteredByCity = resultHotels.filter(
        (hotel: any) =>
          hotel?.address?.cityCode === destinationCode ||
          hotel?.iataCode === destinationCode
      );
      const hotelsToUse = filteredByCity.length ? filteredByCity : resultHotels;
      const sliced = hotelsToUse
        .filter((hotel: any) => typeof hotel?.geoCode?.longitude === "number" && typeof hotel?.geoCode?.latitude === "number")
        .slice(0, 50);
      setHotels(sliced)
      if (sliced.length === 0) {
        setHotelsMessage("Aucun hôtel trouvé pour cette destination.");
        return;
      }
      const lng = sliced[0]?.geoCode.longitude
      const lat = sliced[0]?.geoCode.latitude


      if (isMapboxConfigured) {
        if (!map.current) { // initialize map only once
          if (!mapContainer.current) return;
          map.current = new mapboxgl.Map({
            container: mapContainer.current as HTMLElement,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [lng, lat],
            zoom: zoom
          });
        }

        markersRef.current.forEach((marker) => marker.remove());
        markersRef.current = [];

        sliced.forEach((hotel: { name: any; geoCode: { longitude: number; latitude: number; }; }) => {
          if (
            typeof hotel?.geoCode?.longitude !== "number" ||
            typeof hotel?.geoCode?.latitude !== "number"
          ) {
            return;
          }
          const popup = new mapboxgl.Popup().setHTML(`<div style="padding: 10px">${hotel?.name}</div>`)
          const marker = new mapboxgl.Marker()
            .setLngLat([hotel?.geoCode?.longitude, hotel?.geoCode?.latitude])
            .setPopup(popup)
            .addTo(map.current as MapboxMap);
          markersRef.current.push(marker);

        })

        const bounds = new mapboxgl.LngLatBounds()
        sliced.forEach((hotel: { geoCode: { longitude: number; latitude: number; }; }) => {
          if (
            typeof hotel?.geoCode?.longitude === "number" &&
            typeof hotel?.geoCode?.latitude === "number"
          ) {
            bounds.extend([hotel?.geoCode?.longitude, hotel?.geoCode?.latitude])
          }
        })
        if (!bounds.isEmpty()) {
          map.current?.fitBounds(bounds, {padding: 70, maxZoom: 10, duration: 0})
        }
      }



    } catch (e) {
      logger.error("Failed to load hotels list", e);
      setHotels([]);
      setHotelsMessage("Impossible de récupérer les hôtels pour cette destination.");
    } finally {
      setIsLoading(false);
    }
  }

  const handleClick = (item: any) => {
    if (!isMapboxConfigured || !map.current) return;
    const longitude = item?.geoCode?.longitude;
    const latitude = item?.geoCode?.latitude;
    if (typeof longitude !== "number" || typeof latitude !== "number") {
      return;
    }
    map.current.flyTo({
      center: [longitude, latitude],
      zoom: 15,
    });
  };

  if (isLoading) {
    return (
      <div data-testid='hotelListRender'>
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
      </div>
    );
  }

  return (
    <div data-testid='hotelListRender'>
      {!isMapboxConfigured && (
        <div
          className="map-container map-container--placeholder"
          role="note"
        >
          Ajoutez la variable d'environnement <code>MAPBOX_API_KEY</code> pour
          activer l'affichage de la carte.
        </div>
      )}

      {hotelsMessage ? (
        <div className="listResult">
          <h1 className={'listResult__title'}>Choisissez un hébergement</h1>
          <p className="listResult__message">{hotelsMessage}</p>
          <Link
            to={'/restaurants'}
            state={{ state, hotelData: null }}
            className={'flight__prices__button'}
          >
            Passer à l’étape restaurants
          </Link>
        </div>
      ) : (
        <div>
          {isMapboxConfigured && <div ref={mapContainer} className="map-container" />}

          <div className="listResult">
            <h1 className={'listResult__title'}>Choisissez un hébergement</h1>
            <ul>
              { hotels.map((item, index) => {
                const key =
                  item?.hotelId ||
                  `${item?.name ?? 'hotel'}-${item?.geoCode?.latitude ?? 'lat'}-${item?.geoCode?.longitude ?? 'lng'}-${index}`;
                return (
                  <li key={key}>
                    <Item
                      onClick={() => handleClick(item)}
                      item={item}
                      vol={state}
                      continue={true}
                    />
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default HotelsList;
