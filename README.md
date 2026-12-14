# Cuaca Kampus

Aplikasi mobile untuk informasi cuaca dan gempa bumi berbasis BMKG.

## Fitur

- **Cuaca**: Menampilkan prakiraan cuaca berdasarkan lokasi GPS pengguna
- **Gempa Bumi**: Menampilkan informasi gempa bumi terkini dari BMKG

## Teknologi

- Expo SDK ~58
- React Native
- TypeScript
- Expo Router
- Expo Location
- Lucide Icons

## Penggunaan

```bash
npm install
npx expo start
```

Atau scan QR code dengan aplikasi Expo Go di perangkat Anda.

## API Reference

- Weather: https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4={ADM4_CODE}
- Earthquake: https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json

## Lisensi

Data sumber: BMKG - Badan Meteorologi, Klimatologi, dan Geofisika
