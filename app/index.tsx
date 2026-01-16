// app/index.tsx
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { loadTransactions } from './_storage/storage';
import { Transaction } from './_types/Transaction';

const filters = ['day', 'month', 'year'] as const;

export default function HomeScreen() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<typeof filters[number]>('month');

  useEffect(() => {
    const fetch = async () => {
      const data = await loadTransactions();
      setTransactions(data);
    };
    fetch();
  }, []);

  const now = new Date();

  const filtered = transactions.filter(t => {
    const d = new Date(t.date);
    if (filter === 'day') return d.toDateString() === now.toDateString();
    if (filter === 'month') return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    return d.getFullYear() === now.getFullYear();
  });

  const income = filtered.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const expense = filtered.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Hello</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => router.push('/AddTransactionScreen')}>
            <Text style={styles.addButtonText}>＋</Text>
          </TouchableOpacity>
        </View>

        {/* Balance Info */}
        <View style={styles.balanceContainer}>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Total Balance</Text>
            <Text style={styles.balanceValue}>₹{income - expense}</Text>
          </View>
          <View style={styles.incomeExpenseContainer}>
            <View style={[styles.incomeExpenseCard, { backgroundColor: '#d4f8d4' }]}>
              <Text style={styles.balanceLabel}>Income</Text>
              <Text style={styles.balanceValue}>₹{income}</Text>
            </View>
            <View style={[styles.incomeExpenseCard, { backgroundColor: '#f8d4d4' }]}>
              <Text style={styles.balanceLabel}>Expense</Text>
              <Text style={styles.balanceValue}>₹{expense}</Text>
            </View>
          </View>
        </View>

        {/* Filters */}
        <View style={styles.filterContainer}>
          {filters.map(f => (
            <TouchableOpacity key={f} onPress={() => setFilter(f)} style={[styles.filterButton, filter === f && styles.filterButtonActive]}>
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Transactions List */}
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <View style={[styles.transactionCard, { borderLeftColor: item.type === 'income' ? '#4CAF50' : '#F44336' }]}>
              <Text style={styles.transactionDesc}>{item.description}</Text>
              <Text style={styles.transactionAmount}>{item.type === 'income' ? '+' : '-'}₹{item.amount}</Text>
              <Text style={styles.transactionDate}>{new Date(item.date).toLocaleDateString()}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },

  container: { flex: 1, padding: 16 },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
addButton: {
  backgroundColor: '#4CAF50',
  width: 48,      // make width = height
  height: 48,
  borderRadius: 24, // half of width/height for perfect circle
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
  elevation: 3,
},
  addButtonText: { color: '#fff', fontSize: 28 },

  balanceContainer: { marginBottom: 16 },
  balanceCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  balanceLabel: { fontSize: 14, color: '#666' },
  balanceValue: { fontSize: 24, fontWeight: 'bold', marginTop: 4 },

  incomeExpenseContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  incomeExpenseCard: { flex: 1, borderRadius: 12, padding: 16, marginHorizontal: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },

  filterContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
  filterButton: { paddingVertical: 6, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#e0e0e0', marginHorizontal: 4 },
  filterButtonActive: { backgroundColor: '#4CAF50' },
  filterText: { fontSize: 14, color: '#555' },
  filterTextActive: { color: '#fff', fontWeight: 'bold' },

  transactionCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, borderLeftWidth: 6 },
  transactionDesc: { fontSize: 16, fontWeight: '500' },
  transactionAmount: { fontSize: 16, fontWeight: 'bold', marginTop: 4 },
  transactionDate: { fontSize: 12, color: '#888', marginTop: 2 },
});
