import httpClient from "./httpClient";

class Request {
  private endpoint: string;
  private query: { [p: string]: any };
  constructor(endpoint: string, query: { [key: string]: any }) {
    this.endpoint = endpoint;
    this.query = query;
  }

  private buildConfig() {
    return {
      params: this.query,
    };
  }

  private async fetchData() {
    try {
      return await httpClient.get(this.endpoint, this.buildConfig());
    } catch (e) {
      return { error: "Aucun résultat pour votre recherche" };
    }
  }

  async getAirport() {
    return this.fetchData();
  }

  async getFlight() {
    return this.fetchData();
  }

  async getHotelsByCity() {
    return this.fetchData();
  }

  async getRestaurants() {
    return this.fetchData();
  }
}

export default Request;
