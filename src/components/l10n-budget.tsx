"use client";

import { useMemo, useState } from "react";

/**
 * 예산 계산기 — 독일어·스페인어·일본어판 공통 컴포넌트.
 * 통화·출발지·목적지 기본값만 언어별 팩으로 바꾸고 계산 로직은 하나로 쓴다.
 * 모든 계산은 브라우저에서 끝나고 어떤 값도 서버로 보내지 않는다.
 */

export type BudgetPreset = {
  id: string;
  label: string;
  flight: number;
  room: number;
  food: number;
  transport: number;
  activity: number;
};

export type BudgetPack = {
  locale: string;
  currency: string;
  unit: string;
  presets: BudgetPreset[];
  labels: {
    destination: string;
    nights: string;
    nightsUnit: string;
    travellers: string;
    travellersUnit: string;
    comfort: string;
    levels: { id: string; label: string; factor: number }[];
    edit: string;
    hint: string;
    flight: string;
    room: string;
    food: string;
    transport: string;
    activity: string;
    resultLabel: string;
    perPerson: string;
    perNight: string;
    note: string;
    lines: {
      transport: string;
      lodging: string;
      room: string;
      rooms: string;
      night: string;
      nights: string;
      meals: string;
      local: string;
      activities: string;
      misc: string;
    };
  };
};

function toNumber(value: string): number {
  return Number(String(value).replace(/\s/g, "").replace(",", "."));
}

export function L10nBudget({ pack }: { pack: BudgetPack }) {
  const money = useMemo(
    () => new Intl.NumberFormat(pack.locale, { style: "currency", currency: pack.currency, maximumFractionDigits: 0 }),
    [pack.locale, pack.currency],
  );
  const money2 = useMemo(
    () => new Intl.NumberFormat(pack.locale, { style: "currency", currency: pack.currency, maximumFractionDigits: 2 }),
    [pack.locale, pack.currency],
  );

  const first = pack.presets[0];
  const [dest, setDest] = useState(first.id);
  const [flight, setFlight] = useState(String(first.flight));
  const [room, setRoom] = useState(String(first.room));
  const [food, setFood] = useState(String(first.food));
  const [transport, setTransport] = useState(String(first.transport));
  const [activity, setActivity] = useState(String(first.activity));
  const [nights, setNights] = useState("7");
  const [people, setPeople] = useState("2");
  const [style, setStyle] = useState(pack.labels.levels[1]?.id ?? pack.labels.levels[0].id);

  function chooseDest(id: string) {
    const next = pack.presets.find((item) => item.id === id) ?? first;
    setDest(id);
    setFlight(String(next.flight));
    setRoom(String(next.room));
    setFood(String(next.food));
    setTransport(String(next.transport));
    setActivity(String(next.activity));
  }

  function Field({
    id,
    label,
    value,
    onChange,
    suffix,
  }: {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    suffix: string;
  }) {
    return (
      <div className="frb-field">
        <label htmlFor={id}>{label}</label>
        <div className="frb-inline">
          <input id={id} inputMode="decimal" value={value} onChange={(event) => onChange(event.target.value)} />
          <span className="frb-unit">{suffix}</span>
        </div>
      </div>
    );
  }

  const budget = useMemo(() => {
    const factor = pack.labels.levels.find((item) => item.id === style)?.factor ?? 1;
    const n = Math.max(1, Math.min(60, Math.round(toNumber(nights) || 1)));
    const p = Math.max(1, Math.min(12, Math.round(toNumber(people) || 1)));
    const rooms = Math.ceil(p / 2);
    const flightCost = Math.max(0, toNumber(flight) || 0) * p;
    const lodging = Math.max(0, toNumber(room) || 0) * rooms * n * factor;
    const meals = Math.max(0, toNumber(food) || 0) * p * n * factor;
    const local = Math.max(0, toNumber(transport) || 0) * p * n;
    const activities = Math.max(0, toNumber(activity) || 0) * p * n * factor;
    const subtotal = flightCost + lodging + meals + local + activities;
    const misc = subtotal * 0.08;
    const total = subtotal + misc;
    const L = pack.labels.lines;
    return {
      rooms,
      nights: n,
      people: p,
      total,
      perPerson: total / p,
      perDay: total / n,
      lines: [
        { key: L.transport, amount: flightCost },
        { key: `${L.lodging} (${rooms} ${rooms > 1 ? L.rooms : L.room} × ${n} ${n > 1 ? L.nights : L.night})`, amount: lodging },
        { key: L.meals, amount: meals },
        { key: L.local, amount: local },
        { key: L.activities, amount: activities },
        { key: L.misc, amount: misc },
      ],
    };
  }, [pack.labels, style, nights, people, flight, room, food, transport, activity]);

  const L = pack.labels;

  return (
    <div className="frb">
      <div className="frb-row">
        <div className="frb-field">
          <label htmlFor="l10n-dest">{L.destination}</label>
          <select id="l10n-dest" value={dest} onChange={(event) => chooseDest(event.target.value)}>
            {pack.presets.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <Field id="l10n-nights" label={L.nights} value={nights} onChange={setNights} suffix={L.nightsUnit} />
        <Field id="l10n-people" label={L.travellers} value={people} onChange={setPeople} suffix={L.travellersUnit} />
      </div>

      <div className="frb-styles" role="group" aria-label={L.comfort}>
        {L.levels.map((item) => (
          <button key={item.id} type="button" aria-pressed={style === item.id} onClick={() => setStyle(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <details className="frb-details">
        <summary>{L.edit}</summary>
        <p className="frb-hint">{L.hint}</p>
        <div className="frb-grid">
          <Field id="l10n-flight" label={L.flight} value={flight} onChange={setFlight} suffix={pack.unit} />
          <Field id="l10n-room" label={L.room} value={room} onChange={setRoom} suffix={pack.unit} />
          <Field id="l10n-food" label={L.food} value={food} onChange={setFood} suffix={pack.unit} />
          <Field id="l10n-transport" label={L.transport} value={transport} onChange={setTransport} suffix={pack.unit} />
          <Field id="l10n-activity" label={L.activity} value={activity} onChange={setActivity} suffix={pack.unit} />
        </div>
      </details>

      <div className="frb-result" aria-live="polite">
        <div>
          <p className="frb-result-label">{L.resultLabel}</p>
          <p className="frb-result-value">{money.format(budget.total)}</p>
          <p className="frb-result-sub">
            {money.format(budget.perPerson)} {L.perPerson} · {money2.format(budget.perDay)} {L.perNight}
          </p>
        </div>
        <dl>
          {budget.lines.map((line) => (
            <div key={line.key}>
              <dt>{line.key}</dt>
              <dd>{money.format(line.amount)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="frb-note">{L.note}</p>
    </div>
  );
}
