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

// Données fictives réalistes
const sodConflicts = [
  {
    id: 1,
    functionA: "Création fournisseur",
    functionB: "Validation paiement",
    riskLevel: "critique",
    theoreticalCount: 12,
    actualCount: 5,
    users: [
      { name: "Jean Dupont", department: "Comptabilité", lastUsed: "2024-02-08", transactions: 23, amount: 156000 },
      { name: "Marie Martin", department: "Achats", lastUsed: "2024-02-05", transactions: 15, amount: 89000 },
      { name: "Pierre Durand", department: "Finance", lastUsed: "2024-01-28", transactions: 8, amount: 234000 },
      { name: "Sophie Bernard", department: "Comptabilité", lastUsed: "2024-02-09", transactions: 31, amount: 178000 },
      { name: "Luc Petit", department: "Achats", lastUsed: "2024-01-15", transactions: 4, amount: 45000 },
    ]
  },
  {
    id: 2,
    functionA: "Saisie commande",
    functionB: "Réception marchandise",
    riskLevel: "majeur",
    theoreticalCount: 8,
    actualCount: 3,
    users: [
      { name: "Antoine Leroy", department: "Logistique", lastUsed: "2024-02-07", transactions: 45, amount: 67000 },
      { name: "Claire Moreau", department: "Achats", lastUsed: "2024-02-01", transactions: 12, amount: 34000 },
      { name: "Thomas Girard", department: "Logistique", lastUsed: "2024-01-20", transactions: 6, amount: 23000 },
    ]
  },
  {
    id: 3,
    functionA: "Modification RIB",
    functionB: "Exécution virement",
    riskLevel: "critique",
    theoreticalCount: 4,
    actualCount: 2,
    users: [
      { name: "Isabelle Roux", department: "Trésorerie", lastUsed: "2024-02-06", transactions: 7, amount: 890000 },
      { name: "François Blanc", department: "Finance", lastUsed: "2024-01-30", transactions: 3, amount: 1250000 },
    ]
  },
  {
    id: 4,
    functionA: "Saisie facture",
    functionB: "Validation facture",
    riskLevel: "majeur",
    theoreticalCount: 15,
    actualCount: 6,
    users: [
      { name: "Nathalie Simon", department: "Comptabilité", lastUsed: "2024-02-08", transactions: 89, amount: 234000 },
      { name: "Michel Laurent", department: "Comptabilité", lastUsed: "2024-02-04", transactions: 56, amount: 178000 },
      { name: "Céline Dubois", department: "Finance", lastUsed: "2024-01-25", transactions: 23, amount: 67000 },
      { name: "Philippe Morel", department: "Comptabilité", lastUsed: "2024-02-09", transactions: 102, amount: 345000 },
      { name: "Valérie Garcia", department: "Achats", lastUsed: "2024-01-18", transactions: 34, amount: 89000 },
      { name: "David Martinez", department: "Finance", lastUsed: "2024-02-02", transactions: 45, amount: 123000 },
    ]
  },
  {
    id: 5,
    functionA: "Gestion utilisateurs",
    functionB: "Validation transactions",
    riskLevel: "critique",
    theoreticalCount: 3,
    actualCount: 1,
    users: [
      { name: "Admin Système", department: "DSI", lastUsed: "2024-02-09", transactions: 156, amount: 0 },
    ]
  },
  {
    id: 6,
    functionA: "Création article",
    functionB: "Ajustement stock",
    riskLevel: "modéré",
    theoreticalCount: 10,
    actualCount: 4,
    users: [
      { name: "Julie Lefevre", department: "Supply Chain", lastUsed: "2024-02-03", transactions: 34, amount: 45000 },
      { name: "Nicolas Robert", department: "Logistique", lastUsed: "2024-01-29", transactions: 21, amount: 32000 },
      { name: "Emilie Richard", department: "Supply Chain", lastUsed: "2024-02-07", transactions: 56, amount: 78000 },
      { name: "Olivier Petit", department: "Production", lastUsed: "2024-01-12", transactions: 8, amount: 12000 },
    ]
  },
  {
    id: 7,
    functionA: "Modification prix",
    functionB: "Validation vente",
    riskLevel: "majeur",
    theoreticalCount: 6,
    actualCount: 2,
    users: [
      { name: "Caroline Hubert", department: "Commercial", lastUsed: "2024-02-05", transactions: 67, amount: 890000 },
      { name: "Sébastien Perrin", department: "ADV", lastUsed: "2024-01-22", transactions: 23, amount: 234000 },
    ]
  },
  {
    id: 8,
    functionA: "Clôture période",
    functionB: "Passation écritures",
    riskLevel: "modéré",
    theoreticalCount: 5,
    actualCount: 2,
    users: [
      { name: "Audrey Fontaine", department: "Comptabilité", lastUsed: "2024-01-31", transactions: 12, amount: 0 },
      { name: "Jérôme Chevalier", department: "Finance", lastUsed: "2024-01-31", transactions: 8, amount: 0 },
    ]
  },
];

const entities = ["Toutes", "Filiale France", "Filiale Allemagne", "Filiale UK", "BU Retail", "BU Corporate", "Holding"];
const riskLevels = ["Tous", "critique", "majeur", "modéré"];
const periods = ["12 derniers mois", "6 derniers mois", "3 derniers mois", "Mois en cours"];

export default function SoDDashboard() {
  const [selectedEntity, setSelectedEntity] = useState("Toutes");
  const [selectedRisk, setSelectedRisk] = useState("Tous");
  const [selectedPeriod, setSelectedPeriod] = useState("12 derniers mois");
  const [selectedConflict, setSelectedConflict] = useState(null);
  const [viewMode, setViewMode] = useState("matrix"); // matrix ou list

  const filteredConflicts = sodConflicts.filter(c => 
    selectedRisk === "Tous" || c.riskLevel === selectedRisk
  );

  const getRiskColor = (level) => {
    switch(level) {
      case 'critique': return { bg: '#FEE2E2', text: '#DC2626', badge: '#DC2626' };
      case 'majeur': return { bg: '#FEF3C7', text: '#D97706', badge: '#F59E0B' };
      case 'modéré': return { bg: '#DBEAFE', text: '#2563EB', badge: '#3B82F6' };
      default: return { bg: '#F3F4F6', text: '#6B7280', badge: '#9CA3AF' };
    }
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const totalTheoreticalConflicts = filteredConflicts.reduce((sum, c) => sum + c.theoreticalCount, 0);
  const totalActualConflicts = filteredConflicts.reduce((sum, c) => sum + c.actualCount, 0);
  const totalUsers = filteredConflicts.reduce((sum, c) => sum + c.users.length, 0);
  const criticalCount = filteredConflicts.filter(c => c.riskLevel === 'critique').length;

  return (
    <>
      <Head>
        <title>Analyse SoD | EY Audit Interne</title>
        <meta name="description" content="Dashboard de séparation des tâches" />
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
                <h1 className="text-xl font-bold tracking-tight" style={{ color: EY_COLORS.black }}>Analyse Séparation des Tâches (SoD)</h1>
                <p className="text-sm" style={{ color: EY_COLORS.gray }}>Détection des conflits et analyse des risques d accès</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('matrix')}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  backgroundColor: viewMode === 'matrix' ? EY_COLORS.yellow : EY_COLORS.white,
                  color: EY_COLORS.black,
                  border: `1px solid ${viewMode === 'matrix' ? EY_COLORS.yellow : EY_COLORS.lightGray}`
                }}
              >
                Vue Matrice
              </button>
              <button
                onClick={() => setViewMode('list')}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  backgroundColor: viewMode === 'list' ? EY_COLORS.yellow : EY_COLORS.white,
                  color: EY_COLORS.black,
                  border: `1px solid ${viewMode === 'list' ? EY_COLORS.yellow : EY_COLORS.lightGray}`
                }}
              >
                Vue Liste
              </button>
            </div>
          </div>
          <div className="h-1 w-24 mt-4" style={{ backgroundColor: EY_COLORS.yellow }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Conflits Théoriques</p>
                  <p className="text-2xl font-bold mt-1" style={{ color: EY_COLORS.black }}>{totalTheoreticalConflicts}</p>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: EY_COLORS.lighterGray }}>
                  <svg className="w-5 h-5" style={{ color: EY_COLORS.gray }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: EY_COLORS.gray }}>Droits attribués en conflit</p>
            </div>

            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Conflits Avérés</p>
                  <p className="text-2xl font-bold mt-1" style={{ color: '#DC2626' }}>{totalActualConflicts}</p>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
                  <svg className="w-5 h-5" style={{ color: '#DC2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: EY_COLORS.gray }}>Droits effectivement utilisés</p>
            </div>

            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Utilisateurs à Risque</p>
                  <p className="text-2xl font-bold mt-1" style={{ color: EY_COLORS.black }}>{totalUsers}</p>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
                  <svg className="w-5 h-5" style={{ color: '#D97706' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: EY_COLORS.gray }}>Avec conflits actifs</p>
            </div>

            <div className="rounded-lg p-4 shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium" style={{ color: EY_COLORS.gray }}>Conflits Critiques</p>
                  <p className="text-2xl font-bold mt-1" style={{ color: '#DC2626' }}>{criticalCount}</p>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
                  <svg className="w-5 h-5" style={{ color: '#DC2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: EY_COLORS.gray }}>Priorité haute</p>
            </div>
          </div>

          {/* Filtres */}
          <div className="rounded-lg p-4 shadow-sm mb-6" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: EY_COLORS.gray }}>Entité</label>
                <select
                  value={selectedEntity}
                  onChange={(e) => setSelectedEntity(e.target.value)}
                  className="px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ border: `1px solid ${EY_COLORS.lightGray}`, color: EY_COLORS.darkGray, minWidth: '160px' }}
                >
                  {entities.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: EY_COLORS.gray }}>Niveau de risque</label>
                <select
                  value={selectedRisk}
                  onChange={(e) => setSelectedRisk(e.target.value)}
                  className="px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ border: `1px solid ${EY_COLORS.lightGray}`, color: EY_COLORS.darkGray, minWidth: '140px' }}
                >
                  {riskLevels.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: EY_COLORS.gray }}>Période</label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ border: `1px solid ${EY_COLORS.lightGray}`, color: EY_COLORS.darkGray, minWidth: '160px' }}
                >
                  {periods.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="ml-auto">
                <button
                  className="px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                  style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Exporter
                </button>
              </div>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Liste des conflits */}
            <div className="lg:col-span-2">
              <div className="rounded-lg shadow-sm" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <div className="p-4" style={{ borderBottom: `1px solid ${EY_COLORS.lightGray}` }}>
                  <h2 className="font-semibold" style={{ color: EY_COLORS.black }}>Conflits de Séparation des Tâches</h2>
                  <p className="text-xs mt-1" style={{ color: EY_COLORS.gray }}>Cliquez sur un conflit pour voir le détail des utilisateurs</p>
                </div>
                <div className="divide-y" style={{ borderColor: EY_COLORS.lighterGray }}>
                  {filteredConflicts.map((conflict) => {
                    const riskColors = getRiskColor(conflict.riskLevel);
                    const isSelected = selectedConflict?.id === conflict.id;
                    return (
                      <div
                        key={conflict.id}
                        onClick={() => setSelectedConflict(isSelected ? null : conflict)}
                        className="p-4 cursor-pointer transition-all duration-200"
                        style={{
                          backgroundColor: isSelected ? EY_COLORS.yellowLight : 'transparent',
                          borderLeft: isSelected ? `4px solid ${EY_COLORS.yellow}` : '4px solid transparent'
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span
                                className="px-2 py-0.5 rounded text-xs font-medium"
                                style={{ backgroundColor: riskColors.bg, color: riskColors.text }}
                              >
                                {conflict.riskLevel.toUpperCase()}
                              </span>
                              <span className="text-xs" style={{ color: EY_COLORS.gray }}>
                                {conflict.actualCount} utilisateur(s) actif(s) / {conflict.theoreticalCount} théoriques
                              </span>
                            </div>
                            <p className="font-medium text-sm" style={{ color: EY_COLORS.black }}>
                              {conflict.functionA} <span style={{ color: EY_COLORS.gray }}>↔</span> {conflict.functionB}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <p className="text-xs" style={{ color: EY_COLORS.gray }}>Score risque</p>
                              <p className="font-bold" style={{ color: riskColors.badge }}>
                                {conflict.riskLevel === 'critique' ? '95' : conflict.riskLevel === 'majeur' ? '75' : '50'}/100
                              </p>
                            </div>
                            <svg
                              className="w-5 h-5 transition-transform"
                              style={{ color: EY_COLORS.gray, transform: isSelected ? 'rotate(180deg)' : 'rotate(0deg)' }}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>

                        {/* Détail des utilisateurs (affiché si sélectionné) */}
                        {isSelected && (
                          <div className="mt-4 pt-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
                            <p className="text-xs font-medium mb-3" style={{ color: EY_COLORS.gray }}>
                              Utilisateurs ayant exploité ce conflit :
                            </p>
                            <div className="space-y-2">
                              {conflict.users.map((user, idx) => (
                                <div
                                  key={idx}
                                  className="p-3 rounded-lg flex items-center justify-between"
                                  style={{ backgroundColor: EY_COLORS.lighterGray }}
                                >
                                  <div className="flex items-center gap-3">
                                    <div
                                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                                      style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                                    >
                                      {user.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium" style={{ color: EY_COLORS.black }}>{user.name}</p>
                                      <p className="text-xs" style={{ color: EY_COLORS.gray }}>{user.department}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-4 text-right">
                                    <div>
                                      <p className="text-xs" style={{ color: EY_COLORS.gray }}>Transactions</p>
                                      <p className="text-sm font-medium" style={{ color: EY_COLORS.black }}>{user.transactions}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs" style={{ color: EY_COLORS.gray }}>Montant</p>
                                      <p className="text-sm font-medium" style={{ color: EY_COLORS.black }}>{formatAmount(user.amount)}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs" style={{ color: EY_COLORS.gray }}>Dernière utilisation</p>
                                      <p className="text-sm font-medium" style={{ color: EY_COLORS.black }}>{user.lastUsed}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-4 flex gap-2">
                              <button
                                className="px-3 py-2 rounded-lg text-xs font-medium"
                                style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                              >
                                Générer recommandation
                              </button>
                              <button
                                className="px-3 py-2 rounded-lg text-xs font-medium"
                                style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.darkGray, border: `1px solid ${EY_COLORS.lightGray}` }}
                              >
                                Exporter détail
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

            {/* Panel latéral - Synthèse */}
            <div className="space-y-6">
              {/* Répartition par criticité */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Répartition par criticité</h3>
                <div className="space-y-3">
                  {['critique', 'majeur', 'modéré'].map(level => {
                    const count = filteredConflicts.filter(c => c.riskLevel === level).length;
                    const percentage = Math.round((count / filteredConflicts.length) * 100) || 0;
                    const colors = getRiskColor(level);
                    return (
                      <div key={level}>
                        <div className="flex justify-between text-xs mb-1">
                          <span style={{ color: EY_COLORS.darkGray }}>{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                          <span style={{ color: EY_COLORS.gray }}>{count} conflits ({percentage}%)</span>
                        </div>
                        <div className="h-2 rounded-full" style={{ backgroundColor: EY_COLORS.lighterGray }}>
                          <div
                            className="h-2 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%`, backgroundColor: colors.badge }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top départements à risque */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Top départements à risque</h3>
                <div className="space-y-2">
                  {[
                    { name: 'Comptabilité', count: 8, risk: 'high' },
                    { name: 'Finance', count: 5, risk: 'high' },
                    { name: 'Achats', count: 4, risk: 'medium' },
                    { name: 'Logistique', count: 3, risk: 'medium' },
                    { name: 'Trésorerie', count: 2, risk: 'high' },
                  ].map((dept, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-lg"
                      style={{ backgroundColor: EY_COLORS.lighterGray }}
                    >
                      <span className="text-sm" style={{ color: EY_COLORS.darkGray }}>{dept.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium" style={{ color: EY_COLORS.black }}>{dept.count}</span>
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: dept.risk === 'high' ? '#DC2626' : '#F59E0B' }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions rapides */}
              <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
                <h3 className="font-semibold mb-4" style={{ color: EY_COLORS.black }}>Actions rapides</h3>
                <div className="space-y-2">
                  <button
                    className="w-full px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-3 transition-all"
                    style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Générer rapport complet
                  </button>
                  <button
                    className="w-full px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-3 transition-all"
                    style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.darkGray }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Lancer analyse complète
                  </button>
                  <button
                    className="w-full px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-3 transition-all"
                    style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.darkGray }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Planifier revue périodique
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto mt-6 pt-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
          <p className="text-xs text-center" style={{ color: EY_COLORS.gray }}>
            Building a better working world
          </p>
        </div>
      </div>
    </>
  );
}
