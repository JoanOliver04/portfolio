"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const FILL_LITRES = 40;
const TRAVEL_CENTS_PER_KM = 25;

function estimate(priceCents: number, oneWayKm: number) {
  const fuel = FILL_LITRES * priceCents;
  const travel = Math.round(2 * oneWayKm * TRAVEL_CENTS_PER_KM);
  return { priceCents, oneWayKm, fuel, travel, total: fuel + travel };
}

export function FuelComparison() {
  const { locale, ready, t } = useI18n();
  const v = t.projects.costViz;
  const [distance, setDistance] = useState(12);
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  const money = (cents: number) => currency.format(cents / 100);
  const km = (value: number) => `${value.toLocaleString(locale)} km`;
  const stations = [
    { name: v.stationA, ...estimate(145, distance) },
    { name: v.stationB, ...estimate(149, 3) },
  ];
  const [a, b] = stations;
  const difference = a.total - b.total;
  const winner = difference < 0 ? a : difference > 0 ? b : undefined;
  const result = winner
    ? v.savings.replace("{station}", winner.name).replace("{amount}", money(Math.abs(difference)))
    : v.tie;

  return (
    <div className="calculator">
      <label htmlFor="distance">{v.distance}<strong>{km(distance)}</strong></label>
      <input id="distance" type="range" min="1" max="15" step="0.2" value={distance}
        aria-valuetext={km(distance)} disabled={!ready} onChange={event => setDistance(Number(event.target.value))} />
      <p>{v.context}</p>
      {stations.map(station => (
        <div className="price" key={station.name}>
          <strong><span className="sr-only">{station.name}</span><span aria-hidden="true">{station.name.slice(-1)}</span></strong>
          <span>{money(station.priceCents)}/l</span>
          <span>{km(station.oneWayKm)}</span>
          <strong>{money(station.total)}</strong>
        </div>
      ))}
      <output htmlFor="distance">{result}</output>
    </div>
  );
}
