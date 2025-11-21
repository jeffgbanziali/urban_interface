import React from 'react';
import DeckGL from "@deck.gl/react";
import { GeoJsonLayer } from "@deck.gl/layers";
import { Map } from 'react-map-gl';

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

interface ViewState {
    longitude: number;
    latitude: number;
    zoom: number;
    pitch: number;
    bearing: number;
}

type Props = {
    // Données
    geoData: any;
    filteredIndicators: IndicatorMeta[];

    // États
    selectedCategory: string;
    selectedIndicator: IndicatorId;
    viewState: ViewState;

    // Données calculées
    min: number;
    max: number;
    indicatorMeta: IndicatorMeta | undefined;
    layers: any[];

    // Fonctions
    setSelectedCategory: (category: string) => void;
    setSelectedIndicator: (indicator: IndicatorId) => void;
    setViewState: (viewState: ViewState) => void;

    // Utilitaires
    getColorForValue: (value: number, min: number, max: number, higherIsBetter: boolean) => number[];
};

// ========= COMPOSANT ========= //

const ParisMaps = ({
    geoData,
    filteredIndicators,
    selectedCategory,
    selectedIndicator,
    viewState,
    min,
    max,
    indicatorMeta,
    layers,
    setSelectedCategory,
    setSelectedIndicator,
    setViewState,
    getColorForValue,
}: Props) => {

    const MAPBOX_TOKEN = "pk.eyJ1IjoiamVmZmZsYWoiLCJhIjoiY21pNzl3ejZiMDdlcjJtczdpOGJhYXgxNCJ9.1O4WOkrM0_W9LrjJ-tqCkg";

    return (
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-slate-700 bg-slate-800/60">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                    <div className="flex-1">
                        <h2 className="text-lg font-semibold text-white mb-2">
                            Carte Thématique de Paris
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="all">Toutes catégories</option>
                                <option value="logement">🏠 Logement</option>
                                <option value="social">👥 Social</option>
                                <option value="environnement">🌿 Environnement</option>
                                <option value="economie">💼 Économie</option>
                                <option value="sante">🏥 Santé</option>
                                <option value="qualite-vie">⭐ Qualité de vie</option>
                            </select>

                            <select
                                value={selectedIndicator}
                                onChange={(e) => setSelectedIndicator(e.target.value as IndicatorId)}
                                className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[280px]"
                            >
                                {filteredIndicators.map((ind) => (
                                    <option key={ind.id} value={ind.id}>
                                        {ind.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="text-right">
                        <div className="text-slate-300 text-sm">
                            {indicatorMeta?.category === "logement" && "🏠 "}
                            {indicatorMeta?.category === "social" && "👥 "}
                            {indicatorMeta?.category === "environnement" && "🌿 "}
                            {indicatorMeta?.category === "economie" && "💼 "}
                            {indicatorMeta?.category === "sante" && "🏥 "}
                            {indicatorMeta?.category === "qualite-vie" && "⭐ "}
                            {indicatorMeta?.label}
                        </div>
                        <div className="text-slate-400 text-xs">
                            Plage: {min} - {max} {indicatorMeta?.unit}
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative h-[500px]">
                {geoData ? (
                    <DeckGL
                        viewState={viewState}
                        onViewStateChange={({ viewState }) => setViewState(viewState)}
                        controller={true}
                        layers={layers}
                        getTooltip={({ object }) =>
                            object && {
                                html: `
                  <div class="p-3 bg-slate-800 border border-slate-600 rounded-lg shadow-lg min-w-[200px]">
                    <div class="font-bold text-blue-400 text-sm mb-2">${object.properties.NOM} Arrondissement</div>
                    <div class="text-white text-sm mb-1">${indicatorMeta?.label}: <span class="font-semibold">${object.properties[`value_${selectedIndicator}`]}${indicatorMeta?.unit}</span></div>
                    <div class="text-slate-300 text-xs">Population: ${object.properties.value_population?.toLocaleString()} hab</div>
                  </div>
                `,
                                style: {
                                    backgroundColor: "#1e293b",
                                    color: "white",
                                    border: "1px solid #475569",
                                    borderRadius: "8px",
                                    fontSize: "14px",
                                },
                            }
                        }
                    >
                        <Map
                            mapboxAccessToken={MAPBOX_TOKEN}
                            mapStyle="mapbox://styles/mapbox/light-v10"
                            reuseMaps
                            style={{ width: '100%', height: '100%' }}
                        />
                    </DeckGL>
                ) : (
                    <div className="h-full flex items-center justify-center text-slate-400">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
                            <p>Chargement de la carte de Paris...</p>
                        </div>
                    </div>
                )}

                {/* Légende améliorée */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg p-4 shadow-xl">
                    <div className="font-semibold text-slate-800 mb-3 text-sm">
                        📊 {indicatorMeta?.label}
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-600">Faible</span>
                            <div className="flex gap-1">
                                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                                    const color = getColorForValue(
                                        min + t * (max - min),
                                        min,
                                        max,
                                        indicatorMeta?.higherIsBetter ?? true
                                    );
                                    return (
                                        <div
                                            key={t}
                                            className="w-4 h-3 rounded-sm"
                                            style={{
                                                backgroundColor: `rgb(${color[0]}, ${color[1]}, ${color[2]})`,
                                            }}
                                        />
                                    );
                                })}
                            </div>
                            <span className="text-slate-600">Élevé</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ParisMaps;