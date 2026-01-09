export const config = {
  sap: {
    username: import.meta.env.VITE_SAP_USERNAME || '',
    password: import.meta.env.VITE_SAP_PASSWORD || '',
    baseUrl: import.meta.env.VITE_SAP_BASE_URL || 'https://r75z.ucc.ovgu.de/odata/706',
  },
};
