import React, { useState, useMemo, useRef, useEffect } from 'react';

// Complete dataset of indigenous peoples
const indigenousPeoples = [
  {
    id: 1, name: "Amazigh (Berber)", tier: "Tier 2", region: "North Africa",
    countries: ["Morocco"], population: "25,000,000–30,000,000", populationNum: 27500000,
    languages: "Tamazight dialects, Arabic, French", religion: "Islam (Sunni)",
    riskLevel: "LOW", briefHistory: "Indigenous North African people with ancient roots predating Arab conquest. Experienced cultural suppression but have seen revival movements.",
    coordinates: { lat: 31.5, lng: -7.0 }
  },
  {
    id: 2, name: "Amazigh (Berber)", tier: "Tier 3", region: "North Africa",
    countries: ["Algeria"], population: "9,000,000–13,000,000", populationNum: 11000000,
    languages: "Tamazight dialects, Arabic, French", religion: "Islam (Sunni)",
    riskLevel: "LOW", briefHistory: "Kabyle and other Amazigh groups in Algeria. Strong identity preservation despite Arabization policies.",
    coordinates: { lat: 36.5, lng: 3.0 }
  },
  {
    id: 3, name: "Assyrians", tier: "Tier 1", region: "Northern Mesopotamia",
    countries: ["Iraq", "Syria", "Iran", "Turkey"], population: "3,000,000–4,000,000 globally",
    populationNum: 3500000, languages: "Neo-Aramaic, Arabic, Kurdish",
    religion: "Christianity (Syriac)", riskLevel: "HIGH",
    briefHistory: "Indigenous Mesopotamian people. Survived multiple genocides including Seyfo (1914-1920) and ISIS attacks. Continued displacement threatens community survival.",
    coordinates: { lat: 37.0, lng: 43.0 }
  },
  {
    id: 4, name: "Baha'is", tier: "Tier 2", region: "Iran/Global",
    countries: ["Iran", "Israel"], population: "300,000–350,000 in Iran",
    populationNum: 325000, languages: "Persian, Arabic, Hebrew",
    religion: "Baha'i Faith", riskLevel: "HIGH",
    briefHistory: "Religious minority originating in 19th century Persia. Face systematic persecution in Iran. World headquarters in Haifa, Israel.",
    coordinates: { lat: 32.8, lng: 35.0 }
  },
  {
    id: 5, name: "Baloch", tier: "Tier 2", region: "Balochistan",
    countries: ["Iran", "Pakistan", "Afghanistan"], population: "10,000,000–15,000,000",
    populationNum: 12500000, languages: "Balochi, Brahui",
    religion: "Islam (Sunni)", riskLevel: "MEDIUM",
    briefHistory: "Indo-Iranian ethnic group spread across three countries. Face marginalization and human rights issues. Separatist movements exist.",
    coordinates: { lat: 28.0, lng: 62.0 }
  },
  {
    id: 6, name: "Chaldeans", tier: "Tier 1", region: "Northern Mesopotamia",
    countries: ["Iraq"], population: "500,000–800,000 globally",
    populationNum: 650000, languages: "Neo-Aramaic, Arabic",
    religion: "Christianity (Chaldean Catholic)", riskLevel: "SEVERE",
    briefHistory: "Aramaic-speaking Christians from northern Iraq. Massive displacement since 2003. Pre-war population of 1.5 million now under 200,000 in Iraq.",
    coordinates: { lat: 36.8, lng: 43.2 }
  },
  {
    id: 7, name: "Circassians", tier: "Tier 3", region: "Diaspora",
    countries: ["Turkey", "Jordan", "Syria", "Israel"], population: "3,000,000–4,000,000 globally",
    populationNum: 3500000, languages: "Circassian (Adyghe/Kabardian), Arabic, Turkish, Hebrew",
    religion: "Islam (Sunni)", riskLevel: "MEDIUM",
    briefHistory: "Survivors of 19th century Russian genocide. Diaspora communities maintain cultural identity. Small communities in Israel serve in IDF.",
    coordinates: { lat: 32.0, lng: 35.8 }
  },
  {
    id: 8, name: "Copts", tier: "Tier 2", region: "Egypt",
    countries: ["Egypt"], population: "10,000,000–15,000,000",
    populationNum: 12500000, languages: "Arabic, Coptic (liturgical)",
    religion: "Christianity (Coptic Orthodox)", riskLevel: "MEDIUM",
    briefHistory: "Indigenous Egyptian Christians descended from ancient Egyptians. Face periodic violence and discrimination. Largest Christian community in Middle East.",
    coordinates: { lat: 27.0, lng: 31.0 }
  },
  {
    id: 9, name: "Druze", tier: "Tier 2", region: "Levant",
    countries: ["Lebanon", "Syria", "Israel", "Jordan"], population: "1,000,000–2,000,000",
    populationNum: 1500000, languages: "Arabic",
    religion: "Druze (esoteric)", riskLevel: "MEDIUM",
    briefHistory: "Esoteric religious community from 11th century. Maintain distinct identity. Israeli Druze serve in military; Syrian Druze face conflict pressures.",
    coordinates: { lat: 33.4, lng: 35.7 }
  },
  {
    id: 10, name: "Gilakis", tier: "Tier 3", region: "Caspian",
    countries: ["Iran"], population: "3,000,000–4,000,000",
    populationNum: 3500000, languages: "Gilaki, Persian",
    religion: "Islam (Shia)", riskLevel: "LOW",
    briefHistory: "Iranian ethnic group on Caspian coast. Distinct language and culture. Generally integrated but maintain regional identity.",
    coordinates: { lat: 37.3, lng: 49.5 }
  },
  {
    id: 11, name: "Jews (Mizrahi)", tier: "Tier 2", region: "MENA Diaspora/Israel",
    countries: ["Israel", "Iran", "Morocco", "Tunisia"], population: "4,500,000–5,000,000",
    populationNum: 4750000, languages: "Hebrew, Arabic, Persian, Judeo-Arabic dialects",
    religion: "Judaism", riskLevel: "LOW",
    briefHistory: "Indigenous Jewish communities from Middle East and North Africa. Most expelled/emigrated to Israel mid-20th century. Small communities remain in Morocco, Tunisia, Iran.",
    coordinates: { lat: 32.0, lng: 34.8 }
  },
  {
    id: 12, name: "Kawliya (Dom)", tier: "Tier 2", region: "Iraq/Levant",
    countries: ["Iraq", "Syria", "Jordan"], population: "50,000–200,000",
    populationNum: 125000, languages: "Domari, Arabic",
    religion: "Islam", riskLevel: "HIGH",
    briefHistory: "Romani-related itinerant people. Face severe discrimination and marginalization. Often excluded from official recognition.",
    coordinates: { lat: 33.3, lng: 44.4 }
  },
  {
    id: 13, name: "Kurds", tier: "Tier 1", region: "Kurdistan",
    countries: ["Turkey", "Iraq", "Iran", "Syria"], population: "30,000,000–40,000,000",
    populationNum: 35000000, languages: "Kurdish (Kurmanji, Sorani, Pehlewani)",
    religion: "Islam (Sunni majority)", riskLevel: "MEDIUM",
    briefHistory: "Largest stateless nation. Iraqi Kurdistan has autonomy; Turkish and Iranian Kurds face restrictions; Syrian Kurds gained autonomy during civil war.",
    coordinates: { lat: 36.5, lng: 44.0 }
  },
  {
    id: 14, name: "Lurs", tier: "Tier 3", region: "Zagros Mountains",
    countries: ["Iran"], population: "5,000,000–6,000,000",
    populationNum: 5500000, languages: "Luri, Persian",
    religion: "Islam (Shia)", riskLevel: "LOW",
    briefHistory: "Iranian ethnic group in Zagros Mountains. Related to Kurds and Persians. Maintain distinct language and semi-nomadic traditions.",
    coordinates: { lat: 33.5, lng: 48.3 }
  },
  {
    id: 15, name: "Mandaeans (Sabians)", tier: "Tier 1", region: "Southern Mesopotamia",
    countries: ["Iraq", "Iran"], population: "50,000–70,000 globally",
    populationNum: 60000, languages: "Mandaic (Eastern Aramaic), Arabic, Persian",
    religion: "Mandaeism (Gnostic)", riskLevel: "HIGH",
    briefHistory: "Ancient Gnostic baptismal community now at risk of extinction. Largely unarmed pacifist group with no protection mechanisms.",
    coordinates: { lat: 31.0, lng: 47.0 }
  },
  {
    id: 16, name: "Maronites", tier: "Tier 2", region: "Levant",
    countries: ["Lebanon", "Israel"], population: "3,000,000+ globally",
    populationNum: 3000000, languages: "Arabic, Hebrew (in Israel)",
    religion: "Christianity (Maronite)", riskLevel: "MEDIUM",
    briefHistory: "Indigenous Levantine Christian community from Mount Lebanon. Self-identify as Phoenician-Christian rather than Arab.",
    coordinates: { lat: 34.0, lng: 35.8 }
  },
  {
    id: 17, name: "Nubians", tier: "Tier 2", region: "Nile Valley",
    countries: ["Egypt", "Sudan"], population: "3,000,000–5,000,000",
    populationNum: 4000000, languages: "Nobiin, Kenzi",
    religion: "Islam", riskLevel: "MEDIUM",
    briefHistory: "Ancient Nile civilization displaced by the Aswan Dam. Face cultural continuity loss and land rights issues.",
    coordinates: { lat: 22.5, lng: 31.5 }
  },
  {
    id: 18, name: "Samaritans", tier: "Tier 1", region: "Levant",
    countries: ["Israel", "Palestine"], population: "800–850",
    populationNum: 825, languages: "Samaritan Hebrew, Samaritan Aramaic, Arabic",
    religion: "Samaritanism", riskLevel: "SEVERE",
    briefHistory: "Ancient Israelite community. One of smallest and oldest ethnic groups. Split between Mount Gerizim and Holon. Face genetic bottleneck concerns.",
    coordinates: { lat: 32.2, lng: 35.3 }
  },
  {
    id: 19, name: "Shabaks", tier: "Tier 2", region: "Northern Mesopotamia",
    countries: ["Iraq"], population: "250,000–300,000",
    populationNum: 275000, languages: "Shabaki (Northwestern Iranian), Arabic, Kurdish",
    religion: "Shia Islam (syncretic)", riskLevel: "MEDIUM",
    briefHistory: "Indigenous to Nineveh Plains. Caught between Kurdish, Arab, and other regional powers. Displaced during ISIS assault.",
    coordinates: { lat: 36.4, lng: 43.3 }
  },
  {
    id: 20, name: "Turkmens", tier: "Tier 2", region: "Northern Iraq/Syria",
    countries: ["Iraq", "Syria"], population: "2,000,000–3,000,000",
    populationNum: 2500000, languages: "Turkmen, Arabic",
    religion: "Islam (Sunni/Shia)", riskLevel: "MEDIUM",
    briefHistory: "Turkic people in northern Iraq and Syria. Kirkuk is contested city. Face pressures from Kurdish expansion and Arab nationalism.",
    coordinates: { lat: 35.5, lng: 44.4 }
  },
  {
    id: 21, name: "Yazidis", tier: "Tier 1", region: "Northern Mesopotamia",
    countries: ["Iraq", "Syria", "Turkey"], population: "500,000–700,000",
    populationNum: 600000, languages: "Kurmanji Kurdish",
    religion: "Yazidism (syncretic)", riskLevel: "SEVERE",
    briefHistory: "Ancient syncretic religion. Survived 74 genocides historically. 2014 ISIS genocide killed thousands, enslaved women. UN recognized genocide.",
    coordinates: { lat: 36.8, lng: 42.5 }
  },
  {
    id: 22, name: "Zaza", tier: "Tier 2", region: "Eastern Anatolia",
    countries: ["Turkey"], population: "2,000,000–4,000,000",
    populationNum: 3000000, languages: "Zazaki, Turkish, Kurdish",
    religion: "Islam (Alevi/Sunni)", riskLevel: "MEDIUM",
    briefHistory: "Distinct Iranian ethnic group often conflated with Kurds. Zazaki language endangered. Many are Alevis facing religious discrimination.",
    coordinates: { lat: 39.0, lng: 39.5 }
  },
  {
    id: 23, name: "Socotri", tier: "Tier 3", region: "Arabian Sea",
    countries: ["Yemen"], population: "60,000–100,000",
    populationNum: 80000, languages: "Socotri (Modern South Arabian), Arabic",
    religion: "Sunni Islam", riskLevel: "MEDIUM",
    briefHistory: "Indigenous island people with a distinct language older than Arabic. Geographic isolation provides some protection.",
    coordinates: { lat: 12.5, lng: 54.0 }
  },
  {
    id: 24, name: "Armenians", tier: "Tier 2", region: "Diaspora",
    countries: ["Lebanon", "Syria", "Iran", "Israel"], population: "500,000–700,000 in MENA",
    populationNum: 600000, languages: "Armenian, Arabic",
    religion: "Christianity (Armenian Apostolic)", riskLevel: "HIGH",
    briefHistory: "Survivors of 1915 genocide. Historic diaspora communities across MENA. Syrian civil war displaced many Armenian-Syrians.",
    coordinates: { lat: 33.9, lng: 35.5 }
  },
  {
    id: 25, name: "Afro-Arabs", tier: "Tier 3", region: "Gulf/Iraq",
    countries: ["Iraq", "Kuwait", "Saudi Arabia", "UAE"], population: "1,000,000–2,000,000",
    populationNum: 1500000, languages: "Arabic",
    religion: "Islam", riskLevel: "MEDIUM",
    briefHistory: "Descendants of East African slaves and migrants. Face ongoing discrimination. Maintain distinct cultural practices in some areas.",
    coordinates: { lat: 29.5, lng: 47.8 }
  },
  {
    id: 26, name: "Claudeo", tier: "Tier 3", region: "Levant",
    countries: ["Syria"], population: "Unknown",
    populationNum: 0, languages: "Arabic",
    religion: "Muslim", riskLevel: "LOW",
    briefHistory: "A small community in Syria with limited documentation.",
    coordinates: { lat: 35.0, lng: 38.0 }
  },
  {
    id: 27, name: "Nawat", tier: "Tier 1", region: "Southern Mesopotamia",
    countries: ["Iraq"], population: "10,000–20,000",
    populationNum: 15000, languages: "Arabic",
    religion: "Various", riskLevel: "SEVERE",
    briefHistory: "Severely endangered community facing critical threats to survival.",
    coordinates: { lat: 30.5, lng: 47.5 }
  },
  {
    id: 28, name: "Midians", tier: "Tier 3", region: "Zagros Mountains",
    countries: ["Iraq", "Iran"], population: "No distinct census category",
    populationNum: 0, languages: "Median (extinct); Kurdish, Luri, Persian",
    religion: "Islam (historically Zoroastrian)", riskLevel: "LOW",
    briefHistory: "Ancient Iranian people whose distinct identity largely absorbed into Kurdish and Luri groups.",
    coordinates: { lat: 35.5, lng: 46.0 }
  },
  {
    id: 29, name: "Tuareg", tier: "Tier 2", region: "Sahara",
    countries: ["Libya", "Algeria"], population: "2,000,000–3,000,000",
    populationNum: 2500000, languages: "Tamahaq, Arabic",
    religion: "Islam (Sunni)", riskLevel: "MEDIUM",
    briefHistory: "Nomadic Amazigh people of the Sahara. Known as 'Blue People' for indigo-dyed clothing. Face pressures from nation-state borders.",
    coordinates: { lat: 25.0, lng: 10.0 }
  },
  {
    id: 30, name: "Marsh Arabs (Ma'dan)", tier: "Tier 2", region: "Southern Iraq",
    countries: ["Iraq"], population: "100,000–500,000",
    populationNum: 300000, languages: "Arabic (Iraqi dialect)",
    religion: "Islam (Shia)", riskLevel: "HIGH",
    briefHistory: "Indigenous wetland culture in Mesopotamian marshes. Saddam drained marshes; partial restoration since 2003. UNESCO World Heritage site.",
    coordinates: { lat: 31.0, lng: 47.3 }
  },
  {
    id: 31, name: "Mehri", tier: "Tier 3", region: "Southern Arabia",
    countries: ["Yemen", "Oman"], population: "100,000–200,000",
    populationNum: 150000, languages: "Mehri (Modern South Arabian), Arabic",
    religion: "Islam (Sunni)", riskLevel: "MEDIUM",
    briefHistory: "Speakers of ancient South Arabian language. Remote location preserves distinct culture. Yemen conflict threatens community.",
    coordinates: { lat: 17.0, lng: 52.0 }
  },
  {
    id: 32, name: "Hazara", tier: "Tier 2", region: "Afghanistan/Iran",
    countries: ["Afghanistan", "Iran"], population: "4,000,000–6,000,000",
    populationNum: 5000000, languages: "Hazaragi (Persian dialect)",
    religion: "Islam (Shia)", riskLevel: "SEVERE",
    briefHistory: "Central Asian people with Mongol heritage. Face severe persecution from Taliban. Historic massacres and ongoing discrimination.",
    coordinates: { lat: 34.5, lng: 67.0 }
  }
];

const riskColors = {
  SEVERE: { bg: '#DC2626', glow: '#EF4444', ring: '#FCA5A5' },
  HIGH: { bg: '#EA580C', glow: '#F97316', ring: '#FDBA74' },
  MEDIUM: { bg: '#CA8A04', glow: '#EAB308', ring: '#FDE047' },
  LOW: { bg: '#65A30D', glow: '#84CC16', ring: '#BEF264' }
};

const tierColors = {
  'Tier 1': '#9B2335',
  'Tier 2': '#1E40AF',
  'Tier 3': '#166534'
};

export default function ForgottenIndigenousPeoples() {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [hoveredGroup, setHoveredGroup] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [filterTier, setFilterTier] = useState('');
  const [filterRisk, setFilterRisk] = useState('');
  const [filterCountry, setFilterCountry] = useState('');
  const [filterReligion, setFilterReligion] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showMethodology, setShowMethodology] = useState(false);
  const searchRef = useRef(null);

  // Get unique values for filters
  const allCountries = useMemo(() => 
    [...new Set(indigenousPeoples.flatMap(g => g.countries))].sort(), []);
  const allReligions = useMemo(() => 
    [...new Set(indigenousPeoples.map(g => g.religion.split(' ')[0]))].sort(), []);

  // Search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return indigenousPeoples.filter(g =>
      g.name.toLowerCase().includes(q) ||
      g.countries.some(c => c.toLowerCase().includes(q)) ||
      g.religion.toLowerCase().includes(q) ||
      g.region.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  // Filtered and sorted data
  const filteredGroups = useMemo(() => {
    let result = indigenousPeoples.filter(g => {
      if (filterTier && g.tier !== filterTier) return false;
      if (filterRisk && g.riskLevel !== filterRisk) return false;
      if (filterCountry && !g.countries.includes(filterCountry)) return false;
      if (filterReligion && !g.religion.toLowerCase().includes(filterReligion.toLowerCase())) return false;
      return true;
    });

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') comparison = a.name.localeCompare(b.name);
      else if (sortBy === 'population') comparison = b.populationNum - a.populationNum;
      else if (sortBy === 'risk') {
        const riskOrder = { SEVERE: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
        comparison = riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
      }
      return comparison;
    });

    return result;
  }, [filterTier, filterRisk, filterCountry, filterReligion, sortBy]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const resetFilters = () => {
    setFilterTier('');
    setFilterRisk('');
    setFilterCountry('');
    setFilterReligion('');
  };

  // Convert lat/lng to SVG coordinates
  const toSvg = (lat, lng) => {
    const x = ((lng + 20) / 95) * 680 + 30;
    const y = ((50 - lat) / 45) * 400 + 20;
    return { x: Math.max(30, Math.min(690, x)), y: Math.max(20, Math.min(400, y)) };
  };

  const getMarkerSize = (group) => {
    const base = group.riskLevel === 'SEVERE' ? 12 : group.riskLevel === 'HIGH' ? 10 : 8;
    return hoveredGroup?.id === group.id || selectedGroup?.id === group.id ? base + 3 : base;
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #1C1410 0%, #2A1F18 30%, #1E1812 70%, #14100D 100%)',
      fontFamily: '"Crimson Text", Georgia, serif',
      color: '#E8DCC4'
    }}>
      {/* Decorative top border */}
      <div style={{
        height: '6px',
        background: 'linear-gradient(90deg, #8B4513, #D4AF37 20%, #9B2335 40%, #2D5A45 60%, #D4AF37 80%, #8B4513)',
        boxShadow: '0 2px 8px rgba(212,175,55,0.3)'
      }} />

      {/* Header */}
      <header style={{
        padding: '1.5rem 2rem',
        background: 'linear-gradient(180deg, rgba(42,31,24,0.95) 0%, transparent 100%)',
        borderBottom: '1px solid rgba(212,175,55,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(135deg, #D4AF37, #8B6914)',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'rotate(45deg)',
            boxShadow: '0 4px 12px rgba(212,175,55,0.4)'
          }}>
            <span style={{ transform: 'rotate(-45deg)', fontSize: '1.5rem' }}>◆</span>
          </div>
          <div>
            <h1 style={{
              fontSize: '1.75rem',
              fontWeight: '400',
              color: '#D4AF37',
              letterSpacing: '0.08em',
              textShadow: '0 2px 8px rgba(0,0,0,0.5)',
              margin: 0
            }}>
              Forgotten Indigenous Peoples
            </h1>
            <p style={{
              color: '#A89070',
              fontStyle: 'italic',
              fontSize: '0.95rem',
              margin: '0.25rem 0 0 0',
              letterSpacing: '0.05em'
            }}>
              of the Middle East & North Africa
            </p>
          </div>
        </div>
        <nav style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', letterSpacing: '0.05em' }}>
          {['About', 'Methodology', 'Sources'].map(item => (
            <button key={item} style={{
              background: 'none',
              border: 'none',
              color: '#C4A574',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              padding: '0.5rem',
              transition: 'color 0.2s'
            }}
            onMouseEnter={e => e.target.style.color = '#D4AF37'}
            onMouseLeave={e => e.target.style.color = '#C4A574'}>
              {item}
            </button>
          ))}
          <button style={{
            background: 'none',
            border: 'none',
            color: '#C4A574',
            cursor: 'pointer',
            fontSize: '1.1rem'
          }}>
            ⌕
          </button>
        </nav>
      </header>

      <main style={{ padding: '1.5rem 2rem', maxWidth: '1600px', margin: '0 auto' }}>
        {/* Search and Filters */}
        <div style={{
          background: 'rgba(20,16,13,0.6)',
          borderRadius: '8px',
          padding: '1rem 1.5rem',
          marginBottom: '1.5rem',
          border: '1px solid rgba(212,175,55,0.15)'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Search */}
            <div ref={searchRef} style={{ position: 'relative', flex: '1 1 300px' }}>
              <input
                type="text"
                placeholder="⌕  Search by name, country, or religion..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setShowSearchResults(true); }}
                onFocus={() => setShowSearchResults(true)}
                style={{
                  width: '100%',
                  background: 'rgba(30,24,18,0.8)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: '6px',
                  padding: '0.75rem 1rem',
                  color: '#E8DCC4',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem'
                }}
              />
              {showSearchResults && searchResults.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  background: '#2A1F18',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: '6px',
                  marginTop: '4px',
                  maxHeight: '300px',
                  overflowY: 'auto',
                  zIndex: 50,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
                }}>
                  {searchResults.map(group => (
                    <button
                      key={group.id}
                      onClick={() => {
                        setSelectedGroup(group);
                        setSearchQuery('');
                        setShowSearchResults(false);
                      }}
                      style={{
                        display: 'block',
                        width: '100%',
                        padding: '0.75rem 1rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: '1px solid rgba(212,175,55,0.1)',
                        color: '#E8DCC4',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: 'inherit'
                      }}
                      onMouseEnter={e => e.target.style.background = 'rgba(212,175,55,0.1)'}
                      onMouseLeave={e => e.target.style.background = 'none'}
                    >
                      <span style={{ fontWeight: '600' }}>{group.name}</span>
                      <span style={{ color: '#A89070', marginLeft: '0.5rem', fontSize: '0.85rem' }}>
                        {group.countries.join(', ')}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filters */}
            {[
              { label: 'Tier', value: filterTier, setter: setFilterTier, options: ['Tier 1', 'Tier 2', 'Tier 3'] },
              { label: 'Risk Level', value: filterRisk, setter: setFilterRisk, options: ['SEVERE', 'HIGH', 'MEDIUM', 'LOW'] },
              { label: 'Country', value: filterCountry, setter: setFilterCountry, options: allCountries },
              { label: 'Religion', value: filterReligion, setter: setFilterReligion, options: allReligions }
            ].map(filter => (
              <select
                key={filter.label}
                value={filter.value}
                onChange={e => filter.setter(e.target.value)}
                style={{
                  background: 'rgba(30,24,18,0.8)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: '6px',
                  padding: '0.75rem 2rem 0.75rem 1rem',
                  color: filter.value ? '#D4AF37' : '#A89070',
                  fontFamily: 'inherit',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  minWidth: '120px'
                }}
              >
                <option value="">{filter.label}</option>
                {filter.options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ))}

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                background: 'rgba(30,24,18,0.8)',
                border: '1px solid rgba(212,175,55,0.3)',
                borderRadius: '6px',
                padding: '0.75rem 2rem 0.75rem 1rem',
                color: '#A89070',
                fontFamily: 'inherit',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              <option value="name">Sort: Name</option>
              <option value="risk">Sort: Risk</option>
              <option value="population">Sort: Population</option>
            </select>

            <button
              onClick={resetFilters}
              style={{
                background: 'none',
                border: '1px solid rgba(212,175,55,0.3)',
                borderRadius: '6px',
                padding: '0.75rem 1rem',
                color: '#A89070',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              ↻ Reset filters
            </button>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(212,175,55,0.1)'
          }}>
            <span style={{ color: '#A89070', fontSize: '0.9rem' }}>
              Showing {filteredGroups.length} of {indigenousPeoples.length} peoples
            </span>
            <button
              onClick={() => setShowMethodology(!showMethodology)}
              style={{
                background: 'none',
                border: 'none',
                color: '#D4AF37',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              🔑 Key & Methodology »
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {/* Map */}
          <div style={{ flex: '1 1 700px', minWidth: '300px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #2A2218 0%, #1E1812 50%, #2A2218 100%)',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid rgba(212,175,55,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,175,55,0.1)'
            }}>
              <svg viewBox="0 0 720 440" style={{ width: '100%', height: 'auto' }}>
                {/* Map background with aged paper texture */}
                <defs>
                  <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise"/>
                    <feColorMatrix type="saturate" values="0"/>
                    <feBlend in="SourceGraphic" in2="noise" mode="multiply"/>
                  </filter>
                  <radialGradient id="mapGradient" cx="50%" cy="50%">
                    <stop offset="0%" stopColor="#3D3228"/>
                    <stop offset="100%" stopColor="#2A2218"/>
                  </radialGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                      <feMergeNode in="blur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Map base */}
                <rect x="0" y="0" width="720" height="440" fill="url(#mapGradient)" rx="8"/>
                
                {/* Simplified landmass outlines */}
                <path
                  d="M30,160 Q80,140 140,150 L180,120 Q220,100 280,110 L340,90 Q400,80 450,100 L500,90 Q540,85 580,100 L620,110 Q660,120 690,140 L690,280 Q660,320 620,340 L580,360 Q520,380 460,370 L400,380 Q340,390 280,380 L220,390 Q160,400 100,380 L60,360 Q40,340 30,300 Z"
                  fill="#3D3228"
                  stroke="#5A4A3A"
                  strokeWidth="1"
                  opacity="0.6"
                />

                {/* Country labels */}
                {[
                  { name: 'Morocco', x: 100, y: 200 },
                  { name: 'Algeria', x: 180, y: 180 },
                  { name: 'Libya', x: 280, y: 220 },
                  { name: 'Egypt', x: 340, y: 250 },
                  { name: 'Sudan', x: 380, y: 340 },
                  { name: 'Turkey', x: 420, y: 130 },
                  { name: 'Syria', x: 450, y: 170 },
                  { name: 'Iraq', x: 500, y: 200 },
                  { name: 'Iran', x: 580, y: 180 },
                  { name: 'Saudi Arabia', x: 480, y: 290 },
                  { name: 'Yemen', x: 510, y: 350 },
                  { name: 'France', x: 140, y: 100 },
                  { name: 'Spain', x: 70, y: 140 },
                  { name: 'Mali', x: 120, y: 320 }
                ].map(label => (
                  <text
                    key={label.name}
                    x={label.x}
                    y={label.y}
                    fill="#6B5B4B"
                    fontSize="11"
                    fontFamily="Georgia, serif"
                    fontStyle="italic"
                  >
                    {label.name}
                  </text>
                ))}

                {/* Sea labels */}
                <text x="200" y="280" fill="#4A5568" fontSize="10" fontStyle="italic" opacity="0.6">
                  Mediterranean Sea
                </text>

                {/* Grid lines */}
                {[...Array(7)].map((_, i) => (
                  <line key={`h${i}`} x1="30" y1={60 + i * 60} x2="690" y2={60 + i * 60} stroke="#4A3D30" strokeWidth="0.5" opacity="0.3"/>
                ))}
                {[...Array(9)].map((_, i) => (
                  <line key={`v${i}`} x1={60 + i * 80} y1="20" x2={60 + i * 80} y2="420" stroke="#4A3D30" strokeWidth="0.5" opacity="0.3"/>
                ))}

                {/* People markers */}
                {filteredGroups.map(group => {
                  const pos = toSvg(group.coordinates.lat, group.coordinates.lng);
                  const size = getMarkerSize(group);
                  const colors = riskColors[group.riskLevel];
                  const isActive = hoveredGroup?.id === group.id || selectedGroup?.id === group.id;
                  
                  return (
                    <g
                      key={group.id}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoveredGroup(group)}
                      onMouseLeave={() => setHoveredGroup(null)}
                      onClick={() => setSelectedGroup(group)}
                    >
                      {/* Outer glow ring */}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={size + 6}
                        fill="none"
                        stroke={colors.ring}
                        strokeWidth="2"
                        opacity={isActive ? 0.6 : 0.3}
                        style={{ transition: 'all 0.2s ease' }}
                      />
                      {/* Middle ring */}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={size + 3}
                        fill="none"
                        stroke={colors.glow}
                        strokeWidth="1.5"
                        opacity={isActive ? 0.8 : 0.5}
                      />
                      {/* Core */}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={size}
                        fill={colors.bg}
                        filter={isActive ? 'url(#glow)' : undefined}
                        style={{ transition: 'all 0.2s ease' }}
                      />
                    </g>
                  );
                })}

                {/* Hover tooltip on map */}
                {hoveredGroup && !selectedGroup && (
                  <g>
                    {(() => {
                      const pos = toSvg(hoveredGroup.coordinates.lat, hoveredGroup.coordinates.lng);
                      const tooltipX = Math.min(pos.x, 520);
                      const tooltipY = pos.y + 25;
                      return (
                        <>
                          <rect
                            x={tooltipX - 10}
                            y={tooltipY}
                            width="200"
                            height="85"
                            fill="#1E1812"
                            stroke="#D4AF37"
                            strokeWidth="1"
                            rx="6"
                            opacity="0.95"
                          />
                          <text x={tooltipX} y={tooltipY + 22} fill="#D4AF37" fontSize="12" fontWeight="600">
                            {hoveredGroup.name}
                          </text>
                          <text x={tooltipX} y={tooltipY + 40} fill="#A89070" fontSize="10">
                            {hoveredGroup.countries.join(', ')}
                          </text>
                          <text x={tooltipX} y={tooltipY + 55} fill="#8A7A6A" fontSize="9">
                            {hoveredGroup.religion}
                          </text>
                          <rect
                            x={tooltipX}
                            y={tooltipY + 62}
                            width="45"
                            height="16"
                            fill={riskColors[hoveredGroup.riskLevel].bg}
                            rx="3"
                          />
                          <text x={tooltipX + 5} y={tooltipY + 74} fill="white" fontSize="9" fontWeight="600">
                            {hoveredGroup.riskLevel}
                          </text>
                          <rect
                            x={tooltipX + 52}
                            y={tooltipY + 62}
                            width="35"
                            height="16"
                            fill={tierColors[hoveredGroup.tier]}
                            rx="3"
                          />
                          <text x={tooltipX + 57} y={tooltipY + 74} fill="white" fontSize="9">
                            T{hoveredGroup.tier.slice(-1)}
                          </text>
                        </>
                      );
                    })()}
                  </g>
                )}

                {/* Legend */}
                <g transform="translate(540, 120)">
                  <rect x="0" y="0" width="150" height="155" fill="#1E1812" stroke="#5A4A3A" rx="6" opacity="0.9"/>
                  <text x="15" y="22" fill="#A89070" fontSize="10">⊙ Risk</text>
                  <text x="95" y="22" fill="#A89070" fontSize="8">◇ ⊳ ○ ○ ○</text>
                  {[
                    { level: 'Severe', color: riskColors.SEVERE.bg },
                    { level: 'High', color: riskColors.HIGH.bg },
                    { level: 'Medium', color: riskColors.MEDIUM.bg },
                    { level: 'Low', color: riskColors.LOW.bg }
                  ].map((item, i) => (
                    <g key={item.level} transform={`translate(15, ${38 + i * 18})`}>
                      <circle cx="6" cy="0" r="5" fill={item.color}/>
                      <text x="20" y="4" fill="#C4A574" fontSize="10">{item.level}</text>
                    </g>
                  ))}
                  <line x1="10" y1="110" x2="140" y2="110" stroke="#5A4A3A" strokeWidth="0.5"/>
                  <text x="15" y="125" fill="#A89070" fontSize="10">⊙ Tier</text>
                  <g transform="translate(15, 138)">
                    {['T1', 'T2', 'T3'].map((t, i) => (
                      <g key={t} transform={`translate(${i * 40}, 0)`}>
                        <rect x="0" y="-10" width="28" height="14" fill={tierColors[`Tier ${i+1}`]} rx="3"/>
                        <text x="7" y="1" fill="white" fontSize="9">{t}</text>
                      </g>
                    ))}
                  </g>
                </g>

                {/* Scale */}
                <g transform="translate(550, 400)">
                  <line x1="0" y1="0" x2="80" y2="0" stroke="#6B5B4B" strokeWidth="2"/>
                  <line x1="0" y1="-3" x2="0" y2="3" stroke="#6B5B4B" strokeWidth="2"/>
                  <line x1="80" y1="-3" x2="80" y2="3" stroke="#6B5B4B" strokeWidth="2"/>
                  <text x="25" y="15" fill="#6B5B4B" fontSize="9">500 km</text>
                </g>
              </svg>
            </div>
          </div>

          {/* Results Panel */}
          <div style={{ flex: '0 0 320px', minWidth: '280px' }}>
            <div style={{
              background: 'linear-gradient(180deg, #2A2218 0%, #1E1812 100%)',
              borderRadius: '12px',
              border: '1px solid rgba(212,175,55,0.2)',
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '1rem 1.25rem',
                borderBottom: '1px solid rgba(212,175,55,0.15)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#D4AF37', fontWeight: '400' }}>Results</h2>
                <span style={{ color: '#6B5B4B' }}>›</span>
              </div>

              {/* Risk indicator header */}
              <div style={{
                padding: '0.75rem 1.25rem',
                borderBottom: '1px solid rgba(212,175,55,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ color: riskColors.SEVERE.bg }}>◆</span>
                <span style={{ color: '#A89070', fontSize: '0.85rem' }}>Risk</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.25rem' }}>
                  {['◆', '⊳', '○', '○', '○'].map((s, i) => (
                    <span key={i} style={{ color: i === 0 ? riskColors.SEVERE.bg : '#4A3D30', fontSize: '0.7rem' }}>{s}</span>
                  ))}
                </div>
              </div>

              {/* Results list */}
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {filteredGroups.map(group => (
                  <button
                    key={group.id}
                    onClick={() => setSelectedGroup(group)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      width: '100%',
                      padding: '0.875rem 1.25rem',
                      background: selectedGroup?.id === group.id ? 'rgba(212,175,55,0.1)' : 'none',
                      border: 'none',
                      borderBottom: '1px solid rgba(212,175,55,0.08)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => { if (selectedGroup?.id !== group.id) e.target.style.background = 'rgba(212,175,55,0.05)'; }}
                    onMouseLeave={e => { if (selectedGroup?.id !== group.id) e.target.style.background = 'none'; }}
                  >
                    {/* Flag placeholder */}
                    <div style={{
                      width: '28px',
                      height: '20px',
                      background: 'linear-gradient(180deg, #8B4513 0%, #654321 50%, #2F1B14 100%)',
                      borderRadius: '2px',
                      marginRight: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.6rem',
                      color: '#A89070'
                    }}>
                      ≡
                    </div>
                    
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: '#E8DCC4', fontSize: '0.95rem', fontWeight: '500' }}>
                        {group.name}
                      </div>
                      <div style={{ color: '#6B5B4B', fontSize: '0.8rem' }}>
                        {group.countries[0]}
                      </div>
                      {group.religion && (
                        <div style={{ color: '#5A4A3A', fontSize: '0.75rem' }}>
                          {group.religion.split(' ')[0]}
                        </div>
                      )}
                    </div>

                    {/* Risk badge */}
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      background: riskColors[group.riskLevel].bg,
                      borderRadius: '4px',
                      color: 'white',
                      fontSize: '0.7rem',
                      fontWeight: '600',
                      marginRight: '0.5rem'
                    }}>
                      {group.riskLevel === 'SEVERE' ? 'Severe' : group.riskLevel === 'HIGH' ? 'High' : group.riskLevel === 'MEDIUM' ? 'Medium' : 'Low'}
                    </span>

                    {/* Tier badge */}
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      background: tierColors[group.tier],
                      borderRadius: '4px',
                      color: 'white',
                      fontSize: '0.7rem'
                    }}>
                      T{group.tier.slice(-1)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Group Detail Modal */}
        {selectedGroup && (
          <div 
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 100,
              padding: '1rem'
            }}
            onClick={() => setSelectedGroup(null)}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #2A2218 0%, #1E1812 100%)',
                borderRadius: '12px',
                border: '2px solid rgba(212,175,55,0.3)',
                maxWidth: '600px',
                width: '100%',
                maxHeight: '80vh',
                overflowY: 'auto',
                boxShadow: '0 24px 48px rgba(0,0,0,0.5)'
              }}
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{
                padding: '1.5rem',
                borderBottom: '1px solid rgba(212,175,55,0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start'
              }}>
                <div>
                  <h2 style={{ margin: 0, color: '#D4AF37', fontSize: '1.5rem', fontWeight: '400' }}>
                    {selectedGroup.name}
                  </h2>
                  <p style={{ margin: '0.5rem 0 0 0', color: '#A89070' }}>
                    {selectedGroup.region} • {selectedGroup.countries.join(', ')}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedGroup(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#6B5B4B',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    padding: '0.5rem'
                  }}
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                {/* Badges */}
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                  <span style={{
                    padding: '0.5rem 1rem',
                    background: riskColors[selectedGroup.riskLevel].bg,
                    borderRadius: '6px',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    {selectedGroup.riskLevel} Risk
                  </span>
                  <span style={{
                    padding: '0.5rem 1rem',
                    background: tierColors[selectedGroup.tier],
                    borderRadius: '6px',
                    color: 'white'
                  }}>
                    {selectedGroup.tier}
                  </span>
                </div>

                {/* Details grid */}
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {[
                    { label: 'Population', value: selectedGroup.population },
                    { label: 'Languages', value: selectedGroup.languages },
                    { label: 'Religion', value: selectedGroup.religion }
                  ].map(item => (
                    <div key={item.label}>
                      <div style={{ color: '#6B5B4B', fontSize: '0.8rem', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {item.label}
                      </div>
                      <div style={{ color: '#E8DCC4' }}>{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* History */}
                <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                  <div style={{ color: '#6B5B4B', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Brief History
                  </div>
                  <p style={{ color: '#C4A574', lineHeight: '1.6', margin: 0 }}>
                    {selectedGroup.briefHistory}
                  </p>
                </div>

                {/* View profile link */}
                <button style={{
                  marginTop: '1.5rem',
                  padding: '0.75rem 1.5rem',
                  background: 'linear-gradient(135deg, #D4AF37, #8B6914)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#1E1812',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  View full profile →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Methodology Panel */}
        {showMethodology && (
          <div style={{
            marginTop: '1.5rem',
            background: 'linear-gradient(135deg, #2A2218 0%, #1E1812 100%)',
            borderRadius: '12px',
            border: '1px solid rgba(212,175,55,0.2)',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, color: '#D4AF37' }}>Methodology & Key</h3>
              <button onClick={() => setShowMethodology(false)} style={{ background: 'none', border: 'none', color: '#6B5B4B', cursor: 'pointer', fontSize: '1.25rem' }}>×</button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div>
                <h4 style={{ color: '#C4A574', margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>Risk Levels</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[
                    { level: 'SEVERE', desc: 'Facing extinction or genocide' },
                    { level: 'HIGH', desc: 'Active persecution or displacement' },
                    { level: 'MEDIUM', desc: 'Discrimination or cultural pressure' },
                    { level: 'LOW', desc: 'Generally stable with some challenges' }
                  ].map(item => (
                    <div key={item.level} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: riskColors[item.level].bg }} />
                      <span style={{ color: '#E8DCC4', fontSize: '0.85rem' }}>{item.level}</span>
                      <span style={{ color: '#6B5B4B', fontSize: '0.8rem' }}>– {item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 style={{ color: '#C4A574', margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>Tier Classification</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[
                    { tier: 'Tier 1', desc: 'Critically endangered or widely persecuted' },
                    { tier: 'Tier 2', desc: 'Significant challenges to survival' },
                    { tier: 'Tier 3', desc: 'Marginalized but relatively stable' }
                  ].map(item => (
                    <div key={item.tier} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ padding: '0.15rem 0.4rem', background: tierColors[item.tier], borderRadius: '3px', color: 'white', fontSize: '0.7rem' }}>
                        T{item.tier.slice(-1)}
                      </div>
                      <span style={{ color: '#E8DCC4', fontSize: '0.85rem' }}>{item.tier}</span>
                      <span style={{ color: '#6B5B4B', fontSize: '0.8rem' }}>– {item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer border */}
      <div style={{
        marginTop: '2rem',
        height: '6px',
        background: 'linear-gradient(90deg, #8B4513, #D4AF37 20%, #9B2335 40%, #2D5A45 60%, #D4AF37 80%, #8B4513)'
      }} />
    </div>
  );
}
