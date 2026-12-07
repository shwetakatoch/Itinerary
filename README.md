# Itinerary

| Folder | Contents |
| --- | --- |
| `itinerary.API/` | .NET 10 Web API solution (Clean Architecture) |
| `itinerary.Web/` | React + TypeScript app (Vite) |
| `docs/` | [Architecture notes](docs/ARCHITECTURE.md) |

## Prerequisites

- .NET 10 runtime, with the .NET 10 SDK or newer
- Node.js 22.22 or newer (24 LTS recommended)
- SQL Server for the app database (set `ConnectionStrings:Default` in `itinerary.API/itinerary.API/appsettings.Development.json` to your server name)
- SQL Server LocalDB for the integration tests

## Run the API

```bash
cd itinerary.API
dotnet tool restore
dotnet ef database update -p itinerary.Infrastructure -s itinerary.API
dotnet run --project itinerary.API --launch-profile http
```

API: http://localhost:5112 · health: `/health` · Swagger UI (development only): `/swagger`

## Run the web app

In a second terminal:

```bash
cd itinerary.Web
npm install
npm run dev
```

Open http://localhost:5173. The dev server forwards `/api` to the API.

## Check your changes

```bash
cd itinerary.API
dotnet test --solution itinerary.API.slnx   # integration tests need LocalDB

cd ../itinerary.Web
npm run lint
npm run test
npm run build
```

## Add a migration

```bash
cd itinerary.API
dotnet ef migrations add <Name> -p itinerary.Infrastructure -s itinerary.API -o Persistence/Migrations
```
