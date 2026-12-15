import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getDayPeriod,
  getWeatherIndicators,
  isCloudyWeather,
  isHotTemperature,
  isRainingWeather,
} from '../src/utils/weatherUtils.ts';

test('mendeteksi kondisi hujan dari deskripsi dan presipitasi BMKG', () => {
  assert.equal(isRainingWeather('Hujan Ringan', 0), true);
  assert.equal(isRainingWeather('Cerah', 0), false);
  assert.equal(isRainingWeather('Cerah', 0.2), true);
});

test('mendeteksi suhu panas pada 30°C atau lebih', () => {
  assert.equal(isHotTemperature(30), true);
  assert.equal(isHotTemperature(29.9), false);
});

test('mendeteksi kondisi berawan dari deskripsi Indonesia dan Inggris', () => {
  assert.equal(isCloudyWeather('Berawan', 'Mostly Cloudy'), true);
  assert.equal(isCloudyWeather('Cerah', 'Clear'), false);
});

test('membagi waktu lokal menjadi pagi, siang, sore, dan malam', () => {
  assert.equal(getDayPeriod('2026-12-15T07:00:00+07:00'), 'morning');
  assert.equal(getDayPeriod('2026-12-15T13:00:00+07:00'), 'noon');
  assert.equal(getDayPeriod('2026-12-15T16:00:00+07:00'), 'afternoon');
  assert.equal(getDayPeriod('2026-12-15T20:00:00+07:00'), 'night');
});

test('menyusun label dashboard dari data cuaca', () => {
  assert.deepEqual(
    getWeatherIndicators({
      temperature: 31,
      precipitation: 0.4,
      description: 'Hujan Ringan',
      descriptionEn: 'Light Rain',
      localDatetime: '2026-12-15T07:00:00+07:00',
    }),
    {
      isRaining: true,
      isCloudy: false,
      isHot: true,
      period: 'morning',
      rainLabel: 'Hujan',
      heatLabel: 'Panas',
      periodLabel: 'Pagi',
    },
  );
});
