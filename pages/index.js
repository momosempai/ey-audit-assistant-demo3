import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const EY_COLORS = {
  yellow: '#FFE600',
  black: '#2E2E38',
  darkGray: '#333333',
  gray: '#747480',
  lightGray: '#C4C4CD',
  lighterGray: '#F0F0F5',
  white: '#FFFFFF',
};

const demos = [
  {
    id: 1,
    title: "Assistant Documentaire IA",
    description: "Interrogez votre référentiel d'audit en langage naturel. Accédez instantanément aux procédures, politiques et rapports de missions.",
    href: "/demo1-assistant",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    features: ["Recherche sémantique", "Citations des sources", "Indicateur de confiance"]
  },
  {
    id: 2,
    title: "Analyse Séparation des Tâches (SoD)",
    description: "Détectez les conflits de séparation des tâches et identifiez les utilisateurs à risque avec une analyse des droits effectivement utilisés.",
    href: "/demo2-sod",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["Conflits théoriques vs avérés", "Score de risque", "Détail par utilisateur"]
  },
  {
    id: 3,
    title: "Détection d'Anomalies Financières",
    description: "Identifiez les transactions atypiques dans vos flux financiers grâce à l'analyse intelligente des patterns et comportements.",
    href: "/demo3-anomalies",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    features: ["Scoring anomalies", "Catégorisation auto", "Investigation guidée"],
    comingSoon: false
  },
  {
    id: 4,
    title: "Benchmark Inter-Entités",
    description: "Comparez les pratiques de contrôle entre vos filiales et identifiez les bonnes pratiques transférables.",
    href: "/demo4-benchmark",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["Vue comparative", "Radar de maturité", "Transfert bonnes pratiques"],
    comingSoon: true
  }
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Démos IA Audit Interne | EY</title>
        <meta name="description" content="Démonstrations des solutions IA pour l'audit interne" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #F0F0F5 0%, #FFFFFF 50%, #F0F0F5 100%)' }}>
        {/* Header */}
        <div className="py-8 px-4" style={{ backgroundColor: EY_COLORS.black }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 flex items-center justify-center">
                  <span className="text-3xl font-bold" style={{ color: EY_COLORS.white }}>EY</span>
                  <div className="absolute -top-1 left-0 right-0 h-1.5 transform -skew-x-12" style={{ backgroundColor: EY_COLORS.yellow }}></div>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: EY_COLORS.white }}>Solutions IA pour l Audit Interne</h1>
                <p className="text-sm mt-1" style={{ color: EY_COLORS.lightGray }}>Démonstrations interactives</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: EY_COLORS.black }}>
              Transformez votre fonction audit avec l IA
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: EY_COLORS.gray }}>
              Découvrez comment l intelligence artificielle peut améliorer l efficacité, 
              la couverture des risques et la valeur stratégique de l audit interne.
            </p>
          </div>

          {/* Grille des démos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {demos.map((demo) => (
              <div
                key={demo.id}
                className="rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg"
                style={{ 
                  backgroundColor: EY_COLORS.white, 
                  border: `1px solid ${EY_COLORS.lightGray}`,
                  opacity: demo.comingSoon ? 0.7 : 1
                }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                    >
                      {demo.icon}
                    </div>
                    {demo.comingSoon && (
                      <span 
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.gray }}
                      >
                        Bientôt disponible
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2" style={{ color: EY_COLORS.black }}>
                    {demo.title}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: EY_COLORS.gray }}>
                    {demo.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {demo.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded text-xs"
                        style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.darkGray }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {demo.comingSoon ? (
                    <button
                      disabled
                      className="w-full py-3 rounded-lg text-sm font-medium"
                      style={{ backgroundColor: EY_COLORS.lighterGray, color: EY_COLORS.gray }}
                    >
                      Prochainement
                    </button>
                  ) : (
                    <Link href={demo.href}>
                      <button
                        className="w-full py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all hover:opacity-90"
                        style={{ backgroundColor: EY_COLORS.yellow, color: EY_COLORS.black }}
                      >
                        Voir la démo
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Section valeur */}
          <div className="mt-16 rounded-xl p-8" style={{ backgroundColor: EY_COLORS.black }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2" style={{ color: EY_COLORS.yellow }}>-40%</div>
                <p className="text-sm" style={{ color: EY_COLORS.lightGray }}>Temps de préparation des missions</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2" style={{ color: EY_COLORS.yellow }}>100%</div>
                <p className="text-sm" style={{ color: EY_COLORS.lightGray }}>Couverture des transactions</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2" style={{ color: EY_COLORS.yellow }}>x3</div>
                <p className="text-sm" style={{ color: EY_COLORS.lightGray }}>Détection des anomalies</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="py-6 px-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
          <p className="text-xs text-center" style={{ color: EY_COLORS.gray }}>
            Building a better working world
          </p>
        </div>
      </div>
    </>
  );
}
