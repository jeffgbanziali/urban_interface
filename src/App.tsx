import React, { useEffect, useMemo, useState } from "react";
import { GeoJsonLayer } from "@deck.gl/layers";
import "mapbox-gl/dist/mapbox-gl.css";
import "./App.css";
import Sidebar_details from "./components/Sidebar_details";
import Graphics from "./components/Graphics";
import ParisMaps from "./components/ParisMaps";

// ========= TYPES ========= //

interface UrbanDataItem {
  arrondissement: number;
  nom: string;
  // Indicateurs existants
  prixM2: number;
  tauxLogementSocial: number;
  scoreTransport: number;
  indiceQualiteAir: number;
  scoreEspacesVerts: number;
  scoreSecurite: number;
  // Nouveaux indicateurs
  population: number;
  densitePopulation: number;
  esperanceVie: number;
  revenuMedian: number;
  tauxChomage: number;
  prixRestaurant: number;
  nbCommerces: number;
  accessibiliteSante: number;
  niveauBruit: number;
  satisfactionVie: number;
}

type IndicatorId =
  | "prixM2"
  | "tauxLogementSocial"
  | "scoreTransport"
  | "indiceQualiteAir"
  | "scoreEspacesVerts"
  | "scoreSecurite"
  | "population"
  | "densitePopulation"
  | "esperanceVie"
  | "revenuMedian"
  | "tauxChomage"
  | "prixRestaurant"
  | "nbCommerces"
  | "accessibiliteSante"
  | "niveauBruit"
  | "satisfactionVie";

interface IndicatorMeta {
  id: IndicatorId;
  label: string;
  unit: string;
  higherIsBetter: boolean;
  color: string;
  category: "logement" | "social" | "environnement" | "economie" | "sante" | "qualite-vie";
}

// ========= DONNÉES D'URBANISATION ENRICHIES ========= //

const URBAN_DATA: UrbanDataItem[] = [
  {
    arrondissement: 1, nom: "1er",
    prixM2: 12500, tauxLogementSocial: 6, scoreTransport: 95,
    indiceQualiteAir: 60, scoreEspacesVerts: 40, scoreSecurite: 80,
    population: 16500, densitePopulation: 8500, esperanceVie: 82.5,
    revenuMedian: 42000, tauxChomage: 8.2, prixRestaurant: 25,
    nbCommerces: 450, accessibiliteSante: 92, niveauBruit: 65, satisfactionVie: 72
  },
  {
    arrondissement: 2, nom: "2e",
    prixM2: 12000, tauxLogementSocial: 7, scoreTransport: 92,
    indiceQualiteAir: 62, scoreEspacesVerts: 35, scoreSecurite: 78,
    population: 22300, densitePopulation: 22100, esperanceVie: 81.8,
    revenuMedian: 38500, tauxChomage: 9.1, prixRestaurant: 23,
    nbCommerces: 380, accessibiliteSante: 88, niveauBruit: 68, satisfactionVie: 70
  },
  {
    arrondissement: 3, nom: "3e",
    prixM2: 11500, tauxLogementSocial: 10, scoreTransport: 90,
    indiceQualiteAir: 65, scoreEspacesVerts: 45, scoreSecurite: 82,
    population: 35400, densitePopulation: 31500, esperanceVie: 82.2,
    revenuMedian: 36500, tauxChomage: 8.8, prixRestaurant: 22,
    nbCommerces: 520, accessibiliteSante: 85, niveauBruit: 62, satisfactionVie: 75
  },
  {
    arrondissement: 4, nom: "4e",
    prixM2: 11800, tauxLogementSocial: 12, scoreTransport: 93,
    indiceQualiteAir: 63, scoreEspacesVerts: 42, scoreSecurite: 79,
    population: 28400, densitePopulation: 26800, esperanceVie: 81.9,
    revenuMedian: 35500, tauxChomage: 9.5, prixRestaurant: 24,
    nbCommerces: 490, accessibiliteSante: 90, niveauBruit: 66, satisfactionVie: 73
  },
  {
    arrondissement: 5, nom: "5e",
    prixM2: 11000, tauxLogementSocial: 15, scoreTransport: 88,
    indiceQualiteAir: 68, scoreEspacesVerts: 50, scoreSecurite: 83,
    population: 59600, densitePopulation: 24300, esperanceVie: 83.1,
    revenuMedian: 32500, tauxChomage: 10.2, prixRestaurant: 20,
    nbCommerces: 680, accessibiliteSante: 94, niveauBruit: 58, satisfactionVie: 78
  },
  {
    arrondissement: 6, nom: "6e",
    prixM2: 13500, tauxLogementSocial: 8, scoreTransport: 90,
    indiceQualiteAir: 64, scoreEspacesVerts: 48, scoreSecurite: 85,
    population: 41800, densitePopulation: 20900, esperanceVie: 84.2,
    revenuMedian: 48000, tauxChomage: 7.5, prixRestaurant: 28,
    nbCommerces: 550, accessibiliteSante: 89, niveauBruit: 60, satisfactionVie: 80
  },
  {
    arrondissement: 7, nom: "7e",
    prixM2: 14000, tauxLogementSocial: 9, scoreTransport: 89,
    indiceQualiteAir: 66, scoreEspacesVerts: 55, scoreSecurite: 86,
    population: 52700, densitePopulation: 16800, esperanceVie: 84.5,
    revenuMedian: 52000, tauxChomage: 6.8, prixRestaurant: 30,
    nbCommerces: 420, accessibiliteSante: 87, niveauBruit: 55, satisfactionVie: 82
  },
  {
    arrondissement: 8, nom: "8e",
    prixM2: 13000, tauxLogementSocial: 5, scoreTransport: 91,
    indiceQualiteAir: 61, scoreEspacesVerts: 38, scoreSecurite: 77,
    population: 38100, densitePopulation: 19000, esperanceVie: 83.8,
    revenuMedian: 51000, tauxChomage: 7.2, prixRestaurant: 32,
    nbCommerces: 350, accessibiliteSante: 84, niveauBruit: 70, satisfactionVie: 76
  },
  {
    arrondissement: 9, nom: "9e",
    prixM2: 11500, tauxLogementSocial: 13, scoreTransport: 94,
    indiceQualiteAir: 67, scoreEspacesVerts: 46, scoreSecurite: 80,
    population: 60500, densitePopulation: 30200, esperanceVie: 82.0,
    revenuMedian: 34500, tauxChomage: 9.8, prixRestaurant: 21,
    nbCommerces: 720, accessibiliteSante: 91, niveauBruit: 64, satisfactionVie: 74
  },
  {
    arrondissement: 10, nom: "10e",
    prixM2: 10000, tauxLogementSocial: 20, scoreTransport: 96,
    indiceQualiteAir: 72, scoreEspacesVerts: 43, scoreSecurite: 70,
    population: 91800, densitePopulation: 36700, esperanceVie: 80.5,
    revenuMedian: 28500, tauxChomage: 12.5, prixRestaurant: 18,
    nbCommerces: 890, accessibiliteSante: 86, niveauBruit: 72, satisfactionVie: 68
  },
  {
    arrondissement: 11, nom: "11e",
    prixM2: 10500, tauxLogementSocial: 18, scoreTransport: 93,
    indiceQualiteAir: 70, scoreEspacesVerts: 41, scoreSecurite: 72,
    population: 147500, densitePopulation: 40900, esperanceVie: 81.2,
    revenuMedian: 30500, tauxChomage: 11.8, prixRestaurant: 19,
    nbCommerces: 1250, accessibiliteSante: 83, niveauBruit: 69, satisfactionVie: 69
  },
  {
    arrondissement: 12, nom: "12e",
    prixM2: 9500, tauxLogementSocial: 22, scoreTransport: 85,
    indiceQualiteAir: 69, scoreEspacesVerts: 60, scoreSecurite: 75,
    population: 141500, densitePopulation: 23600, esperanceVie: 81.8,
    revenuMedian: 31500, tauxChomage: 10.5, prixRestaurant: 17,
    nbCommerces: 980, accessibiliteSante: 88, niveauBruit: 56, satisfactionVie: 77
  },
  {
    arrondissement: 13, nom: "13e",
    prixM2: 9000, tauxLogementSocial: 25, scoreTransport: 84,
    indiceQualiteAir: 71, scoreEspacesVerts: 58, scoreSecurite: 73,
    population: 183300, densitePopulation: 26200, esperanceVie: 81.0,
    revenuMedian: 29500, tauxChomage: 13.2, prixRestaurant: 16,
    nbCommerces: 1150, accessibiliteSante: 85, niveauBruit: 61, satisfactionVie: 71
  },
  {
    arrondissement: 14, nom: "14e",
    prixM2: 9800, tauxLogementSocial: 21, scoreTransport: 86,
    indiceQualiteAir: 67, scoreEspacesVerts: 62, scoreSecurite: 78,
    population: 138600, densitePopulation: 24700, esperanceVie: 82.3,
    revenuMedian: 33500, tauxChomage: 9.9, prixRestaurant: 19,
    nbCommerces: 920, accessibiliteSante: 89, niveauBruit: 57, satisfactionVie: 76
  },
  {
    arrondissement: 15, nom: "15e",
    prixM2: 9700, tauxLogementSocial: 19, scoreTransport: 87,
    indiceQualiteAir: 66, scoreEspacesVerts: 65, scoreSecurite: 79,
    population: 235200, densitePopulation: 26200, esperanceVie: 82.8,
    revenuMedian: 36500, tauxChomage: 8.7, prixRestaurant: 20,
    nbCommerces: 1450, accessibiliteSante: 92, niveauBruit: 54, satisfactionVie: 79
  },
  {
    arrondissement: 16, nom: "16e",
    prixM2: 12500, tauxLogementSocial: 10, scoreTransport: 82,
    indiceQualiteAir: 64, scoreEspacesVerts: 75, scoreSecurite: 88,
    population: 16800, densitePopulation: 8400, esperanceVie: 84.8,
    revenuMedian: 55000, tauxChomage: 6.2, prixRestaurant: 35,
    nbCommerces: 380, accessibiliteSante: 86, niveauBruit: 52, satisfactionVie: 85
  },
  {
    arrondissement: 17, nom: "17e",
    prixM2: 10200, tauxLogementSocial: 17, scoreTransport: 88,
    indiceQualiteAir: 68, scoreEspacesVerts: 55, scoreSecurite: 80,
    population: 168700, densitePopulation: 29900, esperanceVie: 82.5,
    revenuMedian: 39500, tauxChomage: 8.4, prixRestaurant: 22,
    nbCommerces: 1100, accessibiliteSante: 87, niveauBruit: 59, satisfactionVie: 78
  },
  {
    arrondissement: 18, nom: "18e",
    prixM2: 8800, tauxLogementSocial: 28, scoreTransport: 90,
    indiceQualiteAir: 74, scoreEspacesVerts: 50, scoreSecurite: 65,
    population: 196700, densitePopulation: 32800, esperanceVie: 79.8,
    revenuMedian: 26500, tauxChomage: 15.3, prixRestaurant: 15,
    nbCommerces: 1350, accessibiliteSante: 81, niveauBruit: 75, satisfactionVie: 65
  },
  {
    arrondissement: 19, nom: "19e",
    prixM2: 8200, tauxLogementSocial: 30, scoreTransport: 89,
    indiceQualiteAir: 76, scoreEspacesVerts: 70, scoreSecurite: 60,
    population: 187200, densitePopulation: 31200, esperanceVie: 79.5,
    revenuMedian: 25500, tauxChomage: 16.1, prixRestaurant: 14,
    nbCommerces: 1280, accessibiliteSante: 82, niveauBruit: 73, satisfactionVie: 64
  },
  {
    arrondissement: 20, nom: "20e",
    prixM2: 8400, tauxLogementSocial: 27, scoreTransport: 87,
    indiceQualiteAir: 75, scoreEspacesVerts: 68, scoreSecurite: 62,
    population: 197800, densitePopulation: 33000, esperanceVie: 80.2,
    revenuMedian: 27500, tauxChomage: 14.7, prixRestaurant: 16,
    nbCommerces: 1420, accessibiliteSante: 84, niveauBruit: 70, satisfactionVie: 67
  },
];

const INDICATORS: IndicatorMeta[] = [
  // Logement
  { id: "prixM2", label: "Prix immobilier", unit: "€/m²", higherIsBetter: false, color: "#dc2626", category: "logement" },
  { id: "tauxLogementSocial", label: "Logements sociaux", unit: "%", higherIsBetter: true, color: "#059669", category: "logement" },

  // Mobilité
  { id: "scoreTransport", label: "Accessibilité transports", unit: "/100", higherIsBetter: true, color: "#2563eb", category: "social" },

  // Environnement
  { id: "indiceQualiteAir", label: "Qualité de l'air", unit: "/100", higherIsBetter: false, color: "#7c3aed", category: "environnement" },
  { id: "scoreEspacesVerts", label: "Espaces verts", unit: "/100", higherIsBetter: true, color: "#16a34a", category: "environnement" },
  { id: "niveauBruit", label: "Niveau sonore", unit: "dB", higherIsBetter: false, color: "#475569", category: "environnement" },

  // Sécurité
  { id: "scoreSecurite", label: "Sécurité", unit: "/100", higherIsBetter: true, color: "#d97706", category: "social" },

  // Démographie
  { id: "population", label: "Population", unit: "hab", higherIsBetter: true, color: "#ec4899", category: "social" },
  { id: "densitePopulation", label: "Densité", unit: "hab/km²", higherIsBetter: false, color: "#f59e0b", category: "social" },

  // Économie
  { id: "revenuMedian", label: "Revenu médian", unit: "€/an", higherIsBetter: true, color: "#10b981", category: "economie" },
  { id: "tauxChomage", label: "Taux de chômage", unit: "%", higherIsBetter: false, color: "#ef4444", category: "economie" },
  { id: "nbCommerces", label: "Nombre de commerces", unit: "", higherIsBetter: true, color: "#8b5cf6", category: "economie" },
  { id: "prixRestaurant", label: "Prix repas moyen", unit: "€", higherIsBetter: false, color: "#f97316", category: "economie" },

  // Santé
  { id: "esperanceVie", label: "Espérance de vie", unit: "ans", higherIsBetter: true, color: "#06b6d4", category: "sante" },
  { id: "accessibiliteSante", label: "Accès aux soins", unit: "/100", higherIsBetter: true, color: "#84cc16", category: "sante" },

  // Qualité de vie
  { id: "satisfactionVie", label: "Satisfaction de vie", unit: "/100", higherIsBetter: true, color: "#facc15", category: "qualite-vie" },
];

// ========= UTILITAIRES ========= //

const getMinMax = (indicatorId: IndicatorId) => {
  const values = URBAN_DATA.map((d) => d[indicatorId]);
  return {
    min: Math.min(...values),
    max: Math.max(...values),
  };
};

const getColorForValue = (
  value: number,
  min: number,
  max: number,
  higherIsBetter: boolean
): number[] => {
  const ratio = (value - min) / (max - min || 1);
  const t = higherIsBetter ? ratio : 1 - ratio;

  // Gradient plus doux pour la 2D
  const r = Math.round(200 + 55 * (1 - t));
  const g = Math.round(200 + 55 * t);
  const b = Math.round(100 + 50 * t);

  return [r, g, b, 220];
};

const getArrData = (numArr: number): UrbanDataItem | undefined =>
  URBAN_DATA.find((d) => d.arrondissement === Number(numArr));

// Group indicators by category
const INDICATORS_BY_CATEGORY = {
  "logement": INDICATORS.filter(ind => ind.category === "logement"),
  "social": INDICATORS.filter(ind => ind.category === "social"),
  "environnement": INDICATORS.filter(ind => ind.category === "environnement"),
  "economie": INDICATORS.filter(ind => ind.category === "economie"),
  "sante": INDICATORS.filter(ind => ind.category === "sante"),
  "qualite-vie": INDICATORS.filter(ind => ind.category === "qualite-vie"),
};


const App: React.FC = () => {
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorId>("prixM2");
  const [hoveredArr, setHoveredArr] = useState<number | null>(null);
  const [selectedArr, setSelectedArr] = useState<number | null>(null);
  const [geoData, setGeoData] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const [viewState, setViewState] = useState({
    longitude: 2.3522,
    latitude: 48.8566,
    zoom: 11.5,
    pitch: 0,
    bearing: 0,
  });

  // 🔹 Charger le GeoJSON de Paris
  useEffect(() => {
    fetch("/data/arrondissements.geojson")
      .then((res) => res.json())
      .then((data) => {
        const enriched = {
          ...data,
          features: data.features.map((f: any) => {
            const props = f.properties || {};
            const rawNum = props.NUM_ARR || props.c_ar || props.C_AR || props.c_arinsee;
            const numArr = rawNum ? Number(String(rawNum)) : null;

            if (!numArr) return f;

            const arrData = URBAN_DATA.find((d) => d.arrondissement === numArr);
            if (!arrData) return f;

            return {
              ...f,
              properties: {
                ...props,
                NUM_ARR: numArr,
                NOM: arrData.nom,
                // Ajouter toutes les valeurs
                ...Object.fromEntries(
                  INDICATORS.map(ind => [`value_${ind.id}`, arrData[ind.id]])
                )
              },
            };
          }),
        };

        setGeoData(enriched);
      })
      .catch((err) => console.error("Erreur chargement GeoJSON :", err));
  }, []);

  const indicatorMeta = useMemo(
    () => INDICATORS.find((i) => i.id === selectedIndicator),
    [selectedIndicator]
  );

  const { min, max } = useMemo(
    () => getMinMax(selectedIndicator),
    [selectedIndicator]
  );

  // Filtrer les indicateurs par catégorie
  const filteredIndicators = useMemo(() => {
    if (selectedCategory === "all") return INDICATORS;
    return INDICATORS.filter(ind => ind.category === selectedCategory);
  }, [selectedCategory]);

  // Préparer les données pour les graphiques
  const chartData = useMemo(
    () =>
      URBAN_DATA.map((arr) => ({
        nom: arr.nom,
        [selectedIndicator]: arr[selectedIndicator],
        color: indicatorMeta?.color || "#8884d8",
      })),
    [selectedIndicator, indicatorMeta]
  );

  // Données pour le graphique d'évolution
  const evolutionData = useMemo(() => {
    return URBAN_DATA
      .sort((a, b) => a.arrondissement - b.arrondissement)
      .map(arr => ({
        arrondissement: arr.nom,
        valeur: arr[selectedIndicator],
        population: arr.population,
      }));
  }, [selectedIndicator]);

  // Configuration des layers Deck.gl (2D)
  const layers = useMemo(
    () =>
      geoData
        ? [
          new GeoJsonLayer({
            id: "arrondissements-2d",
            data: geoData,
            filled: true,
            extruded: false,
            wireframe: false,
            getFillColor: (f: any) => {
              const p = f.properties || {};
              const field = `value_${selectedIndicator}`;
              const v = typeof p[field] === "number" ? p[field] : 0;
              return getColorForValue(v, min, max, indicatorMeta?.higherIsBetter ?? true);
            },
            getLineColor: [255, 255, 255, 255],
            getLineWidth: 20,
            lineWidthMinPixels: 2,
            lineWidthMaxPixels: 3,
            pickable: true,
            autoHighlight: true,
            highlightColor: [255, 255, 255, 100],
            onHover: (info: any) => {
              const num = info.object?.properties?.NUM_ARR;
              setHoveredArr(num || null);
            },
            onClick: (info: any) => {
              const num = info.object?.properties?.NUM_ARR;
              if (num) {
                setSelectedArr(num === selectedArr ? null : num);
              }
            },
            updateTriggers: {
              getFillColor: [selectedIndicator, min, max],
            },
          }),
        ]
        : [],
    [geoData, selectedIndicator, min, max, indicatorMeta, selectedArr]
  );

  const selectedData = selectedArr ? getArrData(selectedArr) : undefined;
  const hoveredData = hoveredArr ? getArrData(hoveredArr) : undefined;
  const displayData = hoveredData || selectedData;

  // Token Mapbox

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-slate-800/80 backdrop-blur-sm border-b border-slate-700 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-blue-400 mb-2">
            🗺️ Atlas Urbain de Paris - 20 Arrondissements
          </h1>
          <p className="text-slate-300 text-sm">
            {INDICATORS.length} indicateurs socio-économiques et environnementaux
          </p>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto w-full">
        {/* Section principale : carte + contrôles */}
        <section className="flex-1 flex flex-col gap-6">
          {/* Carte 2D */}
          <ParisMaps

            geoData={geoData}
            filteredIndicators={filteredIndicators}
            selectedCategory={selectedCategory}
            selectedIndicator={selectedIndicator}
            viewState={viewState}
            min={min}
            max={max}
            indicatorMeta={indicatorMeta}
            layers={layers}
            setSelectedCategory={setSelectedCategory}
            setSelectedIndicator={setSelectedIndicator}
            setViewState={setViewState}
            getColorForValue={getColorForValue}


          />

          {/* Graphiques */}
          <Graphics
            chartData={chartData}
            evolutionData={evolutionData}
            selectedIndicator={selectedIndicator}
            indicatorMeta={indicatorMeta}

          />
        </section>

        {/* Sidebar détails */}
        <Sidebar_details
          INDICATORS_BY_CATEGORY={INDICATORS_BY_CATEGORY}
          displayData={displayData}
          selectedArr={selectedArr}
          selectedIndicator={selectedIndicator}
          indicatorMeta={indicatorMeta}

        />
      </main>
    </div>
  );
};

export default App;