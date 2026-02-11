import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

const EY_COLORS = {
  yellow: '#FFE600',
  yellowLight: '#FFF176',
  yellowDark: '#CCBA00',
  black: '#2E2E38',
  darkGray: '#333333',
  gray: '#747480',
  lightGray: '#C4C4CD',
  lighterGray: '#F0F0F5',
  white: '#FFFFFF',
};

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "Quels sont les contrôles clés du processus achats ?",
    "Résume la politique de délégation de signature",
    "Quels constats ont été relevés sur le processus achats lors des 3 dernières missions ?",
    "Quelle est la procédure de validation des fournisseurs ?"
  ];

  const documentReferences = {
    "Procédure Achats v2.3": { date: "Mars 2024", type: "Procédure", pages: 34 },
    "Rapport d'audit - Cycle Fournisseurs": { date: "Juin 2023", type: "Rapport", pages: 28 },
    "Politique de Contrôle Interne Groupe": { date: "Janvier 2024", type: "Politique", pages: 56 },
    "Matrice des Contrôles Clés": { date: "Février 2024", type: "Référentiel", pages: 12 },
    "Rapport d'audit - Processus P2P": { date: "Novembre 2023", type: "Rapport", pages: 31 },
    "Charte de Délégation de Pouvoirs": { date: "Décembre 2023", type: "Politique", pages: 18 }
  };

  const simulatedResponses = {
    "Quels sont les contrôles clés du processus achats ?": {
      answer: `Le processus achats repose sur 7 contrôles clés identifiés dans le référentiel groupe :

1. Validation des demandes d'achat
Toute demande d'achat supérieure à 5 000€ doit être validée par le responsable budgétaire avant transmission aux achats.

2. Consultation fournisseurs
Obligation de mise en concurrence pour tout achat > 10 000€ (minimum 3 devis documentés).

3. Contrôle de la séparation des tâches
Le demandeur ne peut pas être le validateur de sa propre commande.

4. Réception des marchandises
Contrôle systématique à réception avec rapprochement bon de commande / bon de livraison.

5. Rapprochement facture / commande / réception
Three-way matching obligatoire avant mise en paiement.

6. Validation des paiements
Double signature requise pour tout paiement > 50 000€.

7. Revue des fournisseurs inactifs
Revue trimestrielle des comptes fournisseurs sans mouvement depuis 12 mois.`,
      sources: [
        { doc: "Matrice des Contrôles Clés", page: "3-5", relevance: 95 },
        { doc: "Procédure Achats v2.3", page: "12-18", relevance: 88 },
        { doc: "Politique de Contrôle Interne Groupe", page: "23-24", relevance: 72 }
      ],
      confidence: 94
    },
    "Résume la politique de délégation de signature": {
      answer: `La Charte de Délégation de Pouvoirs (mise à jour décembre 2023) définit les règles suivantes :

Principes généraux
• Toute délégation doit être formalisée par écrit et signée par le délégant et le délégataire
• Une délégation ne peut excéder les pouvoirs propres du délégant
• La subdélégation est autorisée uniquement si explicitement prévue

Seuils de validation financière
• N-3 (Manager) : Engagement max 25 000€ | Paiement max 10 000€
• N-2 (Directeur) : Engagement max 100 000€ | Paiement max 50 000€
• N-1 (DG Adjoint) : Engagement max 500 000€ | Paiement max 250 000€
• DG : Engagement illimité | Paiement max 1 000 000€
• Conseil : Paiement > 1 000 000€

Points d'attention
• Les délégations doivent être revues annuellement
• Un registre centralisé est maintenu par la Direction Juridique
• Toute modification doit être notifiée sous 48h aux systèmes concernés`,
      sources: [
        { doc: "Charte de Délégation de Pouvoirs", page: "4-8", relevance: 98 },
        { doc: "Politique de Contrôle Interne Groupe", page: "31-33", relevance: 65 }
      ],
      confidence: 96
    },
    "Quels constats ont été relevés sur le processus achats lors des 3 dernières missions ?": {
      answer: `Synthèse des 12 constats relevés sur les 3 dernières missions d'audit du processus achats :

Mission Juin 2023 - Cycle Fournisseurs (4 constats)
🔴 Critique : Absence de revue des accès au module achats depuis 18 mois
🟠 Majeur : 23% des commandes > 10K€ sans mise en concurrence documentée
🟡 Modéré : Délai moyen de traitement des litiges fournisseurs de 45 jours
🟡 Modéré : Absence de formalisation des critères d'évaluation fournisseurs

Mission Novembre 2023 - Processus P2P (5 constats)
🟠 Majeur : 8 cas de commandes validées a posteriori (après réception)
🟠 Majeur : Séparation des tâches non respectée pour 3 utilisateurs
🟡 Modéré : Rapprochement automatique désactivé pour 2 sociétés du groupe
🟡 Modéré : Seuils de validation non mis à jour suite à réorganisation
🟢 Mineur : Documentation procédurale non actualisée (version 2021)

Mission Février 2024 - Suivi recommandations (3 constats)
🟠 Majeur : 2 recommandations critiques de 2023 toujours non soldées
🟡 Modéré : Plan d'action incomplet sur la revue des accès
🟢 Mineur : Indicateurs de suivi non formalisés

Tendance : Le processus achats représente 35% des constats majeurs et critiques sur les 2 dernières années.`,
      sources: [
        { doc: "Rapport d'audit - Cycle Fournisseurs", page: "15-22", relevance: 96 },
        { doc: "Rapport d'audit - Processus P2P", page: "8-19", relevance: 94 },
        { doc: "Matrice des Contrôles Clés", page: "7", relevance: 45 }
      ],
      confidence: 92
    },
    "Quelle est la procédure de validation des fournisseurs ?": {
      answer: `La procédure de validation des fournisseurs (Procédure Achats v2.3, section 4) définit un processus en 5 étapes :

Étape 1 : Demande de référencement
• Formulaire standard complété par l'acheteur
• Documents obligatoires : Kbis < 3 mois, RIB, attestations fiscales et sociales
• Pour fournisseurs étrangers : documents équivalents certifiés

Étape 2 : Due diligence
• Vérification via base externe (Creditsafe, Ellisphere)
• Contrôle liste sanctions internationales
• Score financier minimum requis : 40/100

Étape 3 : Validation hiérarchique
• < 50K€/an prévisionnel : Responsable Achats
• 50K€ - 500K€/an : Directeur Achats
• > 500K€/an : Comité Achats (réunion mensuelle)

Étape 4 : Création dans le SI
• Saisie par équipe Master Data uniquement
• Double validation requise avant activation
• Délai standard : 5 jours ouvrés

Étape 5 : Revue périodique
• Réévaluation annuelle des fournisseurs stratégiques
• Revue trimestrielle des scores financiers
• Désactivation automatique après 24 mois sans commande

Point de vigilance : Le rapport de novembre 2023 a relevé 3 cas de non-respect de la due diligence pour des fournisseurs créés en urgence.`,
      sources: [
        { doc: "Procédure Achats v2.3", page: "21-26", relevance: 97 },
        { doc: "Rapport d'audit - Processus P2P", page: "11", relevance: 58 }
      ],
      confidence: 91
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    setTimeout(() => {
      setMessages([{
        type: 'assistant',
        content: "Bonjour ! Je suis votre assistant d'analyse documentaire. J'ai accès à l'ensemble du référentiel d'audit : procédures, politiques, rapports de missions et matrices de contrôles.\n\nComment puis-je vous aider aujourd'hui ?",
        sources: [],
        confidence: null,
        timestamp: new Date()
      }]);
    }, 500);
  }, []);

  const handleSendMessage = async (question) => {
    const messageText = question || inputValue;
    if (!messageText.trim()) return;

    const userMessage = {
      type: 'user',
      content: messageText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

    const response = simulatedResponses[messageText] || {
      answer: `J'ai analysé la base documentaire concernant votre question.\n\nJe n'ai pas trouvé d'information spécifique correspondant exactement à cette requête dans les documents disponibles. Je vous suggère de :\n\n1. Reformuler votre question avec des termes plus précis\n2. Consulter directement les documents de référence\n3. Contacter l'équipe Contrôle Interne pour plus d'informations`,
      sources: [
        { doc: "Politique de Contrôle Interne Groupe", page: "1-56", relevance: 35 }
      ],
      confidence: 45
    };

    const assistantMessage = {
      type: 'assistant',
      content: response.answer,
      sources: response.sources,
      confidence: response.confidence,
      timestamp: new Date()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, assistantMessage]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 85) return '#10B981';
    if (confidence >= 60) return '#F59E0B';
    return '#EF4444';
  };

  const getConfidenceLabel = (confidence) => {
    if (confidence >= 85) return 'Confiance élevée';
    if (confidence >= 60) return 'Confiance moyenne';
    return 'Confiance faible';
  };

  const getDocTypeColor = (type) => {
    switch(type) {
      case 'Rapport': return { bg: '#FFF3E0', color: '#E65100' };
      case 'Procédure': return { bg: '#E3F2FD', color: '#1565C0' };
      case 'Politique': return { bg: '#F3E5F5', color: '#7B1FA2' };
      default: return { bg: '#E8F5E9', color: '#2E7D32' };
    }
  };

  return (
    <>
      <Head>
        <title>Assistant Documentaire IA | EY Audit Interne</title>
        <meta name="description" content="Démo assistant IA pour audit interne" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen p-4 md:p-8" style={{ background: 'linear-gradient(135deg, #F0F0F5 0%, #FFFFFF 50%, #F0F0F5 100%)' }}>
        {/* Header */}
        <div className="max-w-6xl mx-auto mb-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="relative">
              <div className="w-14 h-14 flex items-center justify-center" style={{ backgroundColor: EY_COLORS.black }}>
                <span className="text-2xl font-bold" style={{ color: EY_COLORS.white }}>EY</span>
                <div className="absolute -top-1 left-0 right-0 h-1 transform -skew-x-12" style={{ backgroundColor: EY_COLORS.yellow }}></div>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight" style={{ color: EY_COLORS.black }}>Assistant Documentaire IA</h1>
              <p className="text-sm" style={{ color: EY_COLORS.gray }}>Interrogez votre référentiel d audit en langage naturel</p>
            </div>
          </div>
          <div className="h-1 w-32 mt-4" style={{ backgroundColor: EY_COLORS.yellow }}></div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Documents */}
            <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: EY_COLORS.black }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                </svg>
                Base documentaire
              </h3>
              <div className="space-y-2">
                {Object.entries(documentReferences).map(([name, info]) => {
                  const colors = getDocTypeColor(info.type);
                  return (
                    <div
                      key={name}
                      onClick={() => setSelectedDoc(selectedDoc === name ? null : name)}
                      className="p-3 rounded-lg cursor-pointer transition-all duration-200"
                      style={{ 
                        backgroundColor: selectedDoc === name ? '#FFF9E0' : EY_COLORS.lighterGray,
                        border: selectedDoc === name ? `2px solid ${EY_COLORS.yellow}` : '2px solid transparent'
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <div 
                          className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: colors.bg, color: colors.color }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate" style={{ color: EY_COLORS.black }}>{name}</p>
                          <p className="text-xs" style={{ color: EY_COLORS.gray }}>{info.date} • {info.pages} pages</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Questions suggérées */}
            <div className="rounded-lg shadow-sm p-4" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}` }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: EY_COLORS.black }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Questions suggérées
              </h3>
              <div className="space-y-2">
                {suggestedQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(question)}
                    className="w-full text-left p-3 rounded-lg transition-all duration-200"
                    style={{ 
                      backgroundColor: EY_COLORS.lighterGray,
                      border: `1px solid ${EY_COLORS.lightGray}`
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#FFF9E0';
                      e.currentTarget.style.borderColor = EY_COLORS.yellow;
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = EY_COLORS.lighterGray;
                      e.currentTarget.style.borderColor = EY_COLORS.lightGray;
                    }}
                  >
                    <p className="text-xs" style={{ color: EY_COLORS.darkGray }}>{question}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <div className="rounded-lg shadow-sm flex flex-col" style={{ backgroundColor: EY_COLORS.white, border: `1px solid ${EY_COLORS.lightGray}`, height: '700px' }}>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((message, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div 
                      className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: message.type === 'user' ? EY_COLORS.darkGray : EY_COLORS.black }}
                    >
                      {message.type === 'user' ? (
                        <svg className="w-5 h-5" style={{ color: EY_COLORS.white }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      ) : (
                        <span className="text-xs font-bold" style={{ color: EY_COLORS.white }}>EY</span>
                      )}
                    </div>

                    <div className={`flex-1 ${message.type === 'user' ? 'text-right' : ''}`} style={{ maxWidth: '85%' }}>
                      <div 
                        className="inline-block rounded-lg px-5 py-4 text-left"
                        style={{
                          backgroundColor: message.type === 'user' ? EY_COLORS.black : EY_COLORS.lighterGray,
                          color: message.type === 'user' ? EY_COLORS.white : EY_COLORS.darkGray,
                          border: message.type === 'user' ? 'none' : `1px solid ${EY_COLORS.lightGray}`
                        }}
                      >
                        <div className="text-sm leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </div>
                      </div>

                      {message.type === 'assistant' && message.sources && message.sources.length > 0 && (
                        <div className="mt-3 space-y-2 text-left">
                          {message.confidence && (
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-2 h-2 rounded-full" 
                                style={{ backgroundColor: getConfidenceColor(message.confidence) }}
                              ></div>
                              <span className="text-xs" style={{ color: EY_COLORS.gray }}>
                                {getConfidenceLabel(message.confidence)} ({message.confidence}%)
                              </span>
                            </div>
                          )}
                          
                          <div className="flex flex-wrap gap-2">
                            {message.sources.map((source, sidx) => (
                              <div
                                key={sidx}
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded shadow-sm cursor-pointer"
                                style={{ 
                                  backgroundColor: EY_COLORS.white,
                                  border: `1px solid ${EY_COLORS.lightGray}`
                                }}
                              >
                                <svg className="w-3.5 h-3.5" style={{ color: EY_COLORS.yellow }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="text-xs" style={{ color: EY_COLORS.darkGray }}>{source.doc}</span>
                                <span className="text-xs" style={{ color: EY_COLORS.gray }}>p.{source.page}</span>
                                <div className="flex items-center gap-1 pl-2" style={{ borderLeft: `1px solid ${EY_COLORS.lightGray}` }}>
                                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#4CAF50' }}></div>
                                  <span className="text-xs" style={{ color: EY_COLORS.gray }}>{source.relevance}%</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-right' : ''}`} style={{ color: EY_COLORS.gray }}>
                        {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded flex items-center justify-center" style={{ backgroundColor: EY_COLORS.black }}>
                      <span className="text-xs font-bold" style={{ color: EY_COLORS.white }}>EY</span>
                    </div>
                    <div className="rounded-lg px-5 py-4" style={{ backgroundColor: EY_COLORS.lighterGray, border: `1px solid ${EY_COLORS.lightGray}` }}>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: EY_COLORS.yellow }}></div>
                          <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: EY_COLORS.yellow, animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: EY_COLORS.yellow, animationDelay: '0.2s' }}></div>
                        </div>
                        <span className="text-sm" style={{ color: EY_COLORS.gray }}>Analyse en cours...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Posez votre question sur le référentiel d'audit..."
                      className="w-full px-4 py-3 pr-12 rounded-lg outline-none resize-none text-sm"
                      style={{ 
                        border: `1px solid ${EY_COLORS.lightGray}`,
                        color: EY_COLORS.darkGray
                      }}
                      rows={1}
                    />
                  </div>
                  <button
                    onClick={() => handleSendMessage()}
                    disabled={!inputValue.trim() || isTyping}
                    className="px-5 py-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2"
                    style={{ 
                      backgroundColor: !inputValue.trim() || isTyping ? EY_COLORS.lightGray : EY_COLORS.yellow,
                      color: !inputValue.trim() || isTyping ? EY_COLORS.gray : EY_COLORS.black,
                      cursor: !inputValue.trim() || isTyping ? 'not-allowed' : 'pointer'
                    }}
                  >
                    <span>Envoyer</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs mt-2 text-center" style={{ color: EY_COLORS.gray }}>
                  L assistant analyse {Object.keys(documentReferences).length} documents • Dernière mise à jour : Février 2025
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-6xl mx-auto mt-6 pt-4" style={{ borderTop: `1px solid ${EY_COLORS.lightGray}` }}>
          <p className="text-xs text-center" style={{ color: EY_COLORS.gray }}>
            Building a better working world
          </p>
        </div>
      </div>
    </>
  );
}
