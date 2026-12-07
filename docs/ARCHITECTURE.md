# Architecture

## Backend: Clean Architecture

```
itinerary.API ──────────► itinerary.Application ──► itinerary.Domain
      │                            ▲
      └──► itinerary.Infrastructure┘
```

| Project | Holds | May depend on |
| --- | --- | --- |
| Domain | Entities and business rules | Nothing |
| Application | Use cases, DTOs, validators, interfaces for outside services | Domain |
| Infrastructure | EF Core, migrations, repository implementations | Application, Domain |
| API | Controllers, error handling, startup wiring | Application, Infrastructure |

**Why**

- **Separate projects, not just folders.** A forbidden reference fails to compile, so layering doesn't rely on review.
- **Business rules have no framework dependencies.** They can be tested without a database or web server.
- **Grouped by feature inside each layer** (`Trips/`), so related files stay together as the app grows.
- **The API references Infrastructure only to register it.** Controllers use Application interfaces.
- **Repository interfaces live in Application.** This keeps EF Core out of use cases.
- **No MediatR.** Plain services are easier to follow at this size, and MediatR now has commercial licensing.
- **Validation happens twice, on purpose.** Validators give the caller per-field messages. Entities guarantee that invalid state can't exist, whoever calls them.
- **Errors are `ProblemDetails`**, so the frontend parses one shape.
- **Central package versions** (`Directory.Packages.props`) and shared settings (`Directory.Build.props`) stop projects drifting apart.

## Frontend: feature folders

| Folder | Holds |
| --- | --- |
| `app/` | Composition: providers and routes |
| `pages/` | One component per route; arranges features |
| `features/<name>/` | Everything for one business area: API calls, hooks, components, types |
| `components/` | Shared, feature-agnostic UI and layout |
| `lib/` | Configured clients (HTTP, React Query) |
| `config/` | Environment variables |

**Why**

- **Organised by feature, not file type.** A change to trips stays inside `features/trips/`.
- **`index.ts` is a feature's public surface.** Lint rejects deep imports through the `@/features/...` alias. Relative paths between features are not caught, so avoid them.
- **Server data lives in TanStack Query**, which handles caching, loading and refetching. No global state library until there is client state that needs it.
- **One HTTP wrapper** (`lib/apiClient.ts`) is the single place to add auth headers or logging.
- **Dev proxy instead of CORS.** The browser sees one origin in development.

## Design system

Visual direction inspired by the Stippl itinerary planner: deep teal text, mint accent, pill buttons, large rounded cards and a floating top bar.

| Piece | Where |
| --- | --- |
| Color roles, type, radius, shadows | `src/styles/global.css` |
| Shared components (Button, Card, Field, Dialog, Tabs, ...) | `src/components/ui/` |
| Navigation and page container | `src/components/layout/` |

Rules for new screens:

- Wrap the screen in `Page` and start with `PageHeader`.
- Use color roles (`bg-surface`, `text-muted`, `bg-primary`), not hex values. Dark mode then works by itself. Generated cover artwork and the map route line are the exceptions.
- Spacing uses Tailwind's 4px scale. Radius is `rounded-control`, `rounded-card` or `rounded-panel`.
- Headings use Poppins and body text uses Rubik, both bundled with the app.
- `accent` (bright green) is decorative. Use `primary` for text and buttons, which has enough contrast.

Itinerary, budget, packing and the assistant are UI previews. Their data lives in memory (`lib/memoryStore.ts`) and resets on reload. To connect a real chatbot, replace `assistantClient` in `features/assistant/client.ts`.

The map uses public OpenStreetMap tiles, which suit development only. Choose a tile provider before a public launch.

## Adding a feature (for example, activities)

1. `itinerary.Domain/Activities/`: entity and rules.
2. `itinerary.Application/Activities/`: DTOs, validator, repository interface, service. Register the service in `DependencyInjection.cs`.
3. `itinerary.Infrastructure/Persistence/`: `DbSet`, configuration, repository, registration, migration.
4. `itinerary.API/Controllers/`: controller.
5. `itinerary.Web/src/features/activities/`: types, API, hooks, components, `index.ts`. Add a page and route.

## Not set up yet

- Authentication and authorization.
- Production hosting. Serve `itinerary.Web/dist` and the API behind one origin (reverse proxy, with a fallback to `index.html`). Separate origins would need CORS on the API.
- Production database: set `ConnectionStrings__Default` and apply migrations as a deployment step.
- Pagination on the trips list.
- Generated TypeScript types from the OpenAPI document. They are hand-written today.
- CI.
