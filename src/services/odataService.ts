import axios, { AxiosInstance } from 'axios';
import { config } from '../config';

interface InventoryItem {
  MATERIAL_NUMBER: string;
  MATERIAL_DESCRIPTION: string;
  STOCK: string;
  UNIT: string;
}

interface MarketData {
  MATERIAL_DESCRIPTION: string;
  AREA: string;
  AVERAGE_PRICE: string;
  QUANTITY: string;
  SIM_PERIOD: number;
  DISTRIBUTION_CHANNEL: string;
}

interface SalesData {
  MATERIAL_DESCRIPTION: string;
  QUANTITY_DELIVERED: string;
  SIM_PERIOD: number;
  SIM_DATE: string;
}

interface CompanyValuation {
  SIM_DATE: string;
  PROFIT: string;
  SIM_PERIOD: number;
}

class ODataService {
  private client: AxiosInstance;

  constructor() {
    const authString = `${config.sap.username}:${config.sap.password}`;
    const encodedAuth = btoa(authString);

    this.client = axios.create({
      baseURL: '/api',
      headers: {
        'Authorization': `Basic ${encodedAuth}`,
        'Accept': 'application/json',
      },
      timeout: 30000,
      withCredentials: true,
    });
  }

  async getInventory(): Promise<InventoryItem[]> {
    const response = await this.client.get('/Current_Inventory?sap-client=706');
    return response.data.d.results;
  }

  async getMarketData(): Promise<MarketData[]> {
    const response = await this.client.get('/Market?sap-client=706');
    return response.data.d.results;
  }

  async getCompanyValuation(): Promise<CompanyValuation[]> {
    const response = await this.client.get('/Company_Valuation?sap-client=706');
    return response.data.d.results;
  }

  async getSales(): Promise<SalesData[]> {
    const response = await this.client.get('/Sales?sap-client=706');
    return response.data.d.results;
  }
}

export const odataService = new ODataService();
