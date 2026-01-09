import { useEffect, useState } from 'react';
import { odataService } from '../services/odataService';

interface DashboardData {
  inventory: {
    F11: number;
    F12: number;
    F13: number;
    F16: number;
  };
  sales: {
    F11: number;
    F12: number;
    F13: number;
    F16: number;
  };
  profit: {
    today: number;
    yesterday: number;
    change: number;
  };
}

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const [inventory, salesData, companyValuation] = await Promise.all([
          odataService.getInventory(),
          odataService.getSales(),
          odataService.getCompanyValuation(),
        ]);

        const inventoryData = {
          F11: parseInt(inventory.find(i => i.MATERIAL_NUMBER === 'BB-F11')?.STOCK || '0'),
          F12: parseInt(inventory.find(i => i.MATERIAL_NUMBER === 'BB-F12')?.STOCK || '0'),
          F13: parseInt(inventory.find(i => i.MATERIAL_NUMBER === 'BB-F13')?.STOCK || '0'),
          F16: parseInt(inventory.find(i => i.MATERIAL_NUMBER === 'BB-F16')?.STOCK || '0'),
        };

        const latestPeriod = Math.max(...salesData.map(s => s.SIM_PERIOD));
        const latestSalesData = salesData.filter(s => s.SIM_PERIOD === latestPeriod);

        const productDescriptions: Record<string, string> = {
          'F11': '1kg Nut Muesli',
          'F12': '1kg Blueberry Muesli',
          'F13': '1kg Strawberry Muesli',
          'F16': '1kg Mixed Fruit Muesli',
        };

        const salesVolume = { F11: 0, F12: 0, F13: 0, F16: 0 };

        Object.keys(productDescriptions).forEach(key => {
          const description = productDescriptions[key];
          const productSalesData = latestSalesData.filter(s => s.MATERIAL_DESCRIPTION === description);
          const totalQuantity = productSalesData.reduce((sum, s) => sum + parseFloat(s.QUANTITY_DELIVERED || '0'), 0);
          salesVolume[key as keyof typeof salesVolume] = totalQuantity;
        });

        const sortedValuation = [...companyValuation].sort((a, b) => {
          if (a.SIM_DATE === b.SIM_DATE) return 0;
          return a.SIM_DATE > b.SIM_DATE ? 1 : -1;
        });

        const latestValuation = sortedValuation[sortedValuation.length - 1];
        const previousValuation = sortedValuation[sortedValuation.length - 2];

        const todayProfit = parseFloat(latestValuation?.PROFIT || '0');
        const yesterdayProfit = parseFloat(previousValuation?.PROFIT || '0');
        const change = todayProfit - yesterdayProfit;

        setData({
          inventory: inventoryData,
          sales: salesVolume,
          profit: {
            today: todayProfit,
            yesterday: yesterdayProfit,
            change,
          },
        });

        setError(null);
      } catch (err: any) {
        console.error('Fehler:', err);
        setError(`Fehler beim Laden: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Lade Daten...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <h2>Fehler</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="dashboard-container">
      <div className="section">
        <h2>Lagerbestand</h2>
        <div className="cards">
          <div className="card">
            <div className="card-label">F11</div>
            <div className="card-value">{data.inventory.F11.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
          <div className="card">
            <div className="card-label">F12</div>
            <div className="card-value">{data.inventory.F12.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
          <div className="card">
            <div className="card-label">F13</div>
            <div className="card-value">{data.inventory.F13.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
          <div className="card">
            <div className="card-label">F16</div>
            <div className="card-value">{data.inventory.F16.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Verkaufszahlen (aktuelle Periode)</h2>
        <div className="cards">
          <div className="card">
            <div className="card-label">F11</div>
            <div className="card-value">{data.sales.F11.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
          <div className="card">
            <div className="card-label">F12</div>
            <div className="card-value">{data.sales.F12.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
          <div className="card">
            <div className="card-label">F13</div>
            <div className="card-value">{data.sales.F13.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
          <div className="card">
            <div className="card-label">F16</div>
            <div className="card-value">{data.sales.F16.toLocaleString()}</div>
            <div className="card-unit">ST</div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Profit</h2>
        <div className="profit-card">
          <div className="profit-row">
            <span>Gestern:</span>
            <span className="profit-amount">{data.profit.yesterday.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
          </div>
          <div className="profit-row">
            <span>Heute:</span>
            <span className="profit-amount">{data.profit.today.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
          </div>
          <div className={`profit-change ${data.profit.change >= 0 ? 'positive' : 'negative'}`}>
            <span>{data.profit.change >= 0 ? '+' : ''}{data.profit.change.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
          </div>
        </div>
      </div>
    </div>
  );
}
