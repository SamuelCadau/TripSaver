import {flightClass} from "./optionFiltersEnums";

export const translateFlightClass = () => {
  let translatedFlightClass: Array<{ [key: string]: string }> = []
  Object.keys(flightClass).map((value: string) => {
    switch (value) {
      case "ECONOMY": {
        translatedFlightClass.push({label: 'Economique', value});
        break;
      }
      case 'PREMIUM_ECONOMY': {
        translatedFlightClass.push({label: 'Eco premium', value});
        break;
      }
      case 'BUSINESS': {
        translatedFlightClass.push({label: 'Affaires', value});
        break;
      }
      case 'FIRST': {
        translatedFlightClass.push({label: 'Première classe', value});
        break;
      }
    }
  })
  return translatedFlightClass;
}

export const  convertDuration = (durations: Array<string>) => {
  let totalMinutes = 0;
  for (let duration of durations) {
    const hoursMatch = duration.match(/(\d+)H/);
    const minutesMatch = duration.match(/(\d+)M/);
    let hours = 0;
    let minutes = 0;
    if (hoursMatch) {
      hours = parseInt(hoursMatch[1]);
    }
    if (minutesMatch) {
      minutes = parseInt(minutesMatch[1]);
    }
    totalMinutes += hours * 60 + minutes;
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours + "h " + minutes + "min";
}

