const Map = jest.fn(() => ({
  on: jest.fn(),
  remove: jest.fn(),
  fitBounds: jest.fn(),
  flyTo: jest.fn(),
}));

const Marker = jest.fn(() => ({
  setLngLat: jest.fn().mockReturnThis(),
  setPopup: jest.fn().mockReturnThis(),
  addTo: jest.fn().mockReturnThis(),
  remove: jest.fn(),
}));

const Popup = jest.fn(() => ({
  setHTML: jest.fn().mockReturnThis(),
}));

class LngLatBounds {
  constructor() {
    this.extend = jest.fn().mockReturnThis();
    this.isEmpty = jest.fn().mockReturnValue(true);
  }
}

const NavigationControl = jest.fn();

const mapboxgl = {
  Map,
  Marker,
  Popup,
  LngLatBounds,
  NavigationControl,
  accessToken: "",
};

module.exports = mapboxgl;
module.exports.default = mapboxgl;
module.exports.Map = Map;
module.exports.Marker = Marker;
module.exports.Popup = Popup;
module.exports.NavigationControl = NavigationControl;
module.exports.LngLatBounds = LngLatBounds;
module.exports.__esModule = true;
