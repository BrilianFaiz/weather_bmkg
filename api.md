# BMKG API Reference — Cuaca Kampus

## 1. Overview

Cuaca Kampus uses BMKG Open Data as its primary data source.

The MVP integrates two services:

1. Weather forecast based on the user's administrative location.
2. Latest earthquake information across Indonesia.

**Official documentation:**
- Weather: https://data.bmkg.go.id/prakiraan-cuaca/
- Earthquake: https://data.bmkg.go.id/gempabumi/
- BMKG Open Data: https://data.bmkg.go.id/

**Important:** Always display BMKG (Badan Meteorologi, Klimatologi, dan Geofisika) as the data source in the application.

---

## 2. Weather Forecast API

### Endpoint

```http
GET https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4={ADM4_CODE}
```

Example:

```http
GET https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=33.74.01.1001
```

The example ADM4 code must be verified against the intended village or urban village before use.

### Parameters

| Parameter | Description |
|---|---|
| `adm4` | Level IV administrative region code (village/urban village) |

### Available Weather Fields

| Field | Description | Unit |
|---|---|---|
| `utc_datetime` | Forecast time in UTC | Datetime |
| `local_datetime` | Forecast time in local timezone | Datetime |
| `t` | Air temperature | °C |
| `hu` | Air humidity | % |
| `weather_desc` | Weather description in Indonesian | Text |
| `weather_desc_en` | Weather description in English | Text |
| `ws` | Wind speed | km/h |
| `wd` | Wind direction | Text |
| `tcc` | Cloud coverage | % |
| `vs_text` | Visibility | km |
| `analysis_date` | Forecast production time | Datetime |

### Data Characteristics

- Forecast coverage: 3 days.
- Forecast interval: every 3 hours (8 forecasts per day).
- Data updates: twice daily.
- Rate limit: 60 requests per minute per IP.
- Response format: JSON.

### Integration Requirements

1. Obtain the user's GPS coordinates using Expo Location.
2. Convert coordinates into the corresponding BMKG `adm4` administrative code.
3. Request weather data using the `adm4` code.
4. Display relevant forecast information, including temperature, humidity, and weather description.
5. Use `local_datetime` for local forecast time.
6. Provide manual location selection when GPS permission is denied or unavailable.

**Important:** BMKG's weather endpoint requires an `adm4` code, not latitude and longitude. Do not send GPS coordinates directly as the `adm4` parameter.

The coordinate-to-ADM4 mapping method must be verified and implemented separately. Do not assume an undocumented BMKG reverse-geocoding endpoint exists.

---

## 3. Earthquake API

BMKG provides several earthquake datasets in JSON format.

### 3.1 Latest Earthquake

Returns the latest recorded earthquake.

```http
GET https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json
```

Main response path:

```text
Infogempa.gempa
```

### 3.2 Latest 15 Earthquakes (Magnitude 5.0+)

Returns a list of the latest 15 earthquakes with magnitude 5.0 or higher.

```http
GET https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json
```

Main response path:

```text
Infogempa.gempa[]
```

### 3.3 Latest 15 Felt Earthquakes

Returns a list of the latest 15 earthquakes reported as felt.

```http
GET https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.json
```

Main response path:

```text
Infogempa.gempa[]
```

### Earthquake Fields

| Field | Description |
|---|---|
| `Tanggal` | Earthquake date in WIB |
| `Jam` | Earthquake time in WIB |
| `DateTime` | Timestamp in ISO 8601 UTC |
| `Coordinates` | Latitude and longitude |
| `Lintang` | Latitude with directional notation |
| `Bujur` | Longitude with directional notation |
| `Magnitude` | Earthquake magnitude |
| `Kedalaman` | Earthquake depth |
| `Wilayah` | Description of the earthquake location |
| `Potensi` | Tsunami potential or related information, when provided |
| `Dirasakan` | Areas reporting felt intensity, when provided |
| `Shakemap` | Shakemap image filename, when provided |

### Coordinate Format

The `Coordinates` field uses this order:

```text
latitude,longitude
```

Example:

```text
-8.55,116.04
```

Parse it as:

```typescript
const [latitude, longitude] = coordinates
  .split(",")
  .map(Number);
```

### Shakemap Image

When a `Shakemap` filename is available, its image URL follows this format:

```text
https://static.bmkg.go.id/{SHAKEMAP_FILENAME}
```

Do not construct a shakemap URL if the response does not provide a filename.

---

## 4. Recommended API Usage

| Application Feature | BMKG Endpoint |
|---|---|
| Current/latest earthquake information | `autogempa.json` |
| Recent significant earthquakes | `gempaterkini.json` |
| Recent felt earthquakes | `gempadirasakan.json` |
| Weather forecast | `prakiraan-cuaca?adm4={code}` |

Recommended implementation:

- Weather screen: fetch the forecast using the selected `adm4` code.
- Earthquake screen: use `autogempa.json` for the latest earthquake and `gempaterkini.json` for the recent earthquake list.
- Earthquake details: show available magnitude, depth, location, date, time, coordinates, and tsunami information.
- Use `gempadirasakan.json` only if the application needs a separate felt-earthquake list.

---

## 5. Suggested Service Structure

Keep API requests separate from UI components.

```text
src/
├── services/
│   ├── bmkg/
│   │   ├── weatherService.ts
│   │   ├── earthquakeService.ts
│   │   └── index.ts
│   └── location/
│       └── locationService.ts
├── types/
│   ├── weather.ts
│   └── earthquake.ts
└── utils/
    └── coordinateParser.ts
```

### Service Responsibilities

**weatherService.ts**
- Fetch weather forecast by `adm4`.
- Handle API errors and invalid responses.
- Normalize forecast data for UI consumption.

**earthquakeService.ts**
- Fetch latest earthquake.
- Fetch the latest 15 magnitude 5.0+ earthquakes.
- Fetch felt earthquakes when needed.
- Normalize earthquake data.

**locationService.ts**
- Request GPS permission.
- Obtain device coordinates.
- Resolve the selected location to an ADM4 code using a verified mapping source.

---

## 6. Implementation Rules

1. Use the official BMKG endpoints listed in this document.
2. Verify actual JSON response structures before implementing TypeScript interfaces.
3. Do not assume all earthquake fields are always present.
4. Handle missing, null, or invalid values safely.
5. Do not fabricate weather or earthquake data.
6. Display loading, error, and empty states.
7. Avoid excessive API requests. Respect the 60 requests/minute/IP limit.
8. Use manual refresh and reasonable request caching.
9. Display the BMKG attribution in the application.
10. Do not implement earthquake prediction or claim that the application can predict earthquakes.
11. Do not interpret the latest earthquake endpoint as a real-time earthquake sensor.
12. Keep API and data-processing logic outside UI components.

---

## 7. Official References

- Weather API: https://data.bmkg.go.id/prakiraan-cuaca/
- Earthquake API: https://data.bmkg.go.id/gempabumi/
- Weather JSON repository: https://github.com/infoBMKG/data-cuaca
- Earthquake JSON repository: https://github.com/infoBMKG/data-gempabumi

**Data attribution:**

Data source: BMKG — Badan Meteorologi, Klimatologi, dan Geofisika.

This application is an independent project and is not an official BMKG application.