import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

// ========= TYPES ========= //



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

interface ChartDataItem {
  nom: string;
  [key: string]: number | string;
  color: string;
}

interface EvolutionDataItem {
  arrondissement: string;
  valeur: number;
  population: number;
}

type Props = {
  chartData: ChartDataItem[];
  evolutionData: EvolutionDataItem[];
  selectedIndicator: IndicatorId;
  indicatorMeta: IndicatorMeta | undefined;
};

// ========= COMPOSANT ========= //

const Graphics = ({ 
  chartData, 
  evolutionData, 
  selectedIndicator, 
  indicatorMeta 
}: Props) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Bar chart */}
      <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-white mb-4">
          Comparaison par Arrondissement
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis
                dataKey="nom"
                angle={-45}
                textAnchor="end"
                height={50}
                tick={{ fontSize: 10, fill: '#94a3b8' }}
              />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                  color: "white",
                }}
                formatter={(value: number) => [value, indicatorMeta?.label]}
                labelFormatter={(label: string) => `Arr. ${label}`}
              />
              <Bar
                dataKey={selectedIndicator}
                fill={indicatorMeta?.color || "#8884d8"}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line chart pour évolution */}
      <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-white mb-4">
          Évolution par Arrondissement
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={evolutionData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis
                dataKey="arrondissement"
                tick={{ fontSize: 10, fill: '#94a3b8' }}
              />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                  color: "white",
                }}
              />
              <Line
                type="monotone"
                dataKey="valeur"
                stroke={indicatorMeta?.color || "#8884d8"}
                strokeWidth={2}
                dot={{ fill: indicatorMeta?.color || "#8884d8", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Graphics;