
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, Legend 
} from 'recharts';
import { Transaction, SummaryData } from '../types';

interface DashboardProps {
  transactions: Transaction[];
  summary: SummaryData;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, summary }) => {
  const pieData = [
    { name: 'Revenus', value: summary.totalIncome, color: '#10b981' },
    { name: 'Dépenses', value: summary.totalExpense, color: '#ef4444' },
  ];

  // Group by category for expenses
  const categoryData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc: any[], curr) => {
      const existing = acc.find(a => a.name === curr.category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }
      return acc;
    }, [])
    .sort((a, b) => b.value - a.value);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Overview Cards */}
      <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Solde Total</p>
          <p className={`text-3xl font-bold mt-2 ${summary.balance >= 0 ? 'text-slate-900' : 'text-red-600'}`}>
            {summary.balance.toLocaleString('fr-FR')} €
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider text-emerald-600">Revenus</p>
          <p className="text-3xl font-bold mt-2 text-emerald-600">
            + {summary.totalIncome.toLocaleString('fr-FR')} €
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider text-red-600">Dépenses</p>
          <p className="text-3xl font-bold mt-2 text-red-600">
            - {summary.totalExpense.toLocaleString('fr-FR')} €
          </p>
        </div>
      </div>

      {/* Pie Chart Income vs Expenses */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-80">
        <h3 className="text-lg font-semibold mb-4 text-slate-800">Ratio Revenus / Dépenses</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart Categories */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-80">
        <h3 className="text-lg font-semibold mb-4 text-slate-800">Dépenses par Catégorie</h3>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            Aucune dépense à afficher
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
