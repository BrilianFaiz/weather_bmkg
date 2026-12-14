# AGENTS.md — Cuaca Kampus

## 1. Project Overview

Cuaca Kampus is a mobile weather and earthquake information application built with Expo, React Native, and TypeScript.

**Core objectives:**
- Fetch real-time weather data from BMKG based on user location.
- Display the latest earthquake information from BMKG.
- Provide a modern, responsive mobile interface.
- Maintain clean, modular, and maintainable code.

## 2. MVP Scope

The MVP consists of two core features.

### A. Weather Information

Fetch weather data based on the user's GPS location.

**Display:**
- User's location.
- Temperature (°C).
- Humidity (%).
- Weather description (if available).
- Last updated time.

**Workflow:**
1. Request foreground location permission.
2. Get device latitude and longitude.
3. Map coordinates to the appropriate administrative area (`adm4`).
4. Fetch weather data from BMKG.
5. Parse and validate the JSON response.
6. Display weather information.

Provide manual location selection if GPS permission is denied.

### B. Earthquake Information

Fetch the latest earthquake data from BMKG.

**Display:**
- Magnitude.
- Depth.
- Epicenter location.
- Date and time.
- Coordinates (if available).
- Tsunami warning status (if provided).

**Features:**
- Latest earthquake information.
- List of recent earthquakes.
- Earthquake detail view.
- Manual refresh.

Earthquake information is strictly informational. Do not implement earthquake prediction.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Expo SDK | Mobile development |
| React Native | UI framework |
| TypeScript | Programming language |
| Expo Router | Navigation |
| Expo Location | GPS access |
| Fetch API | HTTP requests |
| Lucide Icons | UI icons |

**Rules:**
- Use TypeScript throughout the project.
- Use `.tsx` for UI components and screens.
- Use `.ts` for services, types, constants, and utilities.
- Maintain compatibility with the existing Expo SDK.
- Do not upgrade dependencies without a valid technical reason.

## 4. Project Structure

```text
cuaca-kampus/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   └── earthquake.tsx
│
├── src/
│   ├── components/
│   │   ├── WeatherCard.tsx
│   │   ├── HumidityCard.tsx
│   │   ├── LocationHeader.tsx
│   │   └── EarthquakeCard.tsx
│   │
│   ├── services/
│   │   ├── weatherService.ts
│   │   ├── earthquakeService.ts
│   │   └── locationService.ts
│   │
│   ├── types/
│   │   ├── weather.ts
│   │   └── earthquake.ts
│   │
│   ├── constants/
│   │   └── theme.ts
│   │
│   └── utils/
│       ├── weatherParser.ts
│       └── distance.ts
│
├── assets/
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── AGENTS.md
```

Keep responsibilities separated:
- `app/`: Screens and navigation.
- `components/`: Reusable UI components.
- `services/`: API requests and location services.
- `types/`: TypeScript interfaces and types.
- `constants/`: Themes and application constants.
- `utils/`: Data processing utilities.

Adjust the structure only when technically necessary.

## 5. API Integration

BMKG is the primary data source.

### Weather API

Documentation:
https://data.bmkg.go.id/prakiraan-cuaca/

Requirements:
- Verify the official endpoint before implementation.
- Verify required administrative parameters (`adm4`).
- Inspect the actual JSON response.
- Extract temperature and humidity from the correct fields.
- Handle missing or invalid data.
- Never assume an undocumented response structure.

### Earthquake API

Documentation:
https://data.bmkg.go.id/gempabumi/

Requirements:
- Use official BMKG endpoints.
- Verify the actual response structure.
- Map response fields to TypeScript interfaces.
- Handle missing or optional fields.
- Never fabricate earthquake information.

### API Service Rules

All API requests must be implemented inside `src/services/`.

**Never:**
- Fetch data directly inside UI components.
- Duplicate API request logic.
- Hardcode production data.
- Assume a request succeeded without validating its response.

## 6. Location Services

Use Expo Location.

Requirements:
- Request foreground location permission.
- Check permission status before accessing GPS.
- Retrieve latitude and longitude.
- Handle denied permissions and disabled location services.
- Show location loading states.
- Provide manual location selection as a fallback.

**Coordinate mapping:**
- GPS coordinates must be mapped to the appropriate administrative area.
- Do not treat latitude/longitude as an `adm4` code.
- Use a verified mapping source or method.
- If using nearest-location matching, define an acceptable distance threshold.
- Do not silently select an unreliable location.

## 7. UI/UX Guidelines

Design direction: **Modern Weather Dashboard**.

Visual guidelines:
- Modern, minimal, and responsive.
- Blue and teal primary colors.
- Clean backgrounds.
- Card-based layouts.
- Consistent typography and spacing.
- Relevant weather and earthquake icons.
- Bottom tab navigation.

Main screens:
1. Weather Dashboard.
2. Earthquake Information.

Maintain consistent colors, spacing, border radius, typography, and component hierarchy.

Prioritize Android devices and Expo Go compatibility.

## 8. Coding Standards

- Use TypeScript consistently.
- Avoid `any` unless justified.
- Define interfaces for API responses.
- Use functional components and React Hooks.
- Separate UI from business logic.
- Keep components small and reusable.
- Use descriptive naming conventions.
- Avoid duplicated code.
- Keep code readable and maintainable.
- Resolve TypeScript errors before completion.

Do not put the entire application logic inside `app/index.tsx`.

## 9. UI States and Error Handling

Every API-driven screen must support:

**Loading**
- Display a loading indicator.
- Prevent blank screens during requests.

**Error**
- Show understandable error messages.
- Provide a retry action.
- Distinguish network, GPS, and API errors.

**Empty**
- Display an appropriate empty state.
- Never replace missing data with fabricated values.

**Timeout**
- Use reasonable request timeouts.
- Cancel obsolete requests when necessary.

## 10. Data Integrity

- Weather data must originate from BMKG.
- Earthquake data must originate from BMKG.
- Never fabricate temperature, humidity, magnitude, or earthquake details.
- Preserve original values and measurement units.
- Handle timezone conversions correctly.
- Display unavailable fields appropriately.
- Show the data retrieval or update timestamp when possible.

### Mock Data Policy

Mock data is allowed only for:
- UI development.
- Component testing.
- Loading and error state testing.

Keep mock data separate from production services and clearly identify it as mock data.

Never present mock data as actual BMKG information.

## 11. MVP Restrictions

Do not introduce features outside the agreed MVP without user approval.

**Out of scope:**
- Authentication.
- Custom backend.
- Server database.
- Weather prediction.
- Earthquake prediction.
- Interactive maps.
- Push notifications.
- Favorite locations.
- Analytics dashboards.
- Social features.

Focus exclusively on the two core features.

## 12. AI Agent Workflow

### Before coding
1. Read this `AGENTS.md`.
2. Inspect the existing project structure.
3. Review `package.json` and Expo configuration.
4. Identify existing components and services.
5. Avoid unnecessary duplicate files.

### During implementation
1. Understand the requested task.
2. Identify affected files.
3. Implement modularly.
4. Preserve existing functionality.
5. Follow TypeScript standards.
6. Test changes and fix errors.

### After implementation

Provide a concise summary:
- Files created.
- Files modified.
- Features implemented.
- Dependencies added.
- Tests performed.
- Remaining issues.

## 13. Critical Agent Rules

**MUST:**
- Read `AGENTS.md` before starting.
- Verify BMKG endpoints and response structures.
- Use real BMKG data in production.
- Maintain modular architecture.
- Follow TypeScript conventions.
- Respect MVP boundaries.
- Explain unverified assumptions.
- Report actual testing results.

**MUST NOT:**
- Invent API endpoints or response fields.
- Use mock data as production data.
- Delete existing configurations without justification.
- Modify dependencies unnecessarily.
- Add unapproved features.
- Put business logic inside UI components.
- Claim successful implementation without testing.

## 14. Development Priorities

Follow this order:

1. Ensure the application runs in Expo Go.
2. Implement GPS-based weather fetching.
3. Display accurate temperature and humidity.
4. Implement BMKG earthquake fetching.
5. Display earthquake information correctly.
6. Finalize and refine the UI/UX.

## Dependency Management and Environment Ownership

The project owner is fully responsible for dependency management and environment configuration.

### Project Owner Responsibilities

The project owner will:
- Select and configure the Expo SDK version.
- Determine compatible React and React Native versions.
- Configure Expo Router and other dependencies.
- Install, update, or remove packages.
- Manage `package.json` and lockfiles.
- Configure Expo, TypeScript, and other project-level settings.
- Verify compatibility with the installed Expo Go version.

### AI Agent Responsibilities

The AI agent must:
- Inspect existing dependencies to understand the available environment.
- Use only libraries and APIs that are already installed in the project.
- Check whether a required package is available before using it.
- If a new dependency is needed, explain:
  1. Package name.
  2. Why it is needed.
  3. Where it will be used.
  4. Whether an existing dependency can provide the same functionality.
- Wait for explicit approval and installation by the project owner before using a new dependency.

### Strict Restrictions

The AI agent MUST NOT:
- Modify `package.json`.
- Modify `package-lock.json` or other dependency lockfiles.
- Run `npm install`, `npm uninstall`, `npx expo install`, or other package installation commands.
- Upgrade, downgrade, or replace existing dependencies.
- Change the Expo SDK, React, or React Native versions.
- Modify dependency-related configuration without explicit approval.
- Automatically fix dependency versions.

If an implementation requires a missing dependency, stop and report the requirement to the project owner.

**Important:** The AI agent is responsible for application development, not dependency or environment management. Only the project owner may authorize changes to the development environment.
---

**End of AGENTS.md**