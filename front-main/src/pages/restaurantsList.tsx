import type { AxiosResponse } from "axios";
import Request from "../api/request";
import { Link, useLocation } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { Oval } from "react-loader-spinner";
import logger from "../utils/logger";

const mapboxToken = process.env.MAPBOX_API_KEY?.trim();
const isMapboxConfigured =
  typeof mapboxToken === "string" && mapboxToken.length > 0;

if (isMapboxConfigured) {
  mapboxgl.accessToken = mapboxToken as string;
} else {
  logger.warn(
    "MAPBOX_API_KEY is not set. Map rendering is disabled on the restaurants list page."
  );
}

const isAxiosResponse = (value: unknown): value is AxiosResponse<any> => {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    "data" in (value as Record<string, unknown>)
  );
};

type MapboxMap = ReturnType<typeof mapboxgl.Map>;
type MapboxMarker = ReturnType<typeof mapboxgl.Marker>;

const RestaurantsList = () => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<MapboxMap | null>(null);
  const [zoom] = useState(9);
  const [listOfResto, setListOfResto] = useState<Array<any>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const markersRef = useRef<MapboxMarker[]>([]);
  const hotelMarkerRef = useRef<MapboxMarker | null>(null);

  const { state } = useLocation();

  useEffect(() => {
    searchRestaurant().then();
  }, [state]);

  const initializeMap = (lng: number, lat: number) => {
    if (!isMapboxConfigured || map.current || !mapContainer.current) return;
    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLElement,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [lng, lat],
      zoom: zoom,
    });
  };

  const updateMarkersAndBounds = (
    restaurants: Array<any>,
    fallbackLng: number,
    fallbackLat: number
  ) => {
    if (!isMapboxConfigured || !map.current) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];
    const bounds = new mapboxgl.LngLatBounds();

    restaurants.forEach((resto) => {
      if (
        typeof resto?.geoCode?.longitude !== "number" ||
        typeof resto?.geoCode?.latitude !== "number"
      ) {
        return;
      }
      const popup = new mapboxgl.Popup().setHTML(
        `<div style="padding: 10px">${resto?.name}</div>`
      );
      const marker = new mapboxgl.Marker({ color: "#86f25c" })
        .setLngLat([resto.geoCode.longitude, resto.geoCode.latitude])
        .setPopup(popup)
        .addTo(map.current as MapboxMap);
      markersRef.current.push(marker);
      bounds.extend([resto.geoCode.longitude, resto.geoCode.latitude]);
    });

    if (bounds.isEmpty()) {
      bounds.extend([fallbackLng, fallbackLat]);
    }
    map.current.fitBounds(bounds, { padding: 70, maxZoom: 12, duration: 0 });
  };

  const addHotelMarker = (lng: number, lat: number, hotelName?: string) => {
    if (!isMapboxConfigured || !map.current) return;
    if (hotelMarkerRef.current) {
      hotelMarkerRef.current.remove();
    }
    const popup = new mapboxgl.Popup().setHTML(
      `<div style="padding: 10px; background-color: #34466A; color: #FFFFFF">Votre hotel: ${
        hotelName ?? ""
      }</div>`
    );
    hotelMarkerRef.current = new mapboxgl.Marker()
      .setLngLat([lng, lat])
      .setPopup(popup)
      .addTo(map.current as MapboxMap);
  };

  const searchRestaurant = async () => {
    const longitude = state?.hotelData?.geoCode?.longitude;
    const latitude = state?.hotelData?.geoCode?.latitude;
    if (typeof longitude !== "number" || typeof latitude !== "number") {
      setError(
        "Aucun hôtel sélectionné. Vous pouvez passer à l'étape suivante."
      );
      setIsLoading(false);
      return;
    }
    initializeMap(longitude, latitude);
    setIsLoading(true);
    setError(null);

    const request = new Request("/restaurants/search/by-geocode", {
      latitude,
      longitude,
      radius: 5,
      radiusUnit: "KM",
      categories: "RESTAURANT",
      "page[limit]": 20,
      "page[offset]": 0,
    });

    try {
      const response = await request.getRestaurants();
      if (!isAxiosResponse(response)) {
        throw new Error((response as { error?: string })?.error);
      }
      const restaurants = Array.isArray(response.data) ? response.data : [];
      setListOfResto(restaurants);
      addHotelMarker(longitude, latitude, state?.hotelData?.name);
      updateMarkersAndBounds(restaurants, longitude, latitude);
    } catch (e) {
      logger.error("Failed to load restaurants list", e);
      setListOfResto([]);
      setError("Impossible de récupérer les restaurants à proximité.");
      addHotelMarker(longitude, latitude, state?.hotelData?.name);
      updateMarkersAndBounds([], longitude, latitude);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClick = (item: any) => {
    if (!isMapboxConfigured || !map.current) return;
    const longitude = item?.geoCode?.longitude;
    const latitude = item?.geoCode?.latitude;
    if (typeof longitude !== "number" || typeof latitude !== "number") return;
    map.current.flyTo({
      center: [longitude, latitude],
      zoom: 15,
    });
  };

  return (
    <>
      {!isMapboxConfigured && (
        <div className="map-container map-container--placeholder" role="note">
          Ajoutez la variable d'environnement <code>MAPBOX_API_KEY</code> pour
          afficher la carte des restaurants.
        </div>
      )}

      {error ? (
        <p className={"resto__message resto__message--error"}>{error}</p>
      ) : listOfResto.length === 0 ? (
        <p className={"resto__message"}>
          Aucun restaurant trouvé autour de cet hôtel.
        </p>
      ) : (
        listOfResto.map((resto, index) => {
          const srcImg = `https://picsum.photos/seed/${encodeURIComponent(
            resto?.name ?? "restaurant"
          )}/400/300`;
          const key = `${resto?.name ?? "resto"}-${
            resto?.geoCode?.latitude ?? "lat"
          }-${resto?.geoCode?.longitude ?? "lng"}-${index}`;
          return (
            <div key={key}>
              <div className={"resto__card"} onClick={() => handleClick(resto)}>
                <img
                  className={"resto__card__img"}
                  src={srcImg}
                  alt={"resto"}
                  loading="lazy"
                />
                <h5>{resto?.name}</h5>
                <div className={"item__button"}>
                  <Link
                    className={"item__button__text"}
                    to={"/recap"}
                    state={{ state, resto }}
                  >
                    Continuer
                  </Link>
                </div>
              </div>
            </div>
          );
        })
      )}

      <div className="resto__actions">
        <Link
          className={"resto__actions__button"}
          to={"/recap"}
          state={{ state, resto: null }}
        >
          Passer au récapitulatif
        </Link>
      </div>

      {isMapboxConfigured && (
        <div ref={mapContainer} className="map-container" />
      )}
    </>
  );
};

export default RestaurantsList;
