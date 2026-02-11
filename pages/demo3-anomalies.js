import React, { useState } from 'react';
import Head from 'next/head';

const EY_COLORS = {
  yellow: '#FFE600',
  yellowLight: '#FFF9E0',
  yellowDark: '#CCBA00',
  black: '#2E2E38',
  darkGray: '#333333',
  gray: '#747480',
  lightGray: '#C4C4CD',
  lighterGray: '#F0F0F5',
  white: '#FFFFFF',
};

// Données fictives réalistes - Écritures manuelles suspectes
const manualEntries = [
  {
    id: "OD-2025-00847",
    date: "2025-01-31",
    time: "23:47",
    user: "P.Mercier",
    userFullName: "Philippe Mercier",
    department: "Comptabilité",
    debitAccount: "617100",
    debitLabel: "Personnel intérimaire",
    creditAccount: "401000",
    creditLabel: "Fournisseurs",
    amount: 150000.00,
    description: "Régularisation charges",
    riskScore: 94,
    flags: ["Montant rond", "Hors horaires", "Clôture", "Libellé vague"],
    status: "non_investigué",
    category: "timing"
  },
  {
    id: "OD-2025-00823",
    date: "2025-01-30",
    time: "22:15",
    user: "S.Dumont",
    userFullName: "Sophie Dumont",
    department: "Finance",
    debitAccount: "681100",
    debitLabel: "Dotations provisions",
    creditAccount: "151000",
    creditLabel: "Provisions risques",
    amount: 500000.00,
    description: "Provision litige",
    riskScore: 91,
    flags: ["Montant rond", "Hors horaires", "Compte sensible", "Clôture"],
    status: "non_investigué",
    category: "amount"
  },
  {
    id: "OD-2025-00798",
    date: "2025-01-29",
    time: "08:32",
    user: "M.Bernard",
    userFullName: "Marc Bernard",
    department: "Contrôle de gestion",
    debitAccount: "471000",
    debitLabel: "Compte d'attente",
    creditAccount: "758000",
    creditLabel: "Produits divers",
    amount: 89500.00,
    description: "Transfert régul",
    riskScore: 88,
    flags: ["Compte suspens", "Libellé vague", "Utilisateur inhabituel"],
    status: "en_cours",
    category: "account"
  },
  {
    id: "OD-2025-00756",
    date: "2025-01-28",
    time: "14:22",
    user: "P.Mercier",
    userFullName: "Philippe Mercier",
    department: "Comptabilité",
    debitAccount: "451100",
    debitLabel: "Groupe - Comptes courants",
    creditAccount: "764000",
    creditLabel: "Revenus valeurs mobilières",
    amount: 275000.00,
    description: "Interco Q4",
    riskScore: 85,
    flags: ["Intercompany", "Clôture", "Montant élevé"],
    status: "non_investigué",
    category: "interco"
  },
  {
    id: "OD-2025-00734",
    date: "2025-01-27",
    time: "19:45",
    user: "C.Lefebvre",
    userFullName: "Carole Lefebvre",
    department: "Comptabilité",
    debitAccount: "607100",
    debitLabel: "Achats marchandises",
    creditAccount: "607100",
    creditLabel: "Achats marchandises",
    amount: 45000.00,
    description: "Correction erreur",
    riskScore: 82,
    flags: ["Même compte D/C", "Hors horaires", "Libellé vague"],
    status: "faux_positif",
    category: "pattern"
  },
  {
    id: "OD-2025-00712",
    date: "2025-01-26",
    time: "09:15",
    user: "Admin.Batch",
    userFullName: "Compte Batch Admin",
    department: "DSI",
    debitAccount: "658000",
    debitLabel: "Charges diverses",
    creditAccount: "401000",
    creditLabel: "Fournisseurs",
    amount: 99999.00,
    description: "Ajustement auto",
    riskScore: 79,
    flags: ["Juste sous seuil", "Compte technique", "Montant suspect"],
    status: "non_investigué",
    category: "amount"
  },
  {
    id: "OD-2025-00689",
    date: "2025-01-25",
    time: "12:30",
    user: "S.Dumont",
    userFullName: "Sophie Dumont",
    department: "Finance",
    debitAccount: "672000",
    debitLabel: "Charges exercices antérieurs",
    creditAccount: "401000",
    creditLabel: "Fournisseurs",
    amount: 67800.00,
    description: "Facture 2024 oubliée",
    riskScore: 76,
    flags: ["Cut-off", "Exercice antérieur"],
    status: "confirmé",
    category: "timing"
  },
  {
    id: "OD-2025-00654",
    date: "2025-01-24",
    time: "16:40",
    user: "T.Rousseau",
    userFullName: "Thomas Rousseau",
    department: "Trésorerie",
    debitAccount: "512000",
    debitLabel: "Banque",
    creditAccount: "580000",
    creditLabel: "Virements internes",
    amount: 1250000.00,
    description: "Virement tréso",
    riskScore: 73,
    flags: ["Montant très élevé", "Compte bancaire"],
    status: "non_investigué",
    category: "amount"
  },
  {
    id: "OD-2025-00621",
    date: "2025-01-23",
    time: "21:10",
    user: "P.Mercier",
    userFullName: "Philippe Mercier",
    department: "Comptabilité",
    debitAccount: "791000",
    debitLabel: "Transferts charges",
    creditAccount: "618000",
    creditLabel: "Divers",
    amount: 34500.00,
    description: "Reclassement",
    riskScore: 71,
    flags: ["Hors horaires", "Fréquence élevée utilisateur"],
    status: "non_investigué",
    category: "user"
  },
  {
    id: "OD-2025-00598",
    date: "2025-01-22",
    time: "10:05",
    user: "L.Garnier",
    userFullName: "Laurent Garnier",
    department: "Comptabilité",
    debitAccount: "486000",
    debitLabel: "Charges constatées d'avance",
    creditAccount: "616000",
    creditLabel: "Primes d'assurance",
    amount: 28400.00,
    description: "CCA assurance",
    riskScore: 45,
    flags: ["Écriture récurrente"],
    status: "faux_positif",
    category: "pattern"
  },
  {
    id: "OD-2025-00567",
    date: "2025-01-21",
    time: "11:30",
    user: "M.Bernard",
    userFullName: "Marc Bernard",
    department: "Contrôle de gestion",
    debitAccount: "695000",
    debitLabel: "Impôts sur bénéfices",
    creditAccount: "444000",
    creditLabel: "État - IS",
    amount: 892000.00,
    description: "Provision IS Q4",
    riskScore: 68,
    flags: ["Montant très élevé", "Compte sensible"],
    status: "non_investigué",
    category: "amount"
  },
  {
    id: "OD-2025-00534",
    date: "2025-01-20",
    time: "17:55",
    user: "S.Dumont",
    userFullName: "Sophie Dumont", 
    department: "Finance",
    debitAccount: "261000",
    debitLabel: "Titres de participation",
    creditAccount: "451100",
    creditLabel: "Groupe - Comptes courants",
    amount: 2500000.00,
    description: "Augmentation K filiale",
    riskScore: 65,
    flags: ["Montant très élevé", "Intercompany"],
    status: "non_investigué",
    category: "interco"
  }
];

const flagDescriptions = {
  "Montant rond": "Montant se terminant par 000 - indicateur potentiel d'estimation ou fabrication",
  "Hors horaires": "Écriture passée en dehors des heures de bureau (avant 8h ou après 19h)",
  "Clôture": "Écriture passée dans les 5 derniers jours de la période",
  "Libellé vague": "Description peu informative ou générique",
  "Compte sensible": "Compte de provisions, charges exceptionnelles ou résultat",
  "Compte suspens": "Utilisation d'un compte d'attente ou transitoire",
  "Utilisateur inhabituel": "Utilisateur ne passant pas habituellement ce type d'écriture",
  "Intercompany": "Écriture impliquant des comptes groupe/intercompany",
  "Même compte D/C": "Même compte au débit et au crédit",
  "Juste sous seuil": "Montant légèrement inférieur à un seuil de validation",
  "Compte technique": "Écriture passée par un compte système/batch",
  "Cut-off": "Potentiel problème de séparation des exercices",
  "Exercice antérieur": "Impacte un exercice précédent",
  "Montant élevé": "Montant supérieur à 100K€",
  "Montant très élevé": "Montant supérieur à 500K€",
  "Fréquence élevée utilisateur": "Utilisateur passant un nombre anormal d'écritures manuelles",
  "Écriture récurrente": "Pattern d'écriture identifié comme récurrent et normal",
  "Compte bancaire": "Mouvement direct sur compte de trésorerie"
};

const categories = [
  { id: "all", label: "Toutes", count: manualEntries.length },
  { id: "timing", label: "Timing suspect", count: manualEntries.filter(e => e.category === "timing").length },
  { id: "amount", label: "Montant anormal", count: manualEntries.filter(e => e.category === "amount").length },
  { id: "account", label: "Compte à risque", count: manualEntries.filter(e => e.category === "account").length },
  { id: "interco", label: "Intercompany", count: manualEntries.filter(e => e.category === "interco").length },
  { id: "user", label: "Comportement utilisateur", count: manualEntries.filter(e => e.category === "user").length },
  { id: "pattern", label: "Pattern suspect", count: manualEntries.filter(e => e.category === "pattern").length },
];

export default function JournalEntryAnalysis() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [entries, setEntries] = useState(manualEntries);
  const [showExplanation, setShowExplanation] = useState(null);

  const filteredEntries = entries.filter(e => {
    const categoryMatch = selectedCategory === "all" || e.category === selectedCategory;
    const statusMatch = statusFilter === "all" || e.status === statusFilter;
    return categoryMatch && statusMatch;
  }).sort((a, b) => b.riskScore - a.riskScore);

  const updateStatus = (entryId, newStatus) => {
    setEntries(entries.map(e => 
      e.id === entryId ? { ...e, status: newStatus } : e
    ));
  };

  const getRiskColor = (score) => {
    if (score >= 85) return { bg: '#FEE2E2', text: '#DC2626', bar: '#DC2626' };
    if (score >= 70) return { bg: '#FEF3C7', text: '#D97706', bar: '#F59E0B' };
    if (score >= 50) return { bg: '#DBEAFE', text: '#2563EB', bar: '#3B82F6' };
    return { bg: '#D1FAE5', text: '#059669', bar: '#10B981' };
  };

  const getStatusStyle = (status) => {
    switch(status) {
      case 'non_investigué': return { bg: EY_COLORS.lighterGray, text: EY_COLORS.gray, label: 'Non investigué' };
      case 'en_cours': return { bg: '#FEF3C7', text: '#D97706', label: 'En cours' };
      case 'confirmé': return { bg: '#FEE2E2', text: '#DC2626', label: 'Confirmé' };
      case 'faux_positif': return { bg: '#D1FAE5', text: '#059669', label: 'Faux positif' };
      default: return { bg: EY_COLORS.lighterGray, text: EY_COLORS.gray, label: status };
    }
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  // Statistiques
  const totalAmount = filteredEntries.reduce((sum, e) => sum + e.amount, 0);
  const highRiskCount = filteredEntries.filter(e => e.riskScore >= 85).length;
  const pendingCount = filteredEntries.filter(e => e.status === 'non_investigué').length;
  const confirmedCount = entries.filter(e => e.status === 'confirmé').length;

  // Top users by risk
  const userRiskMap = {};
  entries.forEach(e => {
    if (!userRiskMap[e.user]) {
      userRiskMap[e.user] = { name: e.userFullName, count: 0, totalAmount: 0, avgScore: 0, scores: [] };
    }
    userRiskMap[e.user].count++;
    userRiskMap[e.user].totalAmount += e.amount;
    userRiskMap[e.user].scores.push(e.riskScore);
  });
  Object.keys(userRiskMap).forEach(u => {
    userRiskMap[u].avgScore = Math.round(userRiskMap[u].scores.reduce((a,b) => a+b, 0) / userRiskMap[u].scores.length);
  });
  const topUsers = Object.entries(userRiskMap)
    .sort((a, b) => b[1].avgScore - a[1].avgScore)
    .slice(0, 5);

  return (
    <>
      <Head>
        <title>Analyse OD / Écritures Manuelles | EY Audit</title>
        <meta name="description" content="Détection de fraude sur écritures manuelles" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen p-4 md:p-6" style={{ background: 'linear-gradient(135deg, #F0F0F5 0%, #FFFFFF 50%, #F0F0F5 100%)' }}>
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 flex items-center justify-center" style={{ backgroundColor: EY_COLORS.black }}>
                  <span className="text-xl font-bold" style={{ color: EY_COLORS.white }}>EY</span>
                  <div className="absolute -top-1 left-0 right-0 h-1 transform -skew-x-12" style={{ backgroundColor: EY_COLORS.yellow }}></div>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight" style={{ color: EY_COLORS.black }}>
                  Détection d'Anomalies - Écritures Manuelles
                </h1>
                <p className="text-sm" style={{ color: EY_COLORS.gray }}>
                  Analyse IA des OD et journal entries pour identification de fraudes potentielles
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
                ● Connecté SAP
              </span>
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Actualiser
              </button>
            </div>
          </div>
          <div className="h-1 w-24 mt-4" style={{ backgroundColor: EY_COLORS.yellow }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Écritures analysées</p>
              <p className="text-2xl font-bold mt-1" style={{ color: EY_COLORS.black }}>{filteredEntries.length}</p>
              <p className="text-xs" style={{ color: EY_COLORS.gray }}>Période : Janvier 2025</p>
            </div>
            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Montant total</p>
              <p className="text-2xl font-bold mt-1" style={{ color: EY_COLORS.black }}>{formatAmount(totalAmount)}</p>
              <p className="text-xs" style={{ color: EY_COLORS.gray }}>Écritures filtrées</p>
            </div>
            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: '#FEE2E2', border: '1px solid #FECACA' }}>
              <p className="text-xs font-medium" style={{ color: '#991B1B' }}>Risque élevé</p>
              <p className="text-2xl font-bold mt-1" style={{ color: '#DC2626' }}>{highRiskCount}</p>
              <p className="text-xs" style={{ color: '#991B1B' }}>Score ≥ 85</p>
            </div>
            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: '#FEF3C7', border: '1px solid #FDE68A' }}>
              <p className="text-xs font-medium" style={{ color: '#92400E' }}>À investiguer</p>
              <p className="text-2xl font-bold mt-1" style={{ color: '#D97706' }}>{pendingCount}</p>
              <p className="text-xs" style={{ color: '#92400E' }}>Non traités</p>
            </div>
            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Anomalies confirmées</p>
              <p className="text-2xl font-bold mt-1" style={{ color: '#DC2626' }}>{confirmedCount}</p>
              <p className="text-xs" style={{ color: EY_COLORS.gray }}>À documenter</p>
            </div>
          </div>

          {/* Filtres par catégorie */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  backgroundColor: selectedCategory === cat.id ? EY_COLORS.yellow : EY_COLORS.white,
                  color: EY_COLORS.black,
                  border: `1px solid ${selectedCategory === cat.id ? EY_COLORS.yellow : EY_COLORS.lightGray}`
                }}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>

          {/* Contenu principal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Liste des écritures */}
            <div className="lg:col-span-2">
              <div className="rounded-lg shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <div className="p-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${EY_COLORS.lightGray}` }}>
                  <div>
                    <h2 className="font-semibold" style={{ color: EY_COLORS.black }}>Écritures manuelles suspectes</h2>
                    <p className="text-xs mt-1" style={{ color: EY_COLORS.gray }}>Triées par score de risque décroissant</p>
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-lg text-sm"
                    style={{ border: `1px solid ${EY_COLORS.lightGray}` }}
                  >
                    <option value="all">Tous les statuts</option>
                    <option value="non_investigué">Non investigué</option>
                    <option value="en_cours">En cours</option>
                    <option value="confirmé">Confirmé</option>
                    <option value="faux_positif">Faux positif</option>
                  </select>
                </div>

                <div className="divide-y" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                  {filteredEntries.map((entry) => {
                    const riskColors = getRiskColor(entry.riskScore);
                    const statusStyle = getStatusStyle(entry.status);
                    const isSelected = selectedEntry?.id === entry.id;

                    return (
                      <div
                        key={entry.id}
                        onClick={() => setSelectedEntry(isSelected ? null : entry)}
                        className="p-4 cursor-pointer transition-all duration-200"
                        style={{
                          backgroundColor: isSelected ? EY_COLORS.yellowLight : 'transparent',
                          borderLeft: isSelected ? `4px solid ${EY_COLORS.yellow}` : '4px solid transparent'
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-mono" style={{ color: EY_COLORS.gray }}>{entry.id}</span>
                              <span className="text-xs" style={{ color: EY_COLORS.gray }}>•</span>
                              <span className="text-xs" style={{ color: EY_COLORS.gray }}>{entry.date} à {entry.time}</span>
                              <span
                                className="px-2 py-0.5 rounded text-xs"
                                style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}
                              >
                                {statusStyle.label}
                              </span>
                            </div>
                            <p className="text-sm font-medium mb-1" style={{ color: EY_COLORS.black }}>
                              {entry.debitAccount} → {entry.creditAccount}
                            </p>
                            <p className="text-xs mb-2" style={{ color: EY_COLORS.gray }}>
                              {entry.debitLabel} → {entry.creditLabel}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {entry.flags.slice(0, 3).map((flag, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 rounded text-xs cursor-help"
                                  style={{ backgroundColor: riskColors.bg, color: riskColors.text }}
                                  title={flagDescriptions[flag]}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShowExplanation(showExplanation === flag ? null : flag);
                                  }}
                                >
                                  {flag}
                                </span>
                              ))}
                              {entry.flags.length > 3 && (
                                <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.gray }}>
                                  +{entry.flags.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-lg font-bold" style={{ color: EY_COLORS.black }}>{formatAmount(entry.amount)}</p>
                            <div className="flex items-center gap-2 mt-1 justify-end">
                              <div className="w-16 h-2 rounded-full" style={{ backgroundColor: EY_COLORS.lighterGray }}>
                                <div
                                  className="h-2 rounded-full"
                                  style={{ width: `${entry.riskScore}%`, backgroundColor: riskColors.bar }}
                                ></div>
                              </div>
                              <span className="text-sm font-bold" style={{ color: riskColors.text }}>{entry.riskScore}</span>
                            </div>
                            <p className="text-xs mt-1" style={{ color: EY_COLORS.gray }}>{entry.user}</p>
                          </div>
                        </div>

                        {/* Détail étendu */}
                        {isSelected && (
                          <div className="mt-4 pt-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-xs font-medium mb-1" style={{ color: EY_COLORS.gray }}>Utilisateur</p>
                                <p className="text-sm" style={{ color: EY_COLORS.black }}>{entry.userFullName}</p>
                                <p className="text-xs" style={{ color: EY_COLORS.gray }}>{entry.department}</p>
                              </div>
                              <div>
                                <p className="text-xs font-medium mb-1" style={{ color: EY_COLORS.gray }}>Description</p>
                                <p className="text-sm" style={{ color: EY_COLORS.black }}>{entry.description}</p>
                              </div>
                            </div>

                            <div className="p-3 rounded-lg mb-4" style={{ backgroundColor: EY_COLORS.lighterGray }}>
                              <p className="text-xs font-medium mb-2" style={{ color: EY_COLORS.gray }}>
                                🤖 Analyse IA - Pourquoi cette écriture est-elle suspecte ?
                              </p>
                              <p className="text-sm" style={{ color: EY_COLORS.darkGray }}>
                                {entry.riskScore >= 85 
                                  ? `Cette écriture présente ${entry.flags.length} indicateurs de risque élevé. La combinaison ${entry.flags.slice(0,2).join(' + ')} est particulièrement préoccupante et justifie une investigation approfondie.`
                                  : entry.riskScore >= 70
                                  ? `Plusieurs éléments atypiques ont été détectés (${entry.flags.join(', ')}). Une vérification des pièces justificatives est recommandée.`
                                  : `Quelques indicateurs mineurs ont été relevés. Le risque global reste modéré mais une revue de routine est suggérée.`
                                }
                              </p>
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={(e) => { e.stopPropagation(); updateStatus(entry.id, 'en_cours'); }}
                                className="px-3 py-2 rounded-lg text-xs font-medium"
                                style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}
                              >
                                📋 Marquer en cours
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); updateStatus(entry.id, 'confirmé'); }}
                                className="px-3 py-2 rounded-lg text-xs font-medium"
                                style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}
                              >
                                🚨 Confirmer anomalie
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); updateStatus(entry.id, 'faux_positif'); }}
                                className="px-3 py-2 rounded-lg text-xs font-medium"
                                style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}
                              >
                                ✓ Faux positif
                              </button>
                              <button
                                className="px-3 py-2 rounded-lg text-xs font-medium ml-auto"
                                style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                              >
                                📄 Voir pièce jointe
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Panel latéral */}
            <div className="space-y-6">
              {/* Distribution des scores */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Distribution des risques</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Critique (85-100)', min: 85, max: 100, color: '#DC2626' },
                    { label: 'Élevé (70-84)', min: 70, max: 84, color: '#F59E0B' },
                    { label: 'Modéré (50-69)', min: 50, max: 69, color: '#3B82F6' },
                    { label: 'Faible (<50)', min: 0, max: 49, color: '#10B981' },
                  ].map(range => {
                    const count = entries.filter(e => e.riskScore >= range.min && e.riskScore <= range.max).length;
                    const pct = Math.round((count / entries.length) * 100);
                    return (
                      <div key={range.label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span style={{ color: EY_COLORS.darkGray }}>{range.label}</span>
                          <span style={{ color: EY_COLORS.gray }}>{count} ({pct}%)</span>
                        </div>
                        <div className="h-2 rounded-full" style={{ backgroundColor: EY_COLORS.lighterGray }}>
                          <div className="h-2 rounded-full" style={{ width: `${pct}%`, backgroundColor: range.color }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top utilisateurs à risque */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Utilisateurs à surveiller</h3>
                <div className="space-y-2">
                  {topUsers.map(([userId, data], idx) => (
                    <div
                      key={userId}
                      className="p-3 rounded-lg flex items-center justify-between"
                      style={{ backgroundColor: EY_COLORS.lighterGray }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ 
                            backgroundColor: data.avgScore >= 80 ? '#FEE2E2' : data.avgScore >= 65 ? '#FEF3C7' : EY_COLORS.lightGray,
                            color: data.avgScore >= 80 ? '#DC2626' : data.avgScore >= 65 ? '#D97706' : EY_COLORS.gray
                          }}
                        >
                          {idx + 1}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: EY_COLORS.black }}>{data.name}</p>
                          <p className="text-xs" style={{ color: EY_COLORS.gray }}>{data.count} écritures</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold" style={{ color: data.avgScore >= 80 ? '#DC2626' : data.avgScore >= 65 ? '#D97706' : EY_COLORS.gray }}>
                          {data.avgScore}
                        </p>
                        <p className="text-xs" style={{ color: EY_COLORS.gray }}>score moy.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Indicateurs de fraude */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Top indicateurs détectés</h3>
                <div className="space-y-2">
                  {Object.entries(
                    entries.flatMap(e => e.flags).reduce((acc, flag) => {
                      acc[flag] = (acc[flag] || 0) + 1;
                      return acc;
                    }, {})
                  )
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6)
                    .map(([flag, count]) => (
                      <div
                        key={flag}
                        className="flex items-center justify-between p-2 rounded"
                        style={{ backgroundColor: EY_COLORS.lighterGray }}
                      >
                        <span className="text-xs" style={{ color: EY_COLORS.darkGray }}>{flag}</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: EY_COLORS.yellow }}>
                          {count}
                        </span>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* Actions */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-3" style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}>
                    📊 Générer rapport d'audit
                  </button>
                  <button className="w-full px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-3" style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.darkGray }}>
                    📧 Envoyer alertes aux responsables
                  </button>
                  <button className="w-full px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-3" style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.darkGray }}>
                    ⬇️ Exporter vers Excel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto mt-6 pt-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
          <p className="text-xs text-center" style={{ color: EY_COLORS.gray }}>
            Building a better working world • Analyse basée sur 15 indicateurs de fraude • Dernière mise à jour : Février 2025
          </p>
        </div>
      </div>
    </>
  );
}
