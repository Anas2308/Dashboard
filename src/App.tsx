import './App.css';
import { Dashboard } from './components/Dashboard';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>SAP Dashboard</h1>
        <p>OData Service: r75z.ucc.ovgu.de/odata/706</p>
      </header>
      <Dashboard />
    </div>
  );
}

export default App;
