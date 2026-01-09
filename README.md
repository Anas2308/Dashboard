# SAP Dashboard

Ein modernes Dashboard zur Visualisierung von Daten aus dem SAP OData Service der Uni Magdeburg.

## Features

- Verbindung zum SAP OData Service (r75z.ucc.ovgu.de/odata/706)
- Automatisches Laden aller verfügbaren Entity Sets
- Übersichtliche Darstellung der Daten in Tabellen
- Interaktive Charts zur Visualisierung
- Responsive Design

## Installation

1. Abhängigkeiten installieren:
```bash
npm install
```

2. Zugangsdaten konfigurieren:
   - Öffne die Datei `.env`
   - Trage deine SAP-Zugangsdaten ein:
```
VITE_SAP_USERNAME=dein_benutzername
VITE_SAP_PASSWORD=dein_passwort
```

## Verwendung

### Entwicklungsserver starten:
```bash
npm run dev
```

Das Dashboard ist dann unter `http://localhost:3000` erreichbar.

### Production Build:
```bash
npm run build
```

### Preview:
```bash
npm run preview
```

## Projektstruktur

```
├── src/
│   ├── components/        # React Komponenten
│   │   ├── Dashboard.tsx  # Haupt-Dashboard
│   │   ├── EntityCard.tsx # Tabellen-Ansicht für Entity Sets
│   │   └── EntityChart.tsx # Chart-Komponente
│   ├── services/          # API Services
│   │   └── odataService.ts # OData Service Layer
│   ├── types/             # TypeScript Typen
│   │   └── index.ts
│   ├── config/            # Konfiguration
│   │   └── index.ts
│   ├── App.tsx            # Haupt-App
│   ├── App.css            # Styles
│   └── main.tsx           # Entry Point
├── .env                   # Environment Variablen (nicht im Git!)
├── .env.example           # Beispiel für .env
└── vite.config.ts         # Vite Konfiguration

```

## Technologie-Stack

- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **Recharts** - Charting Library
- **Axios** - HTTP Client für OData
- **SAP OData** - Datenquelle

## Wie es funktioniert

1. **Proxy-Konfiguration**: Vite leitet API-Anfragen an den SAP-Server weiter und umgeht CORS-Probleme
2. **Authentication**: Basic Authentication mit Benutzername und Passwort
3. **OData Service**: Lädt automatisch alle verfügbaren Entity Sets
4. **Dashboard**: Zeigt Statistiken, Charts und Tabellen mit den SAP-Daten

## Troubleshooting

### 401 Unauthorized
- Überprüfe deine Zugangsdaten in der `.env` Datei
- Stelle sicher, dass die Zugangsdaten korrekt sind

### Keine Daten sichtbar
- Überprüfe die Browser-Konsole auf Fehler
- Stelle sicher, dass der SAP-Server erreichbar ist
- Prüfe, ob die OData-URL korrekt ist

### CORS-Fehler
- Der Vite Proxy sollte CORS-Probleme automatisch lösen
- Stelle sicher, dass du den Dev-Server mit `npm run dev` startest

## Anpassungen

Du kannst das Dashboard nach Bedarf erweitern:

- **Weitere Charts hinzufügen**: Erstelle neue Komponenten in `src/components/`
- **Spezifische Entity Sets laden**: Passe `odataService.ts` an
- **Styling anpassen**: Bearbeite `src/App.css`
- **Weitere Visualisierungen**: Nutze Recharts für Pie Charts, Line Charts, etc.
