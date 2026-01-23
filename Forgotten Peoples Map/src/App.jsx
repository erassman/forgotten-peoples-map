import { useEffect, useMemo, useRef, useState } from "react";
import MenaMap, { addMarkers, flyToItem } from "./components/MenaMap.jsx";
import { clsx } from "clsx";
import people from "./data/peoples.sample.json";

const RISK = ["Severe", "High", "Medium", "Low"];
const TIERS = ["T1", "T2", "T3"];

// Country flag emoji mapping
const countryFlags = {
  'MA': '🇲🇦', 'DZ': '🇩🇿', 'IQ': '🇮🇶', 'SY': '🇸🇾', 'IR': '🇮🇷', 'TR': '🇹🇷',
  'EG': '🇪🇬', 'LB': '🇱🇧', 'IL': '🇮🇱', 'MR': '🇲🇷', 'AF': '🇦🇫', 'PK': '🇵🇰',
  'PS': '🇵🇸', 'JO': '🇯🇴', 'YE': '🇾🇪', 'SD': '🇸🇩', 'LY': '🇱🇾', 'TN': '🇹🇳',
  'AZ': '🇦🇿', 'AM': '🇦🇲', 'ML': '🇲🇱', 'NE': '🇳🇪', 'CY': '🇨🇾'
};

// Risk badge class mapping
const riskBadgeClass = {
  'Severe': 'badge-severe',
  'High': 'badge-high',
  'Medium': 'badge-medium',
  'Low': 'badge-low'
};

export default function App() {
  const mapRef = useRef(null);

  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("");
  const [risk, setRisk] = useState("");
  const [country, setCountry] = useState("");
  const [religion, setReligion] = useState("");
  const [sort, setSort] = useState("Name");

  const [selectedId, setSelectedId] = useState(null);

  const countries = useMemo(
    () => Array.from(new Set(people.map(p => p.country))).sort(),
    []
  );

  const religions = useMemo(
    () => Array.from(new Set(people.map(p => p.religion).filter(Boolean))).sort(),
    []
  );

  const filtered = useMemo(() => {
    let rows = people;

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      rows = rows.filter(r =>
        `${r.name} ${r.country} ${r.religion ?? ""}`.toLowerCase().includes(q)
      );
    }

    if (tier) rows = rows.filter(r => r.tier === tier);
    if (risk) rows = rows.filter(r => r.risk === risk);
    if (country) rows = rows.filter(r => r.country === country);
    if (religion) rows = rows.filter(r => (r.religion ?? "") === religion);

    rows = [...rows].sort((a, b) => {
      if (sort === "Name") return a.name.localeCompare(b.name);
      if (sort === "Risk") return RISK.indexOf(a.risk) - RISK.indexOf(b.risk);
      if (sort === "Tier") return TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier);
      return 0;
    });

    return rows;
  }, [query, tier, risk, country, religion, sort]);

  const selected = useMemo(
    () => people.find(p => p.id === selectedId) ?? null,
    [selectedId]
  );

  useEffect(() => {
    if (!mapRef.current) return;
    addMarkers(mapRef.current, filtered, {
      selectedId,
      onSelect: (id) => setSelectedId(id)
    });
  }, [filtered, selectedId]);

  useEffect(() => {
    if (mapRef.current && selected) flyToItem(mapRef.current, selected);
  }, [selected]);

  const reset = () => {
    setQuery("");
    setTier("");
    setRisk("");
    setCountry("");
    setReligion("");
    setSort("Name");
    setSelectedId(null);
  };

  return (
    <div className="min-h-screen bg-linen flex flex-col">
      {/* Top accent line */}
      <div
        className="h-1.5 w-full shrink-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(199,163,106,.55), rgba(199,163,106,.20), rgba(199,163,106,.55))",
          opacity: 0.25
        }}
      />

      {/* Compact Single-Line Header */}
      <header className="shrink-0 mx-auto w-full max-w-[1400px] px-6 py-3">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          {/* Title - single line */}
          <h1 className="font-serif text-2xl tracking-wide text-ivory whitespace-nowrap">
            ✧ Forgotten Indigenous Peoples <span className="text-muted text-lg italic">of MENA</span>
          </h1>
          
          {/* Inline filters */}
          <div className="flex items-center gap-3 flex-wrap">
            <input
              className="control !w-48 !h-10 text-sm"
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            
            <select className="control !w-28 !h-10 text-sm" value={tier} onChange={(e) => setTier(e.target.value)}>
              <option value="">Tier</option>
              {TIERS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            <select className="control !w-32 !h-10 text-sm" value={risk} onChange={(e) => setRisk(e.target.value)}>
              <option value="">Risk Level</option>
              {RISK.map(r => <option key={r} value={r}>{r}</option>)}
            </select>

            <select className="control !w-36 !h-10 text-sm" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">Country</option>
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select className="control !w-40 !h-10 text-sm" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="Name">Sort: Name</option>
              <option value="Risk">Sort: Risk</option>
              <option value="Tier">Sort: Tier</option>
            </select>

            <button
              className="h-10 rounded-xl border border-[rgba(199,163,106,0.35)] bg-[rgba(18,10,7,0.35)] px-4 text-sm text-muted hover:text-ivory"
              onClick={reset}
            >
              Reset
            </button>
            
            <span className="text-sm text-muted">
              <span className="text-ivory">{filtered.length}</span>/{people.length}
            </span>
          </div>
        </div>
      </header>

      <div className="hr-brass mx-6" />

      {/* Main Content - fills available space */}
      <main className="flex-1 mx-auto w-full max-w-[1400px] px-6 py-4 min-h-0">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 h-full">
          {/* Map Section */}
          <section className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-[rgba(199,163,106,0.25)] bg-[rgba(35,20,15,0.25)] shadow-soft h-full min-h-[500px]">
              <MenaMap mapRef={mapRef} />

              {/* Selected item popup - NO legend overlay here */}
              {selected && (
                <div className="absolute left-4 bottom-4 w-[380px] rounded-2xl border border-[rgba(199,163,106,0.30)] bg-[rgba(18,10,7,0.85)] p-5 shadow-soft backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <span className="country-flag">{countryFlags[selected.countryCode] || '🌍'}</span>
                    <div className="flex-1">
                      <div className="text-xl font-serif text-ivory">{selected.name}</div>
                      <div className="mt-1 text-base text-muted">{selected.country}</div>
                    </div>
                    <button
                      onClick={() => setSelectedId(null)}
                      className="text-muted hover:text-ivory text-xl leading-none"
                    >
                      ×
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className={clsx("badge", riskBadgeClass[selected.risk])}>{selected.risk}</span>
                    <span className="badge">{selected.tier}</span>
                    {selected.religion && <span className="badge">{selected.religion}</span>}
                    {selected.population && <span className="badge">Pop: {selected.population}</span>}
                  </div>
                  <div className="mt-4 text-sm text-muted">
                    <a className="hover:text-ivory" href={selected.url ?? "#"}>View full profile →</a>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Results Sidebar */}
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[rgba(199,163,106,0.25)] bg-[rgba(35,20,15,0.35)] shadow-soft h-full flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 shrink-0">
                <div className="font-serif text-xl text-ivory">Results</div>
                <div className="text-base text-muted">{filtered.length}</div>
              </div>
              <div className="hr-brass" />
              <div className="flex-1 overflow-auto">
                {filtered.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedId(r.id)}
                    className={clsx(
                      "w-full text-left px-5 py-4 border-b border-[rgba(199,163,106,0.12)] hover:bg-[rgba(18,10,7,0.25)] transition-colors",
                      selectedId === r.id && "bg-[rgba(18,10,7,0.35)]"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      {/* Country flag */}
                      <span className="country-flag shrink-0">
                        {countryFlags[r.countryCode] || '🌍'}
                      </span>
                      
                      {/* Name and details */}
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-serif text-lg text-ivory">{r.name}</div>
                        <div className="mt-1 text-sm text-muted">
                          {r.country}{r.religion ? ` • ${r.religion}` : ""}
                        </div>
                      </div>
                      
                      {/* Risk and Tier badges */}
                      <div className="flex shrink-0 items-center gap-2">
                        <span className={clsx("badge text-xs", riskBadgeClass[r.risk])}>{r.risk}</span>
                        <span className="badge text-xs">{r.tier}</span>
                      </div>
                    </div>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <div className="px-5 py-8 text-base text-muted">No matches found.</div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Permanent Key Footer */}
      <footer className="shrink-0 border-t border-[rgba(199,163,106,0.25)] bg-[rgba(18,10,7,0.6)]">
        <div className="mx-auto max-w-[1400px] px-6 py-5">
          <h2 className="font-serif text-lg text-brass mb-4">Key</h2>
          
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            {/* Risk Levels */}
            <div>
              <div className="text-sm text-muted mb-2 uppercase tracking-wider">Risk Levels</div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full" style={{ background: 'var(--risk-severe)' }} />
                  <span className="text-sm text-ivory">Severe</span>
                  <span className="text-xs text-muted">– Facing genocide/extinction</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full" style={{ background: 'var(--risk-high)' }} />
                  <span className="text-sm text-ivory">High</span>
                  <span className="text-xs text-muted">– Active persecution</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full" style={{ background: 'var(--risk-medium)' }} />
                  <span className="text-sm text-ivory">Medium</span>
                  <span className="text-xs text-muted">– Significant discrimination</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full" style={{ background: 'var(--risk-low)' }} />
                  <span className="text-sm text-ivory">Low</span>
                  <span className="text-xs text-muted">– Marginalized but stable</span>
                </div>
              </div>
            </div>
            
            {/* Tier Definitions */}
            <div>
              <div className="text-sm text-muted mb-2 uppercase tracking-wider">Priority Tiers</div>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="badge text-xs">T1</span>
                  <span className="text-xs text-muted">Critically endangered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge text-xs">T2</span>
                  <span className="text-xs text-muted">Significant challenges</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge text-xs">T3</span>
                  <span className="text-xs text-muted">Relatively stable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom accent line */}
      <div
        className="h-1.5 w-full shrink-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(199,163,106,.55), rgba(199,163,106,.20), rgba(199,163,106,.55))",
          opacity: 0.25
        }}
      />
    </div>
  );
}
