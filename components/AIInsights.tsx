
import React, { useState, useEffect } from 'react';
import { getFinancialInsights } from '../services/geminiService';
import { Transaction } from '../types';

interface AIInsightsProps {
  transactions: Transaction[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ transactions }) => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchInsights = async () => {
    if (transactions.length === 0) return;
    setLoading(true);
    try {
      const text = await getFinancialInsights(transactions);
      setInsight(text);
    } catch (err) {
      setInsight("Erreur lors de la récupération des conseils.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-2xl shadow-sm border border-indigo-100 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <h3 className="text-lg font-bold text-indigo-900">Analyse de l'IA ComptaAI</h3>
        </div>
        <button 
          onClick={fetchInsights}
          disabled={loading}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-100 hover:bg-indigo-200 px-3 py-1 rounded-full transition-colors"
        >
          {loading ? 'Analyse...' : 'Actualiser'}
        </button>
      </div>
      
      {loading ? (
        <div className="space-y-2 animate-pulse">
          <div className="h-4 bg-indigo-100 rounded w-3/4"></div>
          <div className="h-4 bg-indigo-100 rounded w-5/6"></div>
          <div className="h-4 bg-indigo-100 rounded w-2/3"></div>
        </div>
      ) : (
        <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">
          {insight || "Ajoutez quelques transactions pour obtenir une analyse personnalisée."}
        </div>
      )}
    </div>
  );
};

export default AIInsights;
