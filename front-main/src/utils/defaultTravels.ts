import londonBackground from '../assets/banner_background/vue-sur-the-london-eye.jpg';

/**
 * list of pre defined travels
 */
export const weekendTrips = [
  {
    startPlace: "CDG",
    destinationPlace: "BCN",
    startDate: "2023-05-14",
    endDate: "2023-05-16",
    escale: false,
    maxPrice: 500,
    nbAdults: 2,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://www.guidesulysse.com/images/destinations/iStock-1137803766.jpg',
      title: 'Barcelone'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "VCE",
    startDate: "2023-05-14",
    endDate: "2023-05-16",
    escale: false,
    maxPrice: 700,
    nbAdults: 2,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://www.guidesulysse.com/images/destinations/iStock_74122745_LARGE.jpg',
      title: 'Venise'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "FCO",
    startDate: "2023-05-14",
    endDate: "2023-05-16",
    escale: false,
    maxPrice: 500,
    nbAdults: 2,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://a.cdn-hotels.com/gdcs/production40/d811/5e89ad90-8f10-11e8-b6b0-0242ac110007.jpg?impolicy=fcrop&w=1600&h=1066&q=medium',
      title: 'Rome'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "OST",
    startDate: "2023-05-14",
    endDate: "2023-05-16",
    escale: false,
    maxPrice: 500,
    nbAdults: 2,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://a.cdn-hotels.com/gdcs/production94/d1197/e5ff975b-37ba-462c-93ce-d668467f5428.jpg?impolicy=fcrop&w=1600&h=1066&q=medium',
      title: 'Bruges'
    }
  },
]

export const familyTrips = [
  {
    startPlace: "CDG",
    destinationPlace: "HER",
    startDate: "2023-07-03",
    endDate: "2023-07-16",
    escale: true,
    maxPrice: 4000,
    nbAdults: 2,
    nbChildren: 2,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://www.costakreuzfahrten.ch/content/dam/costa/costa-magazine/articles-magazine/travel/crete-travel/creta_m.jpg.image.694.390.low.jpg',
      title: 'Crète'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "NCE",
    startDate: "2023-07-03",
    endDate: "2023-07-16",
    escale: true,
    maxPrice: 4000,
    nbAdults: 2,
    nbChildren: 2,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://www.okvoyage.com/wp-content/uploads/2009/05/nice-france-mediterranee.jpg',
      title: 'Nice'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "ACE",
    startDate: "2023-07-03",
    endDate: "2023-07-16",
    escale: true,
    maxPrice: 4000,
    nbAdults: 2,
    nbChildren: 2,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/c4/41/2c/zona-principal.jpg?w=500&h=300&s=1',
      title: 'Lanzarote'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "DJE",
    startDate: "2023-07-03",
    endDate: "2023-07-16",
    escale: true,
    maxPrice: 4000,
    nbAdults: 2,
    nbChildren: 2,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://m.fram.fr/fstrz/r/s/static.service-voyages.com/photos/vacances-tunisie/djerba/plage-framissima-royal-karthago-resort---thalasso-_462562_pgbighd.jpg',
      title: 'Djerba'
    }
  },
]

export const friendsTrips = [
  {
    startPlace: "CDG",
    destinationPlace: "AMS",
    startDate: "2023-05-26",
    endDate: "2023-05-29",
    escale: false,
    maxPrice: 500,
    nbAdults: 5,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://4tdjltzf4a01.b-cdn.net/w_768,h_436/49fxg4ua8q6r-amsterdam-canals-in-the-city-centre-with-a-beaufitul-sky.jpg',
      title: 'Amsterdam'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "BER",
    startDate: "2023-05-26",
    endDate: "2023-05-29",
    escale: false,
    maxPrice: 500,
    nbAdults: 5,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://cdn.getyourguide.com/img/location/e7cd5b184985f010.jpeg/75.jpg',
      title: 'Berlin'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "LCY",
    startDate: "2023-05-26",
    endDate: "2023-05-29",
    escale: false,
    maxPrice: 500,
    nbAdults: 5,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : londonBackground,
      title: 'Londres'
    }
  },
  {
    startPlace: "CDG",
    destinationPlace: "BUD",
    startDate: "2023-05-26",
    endDate: "2023-05-29",
    escale: false,
    maxPrice: 500,
    nbAdults: 5,
    nbChildren: 0,
    travelClass: "ECONOMY",
    cardContent: {
      backgroundUrl : 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/36/37/32/caption.jpg?w=700&h=500&s=1',
      title: 'Budapest'
    }
  },
]
