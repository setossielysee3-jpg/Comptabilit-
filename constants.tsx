
import React from 'react';
import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'salary', name: 'Salaire', type: 'income', icon: '💰' },
  { id: 'freelance', name: 'Freelance', type: 'income', icon: '💻' },
  { id: 'investment', name: 'Investissement', type: 'income', icon: '📈' },
  { id: 'food', name: 'Alimentation', type: 'expense', icon: '🍎' },
  { id: 'rent', name: 'Loyer/Logement', type: 'expense', icon: '🏠' },
  { id: 'transport', name: 'Transport', type: 'expense', icon: '🚗' },
  { id: 'entertainment', name: 'Loisirs', type: 'expense', icon: '🎬' },
  { id: 'shopping', name: 'Shopping', type: 'expense', icon: '🛍️' },
  { id: 'utilities', name: 'Factures', type: 'expense', icon: '⚡' },
  { id: 'health', name: 'Santé', type: 'expense', icon: '🏥' },
  { id: 'other', name: 'Autre', type: 'expense', icon: '📦' },
];

export const INITIAL_TRANSACTIONS = [
  { id: '1', date: new Date().toISOString().split('T')[0], description: 'Salaire mensuel', amount: 3000, type: 'income', category: 'Salaire' },
  { id: '2', date: new Date().toISOString().split('T')[0], description: 'Courses supermarché', amount: 120.50, type: 'expense', category: 'Alimentation' },
  { id: '3', date: new Date().toISOString().split('T')[0], description: 'Loyer', amount: 850, type: 'expense', category: 'Loyer/Logement' },
];
