# Carnet — React frontend

A French-language React and Vite interface for the CarnetAdresse contacts API.
It supports listing and searching contacts, opening a contact's detail view,
creating contacts, editing contact details, and deleting contacts.

## Run locally

Start the API in one terminal from the backend repository:

```bash
cd /Users/Apple/Downloads/DITI2026
dotnet run --project CarnetAdresse/CarnetAdresse.csproj --launch-profile http
```

The API uses the PostgreSQL connection configured by the backend application.
Make sure that database is running and available.

In another terminal, start the frontend:

```bash
cd /Users/Apple/Downloads/carnet-adresse-frontend
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).
Vite forwards `/api` requests to `http://localhost:5164`, the backend's HTTP
launch profile. To use a different backend address, set
`VITE_API_PROXY_TARGET` in a `.env.local` file, for example:

```dotenv
VITE_API_PROXY_TARGET=http://localhost:6000
```

## API requests used

The app calls the complete contacts API:

- `GET /api/contacts` — load the directory
- `GET /api/contacts/{id}` — load an individual contact
- `POST /api/contacts` — create a contact
- `PUT /api/contacts/{id}` — update a contact
- `DELETE /api/contacts/{id}` — remove a contact

The backend currently has no login or registration endpoints.

## Build

```bash
npm run build
```
