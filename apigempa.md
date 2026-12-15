# Struktur API Gempa BMKG

Dokumen ini menjadi kontrak data sebelum pembaruan `earthquakeService.ts` dan `earthquake.ts`.

## 1. Status Verifikasi

Struktur di bawah berasal dari hasil `curl.exe` pada 15 Desember 2026. Endpoint BMKG lama saat ini mengembalikan redirect HTTP 301:

```text
https://data.bmkg.go.id/DataMKG/TEWS/{FILE}.json
    -> https://www.bmkg.go.id/publik/gempa
```

Client wajib memakai `redirect: 'follow'`. Response akhir tetap harus divalidasi sebagai JSON karena tujuan redirect dapat mengembalikan halaman HTML.

## 2. Endpoint

| Endpoint | Bentuk `Infogempa.gempa` | Kegunaan |
|---|---|---|
| `https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json` | Objek | Gempa terkini |
| `https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json` | Array | Gempa signifikan terbaru |
| `https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.json` | Array | Gempa dirasakan terbaru |

## 3. Struktur Respons Mentah

### Gempa Terkini

```json
{
  "Infogempa": {
    "gempa": {
      "Tanggal": "15 Des 2026",
      "Jam": "18:51:58 WIB",
      "DateTime": "2026-12-15T11:51:58+00:00",
      "Coordinates": "-0.95,120.34",
      "Lintang": "0.95 LS",
      "Bujur": "120.34 BT",
      "Magnitude": "3.0",
      "Kedalaman": "5 km",
      "Wilayah": "Pusat gempa berada di laut 68 km Barat Laut Poso",
      "Potensi": "Gempa ini dirasakan untuk diteruskan pada masyarakat",
      "Dirasakan": "II-III Parigi",
      "Shakemap": "20261215185158.mmi.jpg"
    }
  }
}
```

### Daftar Gempa

```json
{
  "Infogempa": {
    "gempa": [
      {
        "Tanggal": "12 Des 2026",
        "Jam": "18:20:37 WIB",
        "DateTime": "2026-12-12T11:20:37+00:00",
        "Coordinates": "1.23,124.89",
        "Lintang": "1.23 LU",
        "Bujur": "124.89 BT",
        "Magnitude": "5.4",
        "Kedalaman": "10 km",
        "Wilayah": "111 km Tenggara MELONGUANE-SULUT",
        "Potensi": "Tidak berpotensi tsunami",
        "Dirasakan": "",
        "Shakemap": ""
      }
    ]
  }
}
```

## 4. Field API Mentah

Semua field harus diperlakukan opsional pada boundary API.

| Field API | Tipe yang diharapkan | Aturan normalisasi |
|---|---|---|
| `Tanggal` | `string` | Tanggal lokal BMKG, misalnya `15 Des 2026` |
| `Jam` | `string` | Waktu lokal BMKG, misalnya `18:51:58 WIB` |
| `DateTime` | `string` | Timestamp ISO 8601 dari BMKG |
| `Coordinates` | `string` | Format `latitude,longitude`; pecah menjadi dua angka |
| `Lintang` | `string` | Latitude tekstual dengan arah LU/LS |
| `Bujur` | `string` | Longitude tekstual dengan arah BT/BB |
| `Magnitude` | `string` | Parse menjadi angka; nilai tidak valid menjadi `null` |
| `Kedalaman` | `string` | Simpan teks asli dan parse kilometer menjadi angka |
| `Wilayah` | `string` | Deskripsi lokasi pusat gempa |
| `Potensi` | `string` | Informasi potensi atau tsunami jika diberikan |
| `Dirasakan` | `string` | Intensitas/area yang merasakan gempa jika diberikan |
| `Shakemap` | `string` | Nama file shakemap tanpa URL |

## 5. Tipe Raw API

```typescript
export interface EarthquakeApiItem {
  Tanggal?: string | null;
  Jam?: string | null;
  DateTime?: string | null;
  Coordinates?: string | null;
  Lintang?: string | null;
  Bujur?: string | null;
  Magnitude?: string | null;
  Kedalaman?: string | null;
  Wilayah?: string | null;
  Potensi?: string | null;
  Dirasakan?: string | null;
  Shakemap?: string | null;
}

export interface EarthquakeApiResponse {
  Infogempa?: {
    gempa?: EarthquakeApiItem | EarthquakeApiItem[] | null;
  } | null;
}
```

## 6. Model Earthquake Ternormalisasi

```typescript
export interface EarthquakeCoordinates {
  latitude: number | null;
  longitude: number | null;
  raw: string | null;
}

export interface Earthquake {
  date: string | null;
  time: string | null;
  dateTime: string | null;
  coordinates: EarthquakeCoordinates | null;
  latitudeText: string | null;
  longitudeText: string | null;
  magnitude: number | null;
  depthText: string | null;
  depthKm: number | null;
  region: string | null;
  potential: string | null;
  felt: string | null;
  shakemapUrl: string | null;
}
```

## 7. Aturan Parsing

### Coordinates

```typescript
const [latitudeText, longitudeText] = coordinates.split(',');
const latitude = Number(latitudeText);
const longitude = Number(longitudeText);
```

Koordinat hanya valid bila keduanya berupa angka finite, latitude berada pada rentang `-90` sampai `90`, dan longitude berada pada rentang `-180` sampai `180`. Jika tidak valid, gunakan `null`; jangan memakai `0` sebagai fallback.

### Magnitude dan Kedalaman

- `Magnitude` dikonversi ke `number` hanya bila valid.
- `Kedalaman` disimpan sebagai `depthText` tanpa mengubah satuan asli.
- `depthKm` diisi dari angka pertama pada teks seperti `5 km` atau `178 km`.
- String kosong, `null`, `undefined`, atau angka tidak valid menjadi `null`.

### Shakemap

```typescript
const shakemapUrl = shakemap
  ? `https://static.bmkg.go.id/${shakemap}`
  : null;
```

URL shakemap hanya dibuat jika nama file tersedia dan tidak kosong.

## 8. Kontrak Service

Semua request menggunakan aturan berikut:

1. Gunakan `fetch` dengan `method: 'GET'`, `redirect: 'follow'`, dan header `Accept: application/json`.
2. Gunakan `AbortController` dengan timeout 10 detik.
3. Periksa `response.ok` sebelum membaca body.
4. Periksa `Content-Type`; terima `application/json` dan JSON media type seperti `application/problem+json`.
5. Tolak response HTML atau content type non-JSON tanpa memanggil `response.json()`.
6. Validasi bentuk `Infogempa.gempa`: objek untuk `autogempa`, array untuk endpoint daftar.
7. Normalisasi setiap item dan abaikan item invalid tanpa mengubah data lain.
8. Bedakan timeout, error network, response non-JSON, dan data kosong.
9. Kembalikan `null` atau array kosong agar UI dapat menampilkan error atau empty state.

## 9. Fungsi Service yang Direncanakan

```typescript
fetchLatestEarthquake(): Promise<Earthquake | null>
fetchRecentEarthquakes(): Promise<Earthquake[]>
fetchFeltEarthquakes(): Promise<Earthquake[]>
```

## 10. Status Implementasi

Kontrak ini sudah digunakan untuk membuat tampilan card UI di dashboard:

- `src/types/earthquake.ts` menambahkan model `EarthquakeData` ternormalisasi.
- `src/components/EarthquakeCard.tsx` menampilkan magnitudo, kedalaman, waktu, koordinat, lokasi, potensi, dan lokasi dirasakan.
- `app/index.tsx` memasang card dengan data simulasi berlabel `DATA SIMULASI`.
- `src/components/EarthquakeHistoryCard.tsx` menampilkan lima data historis sebagai timeline statis berlabel `DATA SIMULASI`.
- Kedua card memakai animasi denyut seismik berbasis ikon `Activity`; ikon `Crack` tidak tersedia di `lucide-react-native`.

Dashboard utama tidak mengimpor service API gempa. Implementasi fetch dan normalisasi response BMKG tetap menjadi tahap berikutnya pada:

- `src/services/earthquakeService.ts`
- Tesis TypeScript dan pengujian normalisasi

Tidak ada perubahan endpoint, dependency, atau fitur prediksi gempa.
