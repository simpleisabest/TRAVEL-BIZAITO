"use client";

import { useMemo, useState } from "react";

/* Calculateur de budget voyage — édition française de BIZAITO Trip.
   Les montants proposés sont des ordres de grandeur pour un voyageur qui part
   de France, modifiables un par un : rien n’est envoyé à un serveur. */

const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const eur2 = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });

type Preset = {
  id: string;
  label: string;
  flight: number;
  room: number;
  food: number;
  transport: number;
  activity: number;
};

const PRESETS: Preset[] = [
  { id: "france", label: "France (hors Paris)", flight: 90, room: 75, food: 35, transport: 8, activity: 15 },
  { id: "espagne", label: "Espagne", flight: 120, room: 70, food: 30, transport: 7, activity: 13 },
  { id: "italie", label: "Italie", flight: 140, room: 80, food: 35, transport: 8, activity: 16 },
  { id: "portugal", label: "Portugal", flight: 130, room: 65, food: 28, transport: 6, activity: 12 },
  { id: "grece", label: "Grèce", flight: 190, room: 75, food: 32, transport: 8, activity: 15 },
  { id: "maroc", label: "Maroc", flight: 210, room: 50, food: 22, transport: 5, activity: 10 },
  { id: "japon", label: "Japon", flight: 900, room: 90, food: 40, transport: 12, activity: 18 },
  { id: "thailande", label: "Thaïlande", flight: 800, room: 45, food: 20, transport: 6, activity: 12 },
  { id: "bali", label: "Indonésie (Bali)", flight: 950, room: 50, food: 22, transport: 6, activity: 12 },
  { id: "etatsunis", label: "États-Unis", flight: 750, room: 140, food: 55, transport: 15, activity: 25 },
  { id: "canada", label: "Canada", flight: 780, room: 120, food: 50, transport: 12, activity: 20 },
];

const STYLES = [
  { id: "eco", label: "Économique", factor: 0.75 },
  { id: "moyen", label: "Équilibré", factor: 1 },
  { id: "confort", label: "Confort", factor: 1.45 },
] as const;

type StyleId = (typeof STYLES)[number]["id"];

function toNumber(value: string): number {
  return Number(String(value).replace(/\s/g, "").replace(",", "."));
}

/** Saisie numérique avec séparateur décimal français accepté. */
function Field({ id, label, value, onChange, suffix }: { id: string; label: string; value: string; onChange: (v: string) => void; suffix: string }) {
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

export function FrBudget() {
  const [dest, setDest] = useState("italie");
  const preset = PRESETS.find((item) => item.id === dest) ?? PRESETS[0];
  const [flight, setFlight] = useState(String(PRESETS[2].flight));
  const [room, setRoom] = useState(String(PRESETS[2].room));
  const [food, setFood] = useState(String(PRESETS[2].food));
  const [transport, setTransport] = useState(String(PRESETS[2].transport));
  const [activity, setActivity] = useState(String(PRESETS[2].activity));
  const [nights, setNights] = useState("7");
  const [people, setPeople] = useState("2");
  const [style, setStyle] = useState<StyleId>("moyen");

  function chooseDest(id: string) {
    const next = PRESETS.find((item) => item.id === id) ?? PRESETS[0];
    setDest(id);
    setFlight(String(next.flight));
    setRoom(String(next.room));
    setFood(String(next.food));
    setTransport(String(next.transport));
    setActivity(String(next.activity));
  }

  const budget = useMemo(() => {
    const factor = STYLES.find((item) => item.id === style)!.factor;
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
    return {
      nights: n,
      people: p,
      rooms,
      lines: [
        { key: "Transport aller-retour", amount: flightCost },
        { key: `Hébergement (${rooms} chambre${rooms > 1 ? "s" : ""} × ${n} nuit${n > 1 ? "s" : ""})`, amount: lodging },
        { key: "Repas", amount: meals },
        { key: "Transports sur place", amount: local },
        { key: "Visites et activités", amount: activities },
        { key: "Divers et imprévus (8 %)", amount: misc },
      ],
      total,
      perPerson: total / p,
      perDay: total / n,
    };
  }, [nights, people, style, flight, room, food, transport, activity]);

  return (
    <div className="frb">
      <div className="frb-row">
        <div className="frb-field">
          <label htmlFor="frb-dest">Destination</label>
          <select id="frb-dest" value={dest} onChange={(event) => chooseDest(event.target.value)}>
            {PRESETS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
        <Field id="frb-nights" label="Nuits" value={nights} onChange={setNights} suffix="nuit(s)" />
        <Field id="frb-people" label="Voyageurs" value={people} onChange={setPeople} suffix="pers." />
      </div>

      <div className="frb-styles" role="group" aria-label="Niveau de confort">
        {STYLES.map((item) => (
          <button key={item.id} type="button" aria-pressed={style === item.id} onClick={() => setStyle(item.id)}>{item.label}</button>
        ))}
      </div>

      <details className="frb-details">
        <summary>Modifier les montants proposés</summary>
        <p className="frb-hint">Les valeurs ci-dessous sont des ordres de grandeur pour un voyageur partant de France. Remplacez-les par vos propres prix : c&apos;est ce qui rend l&apos;estimation utile.</p>
        <div className="frb-grid">
          <Field id="frb-flight" label="Vol aller-retour / personne" value={flight} onChange={setFlight} suffix="€" />
          <Field id="frb-room" label="Chambre / nuit (2 pers.)" value={room} onChange={setRoom} suffix="€" />
          <Field id="frb-food" label="Repas / personne / jour" value={food} onChange={setFood} suffix="€" />
          <Field id="frb-transport" label="Transports sur place / pers. / jour" value={transport} onChange={setTransport} suffix="€" />
          <Field id="frb-activity" label="Visites / pers. / jour" value={activity} onChange={setActivity} suffix="€" />
        </div>
      </details>

      <div className="frb-result" aria-live="polite">
        <div>
          <p className="frb-result-label">Budget total estimé</p>
          <p className="frb-result-value">{eur.format(budget.total)}</p>
          <p className="frb-result-sub">
            {eur.format(budget.perPerson)} par personne · {eur2.format(budget.perDay)} par nuit sur place
          </p>
        </div>
        <dl>
          {budget.lines.map((line) => (
            <div key={line.key}>
              <dt>{line.key}</dt>
              <dd>{eur.format(line.amount)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="frb-note">
        Estimation indicative : elle n&apos;inclut ni l&apos;assurance voyage, ni les frais de carte bancaire, ni les achats personnels. Les prix réels dépendent de la
        saison et de la date de réservation.
      </p>
    </div>
  );
}
