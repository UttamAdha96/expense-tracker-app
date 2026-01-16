// app/_storage/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction } from '../_types/Transaction';

const STORAGE_KEY = 'TRANSACTIONS';

// Load all transactions
export const loadTransactions = async (): Promise<Transaction[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as Transaction[];
    }
    return [];
  } catch (err) {
    console.error('Error loading transactions:', err);
    return [];
  }
};

//this is for saving a transaction
export const saveTransaction = async (transaction: Transaction) => {
  try {
    const existing = await loadTransactions();
    const updated = [...existing, transaction];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error saving transaction:', err);
  }
};
