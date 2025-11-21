
interface UrbanDataItem {
    arrondissement: number;
    nom: string;
    prixM2: number;
    tauxLogementSocial: number;
    scoreTransport: number;
    indiceQualiteAir: number;
    scoreEspacesVerts: number;
    scoreSecurite: number;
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

type IndicatorsByCategory = {
    [key: string]: IndicatorMeta[];
};

type Props = {
    INDICATORS_BY_CATEGORY: IndicatorsByCategory;
    displayData: UrbanDataItem | undefined;
    selectedArr: number | null;
    selectedIndicator: IndicatorId;
    indicatorMeta: IndicatorMeta | undefined;
};

// ========= COMPOSANT ========= //

const Sidebar_details = ({
    INDICATORS_BY_CATEGORY,
    displayData,
    selectedArr,
    selectedIndicator,
    indicatorMeta
}: Props) => {
    return (
        <aside className="w-full lg:w-96 bg-slate-800/40 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white mb-6 pb-3 border-b border-slate-700">
                📋 Profil de l'Arrondissement
            </h2>

            {displayData ? (
                <div className="space-y-6">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400 mb-2">
                            {displayData.nom} Arrondissement
                        </div>
                        <div className="text-slate-300 text-sm mb-3">
                            {displayData.population.toLocaleString()} habitants
                        </div>
                        {selectedArr === displayData.arrondissement && (
                            <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full border border-blue-500/30">
                                Sélectionné
                            </span>
                        )}
                    </div>

                    {/* Indicateur principal */}
                    <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-4 border border-blue-500/20">
                        <div className="text-slate-400 text-sm mb-2">Indicateur Principal</div>
                        <div className="text-3xl font-bold mb-1" style={{ color: indicatorMeta?.color }}>
                            {displayData[selectedIndicator]}
                            <span className="text-lg text-slate-300 ml-1">{indicatorMeta?.unit}</span>
                        </div>
                        <div className="text-slate-300 text-sm">{indicatorMeta?.label}</div>
                    </div>

                    {/* Indicateurs par catégorie */}
                    <div className="space-y-4">
                        {Object.entries(INDICATORS_BY_CATEGORY).map(([category, indicators]) => (
                            <div key={category}>
                                <div className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-2">
                                    {category === "logement" && "🏠 Logement"}
                                    {category === "social" && "👥 Social & Démographie"}
                                    {category === "environnement" && "🌿 Environnement"}
                                    {category === "economie" && "💼 Économie"}
                                    {category === "sante" && "🏥 Santé"}
                                    {category === "qualite-vie" && "⭐ Qualité de vie"}
                                </div>
                                <div className="space-y-2">
                                    {indicators.map((ind) => (
                                        <div
                                            key={ind.id}
                                            className={`p-2 rounded-lg border transition-all ${ind.id === selectedIndicator
                                                    ? "bg-slate-700/50 border-blue-500"
                                                    : "bg-slate-700/30 border-slate-600 hover:bg-slate-700/40"
                                                }`}
                                        >
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-slate-300">{ind.label}</span>
                                                <span className="font-semibold text-white">
                                                    {displayData[ind.id]}
                                                    <span className="text-slate-400 text-xs ml-1">{ind.unit}</span>
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-12 text-slate-400">
                    <div className="text-5xl mb-4">🏛️</div>
                    <div className="font-semibold text-slate-300 mb-2">
                        Sélectionnez un Arrondissement
                    </div>
                    <p className="text-sm text-slate-500">
                        Cliquez sur la carte pour explorer les données détaillées
                    </p>
                </div>
            )}
        </aside>
    );
};

export default Sidebar_details;